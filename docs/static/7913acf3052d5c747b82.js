(function () {
    'use strict';

    var mouseAvailable = window.matchMedia('(any-hover: hover) and (any-pointer: fine)');
    var dotCount = 5;
  var cardSelector = 'main a.product-image, .ks-preview-favorite a.product-image, .additional-goods--watched .product-item__img-box > a, #tabs-ks-analogs .ks-pdp-analog-photo';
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

  function enhance(link) {
        if (enhanced.has(link)) return;
    var image = link.querySelector(':scope > img[src]');
    var card = link.closest('article.product, .additional-goods__card.product-item, .ks-pdp-analog-card') || link;
    var analog = link.matches('.ks-pdp-analog-photo');
    var watched = link.closest('.additional-goods--watched');
    var extra = analog || !!watched || window.location.pathname === '/';
    var placement = watched ? link.closest('.product-item__img-box') : link;
    var productLink = analog ? card.querySelector('a.ks-pdp-analog-name[href]') : link;
    if (!image || !placement || !productLink || !productLink.href) return;
    // Slick creates DOM clones; native event handlers are not cloned.
    if (link.hasAttribute('data-ks-hover-cover-src')) {
      image.setAttribute('src', link.getAttribute('data-ks-hover-cover-src'));
      if (link.hasAttribute('data-ks-hover-cover-srcset')) image.setAttribute('srcset', link.getAttribute('data-ks-hover-cover-srcset'));
      else image.removeAttribute('srcset');
    }
    var url;
    try { url = new URL(productLink.href); } catch (ignored) { return; }
    var itemId = catalogItemId(link, url, image);
    if (!itemId) return;
    enhanced.add(link);
    link.setAttribute('data-ks-catalog-hover-ready', '1');
    var coverSrc = image.getAttribute('src');
    var coverSrcset = image.getAttribute('srcset');
    link.setAttribute('data-ks-hover-cover-src', coverSrc);
    if (coverSrcset !== null) link.setAttribute('data-ks-hover-cover-srcset', coverSrcset);
    if (placement.nextElementSibling && placement.nextElementSibling.classList.contains('ks-catalog-photo-dots')) placement.nextElementSibling.remove();
        var cleanupMode = link.getAttribute('data-ks-gallery-cleanup');
        var nativeCover = link.getAttribute('data-ks-native-gallery') === 'selected-v1'
            && link.getAttribute('data-ks-native-gallery-item') === itemId
            && nativePairSource(coverSrc, link.getAttribute('data-ks-native-cover-full'), itemId)
            ? link.getAttribute('data-ks-native-cover-full') : '';
        var galleryRequest;
        var pageRequested = false;
        var frames;
        var hoverPending = false;
    /* card is resolved above for grid, watched and analog items. */
        var pointerX = null;
        var requested = 0;
        var shown = 0;
        var clickSequence = 0;
        var images = sharedPhotos;

        var dots = document.createElement('div');
        dots.className = 'ks-catalog-photo-dots' + (extra ? ' ks-extra-photo-dots' : '');
    if (extra) { dots.style.visibility = 'hidden'; dots.setAttribute('aria-hidden', 'true'); }
        dots.setAttribute('role', 'group');
        dots.setAttribute('aria-label', 'Фотографии товара');
        var buttons = [];

        function applyFrames(available) {
      frames = available;
      buttons.forEach(function (button, index) { button.disabled = index >= frames.length; button.style.display = button.disabled ? 'none' : ''; });
      dots.style.visibility = frames.length > 1 ? '' : 'hidden';
      dots.setAttribute('aria-hidden', frames.length > 1 ? 'false' : 'true');
    }
    function warmPhotos() {
      if (!frames || !mouseAvailable.matches) return Promise.resolve();
      return Promise.all(frames.slice(1).filter(function (src) { return src.indexOf('/small_') >= 0 || src.indexOf('/assets/') === 0; }).map(loadPhoto));
    }
    function loadGallery(explicit) {
      if (frames) return Promise.resolve(frames);
            if (explicit) pageRequested = true;
            if (galleryRequest) return galleryRequest;
            function loadPage() {
                // Do not start a PHP page request after a brief hover has ended.
                // Continue fetching once requested; never wait for the pointer to stop.
                        return fetch(url.href, { credentials: 'omit', redirect: 'error' })
                .then(function (response) {
                    if (!response.ok) throw new Error('Gallery unavailable');
                    return response.text();
                })
                .then(function (html) {
                    return html ? photosFromPage(html, itemId, coverSrc, nativeCover) : null;
                });
            }
    var key = itemId + '|' + url.href + '|' + coverSrc + '|' + nativeCover;
    var pending = sharedGalleries.get(key);
    if (!pending) {
            // Only the current server-verified complete sequence may bypass
            // the product page. Unmapped/new products use the existing bounded
            // visible-card fallback once; no extra stale curated JSON request.
            pending = loadPage().catch(function () { return null; });
      sharedGalleries.set(key, pending);
      pending.then(function(available){ if (!available) sharedGalleries.delete(key); }, function(){sharedGalleries.delete(key);});
    }
    galleryRequest = pending.then(function (available) {
      if (!available) { galleryRequest = undefined; return null; }
      if (available.coverSrc && safePhoto(available.coverSrc,itemId) && available.coverSrc !== coverSrc) {
        coverSrc = available.coverSrc;
        coverSrcset = null;
        link.setAttribute('data-ks-hover-cover-src',coverSrc);
        link.removeAttribute('data-ks-hover-cover-srcset');
        if (shown === 0) {
          image.removeAttribute('srcset');
          image.setAttribute('src',coverSrc);
          if (image.hasAttribute('data-src')) image.setAttribute('data-src',coverSrc);
          image.removeAttribute('data-srcset');
          if (available.coverWidth > 0 && available.coverHeight > 0) {
            image.setAttribute('width',String(available.coverWidth));
            image.setAttribute('height',String(available.coverHeight));
          }
        }
      }
      applyFrames(available);
      return frames;
    }).catch(function () { galleryRequest = undefined; return null; });
            return galleryRequest;
        }

        function setActive(index) {
            buttons[shown].setAttribute('aria-pressed', 'false');
            buttons[index].setAttribute('aria-pressed', 'true');
            shown = index;
        }

        function loadPhoto(src) {
            if (!images.has(src)) {
                images.set(src, new Promise(function (resolve) {
                    var preview = new Image();
                    preview.onload = function () { resolve(true); };
                    preview.onerror = function () { images.delete(src); resolve(false); };
                    preview.src = src;
                }));
            }
            return images.get(src);
        }

        function show(index) {
            if (requested === index) return;
            requested = index;
            if (shown === index) return;
            if (index === 0) {
                image.setAttribute('src', coverSrc);
                if (coverSrcset !== null) image.setAttribute('srcset', coverSrcset);
                setActive(0);
                return;
            }

            var src = frames[index];
            loadPhoto(src).then(function (loaded) {
                if (requested !== index || !link.isConnected) return;
                if (!loaded) { requested = shown; return; }
                image.removeAttribute('srcset');
                image.setAttribute('src', src);
                setActive(index);
            });
        }

        function showAtPointer() {
            var bounds = link.getBoundingClientRect();
            if (!bounds.width) return;
            // A short centered sweep makes nearby frames easier to reach with the mouse.
    var sweep = Math.min(bounds.width, Math.max(40, frames.length * 16));
    var sweepLeft = bounds.left + (bounds.width - sweep) / 2;
    var index = Math.floor((pointerX - sweepLeft) / sweep * frames.length);
            show(Math.max(0, Math.min(frames.length - 1, index)));
        }

        function move(event) {
      if (!mouseAvailable.matches || event.pointerType !== 'mouse') return;
      var bounds = link.getBoundingClientRect(), cardBounds = card.getBoundingClientRect();
      if (bounds.width < cardBounds.width * 0.6 && (event.clientX < bounds.left || event.clientX > bounds.right)) { pointerX = null; show(0); return; }
      pointerX = event.clientX;
      if (frames) showAtPointer();
      else if (!hoverPending) {
        hoverPending = true;
        loadGallery().then(function (available) {
          hoverPending = false;
          if (available && pointerX !== null) showAtPointer();
        });
      }
    }

    for (var index = 0; index < dotCount; index++) {
            var button = document.createElement('button');
            button.type = 'button';
      if (extra) button.disabled = true;
      button.setAttribute('aria-label', 'Фото ' + (index + 1));
            button.setAttribute('aria-pressed', index === 0 ? 'true' : 'false');
            dots.appendChild(button);
            buttons.push(button);
        }
        placement.after(dots);
    try {
      var supplied = JSON.parse(link.getAttribute('data-ks-hover-frames') || 'null');
      if (link.getAttribute('data-ks-gallery-sync') === 'verified-20261209' && cleanupMode === 'reviewed-v1' && Array.isArray(supplied) && supplied.length >= 1 && supplied.length <= dotCount && supplied[0] === '' && supplied.slice(1).every(function(src) { return !!safePhoto(src,itemId); })) applyFrames(supplied);
    } catch (ignored) {}
    var listingCard = !analog && !watched;
    if (listingCard) {
      // Existing dots must resolve to their authoritative count, including on touch.
      // Do not prefetch full product pages below the fold or warm unselected photos.
      if (!frames && metadataObserver) {
        tasks.set(card, function () {
          var bounds = card.getBoundingClientRect();
          if (!card.isConnected || frames) return;
          if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) { metadataObserver.observe(card); return; }
          return loadGallery(true);
        });
        metadataObserver.observe(card);
      }
      card.addEventListener('focusin', function () { if (!frames) loadGallery(true); });
    } else if (observer) {
      tasks.set(card, function () {
        var bounds = card.getBoundingClientRect();
        if (!card.isConnected) return;
        if (!extra && (bounds.bottom < -850 || bounds.top > window.innerHeight + 850)) { observer.observe(card); return; }
        return loadGallery(true).then(function(available) { if(available) warmPhotos(); });
      });
      observer.observe(card);
    }
    // A hidden analog tab has no intersection until opened. Fetch its bounded metadata during idle,
    // without waiting for the first pointer movement; previews are warmed only near the viewport.
    if (analog && !frames) {
      var preload = function(){ if(link.isConnected && !frames && !galleryRequest) { warmQueue.push(function(){return loadGallery(true);}); drain(); } };
      if (typeof window.requestIdleCallback === 'function') window.requestIdleCallback(preload, {timeout:1500});
      else window.setTimeout(preload, 700);
    }

        dots.addEventListener('click', function (event) {
            var index = buttons.indexOf(event.target);
            if (index < 0) return;
      event.preventDefault(); event.stopPropagation();
      var sequence = ++clickSequence;
            loadGallery(true).then(function (available) {
                if (available && sequence === clickSequence && index < available.length) show(index);
            });
        });
        // Touch/pen swipe on the image. Use the same frame loader/selector as the dots.
    var swipeStart = null, swipeClickUntil = 0;
    card.addEventListener('pointerdown', function(event) {
      swipeClickUntil = 0; swipeStart = null;
      if (!event.isPrimary || (event.pointerType !== 'touch' && event.pointerType !== 'pen')) return;
      if (event.target.closest('button,input,select,textarea,.ks-catalog-photo-dots')) return;
      var r = link.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) return;
      swipeStart = {id:event.pointerId,x:event.clientX,y:event.clientY};
    }, true);
    card.addEventListener('pointercancel', function(event) { if (swipeStart && swipeStart.id === event.pointerId) swipeStart = null; }, true);
    card.addEventListener('pointerup', function(event) {
      if (!swipeStart || swipeStart.id !== event.pointerId) return;
      var dx=event.clientX-swipeStart.x, dy=event.clientY-swipeStart.y; swipeStart=null;
      if (Math.abs(dx)<35 || Math.abs(dx)<1.25*Math.abs(dy)) return;
      swipeClickUntil=Date.now()+650; if(event.cancelable) event.preventDefault();
      var sequence=++clickSequence;
      loadGallery(true).then(function(available) {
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
    card.addEventListener('pointerenter', move);
        card.addEventListener('pointermove', move);
        card.addEventListener('pointerleave', function (event) {
            if (event.pointerType !== 'mouse') return;
            pointerX = null;

            show(0);
        });
    }

    function initialize(root) {
        if (!root || typeof root.querySelectorAll !== 'function') return;
        if (typeof root.matches === 'function' && root.matches(cardSelector)) enhance(root);
    root.querySelectorAll(cardSelector).forEach(enhance);
    }

    document.addEventListener('ks:catalog:append', function (event) {
        initialize(event.detail && event.detail.root);
    });
      initialize(document);
  if (typeof MutationObserver === 'function' && document.body) {
    new MutationObserver(function(records){ records.forEach(function(record) { record.addedNodes.forEach(function(node) { if(node.nodeType===1) initialize(node); }); }); }).observe(document.body,{childList:true,subtree:true});
  }
}());
