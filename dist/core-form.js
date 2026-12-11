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
