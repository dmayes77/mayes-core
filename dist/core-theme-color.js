/* Mayes Core navigation browser theme v3.0.0-dev.1
 * Native navigation background is authoritative. Glass is flattened over its
 * contextual opaque page token, not sampled from moving page content.
 * No navigation: leave any site-owned meta unchanged.
 */
(function(){
  'use strict';
  if(window.CoreThemeColor) return;
  var selector='.navbar-glass,.navbar-compact,.navbar-service';
  var frame=0, active=null, observer=null, owned=null;
  var ctx=document.createElement('canvas').getContext('2d',{willReadFrequently:true});
  function rgba(value){
    if(!ctx || !value || !CSS.supports('color',value)) return null;
    ctx.clearRect(0,0,1,1);
    ctx.fillStyle=value;
    ctx.fillRect(0,0,1,1);
    return Array.from(ctx.getImageData(0,0,1,1).data);
  }
  function opaque(top,base){
    if(!top) return null;
    if(top[3]===255) return top.slice(0,3);
    if(!base || base[3]!==255) return null;
    var a=top[3]/255;
    return top.slice(0,3).map(function(c,i){return Math.round(c*a+base[i]*(1-a));});
  }
  function visible(el){
    var rect=el.getBoundingClientRect(), style=getComputedStyle(el);
    return rect.width>0 && rect.height>0 && style.visibility==='visible' && style.display!=='none' && !el.closest('[hidden],.w-condition-invisible');
  }
  function nav(){
    var candidates=Array.from(document.querySelectorAll(selector)).filter(visible);
    return candidates.find(function(el){return el.closest('.shell-header');}) || candidates[0] || null;
  }
  function update(){
    frame=0;
    var el=nav();
    if(el!==active){
      if(observer) observer.disconnect();
      active=el;
      if(el && observer) for(var n=el;n;n=n.parentElement) observer.observe(n,{attributes:true,attributeFilter:['class','style','data-theme','data-wf-mode','hidden']});
    }
    if(!el){
      if(owned){owned.remove();owned=null;}
      return;
    }
    var style=getComputedStyle(el);
    var top=rgba(style.backgroundColor);
    var fallback=rgba(style.getPropertyValue('--_theme---background--page').trim());
    var rgb=opaque(top,fallback);
    if(!rgb) return;
    var color='#'+rgb.map(function(v){return v.toString(16).padStart(2,'0');}).join('');
    var meta=document.head.querySelector('meta[name="theme-color"]:not([media])');
    if(!meta){
      meta=document.createElement('meta');
      meta.name='theme-color';
      document.head.appendChild(meta);
      owned=meta;
    }
    if(meta.content!==color) meta.content=color;
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(update);}
  function init(){
    observer=new MutationObserver(schedule);
    new MutationObserver(function(records){
      if(records.some(function(r){
        if(r.type==='attributes')return r.target!==active && (r.target.matches(selector)||!!r.target.querySelector(selector));
        return Array.from(r.addedNodes).concat(Array.from(r.removedNodes)).some(function(n){return n.nodeType===1 && (n.matches(selector)||n.querySelector(selector));});
      }))schedule();
    }).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class','style','data-theme','data-wf-mode','hidden']});
    window.addEventListener('resize',schedule,{passive:true});
    window.addEventListener('pageshow',schedule);
    window.addEventListener('load',schedule,{once:true});
    var media=matchMedia('(prefers-color-scheme: dark)');
    if(media.addEventListener)media.addEventListener('change',schedule);else if(media.addListener)media.addListener(schedule);
    update();
  }
  window.CoreThemeColor={version:'3.0.0-dev.1',refresh:schedule};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
