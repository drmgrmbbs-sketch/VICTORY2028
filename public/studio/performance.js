/* Keep optional document libraries out of the initial study screen. */
window.studioBooting=true;
const studioLibraryLoads=new Map();
function loadStudioLibrary(src,ready){
 if(ready())return Promise.resolve();
 if(studioLibraryLoads.has(src))return studioLibraryLoads.get(src);
 const promise=new Promise((resolve,reject)=>{let script=document.createElement('script');script.src=src;script.onload=()=>ready()?resolve():reject(Error('The document tool did not initialise. Please retry.'));script.onerror=()=>{script.remove();reject(Error('Could not load the document tool. Reconnect and retry.'))};document.head.appendChild(script)}).catch(error=>{studioLibraryLoads.delete(src);throw error});
 studioLibraryLoads.set(src,promise);return promise;
}
async function loadStudioPDF(){await loadStudioLibrary('vendor/pdf.js',()=>typeof pdfjsLib!=='undefined');pdfjsLib.GlobalWorkerOptions.workerSrc='vendor/pdf.worker.js'}
function loadStudioSpreadsheet(){return loadStudioLibrary('vendor/xlsx.js',()=>typeof XLSX!=='undefined')}

function studioImageURL(path){return typeof path==='string'&&/^assets\/books\/science-(6|7|8|9|10)-cover\.jpg$/.test(path)?path.replace(/\.jpg$/,'.webp'):path}
