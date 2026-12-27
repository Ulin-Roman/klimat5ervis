(()=>{'use strict';
function init(){
 const f=document.getElementById('catalog-filter-form');if(!f||f.dataset.ksSmartPrice)return;const a=f.querySelector('input[name=min]'),b=f.querySelector('input[name=max]'),range=a?.closest('.range');if(!a||!b||!range)return;const action=new URL(f.action,location.href);if(action.origin!==location.origin)return;f.dataset.ksSmartPrice='1';
 const submit=f.querySelector('button[type=submit],input[type=submit],.btn');const stat=document.createElement('div');stat.className='ks-filter-preview';stat.setAttribute('role','status');stat.setAttribute('aria-live','polite');(submit||range).before(stat);
 const fmt=new Intl.NumberFormat('ru-RU'),countSel='.toolbar > span:first-child > strong';const raw=v=>String(v??'').replace(/[^0-9]/g,'');const grouped=v=>raw(v).replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0');const toNum=e=>raw(e.value)===''?null:Number(raw(e.value));
 function formatInput(e,caret=false){const old=e.value;const at=caret?raw(old.slice(0,e.selectionStart??old.length)).length:0;const next=grouped(old);if(next===old)return;e.value=next;if(caret){let pos=0,n=0;while(pos<next.length&&n<at){if(/\d/.test(next[pos]))n++;pos++;}e.setSelectionRange(pos,pos);}}
 for(const el of [a,b]){el.type='text';el.inputMode='numeric';el.autocomplete='off';el.spellcheck=false;formatInput(el);}
/* Compact price fields: preserve the current labels, values and filter events. */
const clearPriceButtons=[];
const compactLabels=[a,b].map(el=>el.parentElement);
if(compactLabels.every((label,i)=>label?.matches('label')&&label.parentElement===range&&label.querySelector(':scope > small'))){
  range.classList.add('ks-price-compact');
  const style=document.createElement('style');style.id='ks-price-compact-20261205';style.textContent=`
#catalog-filter-form .range.ks-price-compact{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin-inline:-6px}
#catalog-filter-form .ks-price-compact-slot{box-sizing:border-box;display:flex;align-items:center;min-width:0;min-height:42px;background:#fff;border:1px solid #dbe3e9;border-radius:12px;transition:border-color .15s,box-shadow .15s}
#catalog-filter-form .ks-price-compact-slot:focus-within{border-color:#2077d9;box-shadow:0 0 0 2px rgba(32,119,217,.12)}
#catalog-filter-form .ks-price-compact-label{display:flex;align-items:baseline!important;justify-content:flex-start;gap:5px;flex:1 1 0;min-width:0;margin:0;padding:0 0 0 10px;text-align:left}
#catalog-filter-form .ks-price-compact-slot.is-long-price .ks-price-bound-clear{margin-right:0}
#catalog-filter-form .ks-price-compact-label small{display:inline-block;flex:none;margin:0;padding:0;font-size:11px;line-height:1.2!important;font-family:inherit!important;font-weight:400;color:#74818b;white-space:nowrap;text-align:left;transform:none!important}
#catalog-filter-form .ks-price-compact-label input{box-sizing:border-box;display:block;flex:1 1 0;min-width:0;width:100%;height:40px;min-height:0;margin:0;padding:0!important;border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;outline:none!important;font-size:13px!important;font-weight:400;line-height:1.2;text-align:left!important;color:#22313a;font-variant-numeric:tabular-nums}
#catalog-filter-form .ks-price-compact-label input::placeholder{color:#5e6972;opacity:1}
#catalog-filter-form .ks-price-bound-clear{display:grid;place-items:center;flex:0 0 18px;width:18px;min-width:0;height:38px;margin:0 2px 0 0;padding:0;border:0;border-radius:5px;background:transparent;box-shadow:none;color:#89949b;font:400 17px/1 Arial,Helvetica,sans-serif;cursor:pointer}
#catalog-filter-form .ks-price-bound-clear[hidden]{display:none}
#catalog-filter-form .ks-price-bound-clear:hover,#catalog-filter-form .ks-price-bound-clear:focus-visible{color:#25323a}
#catalog-filter-form .ks-price-bound-clear:focus-visible{outline:2px solid #2077d9;outline-offset:-2px}
@media(max-width:760px){#catalog-filter-form .ks-price-compact-slot{min-height:42px}#catalog-filter-form .ks-price-compact-label input{font-size:14px!important;height:40px}#catalog-filter-form .ks-price-bound-clear{flex-basis:23px;width:23px;height:36px}#catalog-filter-form .range.ks-price-compact{margin-inline:0}#catalog-filter-form .ks-price-compact-label{padding-left:10px}}
`;document.head.append(style);
  [a,b].forEach((el,i)=>{
    const label=compactLabels[i],prefix=label.querySelector(':scope > small');
    const slot=document.createElement('div');slot.className='ks-price-compact-slot';label.before(slot);slot.append(label);label.classList.add('ks-price-compact-label');
    prefix.textContent=i===0?'от':'до';prefix.setAttribute('aria-hidden','true');
    // Keep this price-only surface white despite the global important input background.
    el.style.setProperty('background','transparent','important');
    const clear=document.createElement('button');clear.type='button';clear.className='ks-price-bound-clear';clear.textContent='×';clear.setAttribute('aria-label',i===0?'Очистить минимальную цену':'Очистить максимальную цену');clear.title=clear.getAttribute('aria-label');clear.hidden=!raw(el.value);slot.append(clear);
    clear.addEventListener('click',()=>{el.value='';sync();count(range.closest('.field')||range);el.focus();});
    clearPriceButtons.push([el,clear]);
  });
}

 f.addEventListener('formdata',e=>{for(const el of [a,b]){const v=raw(el.value);if(v)e.formData.set(el.name,v);else e.formData.delete(el.name);}});
 const popup=document.createElement('div');popup.className='ks-filter-float';popup.hidden=true;popup.setAttribute('role','group');popup.setAttribute('aria-label','Результаты подбора');const popupText=document.createElement('div');popupText.className='ks-filter-float-text';const showBtn=document.createElement('button');showBtn.type='button';showBtn.className='ks-filter-float-button';showBtn.textContent='Показать';popup.append(popupText,showBtn);document.body.append(popup);
 let anchor=null;function position(){if(popup.hidden||!anchor?.isConnected)return;const r=anchor.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight){popup.hidden=true;return;}const w=popup.offsetWidth,h=popup.offsetHeight,margin=10;const side=innerWidth-r.right>=w+16&&innerWidth>760?'right':'below';popup.dataset.side=side;const left=side==='right'?r.right+13:Math.max(margin,Math.min(r.left,innerWidth-w-margin));let top=side==='right'?r.top+(r.height-h)/2:r.bottom+9;if(side==='below'&&top+h>innerHeight-margin)top=r.top-h-9;popup.style.left=Math.round(Math.max(margin,Math.min(left,innerWidth-w-margin)))+'px';popup.style.top=Math.round(Math.max(margin,Math.min(top,innerHeight-h-margin)))+'px';}
 function open(from){anchor=from||range.closest('.field')||range;popup.hidden=false;position();}function hide(){popup.hidden=true;}window.addEventListener('scroll',position,{passive:true});window.addEventListener('resize',position,{passive:true});document.addEventListener('pointerdown',e=>{if(!popup.hidden&&!popup.contains(e.target)&&!f.contains(e.target))hide();});document.addEventListener('keydown',e=>{if(e.key==='Escape')hide();});showBtn.addEventListener('click',()=>{if(showBtn.disabled)return;hide();if(f.requestSubmit)f.requestSubmit(submit?.type==='submit'?submit:undefined);else submit?.click();});
 const parseCount=v=>{const s=String(v||'').trim().replace(/[\s\u00a0\u202f]/g,'');return /^\d+$/.test(s)?Number(s):null;};const initial=parseCount(document.querySelector(countSel)?.textContent);function message(text,disabled=false){stat.textContent=text;popupText.textContent=text;showBtn.disabled=disabled;position();}function show(n){message(n===null?'':'Подобрано товаров: '+fmt.format(n));}show(initial);
function ksCreateInstantFilterCounter(element, actualUrl, actualCount) {
  const disabled=()=>null;
  if (!element || !Number.isSafeInteger(actualCount) || actualCount<0) return disabled;
  let payload;try{payload=JSON.parse(element.textContent);}catch(_){return disabled;}
  if(!payload||payload.v!==1||typeof payload.q!=='string'||!Array.isArray(payload.rows)||payload.rows.length>10000)return disabled;
  const data=[];
  for(const row of payload.rows){
    if(!Array.isArray(row)||row.length!==5||!(row[0]===null||typeof row[0]==='number'&&Number.isFinite(row[0])&&row[0]>=0)||!(typeof row[1]==='number'||typeof row[1]==='string')||![row[2],row[3],row[4]].every(x=>Array.isArray(x)&&x.every(v=>typeof v==='number'&&Number.isFinite(v)||typeof v==='string')))return disabled;
    data.push([row[0],String(row[1]),new Set(row[2].map(String)),new Set(row[3].map(String)),new Set(row[4].map(String))]);
  }
  const origin=location.origin,actual=new URL(actualUrl,origin),basePath=actual.pathname.replace(/\/$/,'');
  function countFor(url){
    let target;try{target=new URL(url,origin);}catch(_){return null;}
    if(target.origin!==origin||target.pathname.replace(/\/$/,'')!==basePath)return null;
    const p=target.searchParams;
    if(['q','min','max','brand','inverter','capacity','wifi'].some(k=>p.getAll(k).length>1))return null;
    if((p.get('q')||'').trim()!==payload.q)return null;
    const get=k=>(p.get(k)||'').trim();
    const bound=k=>{const raw=get(k);if(!raw)return {valid:true,value:null};if(!/^\d+$/.test(raw))return {valid:false};const value=Math.min(100000000,Number(raw));return Number.isSafeInteger(value)?{valid:true,value:value===0?null:value}:{valid:false};};
    const min=bound('min'),max=bound('max');if(!min.valid||!max.valid)return null;
    const brand=get('brand'),inv=get('inverter'),cap=get('capacity'),wifi=get('wifi');let count=0;
    for(const row of data){
      if(min.value!==null&&(row[0]===null||row[0]<min.value))continue;
      if(max.value!==null&&(row[0]===null||row[0]>max.value))continue;
      if(brand&&row[1]!==brand)continue;if(inv&&!row[2].has(inv))continue;if(cap&&!row[3].has(cap))continue;if(wifi&&!row[4].has(wifi))continue;count++;
    }
    return count;
  }
  return countFor(actual.href)===actualCount?countFor:disabled;
}
function initialCountUrl(){
  const url = new URL(location.href);
  if(url.pathname !== action.pathname && f.elements.brand?.value){
    url.pathname = action.pathname;
    url.searchParams.set('brand', f.elements.brand.value);
  }
  return url.href;
}
let localCount=ksCreateInstantFilterCounter(document.getElementById('ks-filter-count-data'),initialCountUrl(),initial);

 const allowed=new Set(['q','min','max','brand','inverter','capacity','wifi','sort']);let timer,ctrl,serial=0,last=null;let priceWasApplied=Boolean(raw(a.value)||raw(b.value));
 const heading=range.closest('.field')?.querySelector(':scope > span');
 const resetPrice=document.createElement('button');resetPrice.type='button';resetPrice.className='ks-price-reset';resetPrice.textContent='Сбросить';resetPrice.setAttribute('aria-label','Сбросить фильтр по цене');
 if(heading){heading.classList.add('ks-price-heading');heading.append(resetPrice);}
 function refreshReset(){resetPrice.hidden=!(priceWasApplied||raw(a.value)||raw(b.value));for(const[el,clear]of clearPriceButtons){clear.hidden=!raw(el.value);clear.parentElement.classList.toggle('is-long-price',raw(el.value).length>=7);}}refreshReset();
 resetPrice.addEventListener('click',()=>{a.value='';b.value='';sync();hide();refreshReset();if(listingReady||priceWasApplied){if(f.requestSubmit)f.requestSubmit(submit?.type==='submit'?submit:undefined);else if(submit)submit.click();else f.submit();}else{a.focus();count();}});
 function count(from){if(hydrating)return;if(from&&listingReady&&listing.hasAttribute('aria-busy')){navigationCtrl?.abort();navigationSerial++;listing.removeAttribute('aria-busy');}refreshReset();if(from)open(from);clearTimeout(timer);ctrl?.abort();const token=++serial;const lo=toNum(a),hi=toNum(b);if(lo!==null&&hi!==null&&lo>hi){message('Минимальная цена выше максимальной',true);return;}const url=new URL(action.href);url.search='';for(const[k,v]of new FormData(f)){if(!allowed.has(k)||typeof v!=='string')continue;const value=k==='min'||k==='max'?raw(v):v.trim();if(value!=='')url.searchParams.set(k,value);}const key=url.href;if(last?.key===key){show(last.n);return;}const exact=localCount(key);if(exact!==null){last={key,n:exact};show(exact);return;}message('');timer=setTimeout(async()=>{if(token!==serial)return;ctrl=new AbortController();try{const r=await fetch(url,{credentials:'same-origin',signal:ctrl.signal,headers:{Accept:'text/html'},cache:'no-store'});if(!r.ok)throw Error('count');const doc=new DOMParser().parseFromString(await r.text(),'text/html');const n=parseCount(doc.querySelector(countSel)?.textContent);if(token!==serial)return;if(n===null)throw Error('count');last={key,n};show(n);}catch(e){if(e.name!=='AbortError'&&token===serial)message('Количество будет видно после подбора');}},0);}
 let sync=()=>{};function edit(e){if(hydrating)return;const t=e.target;if(!allowed.has(t.name)||t.name==='sort')return;if(t===a||t===b){formatInput(t,e.type==='input'&&document.activeElement===t);sync();}count(t.closest('.field')||range.closest('.field')||range);}
 // Keep the filter controls, toolbar, and grid nodes alive while applying a server GET.
const listing=document.querySelector('#main .layout > section[aria-label="Результаты подбора"]');
const listingGrid=listing?.querySelector(':scope > #ks-catalog-products');
const listingToolbar=listing?.querySelector(':scope > .toolbar');
const listingActive=listing?.querySelector(':scope > .active-filters');
const stableCount=listingToolbar?.querySelector(':scope > span:first-child > strong');
const stablePageSize=listingToolbar?.querySelector(':scope > span:nth-child(2)');
const listingReady=false&&!!(listing&&listingGrid&&listingToolbar&&listingActive&&stableCount&&stablePageSize&&window.history?.pushState);
const canonicalPath=path=>path.replace(/\/$/,'');
const sameListing=url=>url.origin===location.origin&&canonicalPath(url.pathname)===canonicalPath(action.pathname);
let navigationSerial=0,navigationCtrl=null,hydrating=false;
let currentAppliedUrl=location.href;
function searchUrl(){
  const url=new URL(action.href);url.search='';
  for(const[k,v]of new FormData(f)){
    if(!allowed.has(k)||typeof v!=='string')continue;
    const value=k==='min'||k==='max'?raw(v):v.trim();
    if(value!=='')url.searchParams.set(k,value);
  }
  return url;
}
function importedContent(node){
  const frag=document.createDocumentFragment();
  for(const child of node.childNodes){
    if(child.nodeType===1&&child.tagName==='SCRIPT')continue;
    const copy=document.importNode(child,true);
    if(copy.nodeType===1)copy.querySelectorAll('script').forEach(script=>script.remove());
    frag.append(copy);
  }
  return frag;
}
function sourceState(doc){
  const nextListing=doc.querySelector('#main .layout > section[aria-label="Результаты подбора"]');
  const nextForm=doc.getElementById('catalog-filter-form');
  const nextGrid=nextListing?.querySelector(':scope > #ks-catalog-products,:scope > .grid');
  const nextToolbar=nextListing?.querySelector(':scope > .toolbar');
  const nextActive=nextListing?.querySelector(':scope > .active-filters');
  const nextCount=parseCount(nextToolbar?.querySelector(':scope > span:first-child > strong')?.textContent);
  const nextPageSize=nextToolbar?.querySelector(':scope > span:nth-child(2)');
  if(!nextForm||!nextGrid||!nextToolbar||!nextActive||nextCount===null||!nextPageSize)return null;
  if(!nextGrid.querySelector(':scope > article.product')&&!nextGrid.querySelector(':scope > .empty'))return null;
  const values=new Map();
  for(const el of nextForm.elements)if(allowed.has(el.name)&&typeof el.value==='string')values.set(el.name,el);
  // Different catalog sections intentionally expose different optional facets.
  // Validate the shared fields and the actual mounted form, not a fixed climate-only schema.
  const mountedNames=new Set(Array.from(f.elements).filter(el=>allowed.has(el.name)&&typeof el.value==='string').map(el=>el.name));
  if(!['q','min','max','sort'].every(k=>values.has(k)&&mountedNames.has(k)))return null;
  if(Array.from(mountedNames).some(k=>!values.has(k))||Array.from(values.keys()).some(k=>!mountedNames.has(k)))return null;
  const pager=nextListing.querySelector(':scope > nav.pagination[aria-label="Страницы каталога"]');
  return{nextGrid,nextActive,nextCount,nextPageSize,values,pager,countData:doc.getElementById('ks-filter-count-data')};
}
function hydrateFilters(values){
  hydrating=true;
  try{
    for(const el of Array.from(f.elements)){
      const incoming=values.get(el.name);
      if(!incoming)continue;
      if(el.tagName==='SELECT'){
        const signature=select=>Array.from(select.options,opt=>[opt.value,opt.textContent,opt.disabled]).map(x=>JSON.stringify(x)).join('|');
        if(signature(el)!==signature(incoming))el.replaceChildren(...Array.from(incoming.children,node=>document.importNode(node,true)));
        el.value=incoming.value;
        el.dispatchEvent(new Event('change',{bubbles:true}));
      }else if(el.name==='min'||el.name==='max')el.value=grouped(incoming.value);
      else el.value=incoming.value;
    }
    priceWasApplied=Boolean(raw(a.value)||raw(b.value));sync();refreshReset();const search=document.querySelector('#main .catalog-search input[name=q]');if(search)search.value=values.get('q')?.value||'';
  }finally{hydrating=false;}
}
function scrollToResults(){
  requestAnimationFrame(()=>{
    const header=document.querySelector('.ks-shell-header');
    const headerHeight=header?.getBoundingClientRect().height||0;
    const offset=Math.max(0,headerHeight)+12;
    const y=Math.max(0,window.scrollY+listing.getBoundingClientRect().top-offset);
    window.scrollTo({top:y,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  });
}
// After a filter or history change, mirror the server response for the current URL.
// A load-more click leaves the address unchanged and must not switch metadata.
function applyCatalogHead(doc){
  if(doc.title) document.title=doc.title;
  // Bring the title, price examples and list markup across with the same AJAX result.
  for(const selector of ['#main > .catalog-intro','#ksf-catalog-more']){
    const live=document.querySelector(selector), incoming=doc.querySelector(selector);
    if(live && incoming){
      const clone=document.importNode(incoming,true);
      clone.querySelectorAll('script').forEach(el=>el.remove());
      live.replaceWith(clone);
    }else if(live && selector==='#ksf-catalog-more')live.replaceChildren();
  }
  document.getElementById('ksf-page')?.remove();
  const next=doc.head.querySelector('script#ksf-page[type="application/ld+json"]');
  if(next){
    const tag=document.createElement('script');
    tag.type='application/ld+json';tag.id='ksf-page';tag.textContent=next.textContent;document.head.append(tag);
  }
  for(const name of ['robots','description','og:title','og:description','og:url','og:image','og:type','og:site_name','og:locale']){
    const kind=name.startsWith('og:')?'property':'name';
    const selector='meta['+kind+'="'+name+'"]';
    const incoming=doc.head.querySelector(selector);
    const current=document.head.querySelector(selector);
    if(!incoming){if(current)current.remove();continue;}
    const tag=current||document.createElement('meta');
    tag.setAttribute(kind,name);
    tag.content=incoming.content;
    if(!current)document.head.append(tag);
  }
  for(const rel of ['canonical','prev','next']){
    const selector='link[rel="'+rel+'"]';
    const source=doc.head.querySelector(selector)?.getAttribute('href');
    const current=document.head.querySelector(selector);
    if(!source){if(current)current.remove();continue;}
    const nextURL=new URL(source,location.href);
    if(nextURL.origin!==location.origin)continue;
    const tag=current||document.createElement('link');
    tag.rel=rel;tag.href=nextURL.href;
    if(!current)document.head.append(tag);
  }
}
async function navigateListing(url,mode='push'){
  if(!listingReady||!sameListing(url)){if(mode==='pop')location.replace(url.href);else location.assign(url.href);return;}
  const token=++navigationSerial;navigationCtrl?.abort();navigationCtrl=new AbortController();
  clearTimeout(timer);ctrl?.abort();serial++;hide();
  listing.setAttribute('aria-busy','true');
  try{
    const response=await fetch(url.href,{credentials:'same-origin',signal:navigationCtrl.signal,headers:{Accept:'text/html'},cache:'no-store'});
    if(!response.ok)throw Error('listing response');
    const resolved=new URL(response.url||url.href,location.href);
    if(!sameListing(resolved))throw Error('listing redirect');
    const doc=new DOMParser().parseFromString(await response.text(),'text/html');
    if(token!==navigationSerial)return;
    const next=sourceState(doc);if(!next)throw Error('listing markup');
    const content=importedContent(next.nextGrid),chips=importedContent(next.nextActive);
    const pager=next.pager?document.importNode(next.pager,true):null;
    if(pager)pager.querySelectorAll('script').forEach(script=>script.remove());
    // Validate and build everything before changing the live catalog.
    if(mode!=='pop'&&resolved.href!==location.href){
      const state=(history.state&&typeof history.state==='object')?{...history.state}:{};
      history.pushState({...state,ksCatalogAjax:true},'',resolved.href);
    }
    currentAppliedUrl=location.href;
    hydrateFilters(next.values);
    applyCatalogHead(doc);
    listingActive.replaceChildren(chips);
    stableCount.textContent=String(next.nextCount);
    stablePageSize.textContent=next.nextPageSize.textContent;
    listingGrid.replaceChildren(content);
    // Recreate only the paging state; other card/view controls retain their original nodes.
    listing.querySelectorAll(':scope > .ks-catalog-paging,:scope > nav.pagination').forEach(el=>el.remove());
    if(pager)listingGrid.after(pager);
    document.dispatchEvent(new CustomEvent('ks:catalog:replace',{detail:{root:listingGrid,section:listing}}));
    document.dispatchEvent(new CustomEvent('ks:catalog:append',{detail:{root:listingGrid}}));
    localCount=ksCreateInstantFilterCounter(next.countData,currentAppliedUrl,next.nextCount);
    last={key:currentAppliedUrl,n:next.nextCount};show(next.nextCount);hide();
    scrollToResults();
  }catch(error){
    if(error?.name==='AbortError'||token!==navigationSerial)return;
    // A standard GET keeps filtering functional if a network or markup error occurs.
    if(mode==='pop')location.replace(url.href);else location.assign(url.href);
  }finally{
    if(token===navigationSerial)listing.removeAttribute('aria-busy');
  }
}
if(listingReady){
  window.addEventListener('popstate',()=>{
    const url=new URL(location.href);
    if(sameListing(url))navigateListing(url,'pop');
    else if(url.pathname!==new URL(currentAppliedUrl,location.origin).pathname)location.replace(url.href);
  });
  document.addEventListener('click',e=>{
    if(e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
    const link=e.target.closest('a[href]');
    if(!link||!(f.contains(link)&&link.matches('a.reset')||listing.contains(link)&&link.closest('.empty')&&link.textContent.trim()==='Сбросить фильтры'))return;
    const url=new URL(link.href,location.href);if(!sameListing(url))return;
    e.preventDefault();e.stopImmediatePropagation();navigateListing(url);
  },true);
}

f.addEventListener('input',edit);f.addEventListener('change',edit);
 f.addEventListener('submit',e=>{if(hydrating){e.preventDefault();return;}const lo=toNum(a),hi=toNum(b);if(lo!==null&&hi!==null&&lo>hi){e.preventDefault();open(range.closest('.field'));message('Минимальная цена выше максимальной',true);return;}clearTimeout(timer);ctrl?.abort();hide();if(listingReady){e.preventDefault();navigateListing(searchUrl());return;}a.value=raw(a.value);b.value=raw(b.value);});
 const scope=action.pathname.replace(/^\/klimat5ervis\/category\/?/,'').replace(/\/$/,'');fetch('/klimat5ervis/assets/unified-shell-20261117/catalog-price-bounds-20261205.php?scope='+encodeURIComponent(scope),{credentials:'same-origin',headers:{Accept:'application/json'}}).then(r=>{if(!r.ok)throw Error('bounds');return r.json();}).then(data=>{if(data.min==null||data.max==null)return;const min=Math.floor(Number(data.min)),max=Math.ceil(Number(data.max));if(!Number.isFinite(min)||!Number.isFinite(max)||min<0||max<=min)return;
 const box=document.createElement('div');box.className='ks-price-dual';const track=document.createElement('div');track.className='ks-price-track';box.append(track);function make(label){const r=document.createElement('input');r.type='range';r.min=min;r.max=max;r.step='1';r.setAttribute('aria-label',label);box.append(r);return r;}const low=make('Минимальная цена'),high=make('Максимальная цена');range.after(box);a.placeholder=fmt.format(min);b.placeholder=fmt.format(max);const clamp=v=>Math.max(min,Math.min(max,v));const pct=v=>100*(v-min)/(max-min);function draw(){box.style.setProperty('--lo',pct(+low.value)+'%');box.style.setProperty('--hi',pct(+high.value)+'%');low.setAttribute('aria-valuetext',fmt.format(+low.value)+' ₽');high.setAttribute('aria-valuetext',fmt.format(+high.value)+' ₽');low.style.zIndex=(+high.value===max||+low.value===+high.value)?'4':'2';}
 sync=()=>{const lo=clamp(toNum(a)??min),hi=clamp(toNum(b)??max);low.value=String(Math.min(lo,hi));high.value=String(Math.max(lo,hi));draw();};sync();function slide(which){if(which===low){low.value=String(Math.min(+low.value,+high.value));a.value=+low.value===min?'':fmt.format(+low.value);}else{high.value=String(Math.max(+low.value,+high.value));b.value=+high.value===max?'':fmt.format(+high.value);}draw();count(box);}low.addEventListener('input',()=>slide(low));high.addEventListener('input',()=>slide(high));box.addEventListener('pointerdown',e=>{if(e.target===low||e.target===high||e.button>0)return;const r=track.getBoundingClientRect();if(!r.width)return;const v=Math.round(clamp(min+(max-min)*(e.clientX-r.left)/r.width));const h=Math.abs(v-(+low.value))<=Math.abs(v-(+high.value))?low:high;h.value=String(v);slide(h);});}).catch(()=>{});
}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();})();
