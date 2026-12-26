import SIMPLE_VOCABULARY from '../public/studio/assets/vocabulary/simple.json' with {type:'json'};
export const CORE_VOCABULARY={
 acquainted:['Familiar with someone or something.','I am acquainted with the basic ideas of geography.','அறிமுகமான; தெரிந்த','adjective'],
 suddenly:['Quickly and unexpectedly.','Suddenly, it started raining.','திடீரென்று','adverb'],
 lithosphere:['The rigid outer layer of Earth, including the crust and uppermost mantle.','Tectonic plates are pieces of the lithosphere.','புவியின் மேலோடும் மேல் கவசத்தின் உறுதியான பகுதியும் சேர்ந்த பாறைக்கோளம்','noun'],
 merely:['Only; nothing more than that.','Reading alone is merely the first step.','வெறும்; மட்டுமே','adverb'],
 dignity:['The worth of a person and the respect they deserve.','Treat every person with dignity.','கண்ணியம்; மனித மாண்பு','noun'],
 secession:['The act of leaving a country or political union.','The debate concerned secession from the union.','ஒரு நாடு அல்லது ஒன்றியத்திலிருந்து பிரிந்து செல்லுதல்','noun'],
 erosion:['The wearing away and removal of soil or rock by water, wind or ice.','The river causes erosion along its banks.','மண் அல்லது பாறைகள் அரிக்கப்பட்டு அகற்றப்படுதல்','noun'],
 weathering:['The breakdown of rock at or near Earth’s surface.','Temperature changes can cause weathering of rocks.','பாறைகள் தங்கள் இடத்திலேயே சிதைவடைதல்','noun'],
 mantle:['The layer of Earth between the crust and the core.','Most of Earth’s volume lies in the mantle.','புவி மேலோட்டுக்கும் உட்கருவுக்கும் இடையிலுள்ள கவசம்','noun'],
 crust:['The outermost solid layer of Earth.','The continental crust is thicker than the oceanic crust.','புவியின் வெளிப்புறத் திட மேலோடு','noun'],
 vulnerable:['Easily harmed or affected by danger.','Children can be vulnerable during disasters.','எளிதில் பாதிக்கப்படக்கூடிய','adjective'],
 empathy:['Understanding another person’s feelings and situation.','The officer listened with empathy.','பிறரின் உணர்வுகளையும் நிலையையும் புரிந்துகொள்ளுதல்','noun'],
 impartial:['Fair, without favouring one side.','An impartial officer applies the same rules to everyone.','பாரபட்சமற்ற','adjective'],
 unprecedented:['Never known or experienced before.','The town faced unprecedented rainfall.','முன்னெப்போதும் இல்லாத','adjective'],
 ostensibly:['As it appears or is claimed, though the truth may be different.','The visit was ostensibly for an inspection.','வெளிப்படையாகக் கூறப்படுவதன்படி','adverb'],
 scrutiny:['Careful and detailed examination.','The policy faced public scrutiny.','நுணுக்கமான ஆய்வு','noun'],
 resilience:['The ability to recover after difficulty.','The community showed resilience after the floods.','சிரமத்திலிருந்து மீண்டு வரும் திறன்','noun'],
 accountability:['The duty to explain actions and accept responsibility.','Transparent records improve government accountability.','பொறுப்புக்கூறல்','noun'],
 equitable:['Fair to everyone involved.','The scheme aims for equitable access to education.','அனைவருக்கும் நியாயமான','adjective'],
 mitigate:['To make a problem or harm less severe.','Wetlands can help mitigate flood damage.','பாதிப்பைக் குறைத்தல்','verb'],
 pragmatic:['Practical and focused on what works.','The committee proposed a pragmatic solution.','நடைமுறைக்கு ஏற்ற','adjective'],
 consensus:['General agreement among a group.','The members reached a consensus on the proposal.','பொதுவான கருத்தொற்றுமை','noun'],
 disparity:['A noticeable difference, especially an unfair one.','The report highlighted a disparity in rural and urban incomes.','வேறுபாடு; சமமின்மை','noun'],
 proliferation:['A rapid increase in number or amount.','The proliferation of misinformation concerns regulators.','வேகமான பெருக்கம்','noun'],
 fiscal:['Related to government revenue and spending.','The budget outlines the government’s fiscal priorities.','அரசின் வருவாய் மற்றும் செலவு தொடர்பான','adjective'],
 inflation:['A general rise in prices over time.','High inflation reduces the purchasing power of money.','பணவீக்கம்; பொதுவான விலை உயர்வு','noun'],
 sustainable:['Able to continue without exhausting resources or causing lasting harm.','The city needs a sustainable water supply.','நீண்டகாலம் நிலைக்கக்கூடிய','adjective'],
 integrity:['Honesty and strong moral principles.','Public servants must act with integrity.','நேர்மை; ஒழுக்க உறுதி','noun'],
 sovereignty:['A state’s authority to govern itself.','The constitution affirms the country’s sovereignty.','இறையாண்மை','noun'],
 deliberation:['Careful discussion or consideration before deciding.','The bill passed after detailed deliberation.','நன்கு ஆராய்ந்து ஆலோசித்தல்','noun'],
 impetus:['Something that encourages progress or action.','The grant gave impetus to local research.','முன்னேற்றத்திற்கான உந்துதல்','noun'],
 alleviate:['To reduce suffering or difficulty.','The programme aims to alleviate poverty.','துன்பத்தைத் தணித்தல்','verb'],
 ostensibly:['According to appearances or what is claimed.','The measure was ostensibly introduced to improve safety.','வெளிப்படையாகக் கூறப்படுவதன்படி','adverb'],
 empirical:['Based on observation or evidence.','The study uses empirical evidence.','கண்காணிப்பு அல்லது ஆதாரத்தின் அடிப்படையிலான','adjective'],
 nuanced:['Showing small but important differences.','The editorial offered a nuanced analysis of the issue.','நுண்ணிய வேறுபாடுகளை உள்ளடக்கிய','adjective']
};

