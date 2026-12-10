/* Mayes Core disclosure controller v3.0.0-dev.1 */
(function(){
  'use strict';
  if(window.CoreDisclosure) return;
  window.CoreDisclosure = {version:'3.0.0-dev.1'};
(function(){
'use strict';
const running=new WeakMap();
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
const interactive='a,button,input,select,textarea,label,[role="button"],[contenteditable="true"]';
function toggle(item,summary){
  const previous=running.get(item);
  const opening=previous?!previous.open:!item.open;
  const start=item.getBoundingClientRect().height;
  if(previous){running.delete(item);previous.animation.cancel();}
  delete item.dataset.faqState;
  if(reduced.matches||typeof item.animate!=='function'){item.open=opening;return;}
  const style=getComputedStyle(item);
  const px=v=>parseFloat(v)||0;
  const closed=summary.getBoundingClientRect().height+px(style.borderTopWidth)+px(style.borderBottomWidth)+px(style.paddingTop)+px(style.paddingBottom);
  if(opening)item.open=true;
  const end=opening?item.getBoundingClientRect().height:closed;
  const icon=summary.querySelector('.faq-icon');
  const durationText=icon?getComputedStyle(icon).transitionDuration.split(',')[0].trim():'';
  const duration=durationText.endsWith('ms')?px(durationText):px(durationText)*1000;
  if(!duration||Math.abs(start-end)<1){item.open=opening;return;}
  item.dataset.faqState=opening?'opening':'closing';
  const animation=item.animate([{height:start+'px'},{height:end+'px'}],{duration,easing:'cubic-bezier(.22,1,.36,1)',fill:'both'});
  const record={animation,open:opening};running.set(item,record);
  animation.onfinish=()=>{
    if(running.get(item)!==record)return;
    item.open=opening;
    delete item.dataset.faqState;
    running.delete(item);
    animation.cancel();
  };
}
document.addEventListener('click',e=>{
  if(e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
  const target=e.target instanceof Element?e.target:null;
  const item=target&&target.closest('details.faq-item');
  if(!item||target.closest(interactive))return;
  const summary=item.querySelector(':scope > summary.faq-summary');
  if(!summary)return;
  if(!summary.contains(target)&&String(window.getSelection()||'').trim())return;
  e.preventDefault();toggle(item,summary);
});
})();

})();
