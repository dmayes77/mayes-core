/* Mayes Core – core.js – built from: javascript/components/core-sheet.js javascript/privacy/core-consent.js javascript/components/core-a11y.js javascript/components/core-form.js javascript/components/core-disclosure.js javascript/components/core-overlay.js javascript/components/core-theme-color.js */

/* Mayes Core – Sheet v3.1.0
 * Sheets are native Webflow Modals (<dialog>), designed in Webflow as bottom sheets. Webflow and the browser do the work:
 * show/hide links (link mode "modal"), focus moved in, trapped and returned, Escape, the inert page, the top layer.
 * core-base.css adds the slide-up motion, the dimmed ::backdrop and the scroll lock (the style panel can't express them).
 *
 * This file adds only what Webflow can't do:
 *   OPEN BY NAME  [data-sheet-open="name"] opens the Modal with data-sheet="name" from anywhere on the page. A Webflow
 *                 modal link can only target a Modal in the same component, so the bottom nav, the top nav's ⋯ button,
 *                 the footer and the Button component's "Opens Sheet" prop use the name. An empty data-sheet-open="" is
 *                 ignored, so the link just goes to its href. CoreSheet.open(name) does the same from JS.
 *   SWIPE DOWN    drag down on [data-sheet-grabber] or [data-sheet-head] (not on their buttons or links) to close.
 *   TAP OUTSIDE   closes the sheet in browsers without closedby="any" (Safari). Opt out with closedby="none".
 *   CLOSE         [data-sheet-close] closes the sheet it is in (Webflow's modal › hide link does the same natively).
 *   NON-BLOCKING  data-sheet-nonmodal="desktop" (992px and up) or "always" opens the sheet with show() instead of
 *                 showModal(): no backdrop, no scroll lock, the page stays usable (a cookie bar). Tapping the page or
 *                 pressing Escape doesn't close it, and swipe is off; it closes from its own buttons. Give its class a
 *                 z-index in Webflow (it isn't in the top layer).
 *   PAGE ON WIDE  data-sheet-page="/quote" on the Modal: sheets are for phones, so at 768px and up a link that opens
 *                 this sheet by name goes to that page instead (the same content inline). On that page itself, at any
 *                 width, the link scrolls to the page's own copy (an [data-sheet-target] or [data-quiz] that is not in
 *                 a sheet) and focuses it instead of opening the sheet over it. CoreSheet.open(name) still opens it.
 *   EVENTS        "sheet:open" / "sheet:close" on the Modal (they bubble), for consent and install.
 *
 * Markup (Webflow component, root = Modal):
 *   <dialog class="sheet" data-sheet="quote" closedby="any">
 *     <div class="sheet_panel">
 *       <div class="sheet_grabber" data-sheet-grabber>…</div>
 *       <div class="sheet_head" data-sheet-head>title, close (modal › hide)</div>
 *       <div class="sheet_body">…</div>  footer (button-group)
 *     </div>
 *   </dialog>
 *
 * Public API: window.CoreSheet — open(name|el), close([name|el], {instant}), current(), top(), get(name)
 */
