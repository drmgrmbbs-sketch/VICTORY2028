/* Plain-language reading expands all profiles without changing study records. */
const beforeLegacy16Profile=legacyProfile;
legacyProfile=function(p){let html=beforeLegacy16Profile(p),lang=legacyLang(),r=p.reading,epic=p.category==='Epics',titles={en:['Life','Importance','Story'],ta:['வாழ்க்கை','முக்கியத்துவம்','கதை'],ml:['ജീവിതം','പ്രാധാന്യം','കഥ']}[lang];if(!r)return html;
 let life=legacyText(r.life),importance=legacyText(r.importance);
 if(epic)html=html.replace(/(<section id="legacy-context">[\s\S]*?)(<\/section>)/,`$1<div class="legacy-reading16"><h2>${titles[2]}</h2><p>${esc(life)}</p></div>$2`);
 else html=html.replace(/(<section id="legacy-context">[\s\S]*?)(<\/section>)/,`$1<div class="legacy-reading16"><h2>${titles[0]}</h2><p>${esc(life)}</p></div>$2`);
 return html.replace(/(<section id="legacy-impact"[\s\S]*?)(<\/section>)/,`$1<div class="legacy-reading16"><h2>${titles[1]}</h2><p>${esc(importance)}</p></div>$2`)};
