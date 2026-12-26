/* All feature extensions are installed before the first complete render. */
window.studioBooting=false;
render();
const studioSceneObserver=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{for(const entry of entries)entry.target.classList.toggle('studio-offscreen',!entry.isIntersecting)},{rootMargin:'0px'}):null;
function observeStudioScenes(){if(!studioSceneObserver)return;studioSceneObserver.disconnect();document.querySelectorAll('.rail-scene,.v13-ascent,.og-ascent,.appearance-motion-preview').forEach(scene=>studioSceneObserver.observe(scene))}
const beforePerformanceAfterRender=afterExperienceRender;
afterExperienceRender=function(){beforePerformanceAfterRender();observeStudioScenes()};
observeStudioScenes();
function updateStudioVisibility(){document.documentElement.classList.toggle('studio-hidden',document.visibilityState==='hidden')}
document.addEventListener('visibilitychange',updateStudioVisibility);
updateStudioVisibility();
