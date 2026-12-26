import fs from 'node:fs';
const config=JSON.parse(fs.readFileSync('wrangler.jsonc','utf8'));
const errors=[];
if(!/^[a-z0-9-]+\.cloudflareaccess\.com$/.test(config.vars.ACCESS_TEAM_DOMAIN))errors.push('Set ACCESS_TEAM_DOMAIN to your Cloudflare Access team domain.');
if(!config.vars.ACCESS_AUD)errors.push('Set ACCESS_AUD to your Access application audience.');
if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(config.vars.OWNER_EMAIL))errors.push('Set OWNER_EMAIL to the email you will use to sign in.');
if(!/^[a-f\d-]{36}$/i.test(config.d1_databases[0].database_id))errors.push('Create a new database and enter its database_id.');
if(config.assets.run_worker_first!==true)errors.push('Keep run_worker_first true so assets remain protected.');
if(errors.length){console.error(errors.join('\n'));process.exit(1);}
console.log('Private hosting configuration is complete.');
