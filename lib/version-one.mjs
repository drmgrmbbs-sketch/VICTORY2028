export const V1_RESET='2026-10-13-v1';
// Preserve records from older exports instead of clearing them during migration.
export function resetVersionOne(d){return false}
export async function clearEditorialUploads(bucket,userId){if(!bucket)return;let digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(userId)),prefix='articles/'+[...new Uint8Array(digest)].map(n=>n.toString(16).padStart(2,'0')).join('')+'/';let cursor;do{let page=await bucket.list({prefix,cursor,limit:1000});if(page.objects.length)await bucket.delete(page.objects.map(o=>o.key));cursor=page.truncated?page.cursor:undefined}while(cursor)}
