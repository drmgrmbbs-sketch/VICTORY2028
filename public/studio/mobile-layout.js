/* One compact mobile utility menu; existing actions and preferences are reused. */
function mobileActionsHTML(){return `<details id="mobile-utility-menu"><summary aria-label="Open quick tools">Tools ···</summary><div class="mobile-action-menu"><button onclick="mobileAction('capture')">✎ Quick Capture</button><button onclick="mobileAction('word')">Aa Word lookup</button><button id="mobile-focus-action" onclick="mobileAction('focus')">⛶ Focus view</button></div></details><button onclick="mobileAction('top')" aria-label="Back to top" title="Back to top">↑</button>`}
function paintMobileActions(){let node=document.querySelector('#mobile-actions');if(!node){node=document.createElement('div');node.id='mobile-actions';node.setAttribute('role','group');node.setAttribute('aria-label','Quick tools');node.innerHTML=mobileActionsHTML();document.body.appendChild(node)}node.hidden=false;let menu=document.querySelector('#mobile-utility-menu');if(menu)menu.hidden=route==='settings';let focus=document.querySelector('#mobile-focus-action');if(focus){focus.hidden=route==='home';focus.textContent=v12Focus?'↙ Exit focus view':'⛶ Focus view'}syncStatus(cloudSync.status)}
function closeMobileActions(){let menu=document.querySelector('#mobile-utility-menu');if(menu)menu.open=false}
function mobileAction(action){closeMobileActions();if(action==='capture')v12Capture();else if(action==='word')openQuickMeaning();else if(action==='focus'&&route!=='home'){v12ToggleFocus();paintMobileActions()}else if(action==='top')window.scrollTo({top:0,behavior:studyMotionBehavior()})}
const beforeMobileAfterRender=afterExperienceRender;
let phoneDockObserver=null,phoneDockObserved=null;
function measurePhoneDock(){
 const phone=window.matchMedia?.('(max-width:600px), (max-width:950px) and (max-height:500px) and (hover:none) and (pointer:coarse)');
 if(!phone?.matches)return;
 const dock=document.getElementById('studio-dock');
 if(!dock?.getBoundingClientRect)return;
 const height=dock.hidden?0:Math.ceil(dock.getBoundingClientRect().height);
 if(Number.isFinite(height))document.documentElement.style.setProperty('--phone-dock-height',height+'px');
 if(typeof ResizeObserver==='function'&&phoneDockObserved!==dock){phoneDockObserver?.disconnect();phoneDockObserver=new ResizeObserver(measurePhoneDock);phoneDockObserver.observe(dock);phoneDockObserved=dock}
}
afterExperienceRender=function(){beforeMobileAfterRender();closeMobileActions();paintMobileActions();measurePhoneDock()};
window.addEventListener?.('resize',measurePhoneDock);
document.addEventListener('keydown',event=>{if(event.key==='Escape'){let menu=document.querySelector('#mobile-utility-menu');if(menu?.open){menu.open=false;menu.querySelector('summary')?.focus()}}});
document.addEventListener('pointerdown',event=>{let actions=document.querySelector('#mobile-actions');if(actions&&!actions.contains(event.target))closeMobileActions()});
