(() => {
  'use strict';

  const pageSize = 6;
  const mediaButtons = 'a[data-er-image], button[data-er-embed]';

  function makeButton(className, text) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = className;
    button.textContent = text;
    return button;
  }

  function mediaUrl(value) {
    if (!value) return '';
    try {
      const url = new URL(value, document.baseURI);
      return url.protocol === 'https:' && !url.username && !url.password ? url.href : '';
    } catch {
      return '';
    }
  }

  function makeGallery(section) {
    const dialog = document.createElement('dialog');
    if (typeof dialog.showModal !== 'function') return null;
    dialog.className = 'ks-er-dialog';
    dialog.setAttribute('aria-label', 'Фотографии из отзыва');
    const surface = document.createElement('div');
    surface.className = 'ks-er-dialog__surface';

    const header = document.createElement('div');
    header.className = 'ks-er-dialog__header';
    const position = document.createElement('span');
    position.setAttribute('aria-live', 'polite');
    const fullscreen = makeButton('ks-er-dialog__button', 'Во весь экран');
    fullscreen.setAttribute('aria-pressed', 'false');
    const close = makeButton('ks-er-dialog__button', 'Закрыть');
    close.autofocus = true;
    header.append(position, fullscreen, close);

    const figure = document.createElement('figure');
    figure.className = 'ks-er-dialog__figure';
    const image = document.createElement('img');
    image.decoding = 'async';
    image.referrerPolicy = 'no-referrer';
    const original = document.createElement('a');
    original.textContent = 'Открыть оригинал фотографии';
    original.target = '_blank';
    original.rel = 'noopener noreferrer';
    original.hidden = true;
    figure.append(image, original);

    const controls = document.createElement('div');
    controls.className = 'ks-er-dialog__navigation';
    const previous = makeButton('ks-er-dialog__button', 'Предыдущая');
    const next = makeButton('ks-er-dialog__button', 'Следующая');
    controls.append(previous, next);
    surface.append(header, figure, controls);
    dialog.append(surface);
    section.append(dialog);

    let photos = [];
    let index = 0;
    let opener = null;

    function render() {
      const photo = photos[index];
      if (!photo) return;
      image.hidden = false;
      original.hidden = true;
      image.alt = photo.alt;
      image.src = photo.url;
      original.href = photo.url;
      position.textContent = `Фото ${index + 1} из ${photos.length}`;
      controls.hidden = photos.length < 2;
    }

    function step(direction) {
      if (photos.length < 2) return;
      index = (index + direction + photos.length) % photos.length;
      render();
    }

    function setExpanded(expanded) {
      fullscreen.setAttribute('aria-pressed', String(expanded));
      fullscreen.textContent = expanded ? 'Выйти из полноэкранного режима' : 'Во весь экран';
    }

    previous.addEventListener('click', () => step(-1));
    next.addEventListener('click', () => step(1));
    image.addEventListener('error', () => {
      image.hidden = true;
      original.hidden = false;
    });
    close.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    });
    dialog.addEventListener('keydown', event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      step(event.key === 'ArrowLeft' ? -1 : 1);
    });
    fullscreen.addEventListener('click', async () => {
      if (document.fullscreenElement === surface) {
        await document.exitFullscreen().catch(() => {});
        return;
      }
      if (dialog.classList.contains('ks-er-dialog--expanded')) {
        dialog.classList.remove('ks-er-dialog--expanded');
        setExpanded(false);
        return;
      }
      if (document.fullscreenEnabled && surface.requestFullscreen) {
        try {
          await surface.requestFullscreen();
          return;
        } catch {
          if (!dialog.open) return;
        }
      }
      dialog.classList.add('ks-er-dialog--expanded');
      setExpanded(true);
    });
    document.addEventListener('fullscreenchange', () => {
      setExpanded(document.fullscreenElement === surface || dialog.classList.contains('ks-er-dialog--expanded'));
    });
    dialog.addEventListener('close', () => {
      if (document.fullscreenElement === surface) document.exitFullscreen().catch(() => {});
      dialog.classList.remove('ks-er-dialog--expanded');
      setExpanded(false);
      photos = [];
      image.removeAttribute('src');
      if (opener?.isConnected && !opener.closest('[hidden]')) opener.focus();
      opener = null;
    });

    return link => {
      const card = link.closest('[data-er-card]');
      if (!card) return false;
      photos = Array.from(card.querySelectorAll('a[data-er-image]'), anchor => ({
        anchor,
        url: mediaUrl(anchor.getAttribute('href')),
        alt: anchor.querySelector('img')?.alt || 'Фотография покупателя'
      })).filter(photo => photo.url);
      index = photos.findIndex(photo => photo.anchor === link);
      if (index === -1) return false;
      opener = link;
      render();
      dialog.showModal();
      return true;
    };
  }

  function activateEmbed(button) {
    const url = mediaUrl(button.dataset.erEmbed);
    if (!url) return;
    const frame = document.createElement('iframe');
    frame.className = 'ks-er__player';
    frame.title = button.dataset.erTitle || 'Видео покупателя';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.allow = 'fullscreen; picture-in-picture';
    frame.allowFullscreen = true;
    frame.src = url;
    button.replaceWith(frame);
    frame.focus();
    return frame;
  }

  function compareReviews(left, right, mode) {
    const byRating = mode.startsWith('rating');
    const first = byRating ? left.rating : left.date;
    const second = byRating ? right.rating : right.date;
    if (first === null && second !== null) return 1;
    if (second === null && first !== null) return -1;
    if (first !== second) return (first < second ? -1 : 1) * (mode.endsWith('-asc') ? 1 : -1);
    return left.index - right.index;
  }

  // External review voting is deliberately independent of first-party review IDs,
  // pagination and structured data. The server remains authoritative on reload.
  function setupHelpful(section, cards, eventRoot = section, sourceProductId = null) {
    const productId = sourceProductId || section.dataset.erProductId;
    if (!/^[1-9][0-9]{0,11}$/.test(productId || '')) return;
    const validId = id => typeof id === 'string' && /^[A-Za-z0-9_.:-]{1,128}$/.test(id);
    const selector = 'button[data-er-review-helpful]';
    const buttons = new Map();
    for (const { card } of cards) {
      for (const button of card.querySelectorAll(selector)) {
        const id = button.dataset.erReviewHelpful;
        if (!validId(id) || !['up', 'down'].includes(button.dataset.ksVoteDirection)) continue;
        if (!buttons.has(id)) buttons.set(id, []);
        buttons.get(id).push(button);
      }
    }
    if (!buttons.size) return;

    const api = '/klimat5ervis/assets/product-cards-20261117/site-reviews-api.php';
    const states = new Map();
    const pending = new Set();
    const writes = new Set();
    let observer = null;
    let hydration = null;
    let ready = false;
    let tokenRequest = null;

    async function request(action, options = {}) {
      const query = new URLSearchParams({ action, product_id: productId });
      const response = await fetch(`${api}?${query}`, { credentials: 'same-origin', cache: 'no-store', ...options });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.ok) {
        const error = new Error('Не удалось сохранить голос. Попробуйте ещё раз.');
        error.status = response.status;
        throw error;
      }
      return result;
    }

    function confirmedState(row) {
      const raw = row?.vote;
      const vote = raw === 'up' || raw === 1 ? 'up' : raw === 'down' || raw === -1 ? 'down' : raw === 'none' || raw === 0 ? 'none' : null;
      if (!validId(row?.review_id) || vote === null || !Number.isSafeInteger(row.helpful_count) || row.helpful_count < 0
          || !Number.isSafeInteger(row.unhelpful_count) || row.unhelpful_count < 0) throw new Error('Invalid helpful state');
      return { up: row.helpful_count, down: row.unhelpful_count, vote };
    }

    function refresh(id) {
      const pair = buttons.get(id);
      if (!pair) return;
      const state = states.get(id);
      for (const button of pair) {
        const direction = button.dataset.ksVoteDirection;
        const count = state ? state[direction] : Number(button.dataset.erReviewHelpfulCount) || 0;
        if (state) {
          button.dataset.erReviewHelpfulCount = String(count);
          button.setAttribute('aria-pressed', state.vote === direction ? 'true' : 'false');
          const node = button.querySelector('.ks-own-review-helpful-count');
          if (node) { node.textContent = String(count); node.hidden = count === 0; }
        }
        const label = direction === 'up' ? 'Полезно' : 'Не полезно';
        button.setAttribute('aria-label', label);
        button.title = label;
        if (count) button.setAttribute('aria-description', 'Голосов: ' + count);
        else button.removeAttribute('aria-description');
        // A background read must not swallow a click while it is in flight.
        const busy = pending.has(id);
        button.disabled = busy;
        if (busy) button.setAttribute('aria-busy', 'true');
        else button.removeAttribute('aria-busy');

      }
    }

    function refreshAll() {
      for (const id of buttons.keys()) refresh(id);
    }

    function hydrate(id) {
      if (hydration) return hydration;
      if (ready && (!id || states.has(id))) return Promise.resolve();
      // A retry reads the whole group. Don't race it against other votes.
      if (writes.size) return Promise.allSettled([...writes]).then(() => hydrate(id));
      observer?.disconnect();
      observer = null;
      hydration = request('external_helpful_state').then(result => {
        if (!Array.isArray(result.votes)) throw new Error('Invalid review helpful state');
        const confirmed = new Map();
        for (const row of result.votes) {
          const state = confirmedState(row);
          if (confirmed.has(row.review_id)) throw new Error('Invalid review helpful state');
          confirmed.set(row.review_id, state);
        }
        states.clear();
        for (const [id, value] of confirmed) if (buttons.has(id)) states.set(id, value);
        ready = true;
      }).finally(() => {
        hydration = null;
        refreshAll();
      });
      return hydration;
    }

    function getToken() {
      if (!tokenRequest) tokenRequest = request('token').then(result => {
        if (typeof result.token !== 'string' || !result.token) throw new Error('Invalid review token');
        return result.token;
      }).finally(() => { tokenRequest = null; });
      return tokenRequest;
    }

    async function vote(id, target) {
      async function submit() {
        const token = await getToken();
        const form = new URLSearchParams({ product_id: productId, token, review_id: id, vote: target, voted: target === 'up' ? '1' : '0' });
        return request('external_helpful', { method: 'POST', body: form });
      }
      try { return await submit(); }
      catch (error) {
        // A first-visit token may be superseded by the native form's token;
        // refresh once and replay the same desired state.
        if (error.status !== 403) throw error;
        return submit();
      }
    }

    eventRoot.addEventListener('click', async event => {
      const button = event.target.closest?.(selector);
      if (!button || !eventRoot.contains(button)) return;
      event.preventDefault();
      const id = button.dataset.erReviewHelpful;
      const direction = button.dataset.ksVoteDirection;
      if (!buttons.get(id)?.includes(button) || !['up', 'down'].includes(direction) || pending.has(id)) return;
      const displayed = states.get(id);
      const status = button.parentElement?.querySelector('.ks-own-review-helpful-error');
      if (status) status.textContent = '';
      pending.add(id);
      refresh(id);
      try {
        await hydrate(id);
        const prior = states.get(id);
        if (!prior) throw new Error('Invalid review helpful state');
        // If a POST succeeded but its response was lost, retry the displayed
        // intent only when the refreshed server state still differs.
        const target = (displayed || prior).vote === direction ? 'none' : direction;
        if (prior.vote === target) return;
        const write = vote(id, target);
        writes.add(write);
        const result = await write.finally(() => writes.delete(write));
        if (result.review_id !== id) throw new Error('Invalid review helpful response');
        states.set(id, confirmedState(result));
      } catch (_) {
        ready = false;
        if (status) status.textContent = 'Не удалось сохранить голос. Попробуйте ещё раз.';
      } finally {
        pending.delete(id);
        refresh(id);
      }
    });
    // Cards move between the template and the mixed list. Observe their
    // buttons, not the original section, once per source product.
    const prefetch = () => hydrate().catch(() => {});
    refreshAll();
    if (typeof IntersectionObserver !== 'function') return prefetch();
    try {
      observer = new IntersectionObserver(entries => {
        if (observer && entries.some(entry => entry.isIntersecting)) prefetch();
      }, { rootMargin: '320px 0px' });
      for (const pair of buttons.values()) for (const button of pair) observer.observe(button);
    } catch (_) {
      prefetch();
    }
  }

  function compareTimelineCards(left, right) {
    const dateKey = node => /^\d{4}-\d{2}-\d{2}$/.test(node.dataset.reviewSortDate || '') ? node.dataset.reviewSortDate : '';
    const a = dateKey(left), b = dateKey(right);
    if (a !== b) return a > b ? -1 : 1; // Unknown dates sort after all known dates.
    const nativeLeft = !left.hasAttribute('data-er-card'), nativeRight = !right.hasAttribute('data-er-card');
    if (nativeLeft !== nativeRight) return nativeLeft ? -1 : 1;
    const leftId = left.dataset.reviewSortId || '', rightId = right.dataset.reviewSortId || '';
    if (nativeLeft) {
      // Match the native API's timestamp/ID tie-breaks even across page boundaries.
      const delta = Number(right.dataset.reviewSortTime || 0) - Number(left.dataset.reviewSortTime || 0);
      if (delta) return delta;
      const idDelta = Number(rightId.slice(7)) - Number(leftId.slice(7));
      if (idDelta) return idDelta;
    }
    return leftId === rightId ? 0 : leftId < rightId ? -1 : 1;
  }

  function init(section) {
    const list = section.querySelector('[data-er-list]');
    if (!list) return;
    const controls = section.querySelector('[data-er-controls]');
    const rating = section.querySelector('[data-er-rating]');
    const sort = section.querySelector('[data-er-sort]');
    const photos = section.querySelector('[data-er-photo]');
    const videos = section.querySelector('[data-er-video]');
    const more = section.querySelector('[data-er-more]');
    const empty = section.querySelector('[data-er-filter-empty]');
    const count = section.querySelector('[data-er-count]');
    const deferred = section.querySelector('template[data-er-deferred]');
    const nodes = [...list.children, ...(deferred ? deferred.content.children : [])];
    const cards = nodes.filter(card => card.hasAttribute('data-er-card')).map((card, index) => ({
      card, index,
      rating: /^[1-5]$/.test(card.dataset.rating) ? Number(card.dataset.rating) : null,
      date: /^\d{4}-\d{2}-\d{2}$/.test(card.dataset.reviewSortDate || '') ? card.dataset.reviewSortDate : null,
      photo: !!card.querySelector('a[data-er-image]'),
      video: !!card.querySelector('video, button[data-er-embed], iframe.ks-er__player, a[data-er-video-link]')
    }));
    if (!cards.length) return;
    const panel = section.closest('#tabs-ks-reviews');
    const mixedList = panel?.querySelector('[data-ks-review-list]');
    const eventRoot = mixedList || section;
    const isNativeCard = node => node.classList?.contains('ks-own-review-card') && !node.hasAttribute('data-er-card');
    let nativeRows = mixedList ? Array.from(mixedList.children).filter(isNativeCard) : [];
    let nativeTotal = mixedList ? Math.max(nativeRows.length, Number(mixedList.dataset.ksReviewNativeCount) || 0) : 0;
    let joined = [], timelineGeneration = 0, fetchingMore = false;
    if (mixedList) {
      mixedList.dataset.ksReviewMixed = '1';
      // The external selectors must continue to match after reparenting, while
      // existing native list/card styles retain higher specificity.
      mixedList.classList.add('ks-er', 'ks-er--interactive');
      list.hidden = true;
    }
    const helpfulGroups = new Map();
    for (const entry of cards) {
      const pid = entry.card.dataset.erSourceProductId || section.dataset.erProductId;
      if (!helpfulGroups.has(pid)) helpfulGroups.set(pid, []);
      helpfulGroups.get(pid).push(entry);
    }
    for (const [pid, group] of helpfulGroups) setupHelpful(section, group, eventRoot, pid);
    if (deferred) deferred.remove();
    let openGallery;
    const players = new WeakMap();
    let limit = more ? pageSize : cards.length;
    let matches = [];
    let lastOrder;

    function render() {
      const order = sort?.value || 'date-desc';
      const value = Number(rating?.value) || 0;
      if (lastOrder !== order) {
        cards.sort((left, right) => compareReviews(left, right, order));
        lastOrder = order;
      }
      matches = cards.filter(review => (!value || review.rating === value) &&
        (!photos?.checked || review.photo) && (!videos?.checked || review.video));
      joined = mixedList ? [...nativeRows, ...matches.map(review => review.card)].sort(compareTimelineCards)
        : matches.map(review => review.card);
      const visible = new Set(joined.slice(0, limit));
      cards.forEach(review => {
        const hidden = !visible.has(review.card);
        if (hidden && !review.card.hidden && review.video) {
          review.card.querySelectorAll('video').forEach(video => video.pause());
          review.card.querySelectorAll('iframe.ks-er__player').forEach(frame => {
            const button = players.get(frame);
            if (button) frame.replaceWith(button);
          });
        }
        review.card.hidden = hidden;
      });
      // Keep node identity stable, including each independent vote button.
      if (mixedList) {
        const shown = joined.slice(0, limit);
        nativeRows.forEach(card => { card.hidden = !visible.has(card); });
        list.replaceChildren();
        mixedList.replaceChildren(...shown);
        mixedList.dispatchEvent(new CustomEvent('ks-review-merged-rendered'));
      } else {
        list.replaceChildren(...joined.slice(0, limit));
      }
      const total = matches.length + (mixedList ? nativeTotal : 0);
      if (more) more.hidden = total <= limit;
      if (empty) empty.hidden = total > 0;
      if (count) { count.hidden = total <= limit; count.textContent = `Показано ${Math.min(joined.length, limit)} из ${total}`; }
    }

    function changeFilters() {
      limit = more ? pageSize : cards.length;
      render();
    }

    controls?.addEventListener('change', changeFilters);
    if (mixedList) mixedList.addEventListener('ks-review-native-rendered', event => {
      const detail = event.detail;
      if (!detail || !Array.isArray(detail.cards) || !Number.isSafeInteger(detail.nativeCount)) return;
      timelineGeneration++;
      fetchingMore = false;
      if (more) { more.disabled = false; more.removeAttribute('aria-busy'); }
      nativeRows = detail.cards.filter(isNativeCard);
      nativeTotal = detail.nativeCount;
      limit = pageSize;
      render();
    });
    more?.addEventListener('click', async () => {
      if (fetchingMore) return;
      const oldLimit = limit, target = limit + pageSize;
      const generation = timelineGeneration;
      fetchingMore = true;
      more.disabled = true;
      more.setAttribute('aria-busy', 'true');
      try {
        const needed = Math.min(target, nativeTotal);
        if (mixedList && nativeRows.length < needed) {
          const detail = { target: needed, knownIds: nativeRows.map(card => card.dataset.reviewSortId) };
          mixedList.dispatchEvent(new CustomEvent('ks-review-need-native-prefix', { detail }));
          if (!detail.promise) throw new Error('Не удалось загрузить отзывы. Попробуйте ещё раз.');
          const additions = await detail.promise;
          if (generation !== timelineGeneration) return;
          if (!Array.isArray(additions) || nativeRows.length + additions.length < needed || additions.some(card => !isNativeCard(card))) {
            throw new Error('Не удалось загрузить отзывы. Попробуйте ещё раз.');
          }
          nativeRows.push(...additions);
        }
        if (generation !== timelineGeneration) return;
        limit = target;
        render();
        const firstNew = joined[oldLimit];
        if (firstNew) {
          firstNew.tabIndex = -1;
          firstNew.focus();
        }
      } catch (error) {
        if (generation === timelineGeneration && error.name !== 'AbortError' && count) {
          count.textContent = error.message || 'Не удалось загрузить отзывы. Попробуйте ещё раз.';
        }
      } finally {
        if (generation === timelineGeneration) {
          fetchingMore = false;
          more.disabled = false;
          more.removeAttribute('aria-busy');
        }
      }
    });
    eventRoot.addEventListener('click', event => {
      const target = event.target.closest?.(mediaButtons);
      if (!target) return;
      if (target.hasAttribute('data-er-image')) {
        if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
        if (openGallery === undefined) openGallery = makeGallery(section);
        if (openGallery?.(target)) event.preventDefault();
      } else {
        const frame = activateEmbed(target);
        if (frame) players.set(frame, target);
      }
    });
    section.classList.add('ks-er--interactive');
    if (controls) controls.hidden = false;
    if (count) count.hidden = false;
    render();
  }

  function start() {
    document.querySelectorAll('[data-ks-external-reviews]').forEach(init);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
  document.addEventListener('ks-review-scope-mounted', event => event.detail.panel.querySelectorAll('[data-ks-external-reviews]').forEach(init));
})();
