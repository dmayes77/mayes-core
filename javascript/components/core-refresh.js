/* Mayes Core standalone refresh v3.0.0-dev.1 */
(()=>{
if(window.CoreRefresh||!(navigator.standalone===true||matchMedia('(display-mode: standalone)').matches))return;
const root=document.documentElement;
let start=null,armed=false,busy=false,dirty=new Set();
const excluded='dialog,input,textarea,select,button,[contenteditable],[data-no-refresh],[data-before-after],[data-core-slider],.w-slider,.ba-range,.swiper';
document.addEventListener('input',e=>{if(e.target.closest('form'))dirty.add(e.target.closest('form'));},true);
document.addEventListener('reset',e=>dirty.delete(e.target),true);
const indicator=document.createElement('div');
indicator.setAttribute('aria-hidden','true');
indicator.style.cssText='position:fixed;top:calc(env(safe-area-inset-top,0px) + 70px);left:50%;z-index:999;pointer-events:none;display:grid;place-items:center;width:var(--_spacing---control--tap-target,44px);height:var(--_spacing---control--tap-target,44px);border-radius:50%;background:var(--_theme---background--surface);color:var(--_theme---text--brand);box-shadow:0 3px 12px #0002;opacity:0;transform:translate(-50%,-20px);';
indicator.innerHTML='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9" opacity=".15"/><circle data-progress cx="12" cy="12" r="9" stroke-dasharray="56.55" stroke-dashoffset="56.55" transform="rotate(-90 12 12)"/></svg>';
document.body.append(indicator);
const progress=indicator.querySelector('[data-progress]'),svg=indicator.querySelector('svg');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function blocked(){return busy||dirty.size>0||!!document.querySelector('dialog[open]')||window.scrollY>1;}
function reset(){start=null;armed=false;indicator.style.transition=reduced.matches?'none':'transform 220ms ease, opacity 220ms ease';indicator.style.opacity='0';indicator.style.transform='translate(-50%,-20px)';}
function nestedScroll(n){for(;n&&n!==document.body;n=n.parentElement){const s=getComputedStyle(n);if(/auto|scroll/.test(s.overflowY)&&n.scrollHeight>n.clientHeight+2)return true;}return false;}
document.addEventListener('touchstart',e=>{if(e.touches.length!==1||blocked()||!(e.target instanceof Element)||e.target.closest(excluded)||nestedScroll(e.target))return;const t=e.touches[0];start={x:t.clientX,y:t.clientY,id:t.identifier,locked:false};armed=false;indicator.style.transition='none';},{passive:true});
document.addEventListener('touchmove',e=>{if(!start)return;if(e.touches.length!==1||blocked()){reset();return;}const t=e.touches[0],dy=t.clientY-start.y,dx=t.clientX-start.x;if(!start.locked){if(Math.abs(dx)>12&&Math.abs(dx)>Math.abs(dy)||dy< -5){reset();return;}if(dy<10)return;if(Math.abs(dx)>dy*.7){reset();return;}start.locked=true;}if(!e.cancelable){reset();return;}e.preventDefault();const d=115*(1-Math.exp(-Math.max(0,dy)/110));armed=d>=64;indicator.style.opacity=String(Math.min(1,d/24));indicator.style.transform='translate(-50%,'+(d-20)+'px)';progress.setAttribute('stroke-dashoffset',String(56.55*(1-Math.min(1,d/64))));indicator.style.color=armed?'var(--_theme---text--default)':'var(--_theme---text--brand)';},{passive:false});
document.addEventListener('touchcancel',reset,{passive:true});
document.addEventListener('touchend',()=>{if(!start)return;if(!armed||blocked()){reset();return;}start=null;busy=true;indicator.style.transition=reduced.matches?'none':'transform 250ms cubic-bezier(.2,1.2,.4,1)';indicator.style.transform='translate(-50%,32px)';progress.setAttribute('stroke-dashoffset','18');if(!reduced.matches)svg.animate([{transform:'rotate(0deg)'},{transform:'rotate(360deg)'}],{duration:700,iterations:Infinity});setTimeout(()=>window.location.reload(),reduced.matches?0:450);},{passive:true});
window.CoreRefresh={get active(){return busy;}};
})();
