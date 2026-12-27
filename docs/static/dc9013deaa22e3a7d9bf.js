(() => {
  'use strict';

  function initReviewPanel(panel) {
  if (!panel || panel.dataset.ksReviewsInitialized) return;
  panel.dataset.ksReviewsInitialized = '1';
  const api = '/klimat5ervis/assets/product-cards-20261117/site-reviews-api.php';
  const productId = panel.dataset.ksReviewProduct;
  const initialReviewScope = panel.dataset.ksReviewScope === 'all' ? 'all' : 'variant';
  const dateFormat = new Intl.DateTimeFormat('ru-RU', { timeZone: 'Europe/Moscow' });
  const reviewSortFormat = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Moscow', year: 'numeric', month: '2-digit', day: '2-digit' });
  function reviewSortDate(value) {
    const parts = {};
    for (const part of reviewSortFormat.formatToParts(value)) parts[part.type] = part.value;
    return `${parts.year}-${parts.month}-${parts.day}`;
  }

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  async function request(action, parameters = {}, options = {}) {
    const query = new URLSearchParams({ action, product_id: productId, ...parameters });
    const response = await fetch(`${api}?${query}`, { credentials: 'same-origin', ...options });
    const result = await response.json().catch(() => null);
    if (!response.ok || !result?.ok) {
      throw new Error(typeof result?.message === 'string' ? result.message : 'Не удалось связаться с сервером. Попробуйте ещё раз.');
    }
    return result;
  }

  function feedback(node, text, state = '') {
    node.textContent = text;
    node.dataset.state = state;
  }

  function schema(node, property, type) {
    node.setAttribute('itemprop', property);
    node.setAttribute('itemscope', '');
    node.setAttribute('itemtype', `https://schema.org/${type}`);
  }

  // Counts and a browser's selection are obtained from the server; never
  // infer a personal vote from public counts or stale local storage.
  const helpfulStates = new Map();
  const helpfulPending = new Set();
  let helpfulHydration = null;
  let helpfulReady = false;
  // Coalesce the token request used by both voting and the review form.
  let sharedReviewToken = null;
  function getSharedReviewToken() {
    if (!sharedReviewToken) sharedReviewToken = request('token').finally(() => { sharedReviewToken = null; });
    return sharedReviewToken;
  }
  function helpfulId(value) {
    const id = Number(value);
    return Number.isSafeInteger(id) && id > 0 ? String(id) : null;
  }
  function helpfulCount(value) {
    const count = Number(value);
    return Number.isSafeInteger(count) && count >= 0 ? count : 0;
  }
  function helpfulSelection(value) {
    if (value === 'up' || value === 1) return 'up';
    if (value === 'down' || value === -1) return 'down';
    if (value === 'none' || value === 0) return 'none';
    return null;
  }
  function helpfulState(row) {
    const vote = helpfulSelection(row?.vote);
    if (!helpfulId(row?.review_id) || vote === null || !Number.isSafeInteger(row.helpful_count)
        || !Number.isSafeInteger(row.unhelpful_count) || row.helpful_count < 0 || row.unhelpful_count < 0) {
      throw new Error('Invalid helpful response');
    }
    return { up: row.helpful_count, down: row.unhelpful_count, vote };
  }
  function applyHelpfulButton(button) {
    const id = helpfulId(button.dataset.ksReviewHelpful);
    const direction = button.dataset.ksVoteDirection;
    if (!id || !['up', 'down'].includes(direction)) return;
    const state = helpfulStates.get(id);
    const count = state ? state[direction] : helpfulCount(button.dataset.ksReviewHelpfulCount);
    button.dataset.ksReviewHelpfulCount = String(count);
    button.setAttribute('aria-pressed', state?.vote === direction ? 'true' : 'false');
    const label = direction === 'up' ? 'Полезно' : 'Не полезно';
    button.setAttribute('aria-label', label);
    button.title = label;
    if (count) button.setAttribute('aria-description', 'Голосов: ' + count);
    else button.removeAttribute('aria-description');
    const busy = helpfulPending.has(id) || helpfulHydration !== null;
    button.disabled = busy || (helpfulReady && !state);
    if (busy) button.setAttribute('aria-busy', 'true');
    else button.removeAttribute('aria-busy');

    const countNode = button.querySelector('.ks-own-review-helpful-count');
    if (countNode) {
      countNode.textContent = String(count);
      countNode.hidden = count === 0;
    }
  }
  function helpfulRow(review) {
    const id = helpfulId(review.id);
    if (!id) return null;
    const row = element('div', 'ks-own-review-helpful-row');
    for (const [direction, count] of [['up', review.helpful_count], ['down', review.unhelpful_count]]) {
      const button = element('button', 'ks-own-review-helpful');
      button.type = 'button';
      button.dataset.ksReviewHelpful = id;
      button.dataset.ksVoteDirection = direction;
      button.dataset.ksReviewHelpfulCount = String(helpfulCount(count));
      const icon = element('span', 'ks-own-review-helpful-icon');
      icon.setAttribute('aria-hidden', 'true');
      const counter = element('span', 'ks-own-review-helpful-count');
      counter.setAttribute('aria-hidden', 'true');
      button.append(icon, counter);
      row.append(button);
      applyHelpfulButton(button);
    }
    const error = element('span', 'ks-own-review-helpful-error');
    error.setAttribute('aria-live', 'polite');
    row.append(error);
    return row;
  }

  function reviewCard(review, reviewScope, withMarkup) {
    const article = element('article', 'ks-own-review-card');
    const markReview = withMarkup && reviewScope === 'variant' && String(review.product_id) === String(productId);
    if (markReview) schema(article, 'review', 'Review');
    const header = element('header', 'ks-own-review-card-head');
    const author = element('span', 'ks-own-review-author');
    if (markReview) schema(author, 'author', 'Person');
    const name = element('strong', '', review.author);
    if (markReview) name.setAttribute('itemprop', 'name');
    author.append(name);
    const publishedDate = new Date(review.published_at);
    article.dataset.reviewSortDate = reviewSortDate(publishedDate);
    article.dataset.reviewSortTime = String(Math.floor(publishedDate.getTime() / 1000));
    article.dataset.reviewSortId = `native:${helpfulId(review.id) || '0'}`;
    const date = element('time', '', dateFormat.format(publishedDate));
    date.dateTime = review.published_at;
    if (markReview) date.setAttribute('itemprop', 'datePublished');
    const score = element('span', 'ks-pdp-review-score');
    if (markReview) schema(score, 'reviewRating', 'Rating');
    const stars = element('span', 'ks-pdp-rating-stars', '★★★★★');
    stars.setAttribute('aria-hidden', 'true');
    stars.style.setProperty('--ks-rating-fill', `${review.rating * 20}%`);
    const rating = element('data', 'ks-pdp-rating-value', String(review.rating));
    rating.setAttribute('aria-label', `Оценка ${review.rating} из 5`);
    rating.value = review.rating;
    if (markReview) rating.setAttribute('itemprop', 'ratingValue');
    score.append(rating, stars);
    header.append(score);
    header.append(author, date);
    if (review.verified_purchase) header.append(element('span', 'ks-own-review-verified', 'Подтверждённая покупка'));
    if (panel.dataset.ksReviewAreaSelectable === '1') {
      const variantPath = typeof review.variant_path === 'string' ? review.variant_path : '';
      const variantArea = typeof review.variant_area === 'string' ? review.variant_area.trim() : '';
      const variantMatch = variantPath.match(/^\/klimat5ervis\/category\/nastennye-split-sistemy\/([1-9]\d*)\/$/);
      if (variantMatch && variantMatch[1] === String(review.product_id) && variantArea && variantArea.length <= 40) {
        const variant = element('a', 'ks-own-review-variant', `Рекомендуемая площадь: ${variantArea}`);
        variant.href = variantPath;
        header.append(variant);
      } else {
        const sameProduct = String(review.product_id) === String(productId);
        const area = sameProduct ? (panel.dataset.ksReviewRecommendedArea || 'уточняется') : 'уточняется';
        const path = sameProduct ? (panel.dataset.ksReviewRecommendedPath || '') : '';
        const safePath = /^\/klimat5ervis\/category\/(?:(?!\.{1,2}\/)[a-z0-9._-]+\/){2,}$/i.test(path);
        if (safePath && area !== 'уточняется' && area !== 'не указана') {
          const recommendation = element('a', 'ks-own-review-variant', `Рекомендуемая площадь: ${area}`);
          recommendation.href = path;
          recommendation.title = 'Открыть карточку модели';
          header.append(recommendation);
        }
      }
    }

    article.append(header);
    const photos = element('div', 'ks-own-review-photos');
    for (const [index, photo] of (review.photos || []).entries()) {
      if (!/^[a-f0-9]{32}$/.test(photo.id)) continue;
      const link = element('a');
      const image = element('img');
      link.href = `${api}?action=photo&id=${photo.id}`;
      link.dataset.ksReviewPhoto = '';
      image.src = link.href;
      image.alt = `Фото покупателя ${index + 1}`;
      image.loading = 'lazy';
      image.decoding = 'async';
      image.width = 96;
      image.height = 96;
      link.append(image);
      photos.append(link);
    }
    if (photos.childElementCount) article.append(photos);
    if (review.video && /^[a-f0-9]{32}$/.test(review.video.id) && ['video/mp4', 'video/webm'].includes(review.video.mime)) {
      const player = element('video', 'ks-own-review-video');
      player.controls = true;
      player.preload = 'none';
      player.playsInline = true;
      player.setAttribute('aria-label', 'Видео покупателя');
      const source = element('source');
      source.type = review.video.mime;
      source.src = `${api}?action=video&id=${review.video.id}`;
      player.append(source);
      article.append(player);
    }
    const body = element('p', 'ks-own-review-body', review.body);
    if (markReview) body.setAttribute('itemprop', 'reviewBody');
    article.append(body);
    for (const [key, label] of [['pros', 'Достоинства'], ['cons', 'Недостатки']]) {
      if (!review[key]) continue;
      const detail = element('div', 'ks-own-review-detail');
      detail.append(element('strong', '', label), element('p', '', review[key]));
      article.append(detail);
    }
    const useful = helpfulRow(review);
    if (useful) {
      const line = element('div', 'ks-own-review-meta-line');
      const metadata = element('div', 'ks-own-review-meta-main');
      const nodes = Array.from(header.children).filter(node => node.matches('.ks-own-review-author, time, .ks-er__date-label, .ks-own-review-verified'));
      if (nodes.length) header.insertBefore(line, nodes[0]);
      else header.append(line);
      metadata.append(...nodes);
      line.append(metadata);
      const ratingNode = Array.from(header.children).find(node => node.matches('.ks-pdp-review-score'));
      if (ratingNode) {
        const ratingLine = element('div', 'ks-own-review-rating-line');
        header.insertBefore(ratingLine, ratingNode);
        ratingLine.append(ratingNode, useful);
      } else line.append(useful);
    }
    return article;
  }

  const list = panel.querySelector('[data-ks-review-list]');
  if (list) {
    const toolbar = panel.querySelector('[data-ks-review-toolbar]');
    const sort = panel.querySelector('[data-ks-review-sort]');
    const listStatus = panel.querySelector('[data-ks-review-list-status]');
    const navigation = panel.querySelector('[data-ks-review-pages-nav]');
    const previous = navigation.querySelector('[data-ks-review-page-prev]');
    const next = navigation.querySelector('[data-ks-review-page-next]');
    const pageLabel = navigation.querySelector('[data-ks-review-page-label]');
    const summary = panel.querySelector('.ks-own-review-sidebar .ks-own-review-summary');

    const content = panel.querySelector('#ks-first-party-review-content');
    const productRoot = Array.from(document.querySelectorAll('[data-ks-product-card]'))
      .find(node => node.dataset.ksProductCard === String(productId));
    const productSelector = '[itemscope][itemtype="https://schema.org/Product"], [itemscope][itemtype="http://schema.org/Product"]';
    const schemaProduct = productRoot && (productRoot.matches(productSelector) ? productRoot : productRoot.querySelector(productSelector));
    const headerLink = productRoot && productRoot.querySelector('a.ks-pdp-reviews-link');
    const scopeLinks = [];
    for (const anchor of panel.querySelectorAll('a.ks-own-review-scope')) {
      try {
        const url = new URL(anchor.href, location.href);
        const scope = url.searchParams.get('review_scope');
        if (url.origin === location.origin && url.pathname === location.pathname && url.hash === '#tabs-ks-reviews'
            && (scope === 'all' || scope === 'variant')) {
          const label = anchor.textContent.trim().replace(/\s+\d+\s*$/, '');
          scopeLinks.push({ anchor, scope, label: label || (scope === 'all' ? 'Все отзывы' : 'Об этой модели') });
        }
      } catch (_) { /* Invalid links retain ordinary behavior. */ }
    }
    const canSwitchScope = Boolean(!panel.hasAttribute("data-ks-review-family-scope") && summary && content && scopeLinks.some(entry => entry.scope === 'all')
      && scopeLinks.some(entry => entry.scope === 'variant'));
    let activeScope = initialReviewScope;
    let activeSort = 'newest';
    let page = 1;
    let pages = Math.max(1, Number(panel.dataset.ksReviewPages));
    let serial = 0;
    let controller = null;
    let loading = false;

    // First pages are local to this document. A complete, bounded SSR family seed
    // makes switching completely synchronous; larger families are warmed once.
    const firstPages = new Map();
    const warmingPages = new Map();

    function refreshHelpful(id, error) {
      for (const button of list.querySelectorAll('button[data-ks-review-helpful]')) {
        if (id && helpfulId(button.dataset.ksReviewHelpful) !== id) continue;
        applyHelpfulButton(button);
        if (error !== undefined) {
          const status = button.parentElement?.querySelector('.ks-own-review-helpful-error');
          if (status) status.textContent = error;
        }
      }
    }
    function syncHelpfulCounts(rows) {
      for (const row of rows) {
        const state = helpfulStates.get(helpfulId(row.id));
        if (state) {
          row.helpful_count = state.up;
          row.unhelpful_count = state.down;
        }
      }
    }
    function hydrateHelpful() {
      if (helpfulHydration) return helpfulHydration;
      if (!list.querySelector('button[data-ks-review-helpful]')) return Promise.resolve();
      helpfulHydration = request('helpful_state', {}, { cache: 'no-store' }).then(result => {
        if (!Array.isArray(result.votes)) throw new Error('Invalid review helpful state');
        const confirmed = new Map();
        for (const row of result.votes) {
          const id = helpfulId(row.review_id);
          if (!id || confirmed.has(id)) throw new Error('Invalid review helpful state');
          confirmed.set(id, helpfulState(row));
        }
        helpfulStates.clear();
        for (const [id, state] of confirmed) helpfulStates.set(id, state);
        helpfulReady = true;
        for (const cached of firstPages.values()) syncHelpfulCounts(cached.reviews);
      }).finally(() => {
        helpfulHydration = null;
        refreshHelpful(null);
      });
      refreshHelpful(null);
      return helpfulHydration;
    }
    function refreshHelpfulPage() {
      refreshHelpful(null);
      if (!helpfulPending.size && (!helpfulReady || Array.from(list.querySelectorAll('button[data-ks-review-helpful]')).some(button => !helpfulStates.has(helpfulId(button.dataset.ksReviewHelpful))))) {
        hydrateHelpful().catch(() => {});
      }
    }
    // The delegated listener survives AJAX scope/page replacements. A vote is
    // sent as the desired final state, so toggle/retry is idempotent.
    list.addEventListener('click', async event => {
      if (!(event.target instanceof Element)) return;
      const button = event.target.closest('button[data-ks-review-helpful]');
      if (!button || !list.contains(button)) return;
      event.preventDefault();
      const id = helpfulId(button.dataset.ksReviewHelpful);
      const direction = button.dataset.ksVoteDirection;
      if (!id || !['up', 'down'].includes(direction) || helpfulPending.has(id) || helpfulHydration || (!helpfulReady && helpfulPending.size)) return;
      helpfulPending.add(id);
      refreshHelpful(id, '');
      let errorMessage = '';
      try {
        if (!helpfulReady || !helpfulStates.has(id)) {
          await hydrateHelpful();
          // A recovery click refreshes the authoritative choice rather than
          // modifying an unseen existing vote.
          return;
        }
        const target = helpfulStates.get(id).vote === direction ? 'none' : direction;
        const token = await getSharedReviewToken();
        const form = new URLSearchParams({ product_id: productId, token: token.token, review_id: id, vote: target, voted: target === 'up' ? '1' : '0' });
        const result = await request('helpful', {}, { method: 'POST', body: form, cache: 'no-store' });
        if (helpfulId(result.review_id) !== id) throw new Error('Invalid helpful response');
        helpfulStates.set(id, helpfulState(result));
        for (const cached of firstPages.values()) syncHelpfulCounts(cached.reviews);
      } catch (_) {
        errorMessage = 'Не удалось сохранить голос. Попробуйте ещё раз.';
        helpfulReady = false;
      } finally {
        helpfulPending.delete(id);
        refreshHelpful(id, errorMessage);
        if (helpfulReady) refreshHelpfulPage();
      }
    });
    refreshHelpfulPage();

    function rememberFirstPage(result, scope) {
      validateResult(result, scope);
      // If moderation changed the family counts since the SSR snapshot, do not
      // mix stale and fresh scope summaries in the same page.
      for (const cached of firstPages.values()) {
        if (cached.all_count !== result.all_count || cached.variant_count !== result.variant_count) {
          firstPages.clear();
          break;
        }
      }
      syncHelpfulCounts(result.reviews);
      firstPages.set(scope, result);
      return result;
    }

    if (canSwitchScope) {
      const encoded = list.dataset.ksReviewInstant;
      list.removeAttribute('data-ks-review-instant');
      if (encoded) {
        try {
          const seed = JSON.parse(encoded);
          function seedScope(scope, rows, metrics) {
            const count = metrics.count;
            const result = {
              scope, reviews: rows, count, average: metrics.average,
              distribution: metrics.distribution,
              all_count: seed.all_count, variant_count: seed.variant_count,
              page: 1, pages: Math.max(1, Math.ceil(count / 10)),
            };
            if (rows.length !== Math.min(10, count)) throw new Error('Incomplete review preload');
            rememberFirstPage(result, scope);
          }
          if (seed.scope !== 'all' && seed.scope !== 'variant') throw new Error('Invalid review preload');
          seedScope(seed.scope, seed.reviews, seed.summary);
          if (seed.scope === 'all' && seed.variant_summary && seed.all_count <= 10) {
            const exact = seed.reviews.filter(row => String(row.product_id) === String(productId));
            seedScope('variant', exact, seed.variant_summary);
          }
        } catch (_) {
          firstPages.clear();
        }
      }
    }

    function warmScope(scope) {
      if (!canSwitchScope || (scope !== 'all' && scope !== 'variant') || scope === activeScope
          || firstPages.has(scope) || warmingPages.has(scope) || loading) return;
      const promise = request('list', { scope, sort: 'newest', page: 1 })
        .then(result => rememberFirstPage(result, scope));
      // Keep the same promise for a possible immediate click, without reporting
      // speculative failures to the shopper; a click may retry normally.
      warmingPages.set(scope, promise);
      promise.catch(() => {}).finally(() => {
        if (warmingPages.get(scope) === promise) warmingPages.delete(scope);
      });
    }

    function countLabel(count) {
      const last = count % 10;
      const lastTwo = count % 100;
      const noun = lastTwo >= 11 && lastTwo <= 14 ? 'отзывов' : last === 1 ? 'отзыв' : last >= 2 && last <= 4 ? 'отзыва' : 'отзывов';
      return `${count} ${noun}`;
    }

    function updatePagination() {
      navigation.hidden = list.dataset.ksReviewMixed === '1' || pages <= 1;
      previous.disabled = page <= 1;
      next.disabled = page >= pages;
      pageLabel.textContent = `${page} из ${pages}`;
    }

    function validateResult(result, scope) {
      const count = result.count;
      const variantCount = result.variant_count;
      const allCount = result.all_count;
      const average = result.average;
      const error = () => new Error('Не удалось обновить отзывы. Попробуйте ещё раз.');
      if (result.scope !== scope || !Array.isArray(result.reviews) || !Number.isSafeInteger(count) || count < 0
          || !Number.isSafeInteger(variantCount) || !Number.isSafeInteger(allCount) || variantCount < 0 || allCount < variantCount
          || count !== (scope === 'all' ? allCount : variantCount)
          || !Number.isSafeInteger(result.page) || !Number.isSafeInteger(result.pages) || result.page < 1 || result.pages < result.page
          || (count === 0 ? average !== null || result.reviews.length !== 0 : typeof average !== 'number' || !Number.isFinite(average) || average < 1 || average > 5)
          || (scope === 'variant' && result.reviews.some(row => String(row.product_id) !== String(productId)))) throw error();
      const distribution = [0, 0, 0, 0, 0, 0];
      for (let rating = 1; rating <= 5; rating++) {
        const amount = result.distribution?.[rating];
        if (!Number.isSafeInteger(amount) || amount < 0 || amount > count) throw error();
        distribution[rating] = amount;
      }
      if (distribution.reduce((total, value) => total + value, 0) !== count) throw error();
      return { count, variantCount, allCount, average, distribution };
    }

    // The static source-attributed reviews always correspond to the exact PDP.
    // Scope and page APIs continue to return and cache native-only metrics.
    function readExternalStats() {
      const empty = { count: 0, ratedCount: 0, editorialCount: 0, distribution: [0, 0, 0, 0, 0, 0] };
      try {
        const raw = JSON.parse(panel.dataset.ksReviewExternalStats || 'null');
        if (!raw) return empty;
        const { count, ratedCount, editorialCount } = raw;
        if (!Number.isSafeInteger(count) || count < 0 || !Number.isSafeInteger(ratedCount) || ratedCount < 0 || ratedCount > count
            || !Number.isSafeInteger(editorialCount) || editorialCount < 0 || editorialCount > count) return empty;
        const distribution = [0, 0, 0, 0, 0, 0];
        for (let score = 1; score <= 5; score++) {
          const amount = raw.distribution?.[score];
          if (!Number.isSafeInteger(amount) || amount < 0 || amount > ratedCount) return empty;
          distribution[score] = amount;
        }
        if (distribution.reduce((total, amount) => total + amount, 0) !== ratedCount) return empty;
        return { count, ratedCount, editorialCount, distribution };
      } catch (_) { return empty; }
    }
    const externalStats = readExternalStats();

    function displayMetrics(native) {
      if (!externalStats.count) return { ...native, ratedCount: native.count };
      const distribution = native.distribution.map((amount, rating) => amount + externalStats.distribution[rating]);
      const ratedCount = native.count + externalStats.ratedCount;
      const sum = distribution.reduce((total, amount, rating) => total + amount * rating, 0);
      return { count: native.count + externalStats.count, ratedCount,
        average: ratedCount ? sum / ratedCount : null, distribution };
    }

    function displayProvenance(metrics) {
      if (!externalStats.count) return '';
      let label = `Из сторонних источников: ${externalStats.count}`;
      if (externalStats.editorialCount === externalStats.count) label += ' (краткие пересказы)';
      else if (externalStats.editorialCount) label += ` · Краткие пересказы: ${externalStats.editorialCount}`;
      if (metrics.ratedCount < metrics.count) label += ` · С оценкой: ${metrics.ratedCount} из ${metrics.count}`;
      return label;
    }

    function buildSummary(metrics, withMarkup) {
      const overview = element('div', 'ks-own-review-overview');
      const display = displayMetrics(metrics);
      const { count, ratedCount, average, distribution } = display;
      // Never imply that the displayed mixed aggregate is a first-party rating.
      withMarkup = withMarkup && !externalStats.count;
      if (ratedCount > 0) {
        const score = element('span', 'ks-pdp-review-score');
        const stars = element('span', 'ks-pdp-rating-stars', '★★★★★');
        stars.setAttribute('aria-hidden', 'true');
        stars.style.setProperty('--ks-rating-fill', `${Math.round(average * 20)}%`);
        const label = new Intl.NumberFormat('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1, useGrouping: false }).format(average);
        const value = element('data', 'ks-pdp-rating-value', label);
        value.value = average.toFixed(1);
        value.setAttribute('aria-label', `Оценка ${label} из 5`);
        if (withMarkup) value.setAttribute('itemprop', 'ratingValue');
        score.append(value, stars);
        overview.append(score);
      } else {
        overview.append(element('strong', 'ks-own-review-no-rating', 'Нет оценок'));
      }
      const countText = countLabel(count);
            const total = element('data', 'ks-own-review-total', countText);
      total.value = String(count);
      if (withMarkup) total.setAttribute('itemprop', 'reviewCount');
      overview.append(total);
      if (externalStats.count) {
        overview.title = displayProvenance(display) + '. Покупка у нас не подтверждена для внешних отзывов.';
                total.setAttribute('aria-label', countText + '. ' + overview.title);
        if (ratedCount > 0 && ratedCount < count) {
          const ratingValue = overview.querySelector('.ks-pdp-rating-value');
          if (ratingValue) ratingValue.setAttribute('aria-label', `Оценка ${ratingValue.textContent} из 5; рассчитана по ${ratedCount} оценкам`);
        }
      }
      if (withMarkup) {
        for (const [key, value] of [['bestRating', '5'], ['worstRating', '1']]) {
          const meta = element('meta');
          meta.setAttribute('itemprop', key);
          meta.content = value;
          overview.append(meta);
        }
      }
      let bars = null;
      if (ratedCount > 0) {
        bars = element('ul', 'ks-own-review-bars');
        bars.setAttribute('aria-label', 'Распределение оценок');
        for (let rating = 5; rating >= 1; rating--) {
          const amount = distribution[rating];
          const row = element('li');
          row.setAttribute('aria-label', `${rating} из 5, ${countLabel(amount)}`);
          const label = element('span', 'ks-own-review-bar-label', String(rating) + ' ');
          label.append(element('span', 'ks-own-review-bar-star', '★'));
          const bar = element('span', 'ks-own-review-bar');
          const fill = element('span');
          fill.style.width = `${Math.round(100 * Math.min(1, amount / ratedCount))}%`;
          bar.append(fill);
          const value = element('span', 'ks-own-review-bar-value', String(amount));
          for (const child of [label, bar, value]) child.setAttribute('aria-hidden', 'true');
          row.append(label, bar, value);
          bars.append(row);
        }
      }
      return { overview, bars };
    }

    function applyProductSchema(withMarkup) {
      if (!schemaProduct || !content) return;
      const ref = 'ks-first-party-review-content';
      const refs = (schemaProduct.getAttribute('itemref') || '').split(/\s+/).filter(Boolean).filter(value => value !== ref);
      if (withMarkup) refs.push(ref);
      if (refs.length) schemaProduct.setAttribute('itemref', refs.join(' '));
      else schemaProduct.removeAttribute('itemref');
    }

    function updateScopeUi(metrics, scope, changeUrl) {
      if (!canSwitchScope) return;
      for (const { anchor, scope: linkScope, label } of scopeLinks) {
        anchor.textContent = `${label} ${(linkScope === 'all' ? metrics.allCount : metrics.variantCount) + externalStats.count}`;
        if (linkScope === scope) anchor.setAttribute('aria-current', 'page');
        else anchor.removeAttribute('aria-current');
      }

      // The compact product card rating and its count describe the exact model, not the series.
      if (headerLink) {
        if (scope === 'all') {
          headerLink.setAttribute('href', '?review_scope=variant#tabs-ks-reviews');
          headerLink.removeAttribute('data-ks-open-tab');
        } else {
          headerLink.setAttribute('href', '#tabs-ks-reviews');
          headerLink.setAttribute('data-ks-open-tab', 'tabs-ks-reviews');
        }
      }
      if (changeUrl) {
        // The ordinary href remains available when JS is disabled or a modified click opens a new tab.
        try {
          const url = new URL(location.href);
          url.searchParams.set('review_scope', scope);
          url.hash = '#tabs-ks-reviews';
          history.replaceState(history.state, '', url.href);
        } catch (_) { /* The view is still usable even if browser history is unavailable. */ }
      }
    }

    // The mixed timeline requests only the native prefix needed to guarantee
    // that no not-yet-loaded native review can outrank its visible rows.
    let mergeController = null;
    let extendingPrefix = false;
    async function extendNativePrefix(target, knownIds) {
      if (list.dataset.ksReviewMixed !== '1' || loading || extendingPrefix || !Number.isSafeInteger(target)
          || !Array.isArray(knownIds)) throw new Error('Не удалось обновить отзывы. Попробуйте ещё раз.');
      const nativeCount = Number(list.dataset.ksReviewNativeCount);
      if (!Number.isSafeInteger(nativeCount) || nativeCount < 0 || target < 0 || target > nativeCount
          || knownIds.length > nativeCount) throw new Error('Не удалось обновить отзывы. Попробуйте ещё раз.');
      const known = new Set(knownIds);
      if (known.size !== knownIds.length) throw new Error('Отзывы изменились. Обновите страницу.');
      const ticket = serial;
      const scope = activeScope;
      let nextPage = page;
      const additions = [];
      const abortError = () => Object.assign(new Error('Review scope changed'), { name: 'AbortError' });
      extendingPrefix = true;
      mergeController = typeof AbortController === 'function' ? new AbortController() : null;
      const options = mergeController ? { signal: mergeController.signal } : {};
      try {
        while (known.size < target && nextPage < pages) {
          const requestedPage = nextPage + 1;
          const result = await request('list', { scope, sort: 'newest', page: requestedPage }, options);
          if (ticket !== serial || activeScope !== scope) throw abortError();
          const metrics = validateResult(result, scope);
          // If concurrent moderation changed the native total or introduced a
          // duplicate between offset pages, fail closed rather than skip reviews.
          if (metrics.count !== nativeCount || result.page !== requestedPage || result.pages !== pages
              || result.reviews.length !== Math.min(10, nativeCount - (requestedPage - 1) * 10)) {
            throw new Error('Отзывы изменились. Обновите страницу.');
          }
          const withMarkup = Boolean(schemaProduct && content && scope === 'variant' && metrics.count > 0);
          for (const row of result.reviews) {
            const id = helpfulId(row.id);
            if (!id || known.has(`native:${id}`)) throw new Error('Отзывы изменились. Обновите страницу.');
            known.add(`native:${id}`);
            additions.push(reviewCard(row, scope, withMarkup));
          }
          nextPage = requestedPage;
        }
        if (known.size < target) throw new Error('Не удалось загрузить все отзывы. Попробуйте ещё раз.');
        if (ticket !== serial || activeScope !== scope) throw abortError();
        page = nextPage;
        updatePagination();
        return additions;
      } finally {
        extendingPrefix = false;
        mergeController = null;
      }
    }
    list.addEventListener('ks-review-need-native-prefix', event => {
      if (!event.detail || list.dataset.ksReviewMixed !== '1') return;
      event.detail.promise = extendNativePrefix(event.detail.target, event.detail.knownIds);
    });
    list.addEventListener('ks-review-merged-rendered', refreshHelpfulPage);

    async function load(order, requestedPage, requestedScope = activeScope) {
      if (list.dataset.ksReviewMixed === '1') { order = 'newest'; requestedPage = 1; }
      if (requestedScope !== 'all' && requestedScope !== 'variant') return;
      const ticket = ++serial;
      if (mergeController) mergeController.abort();
      if (controller) controller.abort();
      controller = typeof AbortController === 'function' ? new AbortController() : null;
      const options = controller ? { signal: controller.signal } : {};
      loading = true;
      sort.disabled = previous.disabled = next.disabled = true;
      list.setAttribute('aria-busy', 'true');
      // Leave the current reviews visible while a non-cached page is fetched.
      // For either cached first page, there is no await and thus no visual delay.
      feedback(listStatus, '');
      try {
        const useFirstPage = canSwitchScope && order === 'newest' && requestedPage === 1;
        let result = useFirstPage ? firstPages.get(requestedScope) : null;
        if (!result && useFirstPage && warmingPages.has(requestedScope)) {
          try {
            result = await warmingPages.get(requestedScope);
          } catch (_) {
            // Fall through to the regular fetch when the speculative request failed.
          }
        }
        if (ticket !== serial) return;
        if (!result) {
          result = await request('list', { scope: requestedScope, sort: order, page: requestedPage }, options);
          if (ticket !== serial) return;
          if (useFirstPage) rememberFirstPage(result, requestedScope);
        }
        if (ticket !== serial) return;
        const metrics = validateResult(result, requestedScope);
        const withMarkup = Boolean(schemaProduct && content && requestedScope === 'variant' && metrics.count > 0);
        const cards = result.reviews.map(review => reviewCard(review, requestedScope, withMarkup));
        if (!cards.length && !externalStats.count) cards.push(element('p', 'ks-own-review-hint', requestedScope === 'all' ? 'Пока нет отзывов ни об одной модели серии.' : 'У этой модели пока нет отзывов.'));
        const newSummary = summary ? buildSummary(metrics, withMarkup) : null;
        const oldOverview = summary && summary.querySelector('.ks-own-review-overview');
        const oldBars = summary && summary.querySelector('.ks-own-review-bars');
        if (summary && !oldOverview) throw new Error('Не удалось обновить отзывы. Попробуйте ещё раз.');
        // Stage all response-derived DOM before replacing anything. Keep the existing form/compose node intact.
        const changedScope = requestedScope !== activeScope;
        if (!withMarkup) applyProductSchema(false);
        list.replaceChildren(...cards);
        refreshHelpfulPage();
        if (newSummary) {
          if (withMarkup && !externalStats.count) schema(summary, 'aggregateRating', 'AggregateRating');
          else for (const attribute of ['itemprop', 'itemscope', 'itemtype']) summary.removeAttribute(attribute);
          oldOverview.replaceWith(newSummary.overview);
          if (oldBars && newSummary.bars) oldBars.replaceWith(newSummary.bars);
          else if (oldBars) oldBars.remove();
          else if (newSummary.bars) summary.append(newSummary.bars);
        }
        if (withMarkup) applyProductSchema(true);
        activeScope = requestedScope;
        panel.dataset.ksReviewScope = activeScope;
        activeSort = order;
        sort.value = order;
        page = result.page;
        pages = Math.max(1, result.pages);
        panel.dataset.ksReviewPages = String(pages);
        list.dataset.ksReviewNativeCount = String(metrics.count);
        updateScopeUi(metrics, activeScope, changedScope);
        if (list.dataset.ksReviewMixed === '1') {
          list.dispatchEvent(new CustomEvent('ks-review-native-rendered', { detail: { cards, nativeCount: metrics.count } }));
        }
        feedback(listStatus, list.dataset.ksReviewMixed !== '1' && pages > 1 ? `Показана страница ${page} из ${pages}.` : '');
      } catch (error) {
        if (ticket !== serial) return;
        sort.value = activeSort;
        feedback(listStatus, error.name === 'AbortError' ? '' : error.message, error.name === 'AbortError' ? '' : 'error');
      } finally {
        if (ticket === serial) {
          controller = null;
          loading = false;
          list.removeAttribute('aria-busy');
          sort.disabled = false;
          updatePagination();
        }
      }
    }

    if (canSwitchScope) {
      for (const { anchor, scope } of scopeLinks) {
        anchor.addEventListener('pointerenter', () => warmScope(scope), { passive: true });
        anchor.addEventListener('focus', () => warmScope(scope));
        anchor.addEventListener('click', event => {
          if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
          event.preventDefault();
          if (scope !== activeScope || loading) load('newest', 1, scope);
        });
      }
    }

    if (canSwitchScope && typeof IntersectionObserver === 'function') {
      const observer = new IntersectionObserver(entries => {
        if (!entries.some(entry => entry.isIntersecting)) return;
        observer.disconnect();
        warmScope(activeScope === 'all' ? 'variant' : 'all');
      }, { rootMargin: '120px' });
      observer.observe(scopeLinks[0].anchor);
    }
    sort.addEventListener('change', () => load(sort.value, 1));
    previous.addEventListener('click', () => load(activeSort, page - 1));
    next.addEventListener('click', () => load(activeSort, page + 1));
    toolbar.hidden = list.dataset.ksReviewMixed === '1';
    updatePagination();
  }

  const form = panel.querySelector('[data-ks-review-form]');
  if (form) {
    const submit = form.querySelector('button[type="submit"]');
    const status = form.querySelector('[data-ks-review-status]');
    const compose = panel.querySelector('[data-ks-review-compose]');
    const score = form.querySelector('[data-ks-review-options]');
    const photos = form.elements.namedItem('photos[]');
    const attachmentArea = form.querySelector('[data-ks-review-attachments]');
    const consentArea = form.querySelector('[data-ks-review-photo-consent]');
    const photosUnavailable = form.querySelector('[data-ks-review-photos-unavailable]');
    const photoHint = form.querySelector('#ks-own-review-photo-limits');
    const consent = form.elements.namedItem('photo_consent');
    const video = form.elements.namedItem('video');
    const videoArea = form.querySelector('[data-ks-review-video-attachments]');
    const videoConsentArea = form.querySelector('[data-ks-review-video-consent]');
    const videoUnavailable = form.querySelector('[data-ks-review-video-unavailable]');
    const videoHint = form.querySelector('#ks-own-review-video-limits');
    const videoConsent = form.elements.namedItem('video_consent');
    const photoSelection = form.querySelector('[data-ks-review-photo-selection]');
    const videoSelection = form.querySelector('[data-ks-review-video-selection]');
    const unified = form.querySelector('[data-ks-review-unified]');
    const unifiedInput = form.querySelector('[data-ks-review-unified-input]');
    const unifiedLabel = form.querySelector('[data-ks-review-dropzone]');
    const unifiedCaption = form.querySelector('[data-ks-review-unified-caption]');
    const unifiedHint = form.querySelector('#ks-own-review-unified-limits');
    const unifiedSelection = form.querySelector('[data-ks-review-unified-selection]');
    const unifiedClear = form.querySelector('[data-ks-review-unified-clear]');
    const unifiedError = form.querySelector('[data-ks-review-unified-error]');
    const megabyte = 1024 * 1024;
    const amountFormat = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 2 });
    let limits = { count: 10, perPhoto: 3 * megabyte, total: 7 * megabyte };
    let videoLimit = 0;
    let requestLimit = 0;
    let tokenRequest;
    let uploadKnown = false;
    let photosEnabled = true;
    let videoEnabled = true;
    let unifiedEnabled = false;
    let previewList;
    let showReviewSuccess;
    const previewCards = new Map();
    const photoTypes = ['image/jpeg', 'image/png', 'image/webp'];
    const videoTypes = ['video/mp4', 'video/webm'];

    const textAreas = [...form.querySelectorAll('textarea')];
    function fitTextArea(field) {
      if (!field.offsetWidth) return;
      field.style.height = 'auto';
      const border = field.offsetHeight - field.clientHeight;
      const height = Math.min(150, Math.max(43, field.scrollHeight + border));
      field.style.height = height + 'px';
      field.style.overflowY = field.scrollHeight > field.clientHeight ? 'auto' : 'hidden';
    }
    function fitTextAreas() {
      textAreas.forEach(fitTextArea);
    }
    textAreas.forEach(field => field.addEventListener('input', () => fitTextArea(field)));
    window.addEventListener('resize', fitTextAreas, { passive: true });

    function updateScore() {
      const selected = Number(form.elements.rating.value);
      for (const label of score.querySelectorAll('label')) {
        label.classList.toggle('ks-own-review-star--selected', Number(label.control.value) <= selected);
      }
    }

    function updateSelection(node, files) {
      if (!node) return;
      node.hidden = files.length === 0;
      node.textContent = files.length ? files.map(file => file.name).join(', ') : '';
    }

    function updatePhotos() {
      const files = [...photos.files];
      updateSelection(photoSelection, files);
      if (!unifiedEnabled && consentArea.hidden && files.length) consent.checked = true;
      consentArea.hidden = unifiedEnabled || files.length === 0;
      consent.required = !unifiedEnabled && files.length > 0;
      if (!files.length) consent.checked = false;
      const valid = files.length <= limits.count && files.every(file => file.size <= limits.perPhoto)
        && files.reduce((size, file) => size + file.size, 0) <= limits.total;
      photos.setCustomValidity(valid ? '' : `Превышены ограничения для фотографий. ${photoHint.textContent}`);
    }

    function updateVideo() {
      const files = [...video.files];
      updateSelection(videoSelection, files);
      if (!unifiedEnabled && videoConsentArea.hidden && files.length) videoConsent.checked = true;
      videoConsentArea.hidden = unifiedEnabled || files.length === 0;
      videoConsent.required = !unifiedEnabled && files.length > 0;
      if (!files.length) videoConsent.checked = false;
      const size = files.reduce((total, file) => total + file.size, 0);
      const photoSize = [...photos.files].reduce((total, file) => total + file.size, 0);
      const valid = files.length <= 1 && (!uploadKnown || (!files.length || (videoLimit > 0 && size <= videoLimit)))
        && (!requestLimit || size + photoSize <= requestLimit - 65536);
      video.setCustomValidity(valid ? '' : 'Размер или количество файлов превышает допустимое ограничение.');
    }

    function refreshUnified() {
      if (!unifiedEnabled) return;
      const current = [...photos.files, ...video.files];
      const accept = [...(photosEnabled ? photoTypes : []), ...(videoEnabled ? videoTypes : [])];
      unifiedLabel.hidden = accept.length === 0;
      unifiedInput.accept = accept.join(',');
      unifiedInput.disabled = accept.length === 0;
      const caption = photosEnabled && videoEnabled ? 'Добавить фото и видео'
        : photosEnabled ? 'Добавить фото' : 'Добавить видео';
      unifiedCaption.textContent = caption;
      unifiedInput.setAttribute('aria-label', caption);
      unifiedHint.hidden = accept.length === 0;
      unifiedHint.textContent = [
        photosEnabled ? photoHint.textContent : '',
        videoEnabled ? videoHint.textContent : ''
      ].filter(Boolean).join(' ');
      refreshPreviews();
      unifiedClear.hidden = current.length === 0;
      // Preserve the selected files if media is temporarily unavailable.
      attachmentArea.hidden = !photosEnabled && !photos.files.length;
      videoArea.hidden = !videoEnabled && !video.files.length;
      unifiedInput.setCustomValidity('');
      if (current.length && (!photos.validity.valid || !video.validity.valid
          || (!photosEnabled && photos.files.length) || (!videoEnabled && video.files.length))) {
        unifiedError.textContent = 'Выбранные вложения недоступны или превышают ограничения. Уберите их и выберите файлы повторно.';
        unifiedError.hidden = false;
      }
    }

    function fileGroup(file) {
      if (photoTypes.includes(file.type)) return 'photo';
      if (videoTypes.includes(file.type)) return 'video';
      // Some browsers omit MIME for local files. The server always validates actual content.
      if (!file.type || file.type === 'application/octet-stream') {
        if (/\.(?:jpe?g|png|webp)$/i.test(file.name)) return 'photo';
        if (/\.(?:mp4|webm)$/i.test(file.name)) return 'video';
      }
      return '';
    }

    function sameFile(a, b) {
      return a.name === b.name && a.size === b.size && a.lastModified === b.lastModified;
    }

    function previewKey(file, group) {
      return JSON.stringify([group, file.name, file.size, file.lastModified]);
    }

    function disposePreview(card) {
      card.node.remove();
      if (card.media) {
        card.media.removeAttribute('src');
        if (card.media.tagName === 'VIDEO') card.media.load();
      }
      if (card.url) URL.revokeObjectURL(card.url);
    }

    function createPreview(file, group) {
      const node = element('li', 'ks-own-review-preview-card');
      const thumbnail = element('div', 'ks-own-review-preview-thumb');
      const fallback = element('span', 'ks-own-review-preview-fallback', group === 'video' ? 'Видео' : 'Фото');
      fallback.setAttribute('aria-hidden', 'true');
      thumbnail.append(fallback);
      const card = { node };
      if (typeof URL.createObjectURL === 'function') {
        try {
          card.url = URL.createObjectURL(file);
          const media = element(group === 'photo' ? 'img' : 'video', 'ks-own-review-preview-media');
          card.media = media;
          media.setAttribute('aria-hidden', 'true');
          if (group === 'photo') {
            media.alt = '';
            media.decoding = 'async';
          } else {
            media.muted = true;
            media.playsInline = true;
            media.preload = 'metadata';
            const badge = element('span', 'ks-own-review-preview-video-badge', '▶');
            badge.setAttribute('aria-hidden', 'true');
            thumbnail.append(badge);
          }
          media.hidden = true;
          media.addEventListener(group === 'photo' ? 'load' : 'loadeddata', () => {
            media.hidden = false;
            fallback.hidden = true;
          });
          media.addEventListener('error', () => {
            media.hidden = true;
            fallback.hidden = false;
          });
          thumbnail.append(media);
          media.src = card.url;
        } catch (_) {
          // Keep the named file card and its remove control if preview creation is unavailable.
          if (card.url) URL.revokeObjectURL(card.url);
          card.url = undefined;
        }
      }
      const name = element('span', 'ks-own-review-preview-name', file.name);
      name.title = file.name;
      const remove = element('button', 'ks-own-review-preview-remove', '×');
      remove.type = 'button';
      remove.setAttribute('aria-label', 'Удалить вложение: ' + file.name);
      remove.title = 'Удалить вложение';
      remove.addEventListener('click', () => removeUnified(file, group, node));
      node.append(thumbnail, name, remove);
      return card;
    }

    function refreshPreviews() {
      const entries = [
        ...[...photos.files].map(file => ({ file, group: 'photo' })),
        ...[...video.files].map(file => ({ file, group: 'video' }))
      ];
      const keys = entries.map(({ file, group }) => previewKey(file, group));
      const activeKeys = new Set(keys);
      for (const [key, card] of previewCards) {
        if (activeKeys.has(key)) continue;
        disposePreview(card);
        previewCards.delete(key);
      }
      if (!previewList) return;
      for (let i = 0; i < entries.length; i++) {
        const { file, group } = entries[i];
        const key = keys[i];
        if (!previewCards.has(key)) previewCards.set(key, createPreview(file, group));
        const { node } = previewCards.get(key);
        if (previewList.children[i] !== node) previewList.insertBefore(node, previewList.children[i] || null);
      }
      previewList.hidden = entries.length === 0;
      const summary = entries.length ? 'Выбрано файлов: ' + entries.length : '';
      if (unifiedSelection.textContent !== summary) unifiedSelection.textContent = summary;
    }

    function removeUnified(file, group, node) {
      const index = [...previewList.children].indexOf(node);
      try {
        const nextPhotos = [...photos.files].filter(item => group !== 'photo' || !sameFile(file, item));
        const nextVideos = [...video.files].filter(item => group !== 'video' || !sameFile(file, item));
        setMediaFiles(nextPhotos, nextVideos);
        unifiedInput.value = '';
        updatePhotos();
        updateVideo();
        unifiedError.textContent = '';
        unifiedError.hidden = true;
        refreshUnified();
        const buttons = [...previewList.querySelectorAll('button')];
        const next = buttons[Math.min(index, buttons.length - 1)];
        if (next) next.focus({ preventScroll: true });
        else if (!unifiedInput.disabled) unifiedInput.focus({ preventScroll: true });
      } catch (_) {
        unifiedError.textContent = 'Не удалось удалить вложение. Попробуйте ещё раз.';
        unifiedError.hidden = false;
      }
    }

    function setMediaFiles(photoFiles, videoFiles) {
      const photoData = new DataTransfer();
      const videoData = new DataTransfer();
      photoFiles.forEach(file => photoData.items.add(file));
      videoFiles.forEach(file => videoData.items.add(file));
      photos.files = photoData.files;
      video.files = videoData.files;
    }

    function clearUnified() {
      setMediaFiles([], []);
      unifiedInput.value = '';
      updatePhotos();
      updateVideo();
      unifiedError.textContent = '';
      unifiedError.hidden = true;
      refreshUnified();
    }

    function addUnified(files) {
      if (!files.length) return;
      unifiedError.hidden = true;
      unifiedError.textContent = '';
      try {
        const oldPhotos = [...photos.files];
        const oldVideos = [...video.files];
        const nextPhotos = oldPhotos.slice();
        const nextVideos = oldVideos.slice();
        for (const file of files) {
          const group = fileGroup(file);
          if (!group) throw new Error('Выберите фото JPG, PNG, WebP или видео MP4, WebM.');
          if ((group === 'photo' && !photosEnabled) || (group === 'video' && !videoEnabled)) {
            throw new Error('Загрузка этого типа файлов временно недоступна.');
          }
          const collection = group === 'photo' ? nextPhotos : nextVideos;
          if (!collection.some(existing => sameFile(existing, file))) collection.push(file);
        }
        const photoSize = nextPhotos.reduce((size, file) => size + file.size, 0);
        const videoSize = nextVideos.reduce((size, file) => size + file.size, 0);
        if (nextPhotos.length > limits.count || nextPhotos.some(file => file.size < 1 || file.size > limits.perPhoto) || photoSize > limits.total) {
          throw new Error('Превышены ограничения для фотографий. Выберите меньше файлов или уменьшите их размер.');
        }
        if (nextVideos.length > 1 || nextVideos.some(file => file.size < 1 || file.size > (uploadKnown ? videoLimit : 20 * megabyte))) {
          throw new Error('Разрешено одно видео допустимого размера. Чтобы заменить его, уберите вложения и выберите файлы заново.');
        }
        if (requestLimit && photoSize + videoSize > requestLimit - 65536) {
          throw new Error('Общий размер вложений превышен. Выберите файлы меньшего размера.');
        }
        setMediaFiles(nextPhotos, nextVideos);
        if (nextPhotos.length !== oldPhotos.length) consent.checked = false;
        if (nextVideos.length !== oldVideos.length) videoConsent.checked = false;
        updatePhotos();
        updateVideo();
      } catch (error) {
        unifiedError.textContent = error.message || 'Не удалось добавить файлы.';
        unifiedError.hidden = false;
      } finally {
        unifiedInput.value = '';
        refreshUnified();
      }
    }

    function setupUnified() {
      if (!unified || !unifiedInput || !unifiedLabel || typeof DataTransfer !== 'function') return;
      try {
        // Some older browsers expose DataTransfer but disallow assigning FileList.
        setMediaFiles([...photos.files], [...video.files]);
      } catch (_) {
        return;
      }
      unifiedEnabled = true;
      updatePhotos();
      updateVideo();
      unifiedSelection.classList.add('ks-own-review-preview-status');
      unifiedSelection.hidden = false;
      previewList = element('ul', 'ks-own-review-preview-list');
      previewList.setAttribute('aria-label', 'Выбранные вложения');
      previewList.hidden = true;
      unifiedSelection.after(previewList);
      // The submit handler explicitly validates the visible controls and can report errors
      // for the hidden source file inputs, which cannot receive native validity focus.
      form.noValidate = true;
      unified.hidden = false;
      unified.closest('.ks-own-review-media').classList.add('ks-own-review-media--unified');
      unifiedInput.addEventListener('change', () => addUnified([...unifiedInput.files]));
      unifiedClear.addEventListener('click', () => {
        clearUnified();
        if (!unifiedInput.disabled) unifiedInput.focus({ preventScroll: true });
      });
      unifiedLabel.addEventListener('dragover', event => {
        if (event.dataTransfer && event.dataTransfer.types.includes('Files')) {
          event.preventDefault();
          unifiedLabel.classList.add('ks-own-review-dragover');
        }
      });
      unifiedLabel.addEventListener('dragleave', () => unifiedLabel.classList.remove('ks-own-review-dragover'));
      unifiedLabel.addEventListener('drop', event => {
        event.preventDefault();
        unifiedLabel.classList.remove('ks-own-review-dragover');
        if (event.dataTransfer) addUnified([...event.dataTransfer.files]);
      });
      refreshUnified();
      window.addEventListener('pagehide', event => {
        if (event.persisted) return;
        for (const card of previewCards.values()) disposePreview(card);
        previewCards.clear();
      });
    }

    function getToken() {
      if (!tokenRequest) {
        tokenRequest = getSharedReviewToken().then(result => {
          uploadKnown = true;
          photosEnabled = Boolean(result.photos_enabled);
          videoEnabled = Boolean(result.video_enabled) && Number(result.max_video_bytes) > 0;
          if (result.photos_enabled) {
            attachmentArea.hidden = false;
            photosUnavailable.hidden = true;
            limits = { count: result.max_photos, perPhoto: result.max_photo_bytes, total: result.max_total_photo_bytes };
            const perPhoto = amountFormat.format(limits.perPhoto / megabyte);
            const total = amountFormat.format(limits.total / megabyte);
            photoHint.textContent = `До ${limits.count} фото JPG/PNG (до ${perPhoto} МБ каждое, ${total} МБ всего).`;
            updatePhotos();
          }
          if (!result.photos_enabled && !photos.files.length) {
            attachmentArea.hidden = true;
            photosUnavailable.hidden = false;
            photosUnavailable.textContent = 'Загрузка фотографий временно недоступна.';
          }
          videoLimit = result.video_enabled ? Number(result.max_video_bytes) || 0 : 0;
          requestLimit = Number(result.max_request_bytes) || 0;
          if (videoLimit > 0) {
            videoArea.hidden = false;
            videoUnavailable.hidden = true;
            videoHint.textContent = `Видео MP4 до ${amountFormat.format(videoLimit / megabyte)} МБ.`;
          } else if (!video.files.length) {
            videoArea.hidden = true;
            videoUnavailable.hidden = false;
            videoUnavailable.textContent = 'Загрузка видео временно недоступна.';
          }
          updateVideo();
          refreshUnified();
          return result;
        }).finally(() => { tokenRequest = undefined; });
      }
      return tokenRequest;
    }

    function setupComposeDialog() {
      // Keep the native details control as the inline fallback where dialog is unsupported.
      const summary = compose && compose.querySelector('summary');
      const dialog = element('dialog', 'ks-own-review-dialog');
      if (!summary || typeof dialog.showModal !== 'function') return false;
      const opener = element('button', summary.className, summary.textContent);
      opener.type = 'button';
      dialog.id = `ks-own-review-dialog-${productId}`;
      opener.setAttribute('aria-haspopup', 'dialog');
      opener.setAttribute('aria-controls', dialog.id);
      const title = element('h2', 'ks-own-review-dialog-title', 'Оставить отзыв');
      title.id = `${dialog.id}-title`;
      dialog.setAttribute('aria-labelledby', title.id);
      const close = element('button', 'ks-own-review-dialog-close', '×');
      close.type = 'button';
      close.setAttribute('aria-label', 'Закрыть окно отзыва');
      const header = element('header', 'ks-own-review-dialog-header');
      header.append(title, close);
      const success = element('div', 'ks-own-review-success');
      success.hidden = true;
      const successIcon = element('span', 'ks-own-review-success-icon', '✓');
      successIcon.setAttribute('aria-hidden', 'true');
      const successTitle = element('h2', 'ks-own-review-success-title', 'Спасибо! Ваш отзыв отправлен');
      successTitle.id = `${dialog.id}-success-title`;
      const successClose = element('button', 'ks-own-review-button ks-own-review-button--primary', 'Закрыть');
      successClose.type = 'button';
      successClose.addEventListener('click', () => dialog.close());
      success.append(successIcon, successTitle, successClose);

      function resetSuccess() {
        dialog.classList.remove('ks-own-review-dialog--success');
        success.hidden = true;
        dialog.setAttribute('aria-labelledby', title.id);
      }
      showReviewSuccess = () => {
        dialog.classList.add('ks-own-review-dialog--success');
        success.hidden = false;
        dialog.setAttribute('aria-labelledby', successTitle.id);
        try {
          if (!dialog.open) dialog.showModal();
          document.documentElement.classList.add('ks-own-review-dialog-open');
          dialog.scrollTop = 0;
          successClose.focus({ preventScroll: true });
          return true;
        } catch (_) {
          resetSuccess();
          return false;
        }
      };

      const wrapper = element('div', 'ks-own-review-compose');
      wrapper.append(opener);
      dialog.append(header, form, success);
      compose.replaceWith(wrapper);
      panel.append(dialog);
      opener.addEventListener('click', () => {
        if (dialog.open) return;
        resetSuccess();
        dialog.showModal();
        fitTextAreas();
        document.documentElement.classList.add('ks-own-review-dialog-open');
        dialog.scrollTop = 0;
        close.focus({ preventScroll: true });
        if (!uploadKnown) getToken().catch(() => {});
      });
      close.addEventListener('click', () => dialog.close());
      // Do not close if a pointer gesture begins inside the form and ends outside it.
      let backdropDown = false;
      const outside = event => {
        const bounds = dialog.getBoundingClientRect();
        return event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right
          || event.clientY < bounds.top || event.clientY > bounds.bottom);
      };
      dialog.addEventListener('pointerdown', event => { backdropDown = outside(event); });
      dialog.addEventListener('click', event => {
        if (backdropDown && outside(event)) dialog.close();
        backdropDown = false;
      });
      dialog.addEventListener('close', () => {
        if (dialog.open) return;
        resetSuccess();
        document.documentElement.classList.remove('ks-own-review-dialog-open');
        if (opener.isConnected) opener.focus({ preventScroll: true });
      });
      return true;
    }

    setupUnified();
    if (!setupComposeDialog() && compose) {
      compose.addEventListener('toggle', () => {
        if (compose.open) {
          fitTextAreas();
          if (!uploadKnown) getToken().catch(() => {});
        }
      });
    }
    score.addEventListener('change', updateScore);
    photos.addEventListener('change', () => { updatePhotos(); updateVideo(); });
    video.addEventListener('change', updateVideo);
    submit.disabled = false;
    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (submit.disabled) return;
      if (unifiedEnabled && (!photos.validity.valid || !video.validity.valid
          || (!photosEnabled && photos.files.length) || (!videoEnabled && video.files.length))) {
        refreshUnified();
        unifiedError.scrollIntoView({ block: 'nearest' });
        return;
      }
      if (!form.reportValidity()) return;
      submit.disabled = true;
      feedback(status, 'Отправляем отзыв…');
      try {
        const token = await getToken();
        if (!token.photos_enabled && photos.files.length) throw new Error('Загрузка фотографий временно недоступна. Уберите файлы или попробуйте позже.');
        if (!photos.validity.valid) throw new Error(photos.validationMessage);
        if (!token.video_enabled && video.files.length) throw new Error('Загрузка видео временно недоступна. Уберите видео или попробуйте позже.');
        if (!video.validity.valid) throw new Error(video.validationMessage);
        // Ask the user explicitly about the actual files being submitted, rather than
        // silently checking hidden consent boxes. Browsers without the unified picker
        // keep their original, visible, required checkboxes.
        let confirmedMedia = false;
        if (unifiedEnabled && (photos.files.length || video.files.length)) {
          const mediaTypes = photos.files.length && video.files.length ? 'выбранных фотографий и видео'
            : photos.files.length ? 'выбранных фотографий' : 'выбранного видео';
          if (!window.confirm(`Подтверждаю право на публикацию ${mediaTypes}. Нажмите «ОК», чтобы отправить отзыв с вложениями, или «Отмена», чтобы вернуться к форме.`)) {
            feedback(status, '');
            return;
          }
          confirmedMedia = true;
        }
        const data = new FormData(form);
        if (confirmedMedia && photos.files.length) data.set('photo_consent', '1');
        if (confirmedMedia && video.files.length) data.set('video_consent', '1');
        if (!photos.files.length) data.delete('photos[]');
        if (!video.files.length) data.delete('video');
        data.set('token', token.token);
        await request('submit', {}, { method: 'POST', body: data });
        form.reset();
        fitTextAreas();
        updateScore();
        updatePhotos();
        updateVideo();
        if (unifiedEnabled) {
          unifiedError.hidden = true;
          unifiedError.textContent = '';
          refreshUnified();
        }
        feedback(status, '');
        if (!showReviewSuccess || !showReviewSuccess()) {
          feedback(status, 'Спасибо! Ваш отзыв отправлен', 'success');
        }
      } catch (error) {
        feedback(status, error.message, 'error');
      } finally {
        submit.disabled = false;
      }
    });
  }

  // A self-contained photo gallery uses the rendered, public review fields.
  // This works identically for SSR cards and cards inserted by scope switches.
  panel.addEventListener('click', event => {
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest('a[data-ks-review-photo]');
    if (!link || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const card = link.closest('.ks-own-review-card');
    if (!card || !panel.contains(card)) return;
    if (panel.querySelector('.ks-own-review-photo-dialog[open]')) {
      event.preventDefault();
      return;
    }

    const photos = [];
    for (const item of card.querySelectorAll('a[data-ks-review-photo]')) {
      try {
        const url = new URL(item.href, location.href);
        if (url.origin !== location.origin || url.pathname !== api || url.hash
            || !/^\?action=photo&id=[a-f0-9]{32}$/.test(url.search)) continue;
        const preview = item.querySelector('img');
        if (!preview) continue;
        photos.push({ link: item, src: url.href, alt: preview.alt || `Фото покупателя ${photos.length + 1}` });
      } catch (_) { /* Leave malformed links to their ordinary browser behavior. */ }
    }
    let selected = photos.findIndex(photo => photo.link === link);
    if (selected < 0 || !photos.length) return;
    const dialog = element('dialog', 'ks-own-review-photo-dialog ks-own-review-gallery');
    if (typeof dialog.showModal !== 'function') return;
    dialog.setAttribute('aria-label', 'Фотографии и отзыв покупателя');

    const shell = element('div', 'ks-own-review-gallery-shell');
    const close = element('button', 'ks-own-review-gallery-close', '×');
    close.type = 'button';
    close.setAttribute('aria-label', 'Закрыть фотографии');
    close.title = 'Закрыть';
    close.autofocus = true;
    close.addEventListener('click', () => dialog.close());

    const visuals = element('section', 'ks-own-review-gallery-visuals');
    visuals.setAttribute('aria-label', 'Фотографии покупателя');
    const stage = element('div', 'ks-own-review-gallery-stage');
    const image = element('img', 'ks-own-review-gallery-image');
    image.decoding = 'async';
    stage.append(image);
    const status = element('div', 'ks-own-review-gallery-counter');
    status.setAttribute('aria-live', 'polite');
    const toolbar = element('div', 'ks-own-review-gallery-toolbar');
    const previous = element('button', 'ks-own-review-gallery-nav', '‹');
    const next = element('button', 'ks-own-review-gallery-nav', '›');
    for (const [button, label] of [[previous, 'Предыдущая фотография'], [next, 'Следующая фотография']]) {
      button.type = 'button';
      button.setAttribute('aria-label', label);
      button.title = label;
    }
    previous.hidden = next.hidden = photos.length < 2;
    previous.addEventListener('click', () => showPhoto(selected - 1));
    next.addEventListener('click', () => showPhoto(selected + 1));
    toolbar.append(previous, status, next);
    visuals.append(stage, toolbar);

    const details = element('section', 'ks-own-review-gallery-details');
    details.setAttribute('aria-label', 'Отзыв покупателя');
    const score = card.querySelector('.ks-pdp-rating-value');
    const rating = Number(score ? (score.value || score.textContent.trim().replace(',', '.')) : NaN);
    if (Number.isFinite(rating) && rating >= 1 && rating <= 5) {
      const reviewScore = element('div', 'ks-own-review-gallery-rating');
      reviewScore.setAttribute('aria-label', `Оценка ${rating} из 5`);
      const stars = element('span', 'ks-own-review-gallery-stars', '★★★★★');
      stars.style.setProperty('--ks-gallery-stars', `${rating * 20}%`);
      stars.setAttribute('aria-hidden', 'true');
      const value = element('span', 'ks-own-review-gallery-rating-value', String(rating));
      value.setAttribute('aria-hidden', 'true');
      reviewScore.append(value, stars);
      details.append(reviewScore);
    }
    const author = card.querySelector('.ks-own-review-author');
    if (author && author.textContent.trim()) details.append(element('strong', 'ks-own-review-gallery-author', author.textContent.trim()));
    const date = card.querySelector('.ks-own-review-card-head time');
    const meta = element('div', 'ks-own-review-gallery-meta');
    if (date && date.textContent.trim()) {
      const time = element('time', '', date.textContent.trim());
      if (date.dateTime) time.dateTime = date.dateTime;
      meta.append(time);
    }
    const verified = card.querySelector('.ks-own-review-verified');
    if (verified && verified.textContent.trim()) {
      meta.append(element('span', 'ks-own-review-gallery-verified', verified.textContent.trim()));
    }
    if (meta.childElementCount) details.append(meta);
    const originalVariant = card.querySelector('.ks-own-review-variant');
    if (originalVariant && originalVariant.textContent.trim()) {
      let variant = element('span', 'ks-own-review-gallery-area', originalVariant.textContent.trim());
      try {
        const url = new URL(originalVariant.href, location.href);
        if (url.origin === location.origin && url.pathname.startsWith('/klimat5ervis/category/') && url.pathname !== '/klimat5ervis/category/'
            && !url.search && !url.hash) {
          variant = element('a', 'ks-own-review-gallery-area', originalVariant.textContent.trim());
          variant.href = url.href;
        }
      } catch (_) { /* Non-link recommendation remains plain text. */ }
      details.append(variant);
    }

    const thumbnails = element('div', 'ks-own-review-gallery-thumbs');
    thumbnails.setAttribute('role', 'group');
    thumbnails.setAttribute('aria-label', 'Выбрать фотографию');
    const thumbButtons = [];
    if (photos.length > 1) {
      for (const [index, photo] of photos.entries()) {
        const button = element('button', 'ks-own-review-gallery-thumb');
        button.type = 'button';
        button.setAttribute('aria-label', photo.alt);
        const preview = element('img');
        preview.src = photo.src;
        preview.alt = '';
        preview.loading = 'lazy';
        preview.decoding = 'async';
        preview.width = 64;
        preview.height = 64;
        button.append(preview);
        button.addEventListener('click', () => showPhoto(index));
        thumbnails.append(button);
        thumbButtons.push(button);
      }
      details.append(thumbnails);
    }

    const comment = card.querySelector('.ks-own-review-body');
    function appendField(label, text) {
      if (!text.trim()) return;
      const block = element('div', 'ks-own-review-gallery-field');
      block.append(element('strong', '', label), element('p', '', text.trim()));
      details.append(block);
    }
    if (comment) appendField('Комментарий', comment.textContent);
    for (const detail of card.querySelectorAll('.ks-own-review-detail')) {
      const label = detail.querySelector('strong');
      const body = detail.querySelector('p');
      if (label && body) appendField(label.textContent, body.textContent);
    }

    function showPhoto(index) {
      selected = (index + photos.length) % photos.length;
      const photo = photos[selected];
      image.alt = photo.alt;
      if (image.src !== photo.src) image.src = photo.src;
      status.textContent = `${selected + 1} / ${photos.length}`;
      for (const [i, button] of thumbButtons.entries()) {
        button.setAttribute('aria-pressed', i === selected ? 'true' : 'false');
      }
    }
    showPhoto(selected);
    dialog.addEventListener('keydown', event => {
      if (photos.length < 2 || event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        showPhoto(selected + (event.key === 'ArrowLeft' ? -1 : 1));
      }
    });
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
    dialog.addEventListener('close', () => {
      dialog.remove();
      if (link.isConnected) link.focus();
    }, { once: true });
    shell.append(close, visuals, details);
    dialog.append(shell);
    panel.append(dialog);
    event.preventDefault();
    try { dialog.showModal(); }
    catch (_) { dialog.remove(); location.assign(photos[selected].src); }
  });
  }
  initReviewPanel(document.querySelector('[data-ks-review-product]'));
  document.addEventListener('ks-review-scope-mounted', event => initReviewPanel(event.detail.panel.matches('[data-ks-review-product]') ? event.detail.panel : null));
})();

