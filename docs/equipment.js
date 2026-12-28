/* Assemble the public storefront's product template from the local product data. */
(() => {
  'use strict';
  const page=document.querySelector('main.ac-main'), part=window.klimatEquipment;
  if (!page || !part) return;
  const text=(s)=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
  const pick=selector=>page.querySelector(selector);
  const title=text(pick('h1').textContent), id=document.body.dataset.storeId;
  const sku=text(pick('[data-ks-copy-sku]').dataset.ksCopySku);
  const base='/klimat5ervis/', category=pick('nav a').getAttribute('href');
  const label=text(pick('nav a').textContent), brandId=page.dataset.brand;
  const cover=pick('.ac-stage img').getAttribute('src');
  const pairs=[...page.querySelectorAll('dl > div')].map(row=>[row.firstElementChild.textContent,row.lastElementChild.textContent]);
  const data=Object.fromEntries(pairs), brand=text(data['Бренд']);
  const series=JSON.parse(page.dataset.series||'[]');
  const amount=pick('.product-card__price ins')?.textContent;
  const old=pick('.product-card__price del')?.textContent;
  const cents=v=>Math.round(Number(v.replace(/[\s₽]/g,'').replace(',','.'))*100);
  const money=n=>n.toLocaleString('ru-RU',{maximumFractionDigits:2})+' ₽';
  let intro=pick('.ks-equipment-intro').innerHTML;
  // Use only extra fields actually published for this particular model.
  if(pick('.ks-equipment-intro').textContent.length<165 && !/Расход воздуха|Уровень шума|Потребление при охлаждении/.test(intro)){
    const notes=[];
    if(data['Режим осушения']==='Да'&&data['Режим вентиляции']==='Да') notes.push('Помимо охлаждения доступны осушение и вентиляция.');
    else if(data['Режим вентиляции']==='Да') notes.push('В режиме вентиляции воздух циркулирует без охлаждения.');
    const air=data['Расход воздуха, м³/ч']||data['Расход воздуха, м3/ч'];
    if(/^\d+(?:[,.]\d+)?$/.test(air))notes.push('Расход воздуха составляет '+air.replace('.',',')+' м³/ч.');
    if(/^\d+(?:[,.]\d+)? кВт$/.test(data['Потребление при охлаждении']))notes.push('При охлаждении модель потребляет '+data['Потребление при охлаждении']+'.');
    if(/^\d+(?:[,.]\d+)? дБА$/.test(data['Уровень шума']))notes.push('Уровень шума — '+data['Уровень шума']+'.');
    if(notes.length)intro+='<p>'+text(notes.join(' '))+'</p>';
  }
  const beforeSale=1798750800000;
  const campaign=Date.now()<beforeSale;
  const crumbs='<p class="breadcrumbs"><a href="'+base+'">Главная</a>/<wbr><a href="'+base+'category/">Каталог</a>/<wbr>'+
    '<a href="'+category+'">'+label+'</a>/<wbr><a data-ks-breadcrumb-brand="1" href="'+category+'?brand='+brandId+'">'+brand+
    '</a>/<wbr><span aria-current="page">'+title+'</span></p>';
  function gallery() {
    // Request the same full pixels without a Content-DPR hint, so the zoom
    // viewer measures the actual width rather than half the decoded width.
    const images=(window.klimatGallerySources?.(JSON.parse(pick('[data-images]').dataset.images))||[])
      .map(url=>url.replace('?w=520&h=520&fit=fit&q=92&f=webp&dpr=2','?w=1040&h=1040&fit=fit&q=92&f=webp'));
    if (!images.length) images.push(cover);
    let thumbs='', panels='';
    images.forEach((url,i)=>{
      const aria='role="group" aria-label="Фотография '+(i+1)+' из '+images.length+'"';
      const source=text(i?url:cover);
      const thumb=i?text(url.split('?')[0]+'?w=166&h=166&fit=fit&q=86&f=webp'):source;
      thumbs+='<div class="gallery-side__item" '+aria+'><img alt="" src="'+thumb+'" loading="lazy" decoding="async" fetchpriority="low"></div>';
      panels+='<div class="gallery__item" data-ks-native-value-id="'+(i+1)+'" data-ks-gallery-slide="" data-ks-slide-kind="photo" '+aria+'>'+
        '<img src="'+source+'" alt="'+title+'" data-ks-photo-full="'+text(url)+'" data-ks-photo-source="'+source+'" decoding="async" data-ks-pdp-photo="1" '+
        (i?'loading="lazy" fetchpriority="low"':'loading="eager" fetchpriority="high"')+'></div>';
    });
    const native=' data-ks-native-gallery="selected-v1" data-ks-native-gallery-item="'+id+'"';
    return '<div class="product-card__left"><div class="product-card__gallery"'+native+' data-ks-product-gallery="'+id+
      '" data-ks8-view="p-gallery" data-ks8-photos="'+images.length+'" role="region" aria-label="Фотографии и особенности модели">'+
      '<div class="gallery-side" data-ks8-view="thumbs" role="group" aria-label="Миниатюры фотографий">'+thumbs+'</div>'+
      '<div class="gallery"'+native+' data-ks8-view="display" role="group" aria-label="Фотографии товара">'+panels+'</div>'+
      (images.length>1?part.slides.replace('{count}',images.length):'')+'</div></div>';
  }
  function purchase(){
    if (!amount) return part.call.replaceAll('{id}',id);
    const price='<p class="product-card__price"><ins><strong>'+text(amount.replace(/\s*₽$/,''))+'</strong> ₽</ins> '+
      '<del class="ks-year-end-regular-price" data-ks-unit-cents="'+cents(amount)+'" data-ks-regular-cents="'+cents(old)+
      '" style="font-size:clamp(15px,1.45vw,22px);font-weight:400;color:#536874!important;white-space:nowrap;flex:none;order:1!important;">'+
      text(old)+'</del></p>';
    let buy=part.buy.replaceAll('{id}',id).replace('<p class="product-card__price"></p>',price);
    if(!campaign) buy=buy.replace(/<p class="ks-year-end-price-note"[^>]*>[\s\S]*?<\/p>/,'');
    return buy;
  }
  function areas(){
    const area=data['Рекомендуемая площадь'];
    if (!area) return '';
    let options='<span class="ks-pdp-area-choice" aria-current="page">'+text(area)+'</span>';
    if (series.length) options=series.map(([size,k,suffix])=>{
      const option=text(size+' м²'+(suffix?' · '+suffix:''));
      return k===id?'<span class="ks-pdp-area-choice" aria-current="page">'+option+'</span>':
        '<a class="ks-pdp-area-choice" href="'+category+k+'/" aria-label="'+brand+', '+option+'">'+option+'</a>';
    }).join('');
    return '<nav class="ks-pdp-area-options" aria-label="Модели серии по рекомендуемой площади">'+
      '<p class="ks-pdp-area-label">Рекомендуемая площадь</p><div class="ks-pdp-area-values">'+options+'</div></nav>';
  }
  function summary(){
    const fields=pairs.filter(([key])=>!['Бренд','Гарантия','Рекомендуемая площадь'].includes(key));
    if(page.dataset.type && !data['Тип']) fields.unshift(['Тип',page.dataset.type]);
    const facts=fields.slice(0,7).map(([k,v])=>'<div><dt>'+text(k)+'</dt><dd>'+text(v)+'</dd></div>').join('');
    return '<section class="ks-pdp-summary ks-pdp-summary--compact" aria-label="Основные характеристики" data-ks8-view="p-summary">'+
      part.original.replace('{brand}',()=>brand).replace('{stock}',()=> 'Оригинальная продукция «'+brand+'»')+
      (data['Гарантия']?'<p class="ks-pdp-warranty">Гарантийный срок '+text(data['Гарантия'])+'</p>':'')+areas()+
      '<h2 class="ks-pdp-summary__heading">Основные характеристики</h2><dl class="ks-pdp-summary__facts">'+facts+
      '</dl>'+part.toc+(amount&&campaign?part.offer:'')+'</section>';
  }
  function details(){
    const meta=part.meta?.replaceAll('{sku}',sku) ||
      '<div class="ks-pdp-meta"><p class="ks-pdp-sku"><button type="button" class="sku ks-pdp-sku-copy" data-ks-copy-sku="'+sku+'"><strong>Артикул:</strong> '+sku+'<span class="ks-sku-copy-icon" aria-hidden="true"></span></button></p>'+
      '<a class="ks-pdp-reviews-link" href="#tabs-ks-reviews" data-ks-open-tab="tabs-ks-reviews" aria-label="0 отзывов. Открыть отзывы о товаре">☆☆☆☆☆ (0)</a></div>';
    return '<div class="product-card__details" data-ks8-view="p-info"><div class="product-card__name product-card__name--desktop"><h1>'+title+
      '</h1></div>'+meta+'</div>';
  }
  function specifications(){
    const groups=['Технические параметры','Комфорт и управление','Установка и подключение','Общие сведения'].map(key=>({key,fields:[]}));
    for (const [k,v] of pairs){
      const index=/бренд|стран|гаранти|производитель|цвет|серия/i.test(k)?3:
        /трасс|высот|труб|габарит|подключ|габ\.|установк|монтаж|дюйм|размер|длина|вес|ширина|глубина/i.test(k)?2:
        /шум|управл|wi-fi|режим|дисплей|пульт|таймер|датчик|защита/i.test(k)?1:0;
      groups[index].fields.push('<div class="ks-pdp-spec-row" data-ks-spec-row><dt>'+text(k)+'</dt><dd>'+text(v)+'</dd></div>');
    }
    const rows=groups.filter(g=>g.fields.length).map(g=>'<section class="ks-pdp-spec-group" data-ks-spec-group><h2>'+g.key+'</h2><dl>'+
      g.fields.join('')+'</dl></section>').join('');
    return '<div class="ks-pdp-combined-specs" id="tabs-2"><h2>Характеристики</h2>'+part.search+rows+part.nothing+'</div>';
  }
  function tabs(){
    const empty=part.emptyReviews?.replaceAll('{id}',id).replace('{route}',text(location.pathname))
      .replace('{area}',()=>text(data['Рекомендуемая площадь']||'уточняется')) ||
      '<div class="product-tabs__content ks-pdp-reviews ks-own-reviews" id="tabs-ks-reviews"><p class="ks-own-review-hint">Пока нет отзывов о товаре.</p></div>';
    return '<div class="product-tabs ks-pdp-tabs">'+part.tabs+'<div class="product-tabs__content" id="tabs-1">'+intro+specifications()+'</div>'+
      '<div class="product-tabs__content ks-pdp-analogs" id="tabs-ks-analogs" aria-live="polite"><ul class="ks-pdp-analog-list ks-pdp-analog-rail"></ul></div>'+
      empty+'</div>';
  }
  function alternative(p) {
    const title=text(p.title), link=text(p.url);
    const current=p.price?money(p.price):'Уточняйте цену';
    const regular=p.price?'<del class="ks-pdp-analog-price-old">'+money(Math.round(Math.round(p.price*100)*115/10000))+'</del>':'';
    const badge=p.price&&campaign?'<span class="ks-pdp-analog-sale">РАСПРОДАЖА</span>':'';
    const button=p.price?'<a class="ks-pdp-analog-cart" href="'+base+'category/cart/?add='+p.id+'" rel="nofollow">'+part.cartIcon+'В корзину</a>':
      '';
    return '<li class="ks-pdp-analog-item"><article class="ks-pdp-analog-card"><div class="ks-pdp-analog-top">'+badge+
      '</div><div class="ks-pdp-analog-photo" data-ks-analog-id="'+p.id+'"><a href="'+link+'" tabindex="-1" aria-hidden="true">'+
      '<img src="'+text(p.thumb)+'" alt="" loading="lazy" decoding="async"></a></div>'+
      '<a class="ks-pdp-analog-name" href="'+link+'">'+title+'</a>'+button+
      '<div class="ks-pdp-analog-purchase"><p class="ks-pdp-analog-price'+(p.price?' ks-pdp-analog-price--sale':'')+'">'+
      '<ins class="ks-pdp-analog-price-current">'+current+'</ins>'+regular+'</p></div>'+(p.catalogMeta||'')+'</article></li>';
  }
  const main='<div class="page" role="main" id="main-content"><div class="container">'+crumbs+
    '<div class="product-card ks-pdp-enhanced ks-pdp-has-buy-layout" data-ks-product-card="'+id+'" data-ks8-product="8" data-ks8-view="p-layout">'+
    '<div class="product-card__name product-card__name--mobile"><p class="product-card__title" role="heading" aria-level="1">'+title+'</p></div>'+
    gallery()+'<div class="product-card__right">'+details()+purchase()+summary()+'</div></div>'+tabs()+part.help+'</div></div>';
  page.outerHTML=part.header+main+part.footer;
  // Keep the catalogue cover in the thumbnail strip. Replace the main view only
  // once the larger file for this same item is available and fully decoded.
  async function improveMainPhoto(){
    const mainPhoto=document.querySelector('.product-card__gallery .gallery__item img[data-ks-photo-full]');
    if(!mainPhoto || mainPhoto.getAttribute('src')!==cover) return;
    const large=mainPhoto.getAttribute('data-ks-photo-full');
    if(!large || large===cover || !large.startsWith('https://cdn2.mircli.ru/_next/img/media/')) return;
    const image=new Image();
    image.decoding='async';
    image.referrerPolicy='no-referrer';
    image.src=large;
    try {
      await Promise.all([image.decode(),mainPhoto.decode().catch(()=>{})]);
      if(!image.naturalWidth || !mainPhoto.isConnected || mainPhoto.getAttribute('src')!==cover) return;
      if(image.naturalWidth<=mainPhoto.naturalWidth && mainPhoto.naturalWidth){
        mainPhoto.dataset.ksPhotoFull=cover;
        return;
      }
      const restore=()=>{
        mainPhoto.dataset.ksPhotoSource=cover;
        mainPhoto.dataset.ksPhotoFull=cover;
        mainPhoto.src=cover;
      };
      mainPhoto.addEventListener('error',restore,{once:true});
      mainPhoto.referrerPolicy='no-referrer';
      mainPhoto.dataset.ksPhotoSource=large;
      mainPhoto.src=large;
    } catch {
      mainPhoto.dataset.ksPhotoFull=cover;
    }
  }
  improveMainPhoto();
  const analogs=document.getElementById('tabs-ks-analogs');
  let loaded=false;
  async function showAlternatives(){
    if(loaded)return;
    const rail=analogs.querySelector('ul');
    loaded=true;analogs.setAttribute('aria-busy','true');
    rail.innerHTML='<li class="ks-equipment-empty">Подбираем аналоги…</li>';
    try {
      const products=await window.klimatAlternatives(id,category.slice(base.length-1));
      rail.innerHTML=products.map(alternative).join('')||'<li class="ks-equipment-empty">Других моделей в этом разделе пока нет.</li>';
    } catch {
      rail.innerHTML='<li class="ks-equipment-empty">Не удалось загрузить аналоги. <a href="'+category+'">Открыть раздел</a></li>';
      loaded=false;
    }finally{analogs.removeAttribute('aria-busy');}
  }
  const chooser=document.querySelector('.product-tabs__head');
  chooser.addEventListener('click',event=>{
    const item=event.target.closest('li');
    if(item===event.target) item.querySelector('a')?.click();
  });
  chooser.querySelector('a[href="#tabs-ks-analogs"]').addEventListener('click',showAlternatives);
  new MutationObserver(()=>{
    if (analogs.getAttribute('aria-hidden')==='false') showAlternatives();
  }).observe(analogs,{attributes:true,attributeFilter:['aria-hidden']});
  const route=()=>{if(location.hash==='#tabs-ks-analogs')showAlternatives();};
  window.addEventListener('hashchange',route);
  route();
})();
