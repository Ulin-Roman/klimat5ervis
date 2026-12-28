(function () {
  'use strict';

  var FILTER_NAMES = ['q', 'min', 'max', 'brand', 'inverter', 'capacity', 'wifi', 'sort'];
  var SECTION = '#main .layout > section[aria-label="Результаты подбора"]';
  var disposeCurrent = null;

  function integer(text) {
    var value = String(text || '').replace(/\D/g, '');
    return value ? Number(value) : NaN;
  }

  function filterSignature(section) {
    var form = section.parentElement.querySelector('#catalog-filter-form');
    if (!form) return null;
    return JSON.stringify(FILTER_NAMES.map(function (name) {
      // The view toolbar moves sorting outside the form and associates it via
      // form="catalog-filter-form". form.elements covers both live positions.
      var control = form.elements.namedItem(name) || form.querySelector('[name="' + name + '"]');
      var value = control ? String(control.value || '').trim() : '';
      // The live price controls use thousands separators, unlike server HTML.
      if (name === 'min' || name === 'max') value = value.replace(/\D/g, '');
      return [name, value];
    }));
  }

  function readListing(doc, contextURL) {
    var section = doc.querySelector(SECTION);
    if (!section) return null;
    var grid = section.querySelector(':scope > .grid');
    if (grid) grid.id = 'ks-catalog-products';
    var pager = section.querySelector(':scope > nav.pagination[aria-label="Страницы каталога"]');
    var toolbar = section.querySelector(':scope > .toolbar');
    if (!grid || !pager || !toolbar) return null;
    var found = toolbar.querySelector('strong');
    var perPage = toolbar.textContent.match(/По\s+(\d+)\s+товар/i);
    var current = pager.textContent.match(/Страница\s+(\d+)/i);
    var total = found ? integer(found.textContent) : NaN;
    var pageSize = perPage ? Number(perPage[1]) : NaN;
    var page = current ? Number(current[1]) : NaN;
    if (!Number.isSafeInteger(total) || total < 0 || !Number.isSafeInteger(pageSize) || pageSize < 1 ||
        !Number.isSafeInteger(page) || page < 1) return null;
    var pages = Math.max(1, Math.ceil(total / pageSize));
    if (page > pages) return null;
    var cards = Array.from(grid.children).filter(function (card) {
      return card.matches('article.product');
    });
    if (cards.length > pageSize || (total > 0 && cards.length === 0)) return null;
    var signature = filterSignature(section);
    if (signature === null) return null;
    var neighbor = pager.querySelector('a[href]');
    var seed = new URL(neighbor ? neighbor.getAttribute('href') : contextURL.href, contextURL.href);
    if (seed.origin !== contextURL.origin) return null;
    return {section: section, grid: grid, pager: pager, total: total, pageSize: pageSize,
      page: page, pages: pages, cards: cards, filters: signature, seed: seed};
  }

  function querySignature(url) {
    return JSON.stringify(Array.from(url.searchParams.entries()).sort(function (a, b) {
      return a[0].localeCompare(b[0]) || a[1].localeCompare(b[1]);
    }));
  }

  function element(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function arrow(direction) {
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 20 20');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', direction === 'prev' ? 'm12 5-5 5 5 5' : 'm8 5 5 5-5 5');
    svg.appendChild(path);
    return svg;
  }

  function productKey(card, baseURL) {
    var link = card.querySelector('a.product-image[href]');
    if (!link) return null;
    var url = new URL(link.getAttribute('href'), baseURL.href);
    if (url.origin !== baseURL.origin || !(/^\/klimat5ervis\/category\/(?:[^/]+\/){2,}$/.test(url.pathname) || /\/\d+\/$/.test(url.pathname))) return null;
    return url.pathname;
  }

  function quantityWord(number) {
    var lastTwo = number % 100;
    if (lastTwo >= 11 && lastTwo <= 14) return 'товаров';
    var last = number % 10;
    return last === 1 ? 'товар' : (last >= 2 && last <= 4 ? 'товара' : 'товаров');
  }

  function visiblePages(current, total, compact) {
    var values = new Set([1, total, current]);
    var start;
    var end;
    if (compact) {
      // At most five number/gap tokens, plus the two direction controls.
      if (total <= 5) { start = 1; end = total; }
      else if (current <= 3) { start = 1; end = 3; }
      else if (current >= total - 2) { start = total - 2; end = total; }
      else { start = current; end = current; }
    } else {
      start = Math.max(1, current - 2);
      end = Math.min(total, current + 2);
      if (current <= 3) end = Math.min(total, 5);
      if (current >= total - 2) start = Math.max(1, total - 4);
    }
    for (var page = start; page <= end; page++) values.add(page);
    var sorted = Array.from(values).sort(function (a, b) { return a - b; });
    var output = [];
    sorted.forEach(function (page, index) {
      if (index && page - sorted[index - 1] > 1) output.push(null);
      output.push(page);
    });
    return output;
  }

  function restyleNative() {
    document.querySelectorAll('body.ks-unified-native #main-content .pagination').forEach(function (pager) {
      pager.classList.add('ks-catalog-pages--native');
      pager.setAttribute('aria-label', 'Страницы каталога');
      var current = pager.querySelector('.pagination__current, .current');
      if (current) current.setAttribute('aria-current', 'page');
      // Native filters can select a different server branch. Keep its existing
      // links and count authoritative; never infer a modern load-more request.
    });
  }

  function init() {
    restyleNative();
    var contextURL = new URL(window.location.href);
    var state = readListing(document, contextURL);
    if (!state || state.pager.dataset.ksPagingEnhanced) return;
    var grid = state.grid;
    var initialPage = state.page;
    var currentPage = state.page;
    var loading = false;
    var disposed = false;
    var activeRequest = null;
    var seen = new Set();
    var invalidCard = false;
    state.cards.forEach(function (card) {
      var key = productKey(card, contextURL);
      if (!key || seen.has(key)) invalidCard = true;
      else seen.add(key);
    });
    if (invalidCard) return;

    var wrapper = element('div', 'ks-catalog-paging');
    wrapper.setAttribute('data-ks-catalog-pager', '');
    var more = element('button', 'ks-catalog-loadmore');
    more.type = 'button';
    if (!grid.id) grid.id = 'ks-catalog-products';
    more.setAttribute('aria-controls', grid.id);
    var numbers = element('nav', 'ks-catalog-pages');
    numbers.setAttribute('aria-label', 'Страницы каталога');
    var status = element('p', 'ks-catalog-paging-status');
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');
    status.setAttribute('aria-atomic', 'true');
    var fallback = element('a', 'ks-catalog-next-link', 'Открыть следующую страницу');
    fallback.hidden = true;
    wrapper.appendChild(more);
    wrapper.appendChild(numbers);
    wrapper.appendChild(status);
    wrapper.appendChild(fallback);

    function isCurrent() {
      return !disposed && wrapper.isConnected && grid.isConnected &&
        wrapper.parentElement === grid.parentElement;
    }

    var filtered = typeof window.klimatPreviewPage === 'function' || FILTER_NAMES.some(function (name) {return !!contextURL.searchParams.get(name);});
    function pageURL(page) {
      var result = new URL(contextURL.href);
      result.pathname = '/klimat5ervis' + document.body.dataset.storeRoute;
      result.hash = '';
      result.searchParams.delete('page');
      if (page > 1) {
        if (filtered) result.searchParams.set('page',String(page));
        else result.pathname += 'page-' + page + '/';
      }
      return result;
    }

    function renderPages() {
      numbers.replaceChildren();
      var compact = window.innerWidth <= 600 || wrapper.clientWidth < 600;
      function link(page, direction) {
        var node = element('a', 'ks-catalog-page' + (direction ? ' ks-catalog-page--' + direction : ''), direction ? undefined : String(page));
        node.href = pageURL(page).href;
        node.setAttribute('aria-label', direction === 'prev' ? 'Предыдущая страница' :
          (direction === 'next' ? 'Следующая страница' : 'Страница ' + page));
        if (direction) { node.rel = direction; node.appendChild(arrow(direction)); }
        return node;
      }
      if (currentPage > 1) numbers.appendChild(link(currentPage - 1, 'prev'));
      visiblePages(currentPage, state.pages, compact).forEach(function (page) {
        if (page === null) {
          var gap = element('span', 'ks-catalog-gap', '…');
          gap.setAttribute('aria-hidden', 'true');
          numbers.appendChild(gap);
        } else if (page === currentPage) {
          var current = element('span', 'ks-catalog-page is-current', String(page));
          current.setAttribute('aria-current', 'page');
          current.setAttribute('aria-label', 'Страница ' + page + (currentPage !== initialPage ? ', последняя загруженная' : ', текущая'));
          numbers.appendChild(current);
        } else numbers.appendChild(link(page));
      });
      if (currentPage < state.pages) numbers.appendChild(link(currentPage + 1, 'next'));
    }

    function render() {
      wrapper.hidden = state.pages <= 1;
      wrapper.dataset.currentPage = String(currentPage);
      wrapper.dataset.totalPages = String(state.pages);
      var remaining = Math.max(0, state.total - currentPage * state.pageSize);
      var nextCount = Math.min(state.pageSize, remaining);
      more.hidden = nextCount === 0;
      more.disabled = loading;
      more.textContent = loading ? 'Загружаем товары…' : 'Показать ещё ' + nextCount + ' ' + quantityWord(nextCount);
      more.setAttribute('aria-busy', String(loading));
      if (nextCount) fallback.href = pageURL(currentPage + 1).href;
      renderPages();
    }

    more.addEventListener('click', async function () {
      if (!isCurrent() || loading || currentPage >= state.pages) return;
      var nextPage = currentPage + 1;
      var requestURL = pageURL(nextPage);
      var aborter = new AbortController();
      activeRequest = aborter;
      var timeout = window.setTimeout(function () { aborter.abort(); }, 20000);
      loading = true;
      grid.setAttribute('aria-busy', 'true');
      status.classList.remove('is-error');
      status.textContent = 'Загружаем товары…';
      fallback.hidden = true;
      render();
      try {
        if (filtered) {
          var responseURL = requestURL;
          var incoming = await window.klimatPreviewPage(nextPage,state.pageSize);
          if (!isCurrent() || aborter.signal.aborted) return;
          if (incoming.total !== state.total) throw new Error('Catalogue listing changed');
        } else {
          var response = await fetch(requestURL.href, {credentials: 'same-origin', mode: 'same-origin', cache: 'no-store',
            headers: {'Accept': 'text/html', 'X-Klimat-Catalog-Append': '1'}, signal: aborter.signal});
          if (!response.ok) throw new Error('Catalogue response unavailable');
          var responseURL = new URL(response.url || requestURL.href);
          if (responseURL.origin !== requestURL.origin || responseURL.pathname !== requestURL.pathname ||
              querySignature(responseURL) !== querySignature(requestURL)) throw new Error('Catalogue route changed');
          var incomingDoc = new DOMParser().parseFromString(await response.text(), 'text/html');
          if (!isCurrent() || aborter.signal.aborted) return;
          var incoming = readListing(incomingDoc, responseURL);
          if (!incoming || incoming.page !== nextPage || incoming.pageSize !== state.pageSize ||
              incoming.filters !== state.filters || 
              incoming.total !== state.total) throw new Error('Catalogue listing changed');
        }
        var expected = Math.min(incoming.pageSize, incoming.total - (nextPage - 1) * incoming.pageSize);
        if (incoming.cards.length !== expected) throw new Error('Catalogue page incomplete');
        var batchSeen = new Set();
        var additions = [];
        incoming.cards.forEach(function (card) {
          var key = productKey(card, responseURL);
          if (!key) throw new Error('Unexpected product link');
          if (seen.has(key) || batchSeen.has(key)) return;
          batchSeen.add(key);
          var clone = document.importNode(card, true);
          clone.querySelectorAll('script').forEach(function (script) { script.remove(); });
          additions.push(clone);
        });
        if (!additions.length) throw new Error('No new products on next page');
        var fragment = document.createDocumentFragment();
        additions.forEach(function (card) { fragment.appendChild(card); });
        if (!isCurrent() || aborter.signal.aborted) return;
        grid.appendChild(fragment);
        batchSeen.forEach(function (key) { seen.add(key); });
        currentPage = nextPage;
        // A load-more operation keeps the URL unchanged. Numbered links remain
        // real server navigation; back/reload never depend on an in-memory list.
        document.dispatchEvent(new CustomEvent('ks:catalog:append', {detail: {root: grid}}));
        status.textContent = 'Загружены страницы ' + initialPage + '–' + currentPage + '. Показано ' + seen.size + ' из ' + state.total + ' товаров.';
      } catch (failure) {
        if (!isCurrent()) return;
        status.classList.add('is-error');
        status.textContent = 'Не удалось загрузить товары. Повторите попытку или откройте следующую страницу.';
        fallback.hidden = false;
      } finally {
        window.clearTimeout(timeout);
        if (activeRequest === aborter) activeRequest = null;
        loading = false;
        // Never mutate the new listing when a stale request settles.
        if (isCurrent()) {
          grid.setAttribute('aria-busy', 'false');
          render();
        }
      }
    });

    state.pager.dataset.ksPagingEnhanced = '1';
    state.pager.replaceWith(wrapper);
    render();
    var frame = null;
    function onResize() {
      if (!isCurrent() || frame !== null) return;
      frame = window.requestAnimationFrame(function () {
        frame = null;
        if (isCurrent()) renderPages();
      });
    }
    window.addEventListener('resize', onResize);
    disposeCurrent = function () {
      disposed = true;
      if (activeRequest) activeRequest.abort();
      if (loading) grid.setAttribute('aria-busy', 'false');
      window.removeEventListener('resize', onResize);
      if (frame !== null) window.cancelAnimationFrame(frame);
      wrapper.remove();
    };
  }

  // The filter keeps the grid and toolbar nodes stable, imports the server's
  // native pager, updates the URL and controls, then announces the replacement.
  document.addEventListener('ks:catalog:replace', function () {
    if (disposeCurrent) { disposeCurrent(); disposeCurrent = null; }
    init();
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once: true});
  else init();
}());