/* KS 20261210: hover and keyboard rating summary, using the same server aggregate as the header. */
(function(){
 'use strict';
 function init(){
  const link=document.querySelector('a.ks-pdp-reviews-link--rated[data-ks-review-popover]');
  if(!link||link.hasAttribute('data-ks-rh-ready'))return;
  let data;try{data=JSON.parse(link.getAttribute('data-ks-review-popover'));}catch(e){return;}
  const avg=Number(data.average),rated=Number(data.ratedCount),count=Number(data.count);
  if(!Number.isFinite(avg)||avg<1||avg>5||rated<1||count<rated||!data.distribution)return;
  const dist=[1,2,3,4,5].map(k=>Number(data.distribution[k]||0));
  if(dist.some(n=>!Number.isInteger(n)||n<0)||dist.reduce((a,b)=>a+b,0)!==rated)return;
  const headerValue=Number(link.querySelector('.ks-pdp-rating-value')?.getAttribute('value'));
  const headerCount=Number((link.querySelector('.ks-pdp-product-review-count')?.textContent||'').replace(/[^0-9]/g,''));
  if(!Number.isFinite(headerValue)||Math.abs(headerValue-avg)>.051||headerCount!==count)return;
  link.setAttribute('data-ks-rh-ready','1');
  const panel=document.createElement('div');panel.className='ks-product-review-hover';panel.id='ks-product-review-hover';panel.hidden=true;panel.setAttribute('role','region');panel.setAttribute('aria-label',data.family?'Сводка оценок серии':'Сводка оценок товара');
  const make=(tag,cls,text)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(text!==undefined)el.textContent=text;return el;};
   const rating=make('div','ks-rh-rating');
  const stars=make('span','ks-rh-stars');stars.setAttribute('aria-hidden','true');
  for(let k=1;k<=5;k++){const star=make('span');star.style.setProperty('--ks-rh-fill',Math.max(0,Math.min(100,(avg-k+1)*100))+'%');stars.append(star);}
  rating.append(make('strong','',avg.toFixed(1)),stars,make('span','visually-hidden',' из 5'));panel.append(rating,make('p','ks-rh-count',String(data.countLabel||count)));
  if(data.provenance)panel.append(make('p','visually-hidden',data.provenance));else if(rated<count)panel.append(make('p','visually-hidden','С оценкой: '+rated+' из '+count));
  const bars=make('ul','ks-rh-bars');bars.setAttribute('aria-label','Распределение оценок');
  for(let k=5;k>=1;k--){const row=make('li'),n=dist[k-1],label=make('span','ks-rh-label',String(k)+' '),star=make('span','','★'),track=make('span','ks-rh-track'),fill=make('span');star.setAttribute('aria-hidden','true');label.append(star);fill.style.width=Math.min(100,n/rated*100)+'%';track.append(fill);row.setAttribute('aria-label',k+' из 5: '+n);row.append(label,track,make('span','ks-rh-n',String(n)));bars.append(row);}
  panel.append(bars);const go=make('button','ks-rh-button','Перейти к отзывам');go.type='button';panel.append(go);document.body.append(panel);
  link.setAttribute('aria-controls',panel.id);link.setAttribute('aria-expanded','false');
  const desktop=window.matchMedia('(hover: hover) and (pointer: fine)');
  if(desktop.matches)link.removeAttribute('title');
  let timer=0,overLink=false,overPanel=false,skipFocus=false;
  function hide(){clearTimeout(timer);panel.hidden=true;link.setAttribute('aria-expanded','false');}
  function position(){const r=link.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight){hide();return;}const w=panel.offsetWidth,h=panel.offsetHeight;const left=Math.max(12,Math.min(innerWidth-w-12,r.left));let y=r.bottom+8;if(y+h>innerHeight-12&&r.top-h-8>=12)y=r.top-h-8;y=Math.max(12,Math.min(innerHeight-h-12,y));panel.style.left=left+'px';panel.style.top=y+'px';}
  function show(){clearTimeout(timer);panel.hidden=false;link.setAttribute('aria-expanded','true');position();}
  function later(){clearTimeout(timer);timer=setTimeout(()=>{if(!overLink&&!overPanel&&!panel.contains(document.activeElement)&&!(document.activeElement===link&&link.matches(':focus-visible')))hide();},180);}
  link.addEventListener('pointerenter',()=>{if(desktop.matches){overLink=true;show();}});
  link.addEventListener('pointerleave',()=>{overLink=false;later();});
  panel.addEventListener('pointerenter',()=>{overPanel=true;clearTimeout(timer);});
  panel.addEventListener('pointerleave',()=>{overPanel=false;later();});
  link.addEventListener('focus',()=>{if(!skipFocus&&link.matches(':focus-visible'))show();});
  link.addEventListener('blur',later);panel.addEventListener('focusout',later);
  link.addEventListener('keydown',e=>{if(e.key==='ArrowDown'&&link.matches(':focus-visible')){e.preventDefault();show();go.focus();}});
  link.addEventListener('click',hide);go.addEventListener('click',()=>{hide();link.click();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){const fromPanel=panel.contains(document.activeElement);hide();if(fromPanel){skipFocus=true;link.focus({preventScroll:true});skipFocus=false;}}});
  window.addEventListener('scroll',hide,{passive:true});window.addEventListener('resize',hide);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