(function(){
  if(window.CoreSheet) return;
  var MQ_REDUCE = window.matchMedia('(prefers-reduced-motion: reduce)');
  var MQ_DESKTOP = window.matchMedia('(min-width: 992px)');
  var MQ_WIDE = window.matchMedia('(min-width: 768px)');   /* tablets and up: the bottom nav and sheets are for phones */

  function esc(n){ return window.CSS && CSS.escape ? CSS.escape(n) : n; }
  function fire(el, type){ try{ el.dispatchEvent(new CustomEvent(type, {bubbles: true})); }catch(e){} }
  function get(n){
    if(!n) return null;
    if(typeof n !== 'string') return n.tagName === 'DIALOG' ? n : (n.closest && n.closest('dialog'));
    var el = document.querySelector('[data-sheet="' + esc(n) + '"]');
    if(!el) return null;
    return el.tagName === 'DIALOG' ? el : (el.querySelector('dialog') || el.closest('dialog'));
  }
  function isOpen(d){ return !!(d && d.open); }
  function nonmodal(d){ var v = d.getAttribute('data-sheet-nonmodal'); return v === 'always' || (v === 'desktop' && MQ_DESKTOP.matches); }
  function isModal(d){ try{ return d.matches(':modal'); }catch(e){ return true; } }
  function current(){
    var all = document.querySelectorAll('dialog[data-sheet]'), top = null;
    for(var i = 0; i < all.length; i++){ if(all[i].open) top = all[i]; }
    return top;
  }

  /* html[data-core-sheet-lock] mirrors "a sheet is modal", so the CSS scroll lock holds where :has(:modal) is not supported.
   * It also pins the page in place (core-base.css: body position fixed at --core-sheet-lock-y), because iPhone Safari scrolls
   * the page under a swipe that starts on the backdrop even with overflow hidden. On close the page goes back where it was. */
  var lockY = 0;
  function syncLock(){
    var on = false, all = document.querySelectorAll('dialog[data-sheet]'), h = document.documentElement;
    for(var i = 0; i < all.length; i++){ try{ if(all[i].open && all[i].matches(':modal')){ on = true; break; } }catch(e){ if(all[i].open && !nonmodal(all[i])){ on = true; break; } } }
    if(on === h.hasAttribute('data-core-sheet-lock')) return;
    if(on){
      lockY = window.scrollY || window.pageYOffset || 0;
      h.style.setProperty('--core-sheet-lock-y', (-lockY) + 'px');
      h.setAttribute('data-core-sheet-lock', '');
    } else {
      h.removeAttribute('data-core-sheet-lock');
      h.style.removeProperty('--core-sheet-lock-y');
      var sb = h.style.scrollBehavior;
      h.style.scrollBehavior = 'auto';           // jump straight back, even on sites with smooth scrolling
      window.scrollTo(0, lockY);
      h.style.scrollBehavior = sb;
    }
  }

  /* every Modal that opens fires sheet:open, however it was opened (Core, a Webflow link, or the browser) */
  var seen = typeof WeakSet === 'function' ? new WeakSet() : null;
  function watch(d){
    if(!d || (seen && seen.has(d)) || d.__coreSheet) return;
    if(seen) seen.add(d); else d.__coreSheet = true;
    d.addEventListener('close', function(){
      resetDrag(d);
      syncLock();
      if(d.hasAttribute('data-sheet-closedby')){ d.setAttribute('closedby', d.getAttribute('data-sheet-closedby')); d.removeAttribute('data-sheet-closedby'); }
      fire(d, 'sheet:close');
    });
    new MutationObserver(function(){ syncLock(); if(d.open && !d.__wasOpen){ d.__wasOpen = true; fire(d, 'sheet:open'); } else if(!d.open) d.__wasOpen = false; })
      .observe(d, {attributes: true, attributeFilter: ['open']});
  }
  function watchAll(){ Array.prototype.forEach.call(document.querySelectorAll('dialog[data-sheet]'), watch); }

  function open(n, opts){
    var d = get(n);
    if(!d || typeof d.showModal !== 'function') return null;
    watch(d);
    var cur = current();
    if(cur && cur !== d) close(cur, {instant: true});
    if(!d.open){
      d.__wasOpen = true;
      if(nonmodal(d)){
        // a non-modal dialog would light-dismiss on any page click with closedby="any"; it closes from its buttons only
        if(d.hasAttribute('closedby')) d.setAttribute('data-sheet-closedby', d.getAttribute('closedby'));
        d.setAttribute('closedby', 'none');
        d.show();
      } else d.showModal();
      fire(d, 'sheet:open');
    }
    return d;
  }
  function close(n, opts){
    var d = n ? get(n) : current();
    if(!isOpen(d)) return;
    opts = opts || {};
    if(opts.instant || MQ_REDUCE.matches){ d.setAttribute('data-sheet-instant', ''); d.close(); setTimeout(function(){ d.removeAttribute('data-sheet-instant'); }, 30); return; }
    d.close();
  }

  /* data-sheet-page: the sheet's page twin, for tablets and desktops */
  function samePage(href){
    try{ var u = new URL(href, location.href); return u.origin === location.origin && u.pathname.replace(/\/$/, '') === location.pathname.replace(/\/$/, ''); }catch(e){ return false; }
  }
  function inlineTarget(){
    var all = document.querySelectorAll('[data-sheet-target], [data-quiz]');
    for(var i = 0; i < all.length; i++){ if(!all[i].closest('dialog')) return all[i]; }
    return null;
  }
  function toPage(d){
    var page = d.getAttribute('data-sheet-page');
    if(!page) return false;
    if(samePage(page)){
      var t = inlineTarget();
      if(!t) return false;
      t.scrollIntoView({ block: 'start', behavior: MQ_REDUCE.matches ? 'auto' : 'smooth' });
      /* the current step's first field (selector lists match in document order, so the visible step is asked first) */
      var step = t.querySelector('[data-quiz-step]:not([hidden])') || t, f = null;
      var cands = step.querySelectorAll('input, select, textarea');
      for(var j = 0; j < cands.length; j++){ if(cands[j].type !== 'hidden' && !cands[j].disabled && !cands[j].closest('[hidden]')){ f = cands[j]; break; } }
      f = f || t;
      if(f === t && !t.hasAttribute('tabindex')) t.setAttribute('tabindex', '-1');
      try{ f.focus({ preventScroll: true }); }catch(e){}
      return true;
    }
    if(!MQ_WIDE.matches) return false;
    location.href = page;
    return true;
  }

  /* swipe down to close (started on the grabber or the head, not on their buttons or links) */
  var drag = null;
  function resetDrag(d){
    if(drag && drag.d === d) drag = null;
  }
  document.addEventListener('pointerdown', function(e){
    if(!e.target.closest || (e.pointerType === 'mouse' && e.button !== 0)) return;
    var zone = e.target.closest('[data-sheet-grabber], [data-sheet-head]');
    var d = zone && zone.closest('dialog[data-sheet]');
    if(!d || !d.open || !isModal(d) || e.target.closest('button, a, input, select, textarea, label')) return;
    drag = { d: d, id: e.pointerId, y0: e.clientY, t0: e.timeStamp, dy: 0, h: d.offsetHeight };
    d.style.transition = 'none';
    try{ zone.setPointerCapture(e.pointerId); }catch(err){}
  });
  document.addEventListener('pointermove', function(e){
    if(!drag || e.pointerId !== drag.id) return;
    drag.dy = Math.max(0, e.clientY - drag.y0);        // downward only
    drag.d.style.transform = 'translateY(' + drag.dy + 'px)';
  });
  function dragEnd(e){
    if(!drag || e.pointerId !== drag.id) return;
    var g = drag, v = g.dy / Math.max(1, e.timeStamp - g.t0);   // px per ms
    drag = null;
    if(g.dy > Math.min(140, g.h * 0.3) || (v > 0.6 && g.dy > 24)){
      // carry on from where the finger left it: the stylesheet's closed transform finishes the slide
      g.d.style.transition = ''; g.d.style.transform = '';
      g.d.close();
    } else {
      g.d.style.transition = MQ_REDUCE.matches ? 'none' : 'transform 200ms cubic-bezier(.2,.8,.2,1)';
      g.d.style.transform = '';
      setTimeout(function(){ g.d.style.transition = ''; }, 220);
    }
  }
  document.addEventListener('pointerup', dragEnd);
  document.addEventListener('pointercancel', dragEnd);

  document.addEventListener('click', function(e){
    if(!e.target.closest) return;
    var t = e.target.closest('[data-sheet-open]:not([data-sheet-open=""])');
    if(t){ var td = get(t.getAttribute('data-sheet-open')); if(td){ e.preventDefault(); if(!toPage(td)) open(td); } return; }
    var c = e.target.closest('[data-sheet-close]');
    if(c){ var d = c.closest('dialog'); if(d && d.open){ e.preventDefault(); close(d); } return; }
    /* tap on the backdrop: a click whose target is the dialog itself, outside its box (closedby="any" fallback) */
    var dlg = e.target;
    if(dlg.tagName === 'DIALOG' && dlg.open && dlg.hasAttribute('data-sheet') && dlg.getAttribute('closedby') !== 'none'){
      var r = dlg.getBoundingClientRect();
      if(e.clientY < r.top || e.clientY > r.bottom || e.clientX < r.left || e.clientX > r.right) close(dlg);
    }
  });

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watchAll); else watchAll();

  window.CoreSheet = {
    version: '3.1.0',
    open: open, close: close, get: get,
    current: current,
    top: current
  };
})();

