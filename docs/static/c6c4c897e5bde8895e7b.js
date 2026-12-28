(function () {
    'use strict';

    var mouseAvailable = window.matchMedia('(any-hover: hover) and (any-pointer: fine)');
    var dotCount = 5;
  var cardSelector = 'main a.product-image, .additional-goods--watched .product-item__img-box > a, #tabs-ks-analogs .ks-pdp-analog-photo';
  var enhanced = new WeakSet(), sharedGalleries = new Map(), sharedPhotos = new Map();
  var warmQueue = [], warming = 0, tasks = new WeakMap();
  function drain() {
    while (warming < 3 && warmQueue.length) {
      warming++;
      Promise.resolve().then(warmQueue.shift()).catch(function () {}).finally(function () { warming--; drain(); });
    }
  }
  var observer = typeof IntersectionObserver === 'function' ? new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        observer.unobserve(entry.target);
        var task = tasks.get(entry.target);
        if (task) { warmQueue.push(task); drain(); }
      }
    });
  }, {rootMargin:'850px 0px'}) : null;
  // Resolve missing gallery metadata only when a listing card is actually visible.
  // Complete embedded galleries need no background network work at all.
  var metadataObserver = typeof IntersectionObserver === 'function' ? new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      metadataObserver.unobserve(entry.target);
      var task = tasks.get(entry.target);
      if (task) { warmQueue.push(task); drain(); }
    });
  }, {rootMargin:'0px'}) : null;

    function safePhoto(url, itemId) {
    if (typeof url !== 'string') return '';
    if (/^(?:https:\/\/klimat5ervis\.ru|\/klimat5ervis)?\/assets\/catalog-images-20261117\/[a-f0-9]{64}\.webp$/i.test(url)) return url;
    var curated = /^(?:https:\/\/klimat5ervis\.ru|\/klimat5ervis)?\/assets\/product-cards-20261117\/images\/(\d+)\/[\w-]+\.(?:avif|webp|jpe?g|png)$/i.exec(url);
    return curated && curated[1] === itemId ? url : safeNativePhoto(url, itemId, false);
  }

  function photoKey(url) {
    return typeof url === 'string' ? url.replace(/\/small_([^/]+)$/, '/$1').replace(/\.(?:avif|webp|jpe?g|png)$/i, '') : '';
  }

  // The finalized product gallery is authoritative for the cover and all additional photos.
  function safeNativePhoto(url, itemId, fullOnly) {
    if (typeof url !== 'string') return '';
    var m = /^(?:https:\/\/klimat5ervis\.ru|\/klimat5ervis)?\/upload\/shop_1\/(?:[\w-]+\/)*item_(\d+)\/([a-z0-9_-]+)\.(?:avif|webp|jpe?g|png)$/i.exec(url);
    if (!m || m[1] !== itemId || (fullOnly && /^small_/i.test(m[2]))) return '';
    var name = m[2].replace(/^small_/i, '');
    var explicit = /^(?:item_image(\d+)|item_(\d+)(?:_|$)|shop_property_file_(\d+)_)/i.exec(name);
    if (explicit && (explicit[1] || explicit[2] || explicit[3]) !== itemId) return '';
    return url;
  }

  function nativePairSource(url, full, itemId) {
    var source = safeNativePhoto(url, itemId, false);
    var target = safeNativePhoto(full, itemId, false);
    return source && target && photoKey(source) === photoKey(target) ? source : '';
  }

  function photosFromPage(html, itemId, catalogCover, coverFull) {
    var parsed = document.createElement('template');
    parsed.innerHTML = html;
    var wrapper = parsed.content.querySelector('[data-ks-product-gallery="' + itemId + '"]');
    // Never treat a missing or unverified gallery as a one-photo product.
    if (!wrapper) return window.klimatPreviewPhotos?.(parsed.content, itemId, catalogCover, dotCount) || null;
    var claimed = wrapper.getAttribute('data-ks-native-gallery-item');
    if (claimed && claimed !== itemId) return null;
    var gallery = wrapper.querySelector('.gallery') || wrapper;
    var galleryId = gallery.getAttribute('data-ks-native-gallery-item');
    if (galleryId && galleryId !== itemId) return null;
    var photos = gallery.querySelectorAll('[data-ks-gallery-slide][data-ks-slide-kind="photo"] img');
    if (!photos.length) return null;
    var thumbs = wrapper.querySelectorAll('.gallery-side img');
    var candidates = [], known = new Set(), unusable = 0;
    for (var i = 0; i < photos.length; i++) {
      var photo = photos[i];
      if (/черт[её]ж|\bdiagram\b/i.test(photo.getAttribute('alt') || '')) continue;
      var src = safePhoto(photo.getAttribute('src'), itemId);
      var full = safePhoto(photo.getAttribute('data-ks-photo-full'), itemId);
      // Some galleries use a thumbnail for both src and data-ks-photo-full.
      // A valid actual src is sufficient; do not reject selected-v1 for that.
      if (!src && full) src = full;
      if (!src) { unusable++; continue; }
      var key = photoKey(src);
      if (full && photoKey(full) !== key) full = '';
      var thumb = thumbs.length === photos.length && safePhoto(thumbs[i].getAttribute('src'), itemId);
      // Matching stems are reliable for native previews; paired curated hashes
      // are safe only inside the authoritative, equally sized gallery.
      if (thumb && photoKey(thumb) !== key && (safeNativePhoto(src,itemId,false) || safeNativePhoto(thumb,itemId,false))) thumb = '';
      var keys = [key, photoKey(full), photoKey(thumb)].filter(Boolean);
      if (keys.some(function(k){ return known.has(k); })) continue;
      keys.forEach(function(k){ known.add(k); });
      candidates.push({
        src:thumb || src, keys:keys,
        width:parseInt(photo.getAttribute('width') || '',10) || 0,
        height:parseInt(photo.getAttribute('height') || '',10) || 0
      });
    }
    if (!candidates.length) return null;
    if (candidates.length === 1 && unusable > 0) return null;
    var frames = [''];
    var first = candidates[0];
    var coverKeys = new Set([photoKey(catalogCover), photoKey(coverFull)].filter(Boolean));
    // Server-side verified maps provide the correct first paint. For unmapped
    // items, the existing PDP fallback request also corrects a stale cover.
    if (!first.keys.some(function(k){return coverKeys.has(k);})) {
      frames.coverSrc = first.src;
      frames.coverWidth = first.width;
      frames.coverHeight = first.height;
    }
    var seen = new Set(first.keys);
    for (var j = 1; j < candidates.length && frames.length < dotCount; j++) {
      var c = candidates[j];
      if (c.keys.some(function(k){return seen.has(k);})) continue;
      frames.push(c.src);
      c.keys.forEach(function(k){seen.add(k);});
    }
    return frames;
  }

    function catalogItemId(link, url, image) {
    if (url.origin !== window.location.origin || url.search || url.hash || !/^\/klimat5ervis\/category\/(?:[\w-]+\/){2,}$/.test(url.pathname)) return '';
    var ids = [];
    function add(value) { if (typeof value === 'string' && /^\d+$/.test(value)) ids.push(value); }
    var numeric = /\/(\d+)\/$/.exec(url.pathname);
    if (numeric) add(numeric[1]);
    ['data-ks-catalog-item-id', 'data-ks-native-gallery-item', 'data-ks-native-cover', 'data-ks-curated-cover', 'data-ks-analog-id'].forEach(function (attr) { add(link.getAttribute(attr)); });
    [image.getAttribute('src'), link.getAttribute('data-ks-native-cover-full')].forEach(function (source) {
      var own = /^(?:https:\/\/klimat5ervis\.ru|\/klimat5ervis)?\/upload\/shop_1\/(?:[\w-]+\/)*item_(\d+)\//.exec(source || '');
      if (own) add(own[1]);
    });
    add(image.getAttribute('data-ks-native-analog-item'));
    var curated = /^(?:https:\/\/klimat5ervis\.ru|\/klimat5ervis)?\/assets\/product-cards-20261117\/images\/(\d+)\//.exec(image.getAttribute('src') || '');
    if (curated) add(curated[1]);
    var card = link.closest('article.product, .additional-goods__card.product-item, .ks-pdp-analog-card');
    var cart = card && card.querySelector('a[href^="/klimat5ervis/category/cart/?add="]');
    if (cart) {
      var cartURL = new URL(cart.href);
      if (cartURL.origin === url.origin && cartURL.pathname === '/klimat5ervis/category/cart/') add(cartURL.searchParams.get('add'));
    }
    return ids.length && ids.every(function (value) { return value === ids[0]; }) ? ids[0] : '';
  }

  // A v8 preview is only a smaller representation of an already verified
  // HostCMS photo. Missing files must never disable the native frame.
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  const previewURL=/^(?:https:\/\/klimat5ervis\.ru|\/klimat5ervis)?\/assets\/ks-store-r8\/media\/ks8\/[a-z0-9_-]+\.webp$/i;
  let activeStop=null;
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&activeStop)activeStop()});
  window.addEventListener('pagehide',()=>{if(activeStop)activeStop()});
  function loadPhoto(src){
    if(!sharedPhotos.has(src)){
      const flight=new Promise(resolve=>{
        const img=new Image();
        img.onload=async()=>{
          if(img.decode)try{await img.decode()}catch{if(!img.naturalWidth){resolve(false);return}}
          resolve(true);
        };
        img.onerror=()=>resolve(false);
        img.src=src;
      });
      // Only in-flight decodes are shared. Successfully displayed photos use
      // the browser's HTTP/image cache and can be evicted during long visits.
      sharedPhotos.set(src,flight);
      flight.then(()=>sharedPhotos.delete(src));
    }
    return sharedPhotos.get(src);
  }

  function enhance(link){
    if(enhanced.has(link))return;
    const image=link.querySelector(':scope > img[src]');
    const card=link.closest('article.product, .additional-goods__card.product-item, .ks-pdp-analog-card')||link;
    const analog=link.matches('.ks-pdp-analog-photo');
    const watched=link.closest('.additional-goods--watched');
    const extra=analog||!!watched||window.location.pathname==='/klimat5ervis/';
    const placement=watched?link.closest('.product-item__img-box'):link;
    const productLink=analog?card.querySelector('a.ks-pdp-analog-name[href]'):link;
    if(!image||!placement||!productLink?.href)return;
    // Slick clones the markup of an active slide, but not its event listeners.
    if(link.hasAttribute('data-ks-hover-cover-src')){
      if(link.hasAttribute('data-ks-hover-cover-srcset'))image.setAttribute('srcset',link.getAttribute('data-ks-hover-cover-srcset'));
      else image.removeAttribute('srcset');
      image.setAttribute('src',link.getAttribute('data-ks-hover-cover-src'));
    }
    let url;
    try{url=new URL(productLink.href)}catch{return}
    const itemId=catalogItemId(link,url,image);
    if(!itemId)return;
    enhanced.add(link);
    link.setAttribute('data-ks-catalog-hover-ready','1');
    let coverSrc=image.getAttribute('src'),coverSrcset=image.getAttribute('srcset');
    link.setAttribute('data-ks-hover-cover-src',coverSrc);
    if(coverSrcset!==null)link.setAttribute('data-ks-hover-cover-srcset',coverSrcset);
    if(placement.nextElementSibling?.classList.contains('ks-catalog-photo-dots'))placement.nextElementSibling.remove();
    const nativeCover=link.getAttribute('data-ks-native-gallery')==='selected-v1'
      &&link.getAttribute('data-ks-native-gallery-item')===itemId
      &&nativePairSource(coverSrc,link.getAttribute('data-ks-native-cover-full'),itemId)
      ?link.getAttribute('data-ks-native-cover-full'):'';
    let galleryRequest,frames,previews=[];
    let requested=0,shown=0,clickSequence=0;
    let hover=null;
    const dots=document.createElement('div'),buttons=[];
    dots.className='ks-catalog-photo-dots'+(extra?' ks-extra-photo-dots':'');
    if(extra){dots.style.visibility='hidden';dots.setAttribute('aria-hidden','true')}
    dots.setAttribute('role','group');
    dots.setAttribute('aria-label','Фотографии товара');
    for(let i=0;i<dotCount;i++){
      const button=document.createElement('button');
      button.type='button';
      if(extra)button.disabled=true;
      button.setAttribute('aria-label','Фото '+(i+1));
      button.setAttribute('aria-pressed',String(i===0));
      dots.appendChild(button);
      buttons.push(button);
    }
    placement.after(dots);
    function applyFrames(available){
      frames=available;
      buttons.forEach((button,index)=>{
        button.disabled=index>=frames.length;
        button.style.display=button.disabled?'none':'';
      });
      dots.style.visibility=frames.length>1?'':'hidden';
      dots.setAttribute('aria-hidden',String(frames.length<2));
    }
    try{
      const supplied=JSON.parse(link.getAttribute('data-ks-hover-frames')||'null');
      if(link.getAttribute('data-ks-gallery-sync')==='verified-20261209'
        &&link.getAttribute('data-ks-gallery-cleanup')==='reviewed-v1'
        &&Array.isArray(supplied)&&supplied.length>=1&&supplied.length<=dotCount
        &&supplied[0]===''&&supplied.slice(1).every(src=>safePhoto(src,itemId))){
        applyFrames(supplied);
        const compact=JSON.parse(link.getAttribute('data-ks8-frames')||'null');
        if(Array.isArray(compact)&&compact.length===frames.length){
          previews=compact.map(src=>typeof src==='string'&&previewURL.test(src)?src:'');
        }
      }
    }catch{/* Old or incomplete metadata keeps the product-page fallback. */}

    function discardCoverPreview(){
      coverSrcset=null;
      image.removeAttribute('srcset');
      image.removeAttribute('data-srcset');
      link.removeAttribute('data-ks-hover-cover-srcset');
    }
    function restore(){
      if(coverSrcset!==null)image.setAttribute('srcset',coverSrcset);
      else image.removeAttribute('srcset');
      image.setAttribute('src',coverSrc);
      setActive(0);
    }
    function fallback(){
      if(shown===0){
        if(!coverSrcset)return;
        discardCoverPreview();
        image.setAttribute('src',coverSrc);
      }else if(image.getAttribute('src')===previews[shown]){
        previews[shown]='';
        image.setAttribute('src',frames[shown]);
      }else{
        requested=0;restore();
      }
    }
    image.addEventListener('error',fallback);
    if(image.complete&&!image.naturalWidth&&coverSrcset)fallback();
    function loadGallery(){
      if(frames)return Promise.resolve(frames);
      if(galleryRequest)return galleryRequest;
      const key=itemId+'|'+url.href+'|'+coverSrc+'|'+nativeCover;
      if(!sharedGalleries.has(key)){
        const request=fetch(url.href,{credentials:'omit',redirect:'error'})
          .then(response=>response.ok?response.text():null)
          .then(html=>html?photosFromPage(html,itemId,coverSrc,nativeCover):null)
          .catch(()=>null);
        sharedGalleries.set(key,request);
        request.then(result=>{if(!result)sharedGalleries.delete(key)});
      }
      galleryRequest=sharedGalleries.get(key).then(available=>{
        if(!available){galleryRequest=null;return null}
        if(available.coverSrc&&safePhoto(available.coverSrc,itemId)&&available.coverSrc!==coverSrc){
          coverSrc=available.coverSrc;
          discardCoverPreview();
          link.setAttribute('data-ks-hover-cover-src',coverSrc);
          if(shown===0){
            image.setAttribute('src',coverSrc);
            if(image.hasAttribute('data-src'))image.setAttribute('data-src',coverSrc);
            if(available.coverWidth>0&&available.coverHeight>0){
              image.setAttribute('width',String(available.coverWidth));
              image.setAttribute('height',String(available.coverHeight));
            }
          }
        }
        applyFrames(available);
        return frames;
      }).catch(()=>{galleryRequest=null;return null});
      return galleryRequest;
    }

    function setActive(index){
      buttons[shown].setAttribute('aria-pressed','false');
      buttons[index].setAttribute('aria-pressed','true');
      shown=index;
    }
    function prepare(index){
      const session=hover;
      if(session?.staged[index])return session.staged[index];
      const frame={src:null};
      if(session)session.staged[index]=frame;
      frame.done=(async()=>{
        const preferred=previews[index];
        if(preferred){
          if(await loadPhoto(preferred))return preferred;
          previews[index]='';
          if(session&&session!==hover)return '';
        }
        // Never request a full image for a failed preview on a detached card.
        return link.isConnected&&await loadPhoto(frames[index])?frames[index]:'';
      })().then(src=>frame.src=src,()=>frame.src='');
      return frame;
    }
    function show(index){
      if(requested===index)return;
      requested=index;
      if(shown===index)return;
      if(index===0){restore();return}
      const token=++paintSequence;
      prepare(index).done.then(src=>{
        if(token!==paintSequence||requested!==index||!link.isConnected)return;
        if(!src){requested=shown;return}
        // While srcset is active, src is the fallback. Replace it first so
        // clearing srcset never fetches a full-size cover during a transition.
        image.setAttribute('src',src);
        image.removeAttribute('srcset');
        setActive(index);
        if(!reduced.matches&&image.animate)image.animate(
          [{translate:'5% 0',opacity:.83},{translate:'0 0',opacity:1}],
          {duration:125,easing:'ease-out'});
      });
    }
    let paintSequence=0;
    function stop(){
      if(hover){
        clearTimeout(hover.warm);
        clearTimeout(hover.timer);
        hover=null;
      }
      if(activeStop===stop)activeStop=null;
      clickSequence++;
      paintSequence++;
      show(0);
    }
    function schedule(session,delay){
      clearTimeout(session.timer);
      if(session.paused||reduced.matches||!mouseAvailable.matches)return;
      session.timer=setTimeout(()=>{
        if(session!==hover)return;
        session.timer=null;
        if(!link.isConnected||document.hidden){stop();return}
        if(!frames||frames.length<2)return;
        for(let off=1;off<frames.length;off++){
          const index=(session.index+off)%frames.length;
          // Respect the feed order while previous frames decode. All frames share one
          // waiting budget, so a stalled image cannot block the rest of the gallery.
          if(index && session.staged[index]?.src===null && performance.now()<session.readyBy){
            schedule(session,80);
            return;
          }
          if(index&&!session.staged[index]?.src)continue;
          session.index=index;
          show(index);
          schedule(session,570);
          return;
        }
      },delay);
    }
    function begin(x){
      if(activeStop&&activeStop!==stop)activeStop();
      activeStop=stop;
      const session=hover={x,index:shown,staged:[]};
      // A quick pass while scrolling never starts a batch of image requests.
      if(!reduced.matches)session.warm=setTimeout(async()=>{
        const available=await loadGallery();
        if(hover!==session||!available||!link.isConnected||available.length<2)return;
        session.readyBy=performance.now()+1200;
        for(let n=1;n<available.length;n++)prepare(n).done.then(src=>{
          // If every frame missed the deadline, wake up only after a successful load.
          if(src&&hover===session&&!session.timer)schedule(session,65);
        });
        if(!session.timer)schedule(session,65);
      },110);
      return session;
    }
    function choose(index){
      const seq=++clickSequence;
      loadGallery().then(available=>{
        if(!available||seq!==clickSequence||index>=available.length)return;
        if(hover)hover.index=index;
        show(index);
      });
    }
    function move(event){
      if(!mouseAvailable.matches||event.pointerType!=='mouse')return;
      if(dots.contains(event.target)){
        const session=hover||begin(event.clientX);
        session.paused=true;clearTimeout(session.timer);
        const index=buttons.indexOf(event.target);
        if(index>=0&&index!==session.index)choose(index);
        return;
      }
      const bounds=link.getBoundingClientRect();
      if(!bounds.width||event.clientX<bounds.left||event.clientX>bounds.right
        ||event.clientY<bounds.top||event.clientY>bounds.bottom){
        if(hover)stop();
        return;
      }
      const session=hover||begin(event.clientX);
      if(session.paused){session.paused=false;schedule(session,750)}
      if(event.type!=='pointermove'||Math.abs(event.clientX-session.x)<2)return;
      session.x=event.clientX;
      const seq=++clickSequence;
      loadGallery().then(available=>{
        if(!available||available.length<2||hover!==session||seq!==clickSequence)return;
        // Keep the short horizontal sweep of the existing HostCMS catalog.
        const sweep=Math.min(bounds.width,Math.max(40,available.length*16));
        const start=bounds.left+(bounds.width-sweep)/2;
        const index=Math.floor((session.x-start)/sweep*available.length);
        session.index=Math.max(0,Math.min(available.length-1,index));
        show(session.index);
        schedule(session,900);
      });
    }

    if(!frames&&metadataObserver&&!analog&&!watched){
      tasks.set(card,()=>{
        if(!card.isConnected||frames)return;
        const bounds=card.getBoundingClientRect();
        if(bounds.bottom<=0||bounds.top>=window.innerHeight){metadataObserver.observe(card);return}
        return loadGallery();
      });
      metadataObserver.observe(card);
    }else if(!frames&&observer&&(analog||watched)){
      tasks.set(card,()=>{if(card.isConnected&&!frames)return loadGallery()});
      observer.observe(card);
    }
    if(!frames)card.addEventListener('focusin',()=>{if(!frames)loadGallery()});
    if(analog&&!frames){
      const preload=()=>{if(link.isConnected&&!frames&&!galleryRequest){warmQueue.push(loadGallery);drain()}};
      if(window.requestIdleCallback)window.requestIdleCallback(preload,{timeout:1500});
      else setTimeout(preload,700);
    }
    dots.addEventListener('click',event=>{
      const index=buttons.indexOf(event.target);
      if(index<0)return;
      event.preventDefault();event.stopPropagation();
      if(hover){hover.paused=true;clearTimeout(hover.timer)}
      choose(index);
    });
    var swipeStart = null, swipeClickUntil = 0;
    card.addEventListener('pointerdown', function(event) {
      swipeClickUntil = 0; swipeStart = null;
      if (!event.isPrimary || (event.pointerType !== 'touch' && event.pointerType !== 'pen')) return;
      if (event.target.closest('button,input,select,textarea,.ks-catalog-photo-dots')) return;
      var r = link.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) return;
      if(hover)stop();
      swipeStart = {id:event.pointerId,x:event.clientX,y:event.clientY};
    }, true);
    card.addEventListener('pointercancel', function(event) { if (swipeStart && swipeStart.id === event.pointerId) swipeStart = null; }, true);
    card.addEventListener('pointerup', function(event) {
      if (!swipeStart || swipeStart.id !== event.pointerId) return;
      var dx=event.clientX-swipeStart.x, dy=event.clientY-swipeStart.y; swipeStart=null;
      if (Math.abs(dx)<35 || Math.abs(dx)<1.25*Math.abs(dy)) return;
      swipeClickUntil=Date.now()+650; if(event.cancelable) event.preventDefault();
      var sequence=++clickSequence;
      loadGallery().then(function(available) {
        if (!available || sequence !== clickSequence || available.length<2) return;
        var index=buttons.findIndex(function(button){return button.getAttribute('aria-pressed')==='true';});
        if(index<0) index=0;
        show(Math.max(0,Math.min(available.length-1,index+(dx<0?1:-1))));
      });
    }, true);
    card.addEventListener('click',function(event){
      if (swipeClickUntil && Date.now()<swipeClickUntil && event.detail!==0 && !event.target.closest('.ks-catalog-photo-dots')) {
        swipeClickUntil=0;event.preventDefault();event.stopImmediatePropagation();
      }
    },true);

    card.addEventListener('pointerenter',move);
    card.addEventListener('pointermove',move,{passive:true});
    card.addEventListener('pointerleave',event=>{
      if(event.pointerType==='mouse')stop();
    });
  }

  function initialize(root){
    if(!root||typeof root.querySelectorAll!=='function')return;
    if(root.matches?.(cardSelector))enhance(root);
    root.querySelectorAll(cardSelector).forEach(enhance);
  }
  for(const name of ['ks:catalog:append','ks:catalog:replace']){
    document.addEventListener(name,event=>initialize(event.detail?.root));
  }
  initialize(document);
  if(typeof MutationObserver==='function'&&document.body){
    new MutationObserver(records=>{
      for(const record of records)for(const node of record.addedNodes)if(node.nodeType===1)initialize(node);
    }).observe(document.body,{childList:true,subtree:true});
  }
}());