const curatedSense=known=>({definition:known[0],example:known[1],tamil:known[2],partOfSpeech:known[3],synonyms:known[4]||[],definitionType:'Simple English',source:'VICTORY 2028 curated glossary',sourceUrl:'',translationType:'Curated Tamil explanation',exampleType:'Study example'});
async function boundedJSON(url,fetcher,ms=4500){const controller=new AbortController();let timer;try{return await Promise.race([(async()=>{const response=await fetcher(url,{signal:controller.signal});if(!response.ok)throw Error('Service unavailable');return await response.json()})(),new Promise((_,reject)=>{timer=setTimeout(()=>{controller.abort();reject(Error('Service timeout'))},ms)})])}finally{clearTimeout(timer)}}
async function dictionarySenses(word,fetcher){const entries=await boundedJSON('https://api.dictionaryapi.dev/api/v2/entries/en/'+encodeURIComponent(word),fetcher),senses=[];if(!Array.isArray(entries))throw Error('No definitions');for(const entry of entries)for(const meaning of entry.meanings||[])for(const d of meaning.definitions||[]){if(!d.definition)continue;senses.push({definition:d.definition.slice(0,700),example:d.example?.slice(0,700)||'',partOfSpeech:meaning.partOfSpeech||'',synonyms:[...new Set([...(meaning.synonyms||[]),...(d.synonyms||[])])].filter(x=>typeof x==='string').slice(0,6),exampleType:d.example?'Dictionary example':'No example supplied by dictionary',source:'Free Dictionary API / Wiktionary',sourceUrl:entry.sourceUrls?.[0]||'https://en.wiktionary.org/wiki/'+encodeURIComponent(word),license:entry.license||null,tamil:'',translationType:'Automatic Tamil rendering · review for context'});if(senses.length===4)return senses}if(!senses.length)throw Error('No definitions');return senses}
async function backupSenses(word,fetcher){const rows=await boundedJSON('https://api.datamuse.com/words?'+new URLSearchParams({sp:word,md:'d',max:'8'}),fetcher),row=Array.isArray(rows)&&rows.find(r=>r.word?.toLowerCase()===word);const senses=(row?.defs||[]).slice(0,4).map(raw=>{const [pos,...rest]=raw.split('\t');return {definition:rest.join(' ').slice(0,700),partOfSpeech:({n:'noun',v:'verb',adj:'adjective',adv:'adverb'})[pos]||pos,example:'',exampleType:'No example supplied by dictionary',source:'Datamuse / WordNet / Wiktionary',sourceUrl:'https://www.datamuse.com/api/',tamil:'',translationType:'Automatic Tamil rendering · review for context'}}).filter(s=>s.definition);if(!senses.length)throw Error('No definitions');return senses}
export function normalizeVocabularyWord(word){word=String(word||'').trim().toLowerCase().replace(/[’‘]/g,"'").replace(/\s+/g,' ');if(!/^[a-z]+(?:[' -][a-z]+)*$/.test(word)||word.length>60)throw Error('Enter an English word or short phrase.');return word}
export function curatedVocabulary(word){word=normalizeVocabularyWord(word);const known=SIMPLE_VOCABULARY[word];if(known)return {word,senses:known.map(curatedSense)};return CORE_VOCABULARY[word]?{word,senses:[curatedSense(CORE_VOCABULARY[word])]}:null}
export function cleanTamilTranslation(text){text=String(text||'').replace(/&#(\d+);/g,(_,n)=>String.fromCodePoint(Number(n))).replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&amp;/g,'&').trim();if(!/[\u0B80-\u0BFF]/.test(text)||/<[^>]+>/.test(text)||/quota|limit exceeded|invalid|mymemory|warning/i.test(text))return '';return text.slice(0,1000)}
async function translateSense(sense,fetcher){sense.definitionType='Dictionary English';sense.translationType='Tamil translation unavailable';if(sense.definition.length>450)return;try{const data=await boundedJSON('https://api.mymemory.translated.net/get?'+new URLSearchParams({q:sense.definition,langpair:'en|ta'}),fetcher,3000);if(Number(data.responseStatus)!==200)return;sense.tamil=cleanTamilTranslation(data.responseData?.translatedText);if(sense.tamil)sense.translationType='Automatic Tamil translation · check for your sentence'}catch{}}
export async function lookupVocabulary(word,fetcher=fetch){word=normalizeVocabularyWord(word);const known=curatedVocabulary(word);if(known)return known;
 // Start the backup together, but prefer the primary dictionary consistently.
 const backup=backupSenses(word,fetcher).catch(()=>null);let senses;try{senses=await dictionarySenses(word,fetcher)}catch{senses=await backup}
 if(!senses?.length)throw Error('No meaning was found. Check the spelling or try the base word (for example, examine instead of examined). Your saved words are safe.');
 const seen=new Set();senses=senses.filter(s=>{let key=s.partOfSpeech+':'+s.definition.toLowerCase();if(seen.has(key))return false;seen.add(key);return true}).slice(0,4);
 await Promise.all(senses.map(s=>translateSense(s,fetcher)));return {word,senses,partial:senses.some(s=>!s.tamil)}
}