/* Mayes Core – Consent v2.1.0 – cookie consent + the Site Settings sheet.
   Uses the Sheet engine (window.CoreSheet). Pairs with the head snippet (Consent Mode v2 defaults),
   which must run BEFORE the Google tag. Categories: essential (always on), analytics, marketing.

   Markup (Webflow component "Sheet / Site Settings", built into the Page Shell in shell-sheets):
     [data-sheet="site-settings"]  the settings sheet (cog opens it). Sections: [data-settings-section] (privacy now, appearance later)
       [data-consent-switch="analytics|marketing|essential"]   role="switch" buttons
     [data-sheet="cookie-notice"]  first-visit notice
     [data-consent-action="accept-all|necessary|save|customize"]   an empty value is ignored, so a Webflow button component can
                                    bind it to a prop and leave it blank on ordinary buttons
   Opening: any [data-sheet-open="site-settings"] (the brand-bar cog) or CoreConsent.open().
   Deferred third-party scripts: <script type="text/plain" data-consent="analytics|marketing" src|inline> run once consent is given.
   Events: "core:consent" on document (detail = {analytics, marketing}).
   Model: opt-in by default (nothing on until the visitor accepts; the cookie notice opens on the first visit).
   <meta name="core-consent-mode" content="opt-out"> switches a site to opt-out: until the visitor saves a choice,
   analytics counts as on and marketing as off, the switches show that, and the cookie notice never opens.
   Nothing is saved until the visitor changes something in Cookie settings.
   NATIVE: Core ships no consent CSS. Style the switches, rows and buttons with Webflow classes; switches get .is-on
   when on and .is-disabled when locked (essential), so on/off and locked are Webflow combo classes. */
