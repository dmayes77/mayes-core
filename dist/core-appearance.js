/* Mayes Core appearance v1.0.0
 * Optional preference controller. Native Webflow Theme modes own colors.
 * Controls: input[type=radio][data-appearance-option="system|light|dark"].
 */
(function(){
  'use strict';
  if(window.CoreAppearance) return;
  var config=document.querySelector('meta[name="core-appearance"]');
  if(!config || config.content!=='enabled') return;
  var root=document.documentElement, key='mayes-core:appearance';
  var media=typeof matchMedia==='function'?matchMedia('(prefers-color-scheme: dark)'):null;
  var options='input[type="radio"][data-appearance-option]';
  var preference='system', initialized=false;
  function valid(v){return /^(system|light|dark)$/.test(v);}
  function saved(){try{var v=localStorage.getItem(key);return valid(v)?v:'system';}catch(e){return null;}}
  function resolved(){return preference==='dark'||(preference==='system'&&media&&media.matches)?'dark':'light';}
  function sync(scope){
    Array.from((scope||document).querySelectorAll(options)).forEach(function(el){
      el.checked=el.getAttribute('data-appearance-option')===preference;
    });
    Array.from((scope||document).querySelectorAll('[data-appearance-current]')).forEach(function(el){
      el.textContent=preference==='system'?'System default':preference==='dark'?'Dark':'Light';
    });
  }
  function apply(){
    var mode=resolved();
    root.classList.remove(mode==='dark'?'core-appearance-light':'core-appearance-dark');
    root.classList.add('core-appearance-'+mode);
    root.setAttribute('data-core-appearance','enabled');
    root.setAttribute('data-appearance-preference',preference);
    root.setAttribute('data-appearance-resolved',mode);
    sync();
    if(window.CoreThemeColor && typeof window.CoreThemeColor.refresh==='function') window.CoreThemeColor.refresh();
    document.dispatchEvent(new CustomEvent('core:appearance-change',{detail:{preference:preference,resolved:mode}}));
  }
  function set(value){
    if(!valid(value))return false;
    preference=value;
    try{localStorage.setItem(key,value);}catch(e){}
    apply();return true;
  }
  function init(scope){
    if(initialized){sync(scope);return;}
    initialized=true;
    preference=saved()||root.getAttribute('data-appearance-preference')||'system';
    if(!valid(preference))preference='system';
    document.addEventListener('change',function(e){
      var el=e.target;
      if(el&&el.matches&&el.matches(options)&&el.checked)set(el.getAttribute('data-appearance-option'));
    });
    function systemChanged(){if(preference==='system')apply();}
    if(media){if(media.addEventListener)media.addEventListener('change',systemChanged);else if(media.addListener)media.addListener(systemChanged);}
    window.addEventListener('storage',function(e){if(e.key===key||e.key===null){preference=saved()||'system';apply();}});
    window.addEventListener('pageshow',function(){preference=saved()||preference;apply();});
    apply();
  }
  window.CoreAppearance={version:'1.0.0',init:init,set:set,get:function(){return {preference:preference,resolved:resolved()};}};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){init();},{once:true});else init();
})();
