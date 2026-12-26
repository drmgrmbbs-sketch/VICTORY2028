// Cloudflare Access application JWT validation. No ChatGPT identity or fallback.
let keyCache;
const decode = value => Uint8Array.from(atob(value.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const parse = value => JSON.parse(new TextDecoder().decode(decode(value)));
export async function authenticate(request, env, fetchKeys = fetch) {
  // Wrangler's npm run dev command sets this flag only for local development.
  // Keep the bypass bound to loopback hosts; production deployments do not set it.
  const host = new URL(request.url).hostname;
  if (env.LOCAL_DEV_AUTH === 'true' && ['localhost', '127.0.0.1', '[::1]', '::1'].includes(host)) {
    return {userId: env.LOCAL_DEV_USER_ID || 'local-development-owner', email: 'local-development@localhost'};
  }
  const team = env.ACCESS_TEAM_DOMAIN;
  const audience = env.ACCESS_AUD;
  const owner = env.OWNER_EMAIL?.trim().toLowerCase();
  if (!/^[a-z0-9-]+\.cloudflareaccess\.com$/.test(team || '') || !audience || !owner) {
    return {error: 'Private login has not been configured.', status: 503};
  }
  try {
    const token = request.headers.get('Cf-Access-Jwt-Assertion');
    if (!token || token.length > 20000) throw Error('Missing token');
    const parts = token.split('.');
    if (parts.length !== 3) throw Error('Invalid token');
    const header = parse(parts[0]), claims = parse(parts[1]);
    const now = Date.now() / 1000;
    if (header.alg !== 'RS256' || typeof header.kid !== 'string' || header.crit) throw Error('Invalid algorithm');
    if (claims.iss !== `https://${team}` || claims.type !== 'app' ||
        !(Array.isArray(claims.aud) ? claims.aud : [claims.aud]).includes(audience) ||
        typeof claims.exp !== 'number' || claims.exp <= now ||
        typeof claims.iat !== 'number' || claims.iat > now + 30 ||
        (claims.nbf !== undefined && (typeof claims.nbf !== 'number' || claims.nbf > now + 30)) ||
        typeof claims.sub !== 'string' || !claims.sub ||
        typeof claims.email !== 'string' || claims.email.toLowerCase() !== owner) throw Error('Invalid claims');
    if (!keyCache || keyCache.team !== team || keyCache.until < Date.now() || !keyCache.keys.some(k => k.kid === header.kid)) {
      const response = await fetchKeys(`https://${team}/cdn-cgi/access/certs`, {signal: AbortSignal.timeout(8000)});
      if (!response.ok) throw Error('Key service unavailable');
      const body = await response.json();
      if (!Array.isArray(body.keys)) throw Error('Invalid keys');
      keyCache = {team, keys: body.keys, until: Date.now() + 300000};
    }
    const jwk = keyCache.keys.find(k => k.kid === header.kid && k.kty === 'RSA');
    if (!jwk) throw Error('Unknown key');
    const key = await crypto.subtle.importKey('jwk', jwk, {name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256'}, false, ['verify']);
    const valid = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, decode(parts[2]), new TextEncoder().encode(parts[0] + '.' + parts[1]));
    if (!valid) throw Error('Invalid signature');
    return {userId: claims.sub, email: owner};
  } catch {
    return {error: 'Sign in with the authorized study account.', status: 401};
  }
}
export function trustedRequest(request, user) {
  const headers = new Headers(request.headers);
  for (const name of [...headers.keys()]) {
    if (name.startsWith('oai-') || name.startsWith('victory-user-')) headers.delete(name);
  }
  headers.set('victory-user-id', user.userId);
  return new Request(request, {headers});
}
