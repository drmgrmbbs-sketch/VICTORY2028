/* Version 1.3: presentation refinements only; no record migration or reset. */
const beforePolishAscent=v11Ascent;
v11Ascent=function(){return beforePolishAscent().replace(/<circle class="appearance-ascent-dot"[^>]*\/>/,'').replace('class="v11-ascent"','class="v11-ascent v13-ascent"').replace(/(<g class="v11-ascent-step s\d">)(<path d="([^"]+)"[^>]*\/>)/g,(_,group,face,path)=>group+face+`<path class="v13-step-edge" d="${path}" fill="#f4ffea" fill-opacity=".18" stroke="#f4ffea" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"/>`)};
const beforePolishAuthor=v11Author;
v11Author=function(q){return beforePolishAuthor(q).replace('width="64" height="64"','width="108" height="130"')};
const beforePolishAfter=afterExperienceRender;
afterExperienceRender=function(){beforePolishAfter();document.documentElement.dataset.version='1.3'};
