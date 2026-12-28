/* GitHub Pages preview of the public storefront. No order, review or account API. */
(() => {
  'use strict';
  const base = '/klimat5ervis/', shop = base + 'category/', bag = shop+'cart/', fav = shop+'favorite/';
  const info = 'Эта витрина работает в режиме просмотра. Отправка данных отключена.';
  function compactHeader() {
    const header = document.querySelector('header.ks-shell-header--two-row');
    const search = header?.querySelector('.ks-shell-desktop-search');
    if (!search || !header.querySelector('.ks-shell-utility-contact')) return;
    const desktop = matchMedia('(min-width: 1101px)');
    const upperRow = '.ks-shell-utility-links, .ks-shell-city-trigger--desktop';
    const menu = header.querySelector('#ks-header-catalog');
    const panel = menu?.querySelector('#ks-catalog-panel');
    let compact = false, frame;
    function measure() {
      if (!desktop.matches) return;
      const offset = search.getBoundingClientRect().top - header.getBoundingClientRect().top;
      header.style.setProperty('--ks-row-shift', Math.max(0, Math.round(offset - 10)) + 'px');
    }
    function update() {
      frame = 0;
      // The sticky element retains its space in the document, even on short pages.
      const active = desktop.matches && window.scrollY > (compact ? 28 : 84) &&
        !header.querySelector(':is(' + upperRow + '):focus-within');
      if (active !== compact) {
        compact = active;
        header.toggleAttribute('data-compact', compact);
      }
      if (panel && desktop.matches && menu.open) {
        // Leave the last menu link accessible with or without the seasonal banner.
        const space = window.innerHeight - panel.getBoundingClientRect().top - 12;
        panel.style.maxHeight = Math.max(0, Math.floor(space)) + 'px';
      } else if (panel?.style.maxHeight) {
        panel.style.removeProperty('max-height');
      }
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    function resize() { measure(); schedule(); }
    if (typeof ResizeObserver === 'function') new ResizeObserver(resize).observe(header);
    desktop.addEventListener('change', resize);
    window.addEventListener('scroll', schedule, {passive:true});
    window.addEventListener('resize', resize, {passive:true});
    window.addEventListener('pageshow', resize);
    header.addEventListener('focusout', schedule);
    menu?.addEventListener('toggle', schedule);
    header.addEventListener('transitionend', event => {
      if (event.target === header && event.propertyName === 'top') schedule();
    });
    measure();
    update();
  }
  document.addEventListener('DOMContentLoaded', () => {
    compactHeader();
    // Refresh cached transparent icons without rewriting every page in the snapshot.
    for (const [file, type, sizes] of [
      ['5292bdf6aa9b0218cd71.ico', 'image/x-icon', '16x16 24x24 32x32 48x48 64x64'],
      ['228597f4c03f4551b801.png', 'image/png', '64x64']
    ]) {
      const icon = document.querySelector('link[rel~="icon"][type="'+type+'"]') || document.createElement('link');
      icon.rel = 'icon';
      icon.type = type;
      icon.sizes = sizes;
      icon.href = base+'static/'+file+'?v=white-1';
      if (!icon.isConnected) document.head.append(icon);
    }
  }, {once:true});
  const find = (selector, root=document) => root.querySelector(selector);
  const all = (selector, root=document) => [...root.querySelectorAll(selector)];
  const node = (name, value, cls) => {
    const n = document.createElement(name);
    if (value != null) n.textContent = value;
    if (cls) n.className = cls;
    return n;
  };
  function button(value, fn, cls) {
    const b=node('button',value,cls);b.type='button';b.addEventListener('click',fn);return b;
  }
  function link(value, url, cls) {
    const a=node('a',value,cls);a.href=url;return a;
  }
  function read(k, def) {
    try {return JSON.parse(localStorage.getItem('klimat5ervis.preview.'+k))??def;} catch {return def;}
  }
  function write(k, v) {
    try {localStorage.setItem('klimat5ervis.preview.'+k,JSON.stringify(v));} catch {}
  }
  const slug = s => String(s??'').toLocaleLowerCase('ru').replace(/ё/g,'е').replace(/[^a-zа-я0-9]/g,'');
  const nativeFetch = window.fetch.bind(window);
  const json = (obj,status=200)=>new Response(JSON.stringify(obj),{status,headers:{'Content-Type':'application/json; charset=utf-8'}});
  const get = path=>nativeFetch(base+path,{credentials:'omit',cache:'no-cache'}).then(r=>{
    if(!r.ok) throw Error(path+' '+r.status); return r.json();
  });
  async function departments() {
    const list=find('#ks-catalog-panel .ks-catalog-list');
    if(!list)return;
    const entries=await get('data/departments.json');
    for (const {path,title,photo} of entries) {
      const item=node('li'), a=link('',base.slice(0,-1)+path,'ks-catalog-item');
      const art=node('span',null,'ks-catalog-art'), image=node('img');
      image.loading='lazy';image.src=photo;image.width=120;image.height=90;image.alt='';
      art.setAttribute('aria-hidden','true');art.append(image);
      a.append(art,node('span',title,'ks-catalog-label'));
      item.append(a);list.append(item);
    }
  }
  let inventory;
  const catalog=()=>inventory||=(get('data/catalog.json').then(db=>{
    const products={};
    for (const [k,r] of Object.entries(db.products)) {
      const [title,url,sku,price,thumb,brandId,inverter,capacity,wifi,features,kind]=r;
      const brand=db.brands[brandId]||'';
      products[k]={id:+k,title,url,sku,price,thumb,brandId,inverter,capacity,wifi,brand,features,kind,words:slug(title+' '+brand+' '+sku)};
    }
    return {products,order:db.order,brands:db.brands};
  }).catch(e=>{inventory=null;throw e;}));
  const cardFiles=new Map();
  const quote = 'Уточняйте цену';
  // Resolve only within the model's own subcategory. Load the catalogue on demand.
  window.klimatAlternatives = async (id, path) => {
    const {products,order}=await catalog(), source=products[id];
    if (!source || !order[path]) return [];
    const value=(p,pattern)=>{
      const field=p.features?.find?.(pair=>pattern.test(pair[0]));
      if (!field) return 0;
      const n=Number(String(field[1]).match(/\d+(?:[,.]\d+)?/)?.[0]?.replace(',','.'))||0;
      return /(?:,\s*|\d\s*)Вт$/i.test(field[0]) || /\d\s*Вт$/i.test(field[1]) ? n/1000 : n;
    };
    const area=/площадь/i;
    // Compare the same physical quantity for every candidate, even if its other fields differ.
    const cooling=/мощность охлаждения|холодопроизводительность/i;
    const heating=/мощность обогрева|тепловая мощность|^мощность,\s*к?Вт$/i;
    const flow=/воздухообмен|расход воздуха/i;
    const power=[cooling,heating,flow,/производительность/i].find(pattern=>value(source,pattern)) || cooling;
    const a=value(source,area), b=value(source,power);
    const gap=(x,y)=>!x?0:!y?1:Math.abs(x-y)/Math.max(x,y);
    const matches=order[path].map(k=>products[k]).filter(p=>p && p.id!==source.id && (!source.kind || p.kind===source.kind))
      .map(p=>({p,score:4*gap(a,value(p,area))+3*gap(b,value(p,power))+
        gap(source.price,p.price)+(source.inverter?.[0]&&p.inverter?.[0]!==source.inverter[0]?0.23:0)+
        (source.brandId===p.brandId?0:0.04)}))
      .sort((a,b)=>a.score-b.score).slice(0,6).map(({p})=>p);
    // Reuse the same rating and SKU as the listing, including real scores on the original items.
    return Promise.all(matches.map(async p=>{
      let meta='';
      try {
        const [tile]=await cards([p.id]);
        meta=tile?.querySelector('.ks-catalog-meta')?.outerHTML||'';
      } catch { /* A missing listing must not hide the rest of the alternatives. */ }
      return {...p,catalogMeta:meta};
    }));
  };
  window.klimatGallerySources = images => {
    if (!Array.isArray(images)) return [];
    const result=[];
    for (let path of images) {
      if (typeof path!=='string') continue;
      path=path.replace(/^https:\/\/cdn2\.mircli\.ru\/_next\/img\/media\//,'').split('?')[0];
      if (!/^\d+\/[^/?#\\]+$/.test(path) || path.includes('..')) continue;
      let name;
      try { name=decodeURIComponent(path); } catch { continue; }
      if (/media[-_]?library|certif|sertif|дилер|dealer|diler|сертиф|mircli|миркли|гаранти|garant|warrant|promo|banner|диплом|докуме/i.test(name)) continue;
      const url='https://cdn2.mircli.ru/_next/img/media/'+path+'?w=520&h=520&fit=fit&q=92&f=webp&dpr=2';
      if (!result.includes(url)) result.push(url);
    }
    return result;
  };
  // Both the catalogue and favourites read slides from the matching local product page.
  window.klimatPreviewPhotos = (root, id, cover, limit) => {
    if (!/^1\d{6}$/.test(id)) return null;
    const gallery = root.querySelector('.ac-main [data-ks-product-card="'+id+'"] .gallery[data-images]');
    if (!gallery || gallery.querySelector('.ac-stage img')?.getAttribute('src') !== cover) return null;
    const images = window.klimatGallerySources(JSON.parse(gallery.dataset.images));
    if (!Array.isArray(images) || !images.length) return null;
    const slides = ['']; // The first slide already has a local WebP cover.
    for (const source of images.slice(1)) {
      if (typeof source !== 'string' || !source.startsWith('https://cdn2.mircli.ru/_next/img/media/')) continue;
      const url = new URL(source);
      if (!/^\/_next\/img\/media\/\d+\/[^/]+$/.test(url.pathname) ||
          /media[-_]?library|certif|sertif|dealer|diler|mircli|promo|banner/i.test(url.pathname)) continue;
      url.search = 'w=410&h=330&fit=fit&q=86&f=webp';
      if (!slides.includes(url.href)) slides.push(url.href);
      if (slides.length === limit) break;
    }
    return slides;
  };
  // The new cards use the same product record as the detail page and filters.
  function productCard(p) {
    const article=node('article',null,'product');
    article.dataset.miniId=p.id;
    const image=link('',p.url,'product-image shot');
    image.dataset.ksCatalogItemId=p.id;
    const photo=node('img');
    photo.loading='lazy';photo.decoding='async';photo.src=p.thumb;photo.alt=p.title;
    image.append(photo);
    const title=node('h2');title.append(link(p.title,p.url));
    const meta=node('div',null,'ks-catalog-meta');
    meta.dataset.ksCatalogReview='';
    const rating=node('span',null,'ks-catalog-rating ks-catalog-rating--empty');
    rating.title='Нет оценок товара';
    rating.setAttribute('role','img');rating.setAttribute('aria-label',rating.title);
    const stars=node('span',null,'ks-catalog-rating__stars');stars.setAttribute('aria-hidden','true');
    for(let i=0;i<5;i++){
      const star=node('span',null,'ks-catalog-rating__star');
      star.style.setProperty('--ks-star-fill','0%');stars.append(star);
    }
    rating.append(stars);meta.append(rating);
    const sku=node('button',p.sku,'sku');
    sku.type='button';sku.dataset.ksCopySku=p.sku;
    sku.title='Скопировать артикул '+p.sku;sku.setAttribute('aria-label',sku.title);
    const copyMark=node('span',null,'ks-sku-copy-icon');copyMark.setAttribute('aria-hidden','true');sku.append(copyMark);
    meta.append(sku);
    const details=node('dl',null,'card-facts');
    details.dataset.ksSpecs='native-detailed';details.dataset.ksSummary='compact-v1';
    for (const [k,v] of p.features) {
      const row=node('div');
      row.append(node('dt',k),node('dd',v));details.append(row);
    }
    const bottom=node('div',null,'bottom'),actions=node('div',null,'actions');
    const price=node('strong',p.price?cash(p.price):quote,'price');
    if (!p.price) price.style.fontSize='16px';
    const action=p.price?link('В корзину',bag+'?add='+p.id+'&count=1','btn'):link('Подробнее',p.url,'btn secondary');
    action.setAttribute('aria-label',action.textContent+' — '+p.title);
    if (p.price) action.rel='nofollow';
    actions.append(action);bottom.append(price,actions);
    article.append(image,title,meta,details,bottom);
    return article;
  }
  async function cards(ids) {
    const db=await catalog();
    return Promise.all(ids.map(async id => {
      if (db.products[id]?.features) return productCard(db.products[id]);
      const batch = +id%32;
      if(!cardFiles.has(batch)) cardFiles.set(batch,get('data/cards-'+batch+'.json').catch(err=>{
        cardFiles.delete(batch);throw err;
      }));
      const src=(await cardFiles.get(batch))[id];
      if(!src) throw Error('Card unavailable');
      const t=document.createElement('template');t.innerHTML=src;
      return t.content.firstElementChild;
    }));
  }
  const cleanPath = u=>u.replace(/^\/klimat5ervis/,'').replace(/\/page-\d+\/$/,'/');
  function matches(db,path,params) {
    const text=(params.get('q')||'').trim();
    const parts=text.split(/\s+/).map(slug).filter(Boolean);
    const key=slug(text), brand=params.get('brand'), sort=params.get('sort');
    const min=+(params.get('min')||0),max=+(params.get('max')||0);
    const rows=db.order[path] || db.order['/category/'];
    const filters=['inverter','capacity','wifi'].filter(k=>params.get(k));
    const selected=rows.map(k=>db.products[k]).filter(p => p &&
      (!brand||p.brandId===brand) && (!min || p.price>=min) && (!max || (p.price&&p.price<=max)) &&
      filters.every(k=>p[k]?.includes(params.get(k))) && (!key || parts.every(a=>p.words.includes(a))));
    if(sort==='price-up'||sort==='price-down') {
      const factor=sort==='price-up'?1:-1;
      selected.sort((a,b)=>a.price && b.price ?factor*(a.price-b.price):Number(!a.price)-Number(!b.price));
    } else if (sort==='name') selected.sort((a,b)=>a.title.localeCompare(b.title,'ru',{numeric:true}));
    else if (key && (!sort||sort==='relevance')){
      const rank=p=>slug(p.sku)===key?4:slug(p.title)===key?3:p.words.includes(key)?2:1;
      selected.sort((a,b)=>rank(b)-rank(a));
    }
    return selected;
  }
  function selectedFav() {
    const ids=read('favorite',[]);
    return Array.isArray(ids)?ids.filter(x=>/^\d+$/.test(x)):[];
  }
  window.klimatPreviewCount=async url=>{
    const {pathname,searchParams}=new URL(url,location.href);
    return matches(await catalog(),cleanPath(pathname),searchParams).length;
  };
  window.klimatPreviewPage=async(page,pageSize)=>{
    const db=await catalog();
    const list=matches(db,document.body.dataset.storeRoute,new URLSearchParams(location.search));
    const ids=list.slice((page-1)*pageSize,page*pageSize).map(p=>p.id);
    return {cards:await cards(ids),total:list.length,pageSize};
  };
  const favoriteCounter=n=>'<li id="little-favorite"><span class="header-actions__counter">'+n+'</span></li>';
  const safePath=u=>u.origin===location.origin && u.pathname.startsWith(base) && !/\.php(?:\/|$)/i.test(u.pathname);
  window.fetch = async (target,options={})=>{
    const url=new URL(target instanceof Request?target.url:target,location.href);
    const args=url.searchParams;
    if(url.origin!==location.origin)return json({},403);
    if(url.pathname===fav) {
      const ids=selectedFav();const id=args.get('favorite');
      if(id&&/^\d+$/.test(id)) {
        const chosen=ids.includes(id)?ids.filter(a=>a!==id):[...ids,id];
        write('favorite',chosen);return json(favoriteCounter(chosen.length));
      }
      const db=ids.length?await catalog():null;
      const html=ids.filter(k=>db.products[k]).map(k=>'<div class="ks-favorite-catalog-card"><a class="product-image" data-ks-catalog-item-id="'+k+'" href="'+db.products[k].url+'"></a></div>').join('');
      return new Response(favoriteCounter(ids.length)+'<main>'+html+'</main>',{headers:{'Content-Type':'text/html;charset=utf-8'}});
    }
    if(/catalog-smart-suggest-[^/]+\.php$/i.test(url.pathname)){
      const db = await catalog();
      const scope=args.get('scope');
      const rows=matches(db,scope?'/category/'+scope+'/':'/category/',args);
      return json({products:rows.slice(0,8)});
    }
    if(/catalog-price-bounds-[^/]+\.php$/i.test(url.pathname)){
      const db=await catalog(),scope=args.get('scope')||'';
      const prices=matches(db,scope?'/category/'+scope+'/':'/category/',new URLSearchParams()).map(p=>p.price).filter(Boolean);
      return json(prices.length?{min:Math.min(...prices),max:Math.max(...prices)}:{min:null,max:null});
    }
    if(/site-reviews-api\.php/i.test(url.pathname)){
      if((options.method||'GET').toUpperCase()!=='GET')return json({success:false,message:info},405);
      return json({ok:true,success:true,reviews:[],items:[],votes:{},total:0});
    }
    if(!safePath(url) || (options.method||target?.method||'GET').toUpperCase()!=='GET')return json({message:info},405);
    if(args.get('review_scope')==='variant' && document.body?.dataset.storeId){
      return nativeFetch(base+'data/reviews-'+document.body.dataset.storeId+'.html',{credentials:'omit',signal:options.signal});
    }
    return nativeFetch(url.href,{...options,credentials:'omit'});
  };
  const open=XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open=function(method,url,...rest){
    if(String(method).toUpperCase()!=='GET'||!safePath(new URL(url,location.href)))throw new DOMException(info,'NotSupportedError');
    return open.call(this,method,url,...rest);
  };
  const count = v=>Math.max(1,Math.min(999,Math.round(Number(v)||1)));
  const cash = v=>new Intl.NumberFormat('ru-RU',{maximumFractionDigits:2}).format(v)+' ₽';
  function cartRows(){
    const items=read('cart',{});
    return Object.fromEntries(Object.entries(items||{}).filter(([id])=>/^[0-9]{1,10}$/.test(id)).map(([id,q])=>[id,count(q)]));
  }
  function counters(){
    const amount=Object.values(cartRows()).reduce((a,b)=>a+b,0);
    all('a[href="'+bag+'"] .header-actions__counter, #little-cart .header-actions__counter').forEach(x=>x.textContent=String(amount));
    all('#little-favorite .header-actions__counter').forEach(x=>x.textContent=String(selectedFav().length));
  }
  function modal(title,added=false){
    const old=find('dialog#ks-preview-modal');if(old)old.close();
    const dialog=node('dialog');dialog.id='ks-preview-modal';dialog.setAttribute('aria-labelledby','ks-preview-heading');
    const close=()=>dialog.close();
    const cross=button('×',close,'ks-preview-close');cross.setAttribute('aria-label','Закрыть');
    const heading=node('h2',title);heading.id='ks-preview-heading';
    const details=node('p'), footer=node('div',null,'ks-preview-choices');
    if(added){
      details.append('Для оформления заказа перейдите в ',link('корзину',bag),'!',node('br'),'Если вы хотите продолжить покупки, просто закройте это окно.');
      footer.append(link('Перейти в корзину',bag,'ks-preview-btn'),button('Продолжить покупки',close,'ks-preview-btn'));
    } else {
      details.textContent=info;footer.append(button('Закрыть',close,'ks-preview-btn'));
    }
    dialog.append(cross,heading,details,footer);
    dialog.addEventListener('close',()=>dialog.remove(),{once:true});
    dialog.addEventListener('click',event=>{if(event.target===dialog){const b=dialog.getBoundingClientRect();if(event.clientX<b.left||event.clientX>b.right||event.clientY<b.top||event.clientY>b.bottom)close();}});
    document.body.append(dialog);dialog.showModal();
  }
  function quantity(id,value){
    const items=cartRows();
    if(value>0)items[id]=count(value);else delete items[id];
    write('cart',items);counters();
  }
  async function add(id,amount){
    if(!/^\d+$/.test(id))return;
    const product=(await catalog()).products[id];
    if(!product)return;
    if(!product.price){location.assign(product.url);return;}
    quantity(id,(cartRows()[id]||0)+count(amount));modal('Товар добавлен в корзину!',true);
  }
  async function renderCart(){
    const contents=find('.ks-native-cart');if(!contents)return;
    const bagData=cartRows(), ids=Object.keys(bagData);
    if(!ids.length){if(contents.dataset.active)location.reload();return;}
    const db=await catalog();contents.replaceChildren();contents.dataset.active='1';
    const clear=button('Очистить корзину',()=>{write('cart',{});location.reload();},'ks-preview-clear');
    contents.append(node('h1','Корзина'),clear);
    const table=node('div',null,'ks-preview-basket');
    const cols=node('div',null,'ks-preview-row ks-preview-titles');
    for(const text of ['Товар','','Кол-во','Цена за шт.','Сумма',''])cols.append(node('span',text));
    table.append(cols);let total=0,amount=0,hasQuotes=false;
    for(const id of ids){
      const p=db.products[id];if(!p)continue;
      const qty=bagData[id];amount+=qty;total+=qty*p.price;
      if(!p.price)hasQuotes=true;
      const row=node('div',null,'ks-preview-row');
      const thumb=link('',p.url), pic=node('img');pic.alt=p.title;pic.src=p.thumb;thumb.append(pic);
      const controls=node('div',null,'ks-preview-qty');
      const field=node('input');field.style.setProperty('border-radius','0','important');field.type='number';field.min='1';field.max='999';field.value=qty;field.setAttribute('aria-label','Количество товара');
      const adjust=v=>{quantity(id,v);renderCart();};
      const less=button('−',()=>adjust(Math.max(1,qty-1))),more=button('+',()=>adjust(qty+1));
      less.setAttribute('aria-label','Уменьшить количество');more.setAttribute('aria-label','Увеличить количество');
      field.addEventListener('change',()=>adjust(count(field.value)));
      controls.append(less,field,more);
      const del=button('×',()=>adjust(0),'ks-preview-delete');del.setAttribute('aria-label','Удалить '+p.title);
      row.append(thumb,link(p.title,p.url),controls,node('span',p.price?cash(p.price):quote),node('strong',p.price?cash(qty*p.price):'—'),del);table.append(row);
    }
    const totals=node('div',null,'ks-preview-row ks-preview-totals');
    for (const t of ['','Итого',amount,'',hasQuotes?quote:cash(total),''])totals.append(node('strong',t));
    table.append(totals);contents.append(table,button('Оформить заказ',()=>modal('Оформление заказа'),'ks-preview-btn'));
  }
  function updateFavs(){
    const marked=selectedFav();
    for(const b of all('.ks-catalog-favorite,.product-card__wish-list-link')) {
      const el=b.closest('[data-mini-id], [data-ks-product-card], [data-ks-catalog-item-id], .product-item');
      const id=el?.dataset.miniId||el?.dataset.ksCatalogItemId||find('input.cartitemid',el||document)?.value;
      if(!id)continue;
      const on=marked.includes(id);
      b.setAttribute('aria-pressed',String(on));b.title=on?'Удалить из избранного':'Добавить в избранное';
      if(b.classList.contains('product-card__wish-list-link'))b.classList.toggle('product-card__wish-list-link--added',on);
    }
  }
  async function favorites(){
    const saved=selectedFav();
    if(!saved.length)return;
    const root=find('#main-content .content');if(!root)return;
    const grid=node('div',null,'grid ks-preview-favorite');grid.id='ks-catalog-products';
    const db=await catalog();
    const content=await cards(saved.filter(id=>db.products[id]));
    for(const card of content) {
      card.classList.add('ks-favorite-catalog-card');
      const cost=find('.bottom .price',card), item=db.products[card.dataset.miniId];
      if(cost && item?.price) {
        cost.replaceChildren(node('span',cash(item.price),'ks-catalog-sale-current'),
          node('del',cash(Math.round(Math.round(item.price*100)*115/10000)),'ks-catalog-sale-old'));
      }
      const remove=button('♥',()=>{write('favorite',selectedFav().filter(k=>k!==card.dataset.miniId));card.remove();counters();if(!selectedFav().length)location.reload();},'ks-preview-heart');
      remove.setAttribute('aria-label','Удалить из избранного');card.append(remove);
    }
    grid.append(...content);root.replaceChildren(node('h1','Избранные товары'),grid);
  }
  function initializeForm(params) {
    const form=find('#catalog-filter-form');
    if(!form)return;
    for (const [key,value] of params) {
      if(!/^(q|brand|min|max|sort|inverter|capacity|wifi)$/.test(key))continue;
      for(const field of Array.from(form.elements).filter(el=>el.name===key)) {
        if(field.tagName==='SELECT' && ![...field.options].some(o=>o.value===value))continue;
        field.value=value;
        if(field.tagName==='SELECT')for(const o of field.options)o.defaultSelected=o.value===value;
      }
    }
    if(params.get('q'))all('input[name="q"]').forEach(el=>el.value=params.get('q'));
  }
  async function results(params,path){
    const grid=find('#ks-catalog-products'), filter=find('#catalog-filter-form');
    if(!grid||!filter||!['q','brand','sort','min','max','inverter','capacity','wifi','page'].some(k=>params.get(k)))return;
    const section=grid.closest('.listing');
    grid.setAttribute('aria-busy','true');grid.classList.add('ks-preview-loading');
    try{
      const db=await catalog(), list=matches(db,path,params);
      const pages=Math.max(1,Math.ceil(list.length/24)), page=Math.min(pages,Math.max(1,Math.floor(Number(params.get('page'))||1)));
      const ids=list.slice((page-1)*24,page*24).map(p=>p.id);
      const nodes=await cards(ids);
      if(!nodes.length)nodes.push(node('p','По вашему запросу ничего не найдено. Попробуйте изменить параметры поиска.','ks-preview-none'));
      grid.replaceChildren(...nodes);
      const t=find('.toolbar strong',section);if(t)t.textContent=String(list.length);
      const active=find('.active-filters',section);
      if(active){
        active.replaceChildren();
        const labels={q:'Поиск',min:'Цена от',max:'Цена до',inverter:'Инвертор',wifi:'Wi-Fi',capacity:'Мощность',brand:'Бренд'};
        for(const [k,v] of params)if(labels[k]&&v) {
          const change=new URLSearchParams(params);change.delete(k);change.delete('page');
          const val=(k==='brand'?db.brands[v]:v)||v;
          active.append(link(labels[k]+' — '+val+' ×',base.slice(0,-1)+path+(change.size?'?'+change:''),'ks-preview-chip'));
        }
      }
      const old=find('nav.pagination',section);if(old)old.remove();
      if(pages>1){
        const nav=node('nav',null,'pagination cf-pages');nav.setAttribute('aria-label','Страницы каталога');
        const nums=[...new Set([1,page-2,page-1,page,page+1,page+2,pages].filter(x=>x>=1&&x<=pages))].sort((a,b)=>a-b);
        nums.forEach((v,i)=>{
          if(i&&nums[i-1]<v-1)nav.append(node('span','…'));
          if(v===page){const at=node('span','Страница '+v);at.setAttribute('aria-current','page');nav.append(at,document.createTextNode('\n'));}
          else {const next=new URLSearchParams(params);next.set('page',v);nav.append(link(v,base.slice(0,-1)+path+'?'+next,'btn secondary'));}
        });
        grid.after(nav);
      }
      document.dispatchEvent(new CustomEvent('ks:catalog:replace',{detail:{root:grid}}));
      document.dispatchEvent(new CustomEvent('ks:catalog:append',{detail:{root:grid}}));updateFavs();
    } finally {grid.removeAttribute('aria-busy');grid.classList.remove('ks-preview-loading');}
  }
  const block=event=>{event.preventDefault();event.stopImmediatePropagation();};
  window.addEventListener('submit',e=>{
    const f=e.target;
    if(f.id==='ks-city-form')return;
    if(f.matches('#catalog-filter-form, .ks-shell-desktop-search, .catalog-search, .main-search')){
      block(e);
      const url=new URL(f.action,location.href);
      if(!safePath(url))return;
      url.search='';
      for(const [k,v] of new FormData(f))if(typeof v==='string' && v.trim() && /^(q|brand|min|max|sort|inverter|capacity|wifi)$/.test(k)){
        const val=/^(min|max)$/.test(k)?v.replace(/\s+/g,''):v.trim();
        if(val)url.searchParams.set(k,val);
      }
      const sort=Array.from(f.elements).find(el=>el.matches('select[name="sort"]'));if(sort)url.searchParams.set('sort',sort.value);
      location.assign(url.href);return;
    }
    block(e);modal('Предпросмотр');
  },true);
  window.addEventListener('click',e=>{
    const target=e.target.closest?.('button,a,input[type="submit"],[data-ks-cart]');
    if(!target)return;
    if(target.matches('form[data-preview-form] input[type="submit"],form.ks-own-review-form button[type="submit"]')){
      block(e);modal('Предпросмотр');return;
    }
    if(target.matches('.ks-pdp-buy-box .nice-number button')) {
      const input=find('input',target.parentElement);
      if(!input)return;block(e);
      const delta=/увелич|плюс|\+/i.test(target.getAttribute('aria-label')||target.textContent)?1:-1;
      input.value=count(Number(input.value)+delta);
      input.dispatchEvent(new Event('input',{bubbles:true}));input.dispatchEvent(new Event('change',{bubbles:true}));return;
    }
    if(target.matches('a[href*="/category/cart/"]')){
      const u=new URL(target.href,location.href);
      if(u.pathname===bag && u.searchParams.has('add')){
        block(e);
        const id=u.searchParams.get('add'), q=target.closest('.ks-pdp-buy-box')?find('#item-quantity')?.value:u.searchParams.get('count');add(id,q);return;
      }
    }
    if(target.matches('.product-card__button--buy,[href*="fastorder="],.ks-enquiry-button')){
      block(e);modal('Купить в 1 клик');return;
    }
    if(target.matches('.ks-catalog-favorite,.product-card__wish-list-link')){
      const el=target.closest('[data-mini-id], .ks-pdp-purchase,.product-item, .ks-pdp-analog-card');
      const id=el?.dataset.miniId||find('input.cartitemid',el||document)?.value||find('[data-ks-catalog-item-id]',el||document)?.dataset.ksCatalogItemId;
      if(!id||!/^\d+$/.test(id))return;
      block(e);const saved=selectedFav();
      write('favorite',saved.includes(id)?saved.filter(k=>k!==id):[...saved,id]);counters();updateFavs();return;
    }
    if(target.matches('a[href="#"]')&&target.closest('.ks-preview-basket'))block(e);
  },true);
  window.addEventListener('pageshow',()=>{counters();updateFavs()});
  document.addEventListener('ks:catalog:append',updateFavs);
  window.addEventListener('storage',e=>{if(e.key?.startsWith('klimat5ervis.preview.')){counters();updateFavs();if(location.pathname===bag)renderCart();}});
  document.addEventListener('readystatechange',()=>{
    if(document.readyState==='interactive')initializeForm(new URLSearchParams(location.search));
  });
  document.addEventListener('DOMContentLoaded',()=>{
    const params=new URLSearchParams(location.search);
    departments().catch(()=>{});
    counters();
    const path=document.body.dataset.storeRoute||cleanPath(location.pathname);
    if(location.pathname===bag) renderCart();
    else if(location.pathname===fav) favorites();
    else if(path.startsWith('/category/'))results(params,path);
    if(params.get('review_scope')==='variant' && find('#tabs-ks-reviews[data-ks-review-family-scope]')){
      window.addEventListener('load',()=>{
        const a=find('#tabs-ks-reviews a[href*="review_scope=variant"]');
        if(a && !a.hasAttribute('aria-current'))a.click();
      },{once:true});
    }
    if (document.body.dataset.storeId && window.jQuery) {
      window.jQuery.addIntoCart=(_url,id,n)=>{add(String(id),n);return false;};
    }
  },{once:true});
})();

