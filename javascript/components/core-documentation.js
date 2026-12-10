/* Mayes Core reference-only behavior v3.0.0-dev.1 */
(function(){
  'use strict';
  if(window.CoreDocumentation) return;
  window.CoreDocumentation = {version:'3.0.0-dev.1'};
(()=> {
function run(){
const roots=document.querySelectorAll('[data-core-contrast-audit]');if(!roots.length)return;
const scopes=Array.from(document.querySelectorAll('[data-core-audit-scope]'));if(scopes.length!==3)return;
const canvas=document.createElement('canvas');canvas.width=canvas.height=1;const ctx=canvas.getContext('2d',{willReadFrequently:true});if(!ctx)return;
const token=(root,name)=>getComputedStyle(root).getPropertyValue('--_theme---'+name).trim();
function rgba(root,name){const raw=token(root,name);if(!raw)return null;const probe=document.createElement('span');probe.style.cssText='position:absolute;visibility:hidden;pointer-events:none';probe.style.color='var(--_theme---'+name+')';root.append(probe);const computed=getComputedStyle(probe).color;probe.remove();if(!CSS.supports('color',computed))return null;ctx.clearRect(0,0,1,1);ctx.fillStyle='#000';ctx.fillStyle=computed;ctx.fillRect(0,0,1,1);const p=ctx.getImageData(0,0,1,1).data;return [p[0],p[1],p[2],p[3]/255];}
function over(f,b){const a=f[3]+b[3]*(1-f[3]);return a?[0,1,2].map(i=>(f[i]*f[3]+b[i]*b[3]*(1-f[3]))/a).concat(a):[0,0,0,0];}
function lum(c){return [0,1,2].reduce((s,i)=>{const x=c[i]/255;return s+[.2126,.7152,.0722][i]*(x<=.04045?x/12.92:((x+.055)/1.055)**2.4)},0);}
const pairs=[['Default text / Page','text--default','background--page'],['Subtle text / Page','text--subtle','background--page'],['Muted text / Page','text--muted','background--page'],['Brand text / Page','text--brand','background--page'],['Default text / Surface','text--default','background--surface'],['Text on dark','text--on-dark','background--dark'],['Text on brand','text--on-brand','background--brand']];
for(const kind of ['primary','secondary','accent']){
 const prefix='action--'+kind+'--';
 for(const state of ['default','hover','active'])pairs.push([kind+' filled / '+state,prefix+'filled--'+state+'-foreground',prefix+'filled--'+state+'-background']);
 for(const state of ['default','hover'])pairs.push([kind+' tinted / '+state,prefix+'tinted--foreground',prefix+'tinted--'+state+'-background']);
 pairs.push([kind+' outline / default',prefix+'outline--foreground','background--page'],[kind+' outline / hover',prefix+'outline--foreground',prefix+'outline--hover-background']);
 for(const state of ['default','hover','active'])pairs.push([kind+' text / '+state,prefix+'text--'+(state==='default'?'foreground':state+'-foreground'),'background--page']);
}
for(const kind of ['success','warning','error','information'])pairs.push([kind+' feedback','feedback--'+kind+'-text','feedback--'+kind+'-background']);
for(const bg of ['page','surface','dark'])pairs.push(['Focus ring / '+bg,'focus--ring','background--'+bg,3]);
const glass=[];for(const strength of ['glass','glass-strong'])for(const base of ['page','dark','brand'])glass.push([strength+' / '+base,'text--on-glass','background--'+strength,4.5,'background--'+base]);
function el(tag,txt){const n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;return n;}
for(const root of roots){const results=el('div');results.className='core-audit-results';root.append(results);const controls=el('label','Theme mode: ');const select=el('select');select.setAttribute('aria-label','Theme mode');for(const [value,label] of [['base','Base'],['image','On Image'],['dark','Dark']]){const option=el('option',label);option.value=value;select.append(option);}controls.append(select);root.insertBefore(controls,results);
function render(){results.replaceChildren();const scope=scopes.find(s=>s.dataset.coreAuditScope===select.value);const rows=root.dataset.coreContrastAudit==='glass'?glass:pairs;const table=el('table');table.className='core-contrast-table';const head=el('thead');const hr=el('tr');for(const label of ['Token combination','Preview','Ratio','AA result']){const th=el('th',label);th.scope='col';hr.append(th);}head.append(hr);table.append(head);const body=el('tbody');let passed=0,failed=0,unresolved=0;
for(const [name,fg,bg,min=4.5,base='background--page'] of rows){const tr=el('tr');const title=el('th',name);title.scope='row';tr.append(title);const preview=el('td');const sample=el('span',min===3?'Ring':'Aa');sample.className='core-contrast-sample';preview.append(sample);tr.append(preview);let f=rgba(scope,fg),b=rgba(scope,bg),under=rgba(scope,base);
if(f&&b&&under&&under[3]===1){b=over(b,under);f=over(f,b);const l1=lum(f),l2=lum(b),ratio=(Math.max(l1,l2)+.05)/(Math.min(l1,l2)+.05);const pass=ratio>=min;pass?passed++:failed++;sample.style.backgroundColor='rgb('+b.slice(0,3).join(',')+')';sample.style.color='rgb('+f.slice(0,3).join(',')+')';tr.append(el('td',ratio.toFixed(2)+':1'));tr.append(el('td',(pass?'Pass':'Fail')+' / '+min+':1'));}
else {unresolved++;sample.textContent='—';tr.append(el('td','Unavailable'),el('td','Check token'));}body.append(tr);}
table.append(body);results.append(el('p',passed+' pass · '+failed+' fail · '+unresolved+' unresolved'),table);
}select.addEventListener('change',render);render();
}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run,{once:true});else run();
})();
;
(()=>{const selector='[data-core-test-form] form,form[data-core-test-form]';document.addEventListener('submit',e=>{if(!e.target.matches(selector))return;e.preventDefault();e.stopImmediatePropagation();},true);function init(){document.querySelectorAll(selector).forEach(form=>{form.setAttribute('autocomplete','off');form.setAttribute('action','#');const button=document.createElement('button');button.type='button';button.textContent='Test validation';button.addEventListener('click',()=>form.reportValidity());const reset=document.createElement('button');reset.type='button';reset.textContent='Reset test';reset.addEventListener('click',()=>form.reset());const row=document.createElement('div');row.append(button,reset);form.append(row);});}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();})();

})();
