/* Purchased books supplied by M.G.R. on 12 October 2026. Never assume pages or progress. */
const HOUSE_BOOKS=[
{id:'oxford-atlas-2026-mgr',title:'Oxford Student Atlas for India',author:'Oxford University Press',edition:'Seventh edition · 2026',subject:'Geography',publisher:'Oxford University Press',readingCategory:'upsc'},
{id:'oxford-geography-2-mgr',title:'Certificate Physical and Human Geography',author:'Goh Cheng Leong',edition:'Second edition',subject:'Geography',publisher:'Oxford University Press',readingCategory:'upsc',coverSource:'https://india.oup.com/product/certificate-physical-and-human-geography-9789354975660',sourceNote:'Author spelling verified with Oxford University Press. Edition supplied by you.'},
{id:'pw-timeline-modern-mgr',title:'Timeline Series · Modern India Handwritten Notes',author:'Physics Wallah',edition:'First edition',subject:'History',publisher:'Physics Wallah Limited',readingCategory:'upsc'},
{id:'singhania-art-6-mgr',title:'Indian Art and Culture',author:'Nitin Singhania',edition:'Sixth edition',subject:'History',publisher:'McGraw Hill',readingCategory:'upsc'},
{id:'seven-rivers-mgr',title:'Land of the Seven Rivers: A Brief History of India’s Geography',author:'Sanjeev Sanyal',edition:'',subject:'Geography',readingCategory:'related',recommendedBy:'Sivachidambaram · Geography Educator · Shankar IAS Academy'},
{id:'spending-money-mgr',title:'The Art of Spending Money',author:'Morgan Housel',edition:'',subject:'Personal Reading',readingCategory:'personal'},
{id:'psychology-money-mgr',title:'The Psychology of Money',author:'Morgan Housel',edition:'',subject:'Personal Reading',readingCategory:'personal'},
{id:'atomic-habits-mgr',title:'Atomic Habits',author:'James Clear',edition:'',subject:'Personal Reading',readingCategory:'personal'}
];
const houseBookKey=text=>String(text||'').toLowerCase().replace(/[^a-z0-9]/g,'');
function installHouseBooks(){
 db.studyUpdates=db.studyUpdates||[];if(db.studyUpdates.some(x=>x.id==='study-house-books-20261012'))return false;
 for(const supplied of HOUSE_BOOKS){let old=db.books.find(b=>b.id===supplied.id||houseBookKey(b.title)===houseBookKey(supplied.title));if(old){if(!old.readingCategory)old.readingCategory=supplied.readingCategory;if(supplied.recommendedBy&&!old.recommendedBy)old.recommendedBy=supplied.recommendedBy;continue}db.books.push({...supplied,pages:null,cover:'',chapters:[],sessions:[],notes:'',nextStep:'',mistakes:'',sourceNote:supplied.sourceNote||'Purchased book added from your list. Pages and chapters can be added from your copy.'})}
 db.studyUpdates.push({id:'study-house-books-20261012',date:'2026-10-12',note:'Eight purchased titles added or matched; existing progress retained.'});return true;
}
const beforeHouseBookMigrate=migrate;migrate=function(){beforeHouseBookMigrate();installHouseBooks()};
if(installHouseBooks())save();
