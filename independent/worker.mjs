import {authenticate, trustedRequest} from './auth.mjs';
import {getStudyDocument, postStudyDocument} from '../lib/study-sync.mjs';
import {uploadAnswerFile, accessAnswerFile} from '../lib/answer-files.mjs';
import {readJournal, refreshJournal} from '../lib/daily-journal.mjs';
import {getMapDataset, putMapDataset} from '../lib/map-governments.mjs';
import {historyDayValid, loadHistoryFeed} from '../lib/history.mjs';
import {lookupVocabulary} from '../lib/vocabulary.mjs';
const json = (data, status = 200) => Response.json(data, {status});
export async function dispatch(request, env) {
  const url = new URL(request.url), path = url.pathname, method = request.method;
  // Local development uses the live Cloudflare bindings. Prevent local test
  // sessions from changing globally shared journal/map datasets.
  if (env.LOCAL_DEV_READ_ONLY === 'true' &&
      ((path === '/api/daily-journal' && method !== 'GET' && method !== 'HEAD') ||
       (path === '/api/map-governments' && method !== 'GET' && method !== 'HEAD'))) {
    return json({error:'This shared dataset is read-only in local development.'}, 403);
  }
  if (!['GET', 'HEAD'].includes(method) &&
      (request.headers.get('sec-fetch-site') === 'cross-site' ||
       (request.headers.has('origin') && request.headers.get('origin') !== url.origin))) return json({error:'Invalid origin.'},403);
  if (path === '/api/sync') {
    if (method === 'GET') return getStudyDocument(request, env.DB, env.BUCKET);
    if (method === 'POST') return postStudyDocument(request, env.DB, env.BUCKET);
  } else if (path === '/api/daily-journal') {
    if (method === 'GET') return readJournal(env.DB);
    if (method === 'POST') return refreshJournal(env.DB, url.searchParams.get('core') !== '1');
  } else if (path === '/api/map-governments') {
    if (method === 'GET') return getMapDataset(env.DB);
    if (method === 'POST') return putMapDataset(request, env.DB);
  } else if (path === '/api/answers/files' && method === 'POST') {
    return uploadAnswerFile(request, env.BUCKET);
  } else if (/^\/api\/answers\/files\/[^/]+$/.test(path) && ['GET','DELETE'].includes(method)) {
    return accessAnswerFile(request, env.BUCKET, path.split('/').at(-1));
  } else if (path.startsWith('/api/articles/files')) {
    return json({error:'Editorial Desk has been removed.'},410);
  } else if (path === '/api/history' && method === 'GET') {
    const day = url.searchParams.get('day') || '';
    if (!historyDayValid(day)) return json({error:'Choose a valid month and day.'},400);
    try {return json(await loadHistoryFeed(day));}
    catch {return json({error:'Historical source unavailable. Retry or open a saved event.'},503);}
  } else if (path === '/api/vocabulary' && method === 'POST') {
    try {
      // Bound the streamed input before parsing, including requests without Content-Length.
      const reader = request.body?.getReader(); let size = 0, chunks = [];
      if (!reader) return json({error:'Enter a word.'},422);
      while (true) {const {value,done}=await reader.read(); if(done)break;size+=value.length;if(size>8000){await reader.cancel();return json({error:'Request too large.'},413);}chunks.push(value);}
      const bytes=new Uint8Array(size);let at=0;for(const chunk of chunks){bytes.set(chunk,at);at+=chunk.length;}
      const {word}=JSON.parse(new TextDecoder().decode(bytes));
      if(typeof word!=='string'||word.length>2000)return json({error:'Enter an English word or short phrase.'},422);
      return json(await lookupVocabulary(word));
    } catch {return json({error:'Lookup unavailable. Please retry.'},422);}
  } else if (path === '/' && ['GET','HEAD'].includes(method)) {
    return Response.redirect(url.origin + '/studio/index.html',302);
  } else if (path === '/signout' && method === 'GET') {
    return Response.redirect(url.origin + '/cdn-cgi/access/logout',302);
  } else if (!path.startsWith('/api/') && ['GET','HEAD'].includes(method)) {
    return env.ASSETS.fetch(request);
  }
  return json({error:'Route or method unavailable.'},404);
}
export default {
  async fetch(request, env) {
    const user = await authenticate(request, env);
    let response;
    if (user.error) response = json({error:user.error},user.status);
    else {
      try {response=await dispatch(trustedRequest(request,user),env);}
      catch {response=json({error:'Service unavailable. Your device copy is retained.'},503);}
    }
    response=new Response(response.body,response);
    response.headers.set('Cache-Control','private, no-store');
    response.headers.set('X-Content-Type-Options','nosniff');
    response.headers.set('Referrer-Policy','same-origin');
    return response;
  }
};
