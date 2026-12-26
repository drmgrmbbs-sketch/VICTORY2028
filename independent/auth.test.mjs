import {test} from 'node:test';
import assert from 'node:assert/strict';
import {authenticate,trustedRequest} from './auth.mjs';
import worker,{dispatch} from './worker.mjs';
const pair=await crypto.subtle.generateKey({name:'RSASSA-PKCS1-v1_5',modulusLength:2048,publicExponent:new Uint8Array([1,0,1]),hash:'SHA-256'},true,['sign','verify']);
const jwk={...await crypto.subtle.exportKey('jwk',pair.publicKey),kid:'test-key'};
const env={ACCESS_TEAM_DOMAIN:'victory-test.cloudflareaccess.com',ACCESS_AUD:'test-audience',OWNER_EMAIL:'owner@example.com'};
const b64=data=>Buffer.from(typeof data==='string'?data:JSON.stringify(data)).toString('base64url');
async function token(changes={},headerChanges={}){
 const now=Math.floor(Date.now()/1000),header=b64({alg:'RS256',kid:'test-key',...headerChanges});
 const body=b64({iss:'https://'+env.ACCESS_TEAM_DOMAIN,type:'app',aud:[env.ACCESS_AUD],iat:now,exp:now+3600,sub:'independent-owner',email:env.OWNER_EMAIL,...changes});
 const sig=await crypto.subtle.sign('RSASSA-PKCS1-v1_5',pair.privateKey,new TextEncoder().encode(header+'.'+body));
 return header+'.'+body+'.'+Buffer.from(sig).toString('base64url');
}
const request=t=>new Request('https://study.example/api/sync',{headers:t?{'Cf-Access-Jwt-Assertion':t}:{}});
const keys=async()=>Response.json({keys:[jwk]});
test('verified owner has stable independent identity',async()=>{
 const user=await authenticate(request(await token()),env,keys);assert.equal(user.userId,'independent-owner');assert.equal(user.email,env.OWNER_EMAIL);
});
test('invalid claims and unsigned tokens are rejected',async()=>{
 for(const change of [{exp:0},{iss:'https://evil.example'},{aud:['other']},{email:'visitor@example.com'},{type:'org'},{nbf:Date.now()/1000+600},{iat:Date.now()/1000+600},{sub:''}])assert.equal((await authenticate(request(await token(change)),env,keys)).status,401);
 assert.equal((await authenticate(request(await token({}, {alg:'none'})),env,keys)).status,401);
 const good=await token();const pieces=good.split('.');pieces[1]=b64({sub:'forged'});assert.equal((await authenticate(request(pieces.join('.')),env,keys)).status,401);
 const signed=good.split('.');const bytes=Buffer.from(signed[2],'base64url');bytes[0]^=1;signed[2]=bytes.toString('base64url');assert.equal((await authenticate(request(signed.join('.')),env,keys)).status,401);
});
test('missing configuration and missing login fail closed',async()=>{
 assert.equal((await authenticate(request(),{},keys)).status,503);
 assert.equal((await authenticate(request(),env,keys)).status,401);
});
test('client identity headers are discarded',()=>{
 const req=new Request('https://study.example',{headers:{'oai-authenticated-user-id':'old','victory-user-id':'forged','victory-user-email':'forged'}});
 const trusted=trustedRequest(req,{userId:'verified'});assert.equal(trusted.headers.get('victory-user-id'),'verified');assert.equal(trusted.headers.get('oai-authenticated-user-id'),null);assert.equal(trusted.headers.get('victory-user-email'),null);
});
test('assets and APIs both require authentication',async()=>{
 for(const path of ['/studio/index.html','/studio/app.js','/api/sync']){
  const res=await worker.fetch(new Request('https://study.example'+path),env);assert.equal(res.status,401);assert.equal(res.headers.get('cache-control'),'private, no-store');
 }
});
test('cross-origin writes cannot reach database',async()=>{
 const res=await dispatch(new Request('https://study.example/api/sync',{method:'POST',headers:{origin:'https://evil.example'},body:'{}'}),{});assert.equal(res.status,403);
});
test('sync writes use the independently verified subject',async()=>{
 let values;
 const db={prepare:()=>({bind:(...args)=>{values=args;return {run:async()=>({meta:{changes:1}})}}})};
 const data={tasks:[],books:[],tests:[],versionOneReset:'independent-test'};
 const req=trustedRequest(new Request('https://study.example/api/sync',{method:'POST',body:JSON.stringify({revision:0,data})}),{userId:'verified-owner'});
 const res=await dispatch(req,{DB:db});assert.equal(res.status,200);assert.equal(values[0],'verified-owner');
});
test('route dispatch retains private assets, root redirect, and removed editorial endpoint',async()=>{
 assert.equal((await dispatch(new Request('https://study.example/'),{})).headers.get('location'),'https://study.example/studio/index.html');
 assert.equal((await dispatch(new Request('https://study.example/api/articles/files'),{})).status,410);
 const response=await dispatch(new Request('https://study.example/studio/index.html'),{ASSETS:{fetch:async()=>new Response('original-interface')}});assert.equal(await response.text(),'original-interface');
});
test('migration retains progress in old record exports',async()=>{
 const {resetVersionOne}=await import('../lib/version-one.mjs');
 const data={tasks:[{id:'done',done:true}],books:[{id:'book',pagesRead:50}],tests:[{id:'saved-test'}]};
 const before=JSON.stringify(data);assert.equal(resetVersionOne(data),false);assert.equal(JSON.stringify(data),before);
 const fs=await import('node:fs/promises'),vm=await import('node:vm');
 const source=await fs.readFile(new URL('../public/studio/version10.js',import.meta.url),'utf8');
 const line=source.split('\n').find(l=>l.startsWith('function v1Reset(d)'));
 const context={data};vm.runInNewContext(line+';v1Reset(data)',context);assert.equal(JSON.stringify(data),before);
});

test('local auth simulation is limited to loopback hosts',async()=>{
 const local=await authenticate(new Request('http://localhost:8787/api/sync'),{LOCAL_DEV_AUTH:'true'});
 assert.equal(local.userId,'local-development-owner');
 assert.equal((await authenticate(new Request('https://study.example/api/sync'),{LOCAL_DEV_AUTH:'true'})).status,503);
});

test('local development blocks writes to shared journal and map datasets',async()=>{
 for(const path of ['/api/daily-journal','/api/map-governments']){
  const res=await dispatch(new Request('http://localhost:8787'+path,{method:'POST',body:'{}'}),{LOCAL_DEV_READ_ONLY:'true'});
  assert.equal(res.status,403);
 }
});
