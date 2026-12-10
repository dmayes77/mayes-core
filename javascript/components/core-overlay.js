/* Mayes Core overlay actions v3.0.0-dev.1 */
(function(){
  'use strict';
  if(window.CoreOverlay) return;
  window.CoreOverlay = {version:'3.0.0-dev.1'};
(function(){
 var selector='[data-core-overlay-action="close"],[data-core-overlay-action="cancel"],[data-core-overlay-action="confirm"]';
 document.addEventListener('keydown',function(e){
 if(e.defaultPrevented||e.repeat||e.key!==' ')return;
 var el=e.target.closest&&e.target.closest(selector);
 if(el&&el.closest('dialog[data-core-overlay]')){e.preventDefault();e.target.click();}
 });
 document.addEventListener('click',function(e){
 var el=e.target.closest&&e.target.closest(selector);
 if(!el)return;
 var dialog=el.closest('dialog[data-core-overlay]');
 if(!dialog||!dialog.open)return;
 var action=el.getAttribute('data-core-overlay-action');
 if(action==='confirm'){
 var key=dialog.getAttribute('data-core-action-key');
 if(key)dialog.dispatchEvent(new CustomEvent('core:overlay-confirm',{bubbles:true,detail:{key:key}}));
 }
 },true);
})();

})();