(function(){
  if(window.CoreConsent) return;
  var ACTION = '[data-consent-action]:not([data-consent-action=""])';
  var KEY = document.documentElement.getAttribute('data-consent-key') || 'core-consent-v1', CATS = ['analytics','marketing'];
  function sheet(){ return window.CoreSheet || null; }
  function optOut(){ var m = document.querySelector('meta[name="core-consent-mode"]'); return !!m && (m.getAttribute('content') || '').trim() === 'opt-out'; }
  /* the choice in effect: the saved one, else the opt-out default (analytics on, marketing off), else none */
  function effective(){ var s = read(); if(s) return s; return optOut() ? {analytics: true, marketing: false} : null; }
  function read(){ try{ return JSON.parse(localStorage.getItem(KEY)) || null; }catch(e){ return null; } }
  function write(s){ try{ localStorage.setItem(KEY, JSON.stringify(s)); }catch(e){} }
  function g(v){ return v ? 'granted' : 'denied'; }

  function apply(s){
    if(typeof window.gtag === 'function'){
      window.gtag('consent', 'update', { analytics_storage: g(s.analytics), ad_storage: g(s.marketing), ad_user_data: g(s.marketing), ad_personalization: g(s.marketing) });
    }
    document.querySelectorAll('script[type="text/plain"][data-consent]').forEach(function(old){
      if(!s[old.getAttribute('data-consent')] || old.hasAttribute('data-consent-ran')) return;
      old.setAttribute('data-consent-ran', '');
      var n = document.createElement('script');
      Array.prototype.forEach.call(old.attributes, function(a){ if(a.name !== 'type' && a.name.indexOf('data-consent') !== 0) n.setAttribute(a.name, a.value); });
      if(!old.src) n.text = old.text;
      old.parentNode.insertBefore(n, old.nextSibling);
    });
    try{ document.dispatchEvent(new CustomEvent('core:consent', {detail: {analytics: !!s.analytics, marketing: !!s.marketing}})); }catch(e){}
  }

  function sync(s){
    s = s || effective() || {};
    document.querySelectorAll('[data-consent-switch]').forEach(function(sw){
      var c = sw.getAttribute('data-consent-switch'), on = c === 'essential' ? true : !!s[c];
      sw.setAttribute('role', 'switch'); if(sw.tagName === 'BUTTON') sw.type = 'button'; else if(!sw.hasAttribute('tabindex')) sw.setAttribute('tabindex', '0');
      sw.setAttribute('aria-checked', on ? 'true' : 'false');
      sw.classList.toggle('is-on', on);
      if(c === 'essential'){ sw.setAttribute('aria-disabled', 'true'); sw.classList.add('is-disabled'); }
    });
  }
  function fromSwitches(){
    var s = {};
    CATS.forEach(function(c){ var sw = document.querySelector('[data-consent-switch="' + c + '"]'); s[c] = !!sw && sw.getAttribute('aria-checked') === 'true'; });
    return s;
  }
  function set(s){
    s = { analytics: !!s.analytics, marketing: !!s.marketing, v: 1, ts: new Date().toISOString() };
    write(s); sync(s); apply(s);
    if(sheet()) sheet().close();
    return s;
  }
  function open(){ sync(); if(sheet()) sheet().open('site-settings'); }

  document.addEventListener('click', function(e){
    if(!e.target.closest) return;
    var sw = e.target.closest('[data-consent-switch]');
    if(sw){
      e.preventDefault();
      if(sw.getAttribute('aria-disabled') === 'true') return;
      var nowOn = sw.getAttribute('aria-checked') !== 'true';
      sw.setAttribute('aria-checked', nowOn ? 'true' : 'false'); sw.classList.toggle('is-on', nowOn);
      return;
    }
    var b = e.target.closest(ACTION);
    if(!b) return;
    e.preventDefault();
    var a = b.getAttribute('data-consent-action');
    if(a === 'accept-all') set({analytics: true, marketing: true});
    else if(a === 'necessary') set({analytics: false, marketing: false});
    else if(a === 'save') set(fromSwitches());
    else if(a === 'customize'){ if(sheet()) sheet().close(null, {instant: true, noFocus: true}); setTimeout(open, 30); }
  });
  document.addEventListener('sheet:open', function(){ sync(); });
  /* Webflow renders these as div/link elements: make them real controls for keyboard and screen readers */
  function prepActions(){
    document.querySelectorAll(ACTION).forEach(function(b){
      if(b.tagName === 'BUTTON'){ b.type = 'button'; return; }
      b.setAttribute('role', 'button'); if(!b.hasAttribute('tabindex')) b.setAttribute('tabindex', '0'); b.removeAttribute('href');
    });
  }
  document.addEventListener('keydown', function(e){
    if((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('[data-consent-switch]:not(button),' + ACTION + ':not(button)')){ e.preventDefault(); e.target.click(); }
  });

  function init(){
    var s = read();
    prepActions(); sync(s);
    if(s) apply(s);
    else if(optOut()) apply(effective());
    else if(document.querySelector('[data-sheet="cookie-notice"]')){
      setTimeout(function(){ if(!read() && sheet() && !sheet().top()) sheet().open('cookie-notice'); }, 1200);
    }
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();

  window.CoreConsent = { version: '2.1.0', key: KEY, get: read, set: set, open: open, mode: function(){ return optOut() ? 'opt-out' : 'opt-in'; }, effective: effective };
})();

/* Mayes Core – Accessibility v3.0.0-dev.1 – a skip link, and button semantics for sheet triggers.
 *
 * SKIP LINK    – the first Tab on any page with a <main> lands on "Skip to main content". It is injected here, hidden until it
 *                has focus (core-base.css), so a Webflow page needs no extra element. Skip it with
 *                <meta name="core-skip-link" content="off">, change the words with <meta name="core-skip-link-text" content="...">,
 *                or place your own link with data-skip-link and Core adds none. <main> gets an id (main-content) if it has none.
 * SHEET TRIGGERS – a link with data-sheet-open (the bottom nav's Services and Quote tabs, a row in a sheet) opens a dialog, but a
 *                screen reader hears "link". Core gives it role="button" and aria-haspopup="dialog", and Space opens it like a button.
 *                The href stays, so the link still works without JavaScript.
 *
 * FOCUS RING   – lives in core-base.css (a two-tone ring that shows on light and dark backgrounds).
 */
(function(){
  'use strict';
  if(window.CoreA11y) return;

  function meta(name){ var m = document.querySelector('meta[name="' + name + '"]'); return m ? m.getAttribute('content') : null; }

  function skipLink(){
    if(meta('core-skip-link') === 'off' || document.querySelector('[data-skip-link],[data-core-skip]')) return;
    var main = document.querySelector('main, [role="main"]');
    if(!main) return;
    if(!main.id) main.id = 'main-content';
    if(!main.hasAttribute('tabindex')) main.setAttribute('tabindex', '-1');   /* lets the link move focus into <main> */
    var a = document.createElement('a');
    a.setAttribute('data-core-skip', '');
    a.href = '#' + main.id;
    a.textContent = meta('core-skip-link-text') || 'Skip to main content';
    document.body.insertBefore(a, document.body.firstChild);
  }

  function triggers(){
    document.querySelectorAll('[data-sheet-open]:not([data-sheet-open=""])').forEach(function(t){
      /* only when the named sheet is on the page; a link whose sheet is missing keeps its plain link meaning (it navigates) */
      var n = t.getAttribute('data-sheet-open'), esc = window.CSS && CSS.escape ? CSS.escape(n) : n.replace(/"/g, '\\"');
      if(!document.querySelector('[data-sheet="' + esc + '"]')) return;
      if(t.tagName !== 'BUTTON' && !t.hasAttribute('role')) t.setAttribute('role', 'button');
      if(!t.hasAttribute('aria-haspopup')) t.setAttribute('aria-haspopup', 'dialog');
    });
  }

  /* a link acts on Enter only; a button also acts on Space */
  /* Keyboard activation is handled by the consolidated controller below. */

  function init(){ skipLink(); triggers(); }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();

  window.CoreA11y = { version: '3.0.0-dev.1', refresh: triggers };
  var selector='a[role="button"][data-sheet-open]:not([data-sheet-open=""])';
  function eligible(el){
    return el && el.matches && el.matches(selector) &&
      el.getAttribute('aria-disabled') !== 'true' && el.getAttribute('aria-haspopup') === 'dialog' &&
      !el.matches('[data-consent-switch],[data-consent-action]');
  }
  var pressed=null;
  document.addEventListener('keydown',function(e){
    if(e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || !eligible(e.target))return;
    if(e.key===' ' || e.key==='Spacebar'){e.preventDefault();if(!e.repeat)pressed=e.target;}
    else if(e.key==='Enter' && !e.target.hasAttribute('href')){e.preventDefault();if(!e.repeat)e.target.click();}
  });
  document.addEventListener('keyup',function(e){
    if(e.key!==' ' && e.key!=='Spacebar')return;
    var target=pressed;pressed=null;
    if(!target || target!==e.target || !eligible(target) || e.defaultPrevented)return;
    e.preventDefault();target.click();
  });
  document.addEventListener('focusout',function(e){if(e.target===pressed)pressed=null;});
  window.addEventListener('blur',function(){pressed=null;});
})();

/* Mayes Core form controller v3.0.0-dev.2 */
(function(){
  'use strict';
  if(window.CoreForm) return;
  window.CoreForm = {version:'3.0.0-dev.2'};
(function(){
  const selector='input[data-core-input],textarea[data-core-input],select[data-core-input],input[data-core-choice]';
  const types=new Set(['text','email','tel','url','number','password','search','date','time']);
  const yes=v=>String(v).toLowerCase()==='true';
  const set=(el,key,value)=>{if(el.getAttribute(key)!==value)el.setAttribute(key,value)};
  const selectConfig=new WeakMap();
  function configureSelect(input,d,floating){
    const choices=d.coreChoices||'';
    const hint=d.corePlaceholder||'Choose an option';
    const initial=d.coreDefaultValue||'';
    const signature=JSON.stringify([choices,hint,initial]);
    const previous=selectConfig.get(input);
    if(previous&&previous.signature===signature)return;
    const current=input.value;
    const frag=document.createDocumentFragment();
    const prompt=new Option(hint,'',false,false);
    frag.appendChild(prompt);
    const seen=new Set(['']);
    for(const line of choices.split(/\r?\n/)){
      const raw=line.trim();if(!raw)continue;
      const separator=raw.indexOf('|');
      const label=(separator<0?raw:raw.slice(0,separator)).trim();
      const value=(separator<0?raw:raw.slice(separator+1)).trim();
      if(!label||!value||seen.has(value))continue;
      seen.add(value);frag.appendChild(new Option(label,value,false,false));
    }
    input.replaceChildren(frag);
    const defaultValue=seen.has(initial)?initial:'';
    for(const option of input.options)option.defaultSelected=option.value===defaultValue;
    input.value=previous&&previous.initial===initial&&seen.has(current)?current:defaultValue;
    selectConfig.set(input,{signature,initial});
  }
  const choiceConfig=new WeakMap();
  function configureChoice(input){
    const d=input.dataset;
    const name=String(d.coreFieldName||'').trim()||'Choice';
    set(input,'name',name);set(input,'data-name',name);set(input,'value',d.coreChoiceValue||'yes');
    input.required=yes(d.coreRequired);input.disabled=yes(d.coreDisabled);
    const checked=yes(d.coreChecked);
    if(choiceConfig.get(input)!==checked){input.defaultChecked=checked;input.checked=checked;choiceConfig.set(input,checked);}
    const wrapper=input.closest('.form-field');
    const helper=wrapper&&wrapper.querySelector('[data-core-input-helper]');
    if(helper&&input.id&&yes(d.coreShowHelper)){const id=input.id+'-help';set(helper,'id',id);set(input,'aria-describedby',id);}
    else input.removeAttribute('aria-describedby');
    if(String(d.coreState).toLowerCase()==='error')set(input,'aria-invalid','true');else input.removeAttribute('aria-invalid');
  }
  function configure(input){
    if(input.hasAttribute('data-core-choice')){configureChoice(input);return;}
    const d=input.dataset;
    const type=String(d.coreInputType||'text').trim().toLowerCase();
    const name=String(d.coreFieldName||'').trim()||'Field';
    if(input.tagName==='INPUT')set(input,'type',types.has(type)?type:'text');
    set(input,'name',name);
    set(input,'data-name',name);
    const wrapper=input.closest('.form-field');
    const floating=wrapper&&yes(wrapper.dataset.coreFloating)&&yes(wrapper.dataset.coreShowLabel);
    if(input.tagName==='SELECT')configureSelect(input,d,floating);else set(input,'placeholder',d.corePlaceholder||(floating?' ':''));
    set(input,'data-core-filled',String(Boolean(input.value)||['date','time'].includes(input.type)));
    input.required=yes(d.coreRequired);
    input.disabled=yes(d.coreDisabled);
    if(d.coreAutocomplete&&d.coreAutocomplete.trim())set(input,'autocomplete',d.coreAutocomplete.trim());else input.removeAttribute('autocomplete');
    const label=wrapper&&wrapper.querySelector('label.form-label');
    const helper=wrapper&&wrapper.querySelector('[data-core-input-helper]');
    if(label&&input.id)set(label,'for',input.id);
    if(helper&&input.id&&yes(d.coreShowHelper)){
      const id=input.id+'-help';
      set(helper,'id',id);set(input,'aria-describedby',id);
    }else input.removeAttribute('aria-describedby');
    if(String(d.coreState).toLowerCase()==='error')set(input,'aria-invalid','true');else input.removeAttribute('aria-invalid');
  }
  function scan(root){if(root.matches&&root.matches(selector))configure(root);if(root.querySelectorAll)root.querySelectorAll(selector).forEach(configure);}
  function start(){scan(document);document.addEventListener('input',e=>{if(e.target.matches(selector))configure(e.target)});document.addEventListener('change',e=>{if(e.target.matches(selector))configure(e.target)});document.addEventListener('reset',e=>{requestAnimationFrame(()=>scan(e.target));});new MutationObserver(records=>{for(const r of records){if(r.type==='attributes'){if(r.target.matches(selector))configure(r.target);else if(r.target.matches('.form-field'))scan(r.target);}else for(const n of r.addedNodes)if(n.nodeType===1)scan(n);}}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['id','data-core-placeholder','data-core-field-name','data-core-input-type','data-core-required','data-core-disabled','data-core-state','data-core-autocomplete','data-core-show-helper','data-core-floating','data-core-show-label','data-core-choices','data-core-default-value','data-core-choice-value','data-core-checked']});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
;
(()=>{
const selector='input[data-core-input],textarea[data-core-input],select[data-core-input],input[data-core-choice]';
const touched=new WeakSet();
let serial=0;
function validate(field){
if(!field.matches(selector)||!field.closest('form'))return;
const wrapper=field.closest('.form-field');if(!wrapper)return;
const invalid=!field.disabled&&field.willValidate&&!field.validity.valid;
const show=invalid&&(touched.has(field)||field.dataset.coreState==='error');
let error=wrapper.querySelector('[data-core-validation-message]');
if(show){
if(!error){error=document.createElement('div');error.className='form-help';error.dataset.coreValidationMessage='';error.id='core-validation-'+(++serial);error.setAttribute('aria-live','polite');wrapper.append(error);}
error.textContent=field.validationMessage;
field.setAttribute('aria-invalid','true');
const ids=new Set((field.getAttribute('aria-describedby')||'').split(/\s+/).filter(Boolean));ids.add(error.id);field.setAttribute('aria-describedby',[...ids].join(' '));
field.dataset.coreInvalid='true';
}else{
if(error){const ids=(field.getAttribute('aria-describedby')||'').split(/\s+/).filter(id=>id&&id!==error.id);if(ids.length)field.setAttribute('aria-describedby',ids.join(' '));else field.removeAttribute('aria-describedby');error.remove();}
delete field.dataset.coreInvalid;
if(field.dataset.coreState!=='error')field.removeAttribute('aria-invalid');
}
}
function update(field){validate(field);if(field.type==='radio'&&field.form){for(const other of field.form.elements)if(other!==field&&other.type==='radio'&&other.name===field.name&&other.matches(selector))validate(other);}}
document.addEventListener('focusout',e=>{if(e.target.matches(selector)){touched.add(e.target);update(e.target);}});
for(const name of ['input','change'])document.addEventListener(name,e=>{if(e.target.matches(selector))queueMicrotask(()=>update(e.target));});
document.addEventListener('invalid',e=>{if(e.target.matches(selector)){touched.add(e.target);update(e.target);}},true);
document.addEventListener('reset',e=>{const form=e.target;requestAnimationFrame(()=>{form.querySelectorAll(selector).forEach(f=>{touched.delete(f);validate(f);});});});
window.addEventListener('pageshow',()=>document.querySelectorAll(selector).forEach(f=>{if(f.matches('[data-core-input]'))f.dataset.coreFilled=String(Boolean(f.value)||['date','time'].includes(f.type));}));
})();
;
(()=>{
/* Error summary (opt-in): a [data-core-error-summary] element inside a form lists every problem after a failed send, with links to each field. */
const selector='input[data-core-input],textarea[data-core-input],select[data-core-input],input[data-core-choice]';
const pending=new WeakSet();
let serial=0;
const summaryOf=form=>form&&form.querySelector('[data-core-error-summary]');
function labelFor(field){
const wrapper=field.closest('.form-field');
const own=wrapper&&wrapper.querySelector('label.form-label,.form-choice-label');
const group=field.type==='radio'&&field.closest('fieldset,.form-field.is-group');
const legend=group&&group.querySelector('legend,.form-label');
const text=((legend||own)&&(legend||own).textContent||'').trim();
return text||field.getAttribute('data-name')||field.name||'This field';
}
function render(form,focus){
const summary=summaryOf(form);if(!summary)return;
const seen=new Set();const items=[];
for(const field of form.querySelectorAll(selector)){
if(field.disabled||!field.willValidate||field.validity.valid)continue;
const key=field.type==='radio'?'radio:'+field.name:field;
if(seen.has(key))continue;seen.add(key);
if(!field.id)field.id='core-field-'+(++serial);
items.push({field,text:labelFor(field)+': '+field.validationMessage});
}
if(!items.length){summary.hidden=true;summary.replaceChildren();delete summary.dataset.coreErrorSummaryOpen;return;}
const title=document.createElement('p');title.className='form-error-summary-title';title.id=summary.id?summary.id+'-title':'core-error-summary-'+(++serial);
title.textContent=summary.dataset.coreErrorSummaryTitle||'Please fix '+(items.length===1?'this':'these')+' before sending';
const list=document.createElement('ul');list.className='form-error-summary-list';
for(const item of items){const li=document.createElement('li');const a=document.createElement('a');a.href='#'+item.field.id;a.textContent=item.text;a.dataset.coreErrorLink=item.field.id;li.append(a);list.append(li);}
summary.replaceChildren(title,list);
summary.setAttribute('aria-labelledby',title.id);summary.tabIndex=-1;summary.hidden=false;summary.dataset.coreErrorSummaryOpen='true';
if(focus){summary.focus({preventScroll:true});summary.scrollIntoView({block:'nearest'});}
}
document.addEventListener('invalid',e=>{
const field=e.target;if(!field.matches||!field.matches(selector))return;
const form=field.form;if(!summaryOf(form))return;
e.preventDefault();
if(pending.has(form))return;pending.add(form);
setTimeout(()=>{pending.delete(form);render(form,true);},0);
},true);
for(const name of ['input','change'])document.addEventListener(name,e=>{const t=e.target;if(!t.matches||!t.matches(selector)||!t.form)return;const s=summaryOf(t.form);if(s&&s.dataset.coreErrorSummaryOpen)queueMicrotask(()=>render(t.form,false));});
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[data-core-error-link]');if(!a)return;const field=document.getElementById(a.dataset.coreErrorLink);if(!field)return;e.preventDefault();field.focus();field.scrollIntoView({block:'center'});});
document.addEventListener('reset',e=>{const s=summaryOf(e.target);if(s){s.hidden=true;s.replaceChildren();delete s.dataset.coreErrorSummaryOpen;}});
const hideEmpty=()=>document.querySelectorAll('[data-core-error-summary]:not([data-core-error-summary-open])').forEach(s=>{s.hidden=true;});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',hideEmpty,{once:true});else hideEmpty();
})();
;
(()=>{
/* Select all (three-state): a checkbox with data-core-select-all="true" controls the other checkboxes in its group and shows a mixed state when only some are ticked. */
const master='input[type="checkbox"][data-core-select-all="true" i]';
const groupOf=box=>box.closest('[data-core-choice-group],fieldset,.form-field.is-group');
const children=box=>{const g=groupOf(box);return g?[...g.querySelectorAll('input[type="checkbox"]')].filter(c=>c!==box&&!c.matches(master)&&!c.disabled):[];};
function sync(box){
const kids=children(box);if(!kids.length){box.indeterminate=false;return;}
const on=kids.filter(c=>c.checked).length;
box.checked=on===kids.length;box.indeterminate=on>0&&on<kids.length;
box.dataset.coreSelectState=box.indeterminate?'mixed':box.checked?'all':'none';
}
document.addEventListener('change',e=>{
const t=e.target;if(!t.matches||!t.matches('input[type="checkbox"]'))return;
if(t.matches(master)){for(const c of children(t)){if(c.checked!==t.checked){c.checked=t.checked;c.dispatchEvent(new Event('change',{bubbles:true}));}}sync(t);return;}
const g=groupOf(t);if(!g)return;g.querySelectorAll(master).forEach(sync);
});
document.addEventListener('reset',e=>{const form=e.target;requestAnimationFrame(()=>form.querySelectorAll(master).forEach(sync));});
const start=()=>document.querySelectorAll(master).forEach(sync);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
window.addEventListener('pageshow',start);
})();

})();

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
