/* Mayes Core – Share v1.0.0 – a Share button that opens the phone's own share sheet.
 *
 * MARKUP – any link or button with data-share:
 *   <a href="#" data-share>Share</a>
 *   data-share-url="https://…"   the address to share (default: this page's canonical URL, else this page without its #hash)
 *   data-share-title="…"         the title (default: the page's <title>)
 *   data-share-text="…"          a line of text to go with it (default: none)
 *   data-share-copied="…"        what the fallback says after copying (default: "Link copied")
 *
 * WHAT IT DOES – a tap calls the Web Share API (navigator.share), so the phone shows its native share sheet (Messages,
 *   Mail, AirDrop, WhatsApp…). Where the browser has no Web Share API (most desktop browsers) it copies the link to the
 *   clipboard instead and says so: the element gets the is-copied combo for 2 seconds (style it in Webflow), its
 *   [data-share-label] child (if any) reads "Link copied" meanwhile, and a polite live region tells screen readers.
 *   Closing the share sheet without sharing does nothing. Without JavaScript the link is a plain link (give it a real href
 *   if it should go somewhere).
 *
 * EVENTS – the element gets "share:done" (detail.method = "share" or "copy") after a share or a copy.
 */
(function(){
  'use strict';
  if(window.CoreShare) return;

  function pageUrl(){
    var c = document.querySelector('link[rel="canonical"]');
    if(c && c.href) return c.href;
    return location.href.split('#')[0];
  }

  var live;
  function say(msg){
    if(!live){
      live = document.createElement('div');
      live.setAttribute('aria-live', 'polite');
      live.setAttribute('data-share-live', '');
      live.style.cssText = 'position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0';
      document.body.appendChild(live);
    }
    live.textContent = '';
    setTimeout(function(){ live.textContent = msg; }, 50);
  }

  function copied(el){
    var msg = el.getAttribute('data-share-copied') || 'Link copied';
    var label = el.querySelector('[data-share-label]');
    if(label && !label.hasAttribute('data-share-was')) label.setAttribute('data-share-was', label.textContent);
    if(label) label.textContent = msg;
    el.classList.add('is-copied');
    say(msg);
    clearTimeout(el.__coreShareT);
    el.__coreShareT = setTimeout(function(){
      el.classList.remove('is-copied');
      if(label){ label.textContent = label.getAttribute('data-share-was'); label.removeAttribute('data-share-was'); }
    }, 2000);
  }

  function done(el, method){
    var ev; try { ev = new CustomEvent('share:done', { bubbles: true, detail: { method: method } }); } catch(e){ return; }
    el.dispatchEvent(ev);
  }

  function copy(text){
    if(navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function(resolve, reject){
      var t = document.createElement('textarea');
      t.value = text; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
      document.body.appendChild(t); t.select();
      var ok = false; try { ok = document.execCommand('copy'); } catch(e){}
      document.body.removeChild(t);
      ok ? resolve() : reject(new Error('copy failed'));
    });
  }

  function share(el){
    var data = { url: el.getAttribute('data-share-url') || pageUrl(), title: el.getAttribute('data-share-title') || document.title };
    var text = el.getAttribute('data-share-text'); if(text) data.text = text;
    if(navigator.share && (!navigator.canShare || navigator.canShare(data))){
      return navigator.share(data).then(function(){ done(el, 'share'); }, function(err){
        if(err && err.name === 'AbortError') return;            /* closed the share sheet: nothing to do */
        return copy(data.url).then(function(){ copied(el); done(el, 'copy'); });
      });
    }
    return copy(data.url).then(function(){ copied(el); done(el, 'copy'); }, function(){});
  }

  document.addEventListener('click', function(e){
    var el = e.target && e.target.closest && e.target.closest('[data-share]');
    if(!el) return;
    e.preventDefault();
    share(el);
  });

  function init(){
    document.querySelectorAll('a[data-share]').forEach(function(a){
      if(!a.hasAttribute('role')) a.setAttribute('role', 'button');
    });
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();

  window.CoreShare = { version: '1.0.0', share: share };
})();
