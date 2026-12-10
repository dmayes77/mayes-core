/* Mayes Core appearance bootstrap v1.0.0
 * Optional, synchronous head asset. Opt in with meta core-appearance=enabled.
 */
(function(){
  'use strict';
  var config=document.querySelector('meta[name="core-appearance"]');
  if(!config || config.content!=='enabled') return;
  var root=document.documentElement, key='mayes-core:appearance', preference='system';
  try { var saved=localStorage.getItem(key); if(/^(system|light|dark)$/.test(saved)) preference=saved; } catch(e){}
  var dark=preference==='dark' || (preference==='system' && typeof matchMedia==='function' && matchMedia('(prefers-color-scheme: dark)').matches);
  root.classList.remove('core-appearance-light','core-appearance-dark');
  root.classList.add(dark?'core-appearance-dark':'core-appearance-light');
  root.setAttribute('data-core-appearance','enabled');
  root.setAttribute('data-appearance-preference',preference);
  root.setAttribute('data-appearance-resolved',dark?'dark':'light');
})();
