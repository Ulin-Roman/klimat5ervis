(() => {
  'use strict';
  const el = (tag, cls, text) => { const node = document.createElement(tag); if (cls) node.className = cls; if (text != null) node.textContent = text; return node; };
  function action(label, symbol, cls) { const b = el('button', cls, symbol); b.type = 'button'; b.setAttribute('aria-label', label); return b; }
  function openLink(href, text, cls) { const a = el('a', cls, text); a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer nofollow'; return a; }
  function safeSource(value) { try { const u = new URL(value); return u.protocol === 'https:' && !u.username && !u.password ? u.href : ''; } catch (_) { return ''; } }
  const productDetailsCache = new Map();
  function productPath(value) {
    try { const u = new URL(value, location.origin); return u.origin === location.origin && /^\/klimat5ervis\/category\/(?:[a-z0-9._-]+\/){2,}$/i.test(u.pathname) && !u.pathname.includes('/../') ? u.pathname : ''; } catch (_) { return ''; }
  }
  function imagePath(value) {
    if (typeof value !== 'string' || !value.trim()) return '';
    try { const u = new URL(value, location.origin); return u.protocol === 'https:' && !u.username && !u.password ? u.href : ''; } catch (_) { return ''; }
  }
  function priceText(root, selector) {
    const box = root.querySelector(selector); if (!box) return '';
    const ins = box.querySelector('ins');
    if (ins) return ins.textContent.trim();
    const clone = box.cloneNode(true); clone.querySelectorAll('del').forEach(n => n.remove());
    return clone.textContent.trim();
  }
  function primaryProduct(doc, path) {
    const root = doc.querySelector('[data-ks-product-card]'); if (!root) return null;
    const name = root.querySelector('h1')?.textContent.trim(); if (!name) return null;
    // Use the actual product's canonical first photo, never the currently active slide.
    const linked = root.querySelector('link[itemprop="image"][href], meta[itemprop="image"][content]');
    const firstSlide = root.querySelector('[data-ks-gallery-slide][data-ks-slide-kind="photo"][aria-label^="1 "] img')
      || root.querySelector('[data-ks-gallery-slide][data-ks-slide-kind="photo"] img')
      || root.querySelector('[data-ks-gallery-thumb="0"] img')
      || root.querySelector('[id^="ks-pdp-gallery-"] img, .product-card__gallery img');
    const primaryImage = imagePath(linked?.getAttribute('href') || linked?.getAttribute('content') || firstSlide?.getAttribute('data-ks-photo-source') || firstSlide?.getAttribute('src') || '');
    let price = priceText(root, '.product-card__price');
    if (!price) { const amount = Number(root.querySelector('meta[itemprop="price"]')?.getAttribute('content')); if (amount > 0) price = new Intl.NumberFormat('ru-RU').format(amount) + ' ₽'; }
    return { path, name, price, regular: root.querySelector('.product-card__price del')?.textContent.trim() || '', image: primaryImage };
  }
  function localProduct(path) {
    if (path === productPath(location.pathname)) return primaryProduct(document,path);
    for (const a of document.querySelectorAll('.product-item__text a[href]')) {
      if (productPath(a.getAttribute('href')) !== path) continue;
      const card = a.closest('.product-item'); if (!card) continue;
      const name = a.textContent.trim(); // A listing's carousel may show a different angle. Resolve the PDP before displaying its photo.
      if (name) return {path, name, price: priceText(card,'.product-item__price'), regular: card.querySelector('.product-item__price del')?.textContent.trim() || '', image: ''};
    }
    return null;
  }
  function loadProduct(path) {
    if (!productDetailsCache.has(path)) {
      const promise = fetch(path,{credentials:'same-origin'}).then(async r => {
        if (!r.ok || productPath(r.url) !== path) return null;
        const doc = new DOMParser().parseFromString(await r.text(),'text/html');
        return primaryProduct(doc,path);
      }).catch(() => null);
      productDetailsCache.set(path,promise);
      promise.then(value => { if (!value) productDetailsCache.delete(path); });
    }
    return productDetailsCache.get(path);
  }
  function chevron(button, previous) {
    if (!button) return;
    const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 24 24'); svg.setAttribute('aria-hidden','true'); svg.setAttribute('focusable','false');
    const path = document.createElementNS('http://www.w3.org/2000/svg','path');
    path.setAttribute('d', previous ? 'M15.5 5.5 9 12l6.5 6.5' : 'M8.5 5.5 15 12l-6.5 6.5');
    path.setAttribute('fill','none'); path.setAttribute('stroke','currentColor'); path.setAttribute('stroke-width','2'); path.setAttribute('stroke-linecap','round'); path.setAttribute('stroke-linejoin','round'); svg.append(path);
    button.replaceChildren(svg);
  }
  function init(strip) {
    if (strip.dataset.ksMediaReady) return;
    const track = strip.querySelector('[data-ks-media-track]');
    const tiles = [...strip.querySelectorAll('[data-ks-media-tile]')];
    if (!track || !tiles.length) return;
    strip.dataset.ksMediaReady = '1';
    const prev = strip.querySelector('[data-ks-media-prev]'), next = strip.querySelector('[data-ks-media-next]'), controls = strip.querySelector('[data-ks-media-controls]');
    chevron(prev,true); chevron(next,false);
    let context = {}; try { context = JSON.parse(strip.dataset.ksMediaContext || '{}'); } catch (_) {}
    const items = tiles.map(tile => ({ tile, type: tile.dataset.ksMediaType, key: tile.dataset.ksMediaKey, url: tile.href, thumb: tile.querySelector('img')?.src || '' }));
    const byKey = new Map();
    items.forEach((item, i) => { if (!byKey.has(item.key)) byKey.set(item.key, []); byKey.get(item.key).push(i); });
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    function updateArrows() {
      const overflow = track.scrollWidth > strip.clientWidth + 3;
      strip.classList.toggle('ks-review-media-strip--overflow', overflow);
      const max = Math.max(0, track.scrollWidth - track.clientWidth);
      if (controls) controls.hidden = !overflow || max < 4;
      if (prev) prev.disabled = track.scrollLeft <= 3;
      if (next) next.disabled = track.scrollLeft >= max - 3;
    }
    const slide = dir => track.scrollBy({ left: dir * Math.max(120, track.clientWidth - 100), behavior: calm.matches ? 'auto' : 'smooth' });
    prev?.addEventListener('click', () => slide(-1)); next?.addEventListener('click', () => slide(1));
    track.addEventListener('scroll', updateArrows, { passive: true });
    if ('ResizeObserver' in window) new ResizeObserver(updateArrows).observe(track); else window.addEventListener('resize', updateArrows);
    updateArrows();
    const dialog = el('dialog', 'ks-review-gallery-dialog');
    if (typeof dialog.showModal !== 'function') return;
    dialog.setAttribute('aria-label', 'Просмотр фото и видео из отзывов');
    const counter = el('span', 'ks-review-gallery-counter'); counter.setAttribute('aria-live', 'polite');
    const close = action('Закрыть галерею', '×', 'ks-review-gallery-close');
    const layout = el('div', 'ks-review-gallery-layout');
    const stage = el('div', 'ks-review-gallery-stage');
    const canvas = el('div', 'ks-review-gallery-canvas');
    const left = action('Предыдущий материал', '‹', 'ks-review-gallery-nav ks-review-gallery-nav--prev');
    const right = action('Следующий материал', '›', 'ks-review-gallery-nav ks-review-gallery-nav--next');
    chevron(left,true); chevron(right,false);
    stage.append(canvas);
    const side = el('aside', 'ks-review-gallery-side');
    const sideScroll = el('div', 'ks-review-gallery-side-scroll');
    const productBox = el('div', 'ks-review-gallery-product'); productBox.hidden = true;
    const info = el('div', 'ks-review-gallery-info');
    const thumbTrack = el('div', 'ks-review-gallery-thumbs'); thumbTrack.setAttribute('aria-label', 'Медиа этого отзыва');
    const details = el('div', 'ks-review-gallery-details');
    sideScroll.append(info, thumbTrack, details); side.append(sideScroll, productBox); layout.append(stage, side); dialog.append(layout, left, right, close, counter); (strip.closest('#tabs-ks-reviews') || document.body).append(dialog);
    let index = 0, opener = null;
    function showProduct(product) {
      if (!product?.name || !product.path) return;
      const link = el('a','ks-review-gallery-product-link'); link.href = product.path;
      if (product.image) { const img = el('img','ks-review-gallery-product-image'); img.src = product.image; img.alt = ''; img.decoding = 'async'; link.append(img); }
      const text = el('div','ks-review-gallery-product-text');
      if (product.price) { const prices = el('div','ks-review-gallery-product-prices'); const current = el('strong','ks-review-gallery-product-price',product.price); prices.append(current); if (product.regular && product.regular.replace(/\D/g,'') !== product.price.replace(/\D/g,'')) { current.classList.add('ks-review-gallery-product-price--sale'); const regular = el('del','ks-review-gallery-product-regular',product.regular); regular.setAttribute('aria-label','Обычная цена: ' + product.regular); prices.append(regular); } text.append(prices); }
      text.append(el('span','ks-review-gallery-product-name',product.name)); link.append(text);
      productBox.replaceChildren(link); productBox.hidden = false;
    }
    function renderProduct(data,i) {
      productBox.replaceChildren(); productBox.hidden = true;
      const path = productPath(data.path || location.pathname); if (!path) return;
      const local = localProduct(path);
      if (local) showProduct(local);
      if (!local || !local.image || !local.price) loadProduct(path).then(result => {
        if (index === i && result && dialog.open) showProduct(result);
      });
    }
    function render(i) {
      if (i < 0 || i >= items.length) return;
      index = i; const item = items[i]; const data = context[item.key] || {};
      canvas.replaceChildren(); info.replaceChildren(); thumbTrack.replaceChildren(); details.replaceChildren();
      counter.textContent = String(i + 1) + ' / ' + items.length;
      left.disabled = i === 0; right.disabled = i === items.length - 1;
      if (item.type === 'image') {
        const img = el('img', 'ks-review-gallery-full'); img.src = item.url; img.alt = 'Фото к отзыву' + (data.author ? ': ' + data.author : ''); img.referrerPolicy = 'no-referrer';
        img.addEventListener('error', () => { if (index !== i) return; canvas.replaceChildren(el('p', '', 'Не удалось загрузить фото.'), openLink(item.url, 'Открыть оригинал', 'ks-review-gallery-cta')); });
        canvas.append(img);
      } else if (item.type === 'video') {
        const video = el('video', 'ks-review-gallery-full'); video.controls = true; video.playsInline = true; video.preload = 'metadata'; video.src = item.url;
        if (item.thumb) video.poster = item.thumb; canvas.append(video);
        video.addEventListener('error', () => { if (index !== i) return; canvas.replaceChildren(el('p', '', 'Видео недоступно для встроенного просмотра.'), openLink(item.url, 'Открыть видео', 'ks-review-gallery-cta')); });
      } else {
        let embed = '';
        try {
          const u = new URL(item.url);
          if (u.protocol === 'https:' && !u.port && !u.username && !u.password) {
            if (u.hostname === 'runtime.strm.yandex.ru' && /^\/player\/video\/[A-Za-z0-9]+$/.test(u.pathname)) embed = u.origin + u.pathname;
            else if (item.type === 'embed' && ((u.hostname === 'www.youtube-nocookie.com' && /^\/embed\/[A-Za-z0-9_-]{11}$/.test(u.pathname)) || (u.hostname === 'rutube.ru' && /^\/play\/embed\/[a-f0-9]{32}\/?$/.test(u.pathname)))) embed = u.href;
          }
        } catch (_) {}
        if (embed) {
          const player = el('iframe', 'ks-review-gallery-embed');
          player.title = 'Видео к отзыву' + (data.author ? ': ' + data.author : '');
          player.setAttribute('allow', 'autoplay; encrypted-media; fullscreen; picture-in-picture');
          player.setAttribute('allowfullscreen', '');
          player.src = embed;
          canvas.append(player, openLink(embed, 'Открыть оригинал', 'ks-review-gallery-video-fallback'));
        } else {
          const placeholder = el('div', 'ks-review-gallery-video-placeholder');
          if (item.thumb) { const poster = el('img','ks-review-gallery-video-cover'); poster.src = item.thumb; poster.alt = 'Обложка видео'; poster.referrerPolicy = 'no-referrer'; placeholder.append(poster); }
          else placeholder.append(el('div', 'ks-review-gallery-play-large', '▶'));
          placeholder.append(el('p', '', 'Видео к отзыву'), openLink(item.url, 'Смотреть видео в источнике', 'ks-review-gallery-cta')); canvas.append(placeholder);
        }
      }
      const rating = Number.isInteger(data.rating) && data.rating >= 1 && data.rating <= 5 ? data.rating : null;
      const row = el('div', 'ks-review-gallery-meta');
      if (rating !== null) {
        const score = el('span', 'ks-review-gallery-stars'); score.setAttribute('aria-label', 'Оценка ' + rating + ' из 5');
        score.append(el('span', '', '★'.repeat(rating)), el('span', 'ks-review-gallery-stars-empty', '★'.repeat(5 - rating))); row.append(score);
      } else row.append(el('span', 'ks-review-gallery-unrated', 'Без оценки'));
      const author = el('strong', 'ks-review-gallery-author', data.author || 'Покупатель');
      if (data.source && safeSource(data.sourceUrl)) {
        const label = panel?.querySelector('[data-review-sort-id="' + CSS.escape(item.key) + '"] .ks-er__author-source[title]');
        const sourceNote = label?.title || (data.source + ' · ' + new URL(data.sourceUrl).hostname);
        author.setAttribute('aria-label', author.textContent + ' · ' + sourceNote);
      }
      row.append(author); info.append(row);
      const shownDate = String(data.date || '').trim();
      const cityName = String(data.city || '').trim().replace(/^(?:г(?:\.\s*|\s+)|город\s+)/i, '').trim();
      if (shownDate || cityName) {
        const date = el('div', 'ks-review-gallery-date');
        if (shownDate) {
          const dateValue = el('span', 'ks-review-gallery-date-value', shownDate);
          if (data.dateNote) dateValue.setAttribute('aria-label', shownDate + ', ' + data.dateNote);
          date.append(dateValue);
        }
        if (cityName) date.append(el('span', 'ks-review-gallery-city', 'г. ' + cityName));
        info.append(date);
      }
      if (data.area && typeof data.path === 'string' && /^\/klimat5ervis\/category\/(?:(?!\.{1,2}\/)[a-z0-9._-]+\/){2,}$/i.test(data.path)) { const a = el('a', 'ks-review-gallery-area', 'Рекомендуемая площадь: ' + data.area); a.href = data.path; info.append(a); }
      for (const n of byKey.get(item.key) || [i]) {
        const sibling = items[n]; const button = action((sibling.type === 'image' ? 'Фото' : 'Видео') + ' ' + (n + 1), '', 'ks-review-gallery-thumb');
        if (sibling.thumb) { const img = el('img'); img.src = sibling.thumb; img.alt = ''; img.loading = 'lazy'; img.referrerPolicy = 'no-referrer'; button.append(img); }
        if (sibling.type !== 'image') button.append(el('span', 'ks-review-gallery-thumb-play', '▶'));
        button.setAttribute('aria-pressed', n === i ? 'true' : 'false'); button.addEventListener('click', () => render(n)); thumbTrack.append(button);
      }
      for (const [field, title] of [['pros', 'Достоинства'], ['cons', 'Недостатки'], ['body', 'Комментарий']]) {
        if (typeof data[field] !== 'string' || !data[field].trim()) continue;
        const block = el('section'); block.append(el('strong', '', title), el('p', '', data[field])); details.append(block);
      }

      sideScroll.scrollTop = 0; renderProduct(data,i);
    }
    function show(i, from) { opener = from; render(i); if (!dialog.open) { dialog.showModal(); document.body.classList.add('ks-review-gallery-open'); close.focus(); } }
    function intercept(event, i, from) { if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || (event.button != null && event.button !== 0)) return; event.preventDefault(); event.stopPropagation(); show(i, from); }
    tiles.forEach((tile, i) => tile.addEventListener('click', event => intercept(event, i, tile)));
    const panel = strip.closest('#tabs-ks-reviews');
    panel?.addEventListener('click', event => {
      const a = event.target.closest?.('a[data-er-image], a[data-ks-review-photo], a[data-er-video-link]');
      if (!a || !panel.contains(a)) return;
      const key = a.closest('[data-review-sort-id]')?.dataset.reviewSortId;
      const i = items.findIndex(item => item.url === a.href && item.key === key);
      if (i >= 0) intercept(event, i, a);
    }, true);
    close.addEventListener('click', () => dialog.close());
    left.addEventListener('click', () => render(index - 1)); right.addEventListener('click', () => render(index + 1));
    dialog.addEventListener('keydown', event => { if (event.target instanceof HTMLVideoElement) return; if (event.key === 'ArrowLeft') { event.preventDefault(); render(index - 1); } if (event.key === 'ArrowRight') { event.preventDefault(); render(index + 1); } });
    dialog.addEventListener('click', event => { if (event.target === dialog) { const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); } });
    dialog.addEventListener('close', () => { canvas.replaceChildren(); document.body.classList.remove('ks-review-gallery-open'); if (opener?.isConnected) opener.focus({ preventScroll: true }); });
  }
  const boot = () => document.querySelectorAll('[data-ks-review-media-strip]').forEach(init);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true }); else boot();
  document.addEventListener('ks-review-scope-mounted', event => event.detail.panel.querySelectorAll('[data-ks-review-media-strip]').forEach(init));
})();
