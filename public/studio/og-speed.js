/* Less startup/layout work. No changes to saved records or geographic precision. */
function ogDeferredImages(html){return String(html).replace(/<img\b([^>]*?)>/g,(tag,attributes)=>/\bloading\s*=/.test(attributes)?tag:'<img loading="lazy" decoding="async"'+attributes+'>')}
const ogSpeedHome=homePage;homePage=function(...args){return ogDeferredImages(ogSpeedHome(...args))};
const ogSpeedBooks=bookshelfPage;bookshelfPage=function(...args){return ogDeferredImages(ogSpeedBooks(...args))};
const ogSpeedSubjects=subjectPage;subjectPage=function(...args){return ogDeferredImages(ogSpeedSubjects(...args))};
const ogSpeedPortrait=legacyPortrait;legacyPortrait=function(...args){return ogDeferredImages(ogSpeedPortrait(...args))};
const ogSpeedSettings=settingsPage;settingsPage=function(...args){return ogDeferredImages(ogSpeedSettings(...args))};
/* A full search still covers every entry; create a small batch of buttons at a time. */
let ogPlaceLimit=80,ogPlaceKey='';
v1PlaceList=function(){let query=(atlas.query||'').toLocaleLowerCase(),key=ogAtlasId+'|'+query+'|'+a15Filter;if(key!==ogPlaceKey){ogPlaceKey=key;ogPlaceLimit=80}let rows=a15Rows().filter(e=>[e.name,...(e.aliases||[])].join(' ').toLocaleLowerCase().includes(query));if(!rows.length)return '<p>No matching features. Clear filters to see more.</p>';return rows.slice(0,ogPlaceLimit).map(e=>`<button onclick="v1SelectDot('${e.kind}',${jarg(e.id)},true)">${esc(e.name)}</button>`).join('')+(rows.length>ogPlaceLimit?`<button class="og-place-more" onclick="ogMorePlaces()">Show more · ${ogPlaceLimit} / ${rows.length}</button>`:'')};
function ogMorePlaces(){ogPlaceLimit+=80;let list=document.querySelector('#v1-map-list');if(list){list.innerHTML=v1PlaceList();translateInterface(list)}}
/* Skip geometry outside the viewport; zoom always uses the original coordinates. */
function ogVisibleBounds(b){if(!b||!atlas.view||atlas.wrap)return true;let p=atlasProjectedBox(b),v=atlas.view,pad=Math.max(v[2],v[3])*.08;return p[0]<=v[0]+v[2]+pad&&p[0]+p[2]>=v[0]-pad&&p[1]<=v[1]+v[3]+pad&&p[1]+p[3]>=v[1]-pad}
const ogSpeedGeometry=ogGeometrySVG;ogGeometrySVG=function(e){return ogVisibleBounds(e.bbox)?ogSpeedGeometry(e):''};
/* Build indexes once per list, instead of rebuilding every map layer per row. */
a15Rows=function(){let byId=new Map(v1TopicEntries().map(e=>[e.id,e])),rivers=new Map((mapTopics?.rivers||[]).map(e=>[e.id,e]));return v1Entries().filter(e=>{let raw=e.kind==='learning'?byId.get(e.id):e.kind==='river'?rivers.get(e.id):e.kind==='feature'?atlasFeature(e.id):e;return (a15Filter==='all'||(e.kind==='river'?(raw?.nature?.toLowerCase().includes('perennial')?'perennial':'seasonal'):a15Type(raw||e))===a15Filter)&&(!a15Search||e.name.toLowerCase().includes(a15Search.toLowerCase()))})};
