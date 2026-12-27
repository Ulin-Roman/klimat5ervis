(() => {
  'use strict';

  // Keep only product-tab fragments in browser history. The native jQuery UI
  // widget remains responsible for visibility, ARIA, focus and keyboard control.
  const panels = {
    '#tabs-1': '#tabs-1',
    '#tabs-2': '#tabs-1',
    '#tabs-ks-analogs': '#tabs-ks-analogs',
    '#tabs-ks-reviews': '#tabs-ks-reviews'
  };
  const own = hash => Object.prototype.hasOwnProperty.call(panels, hash);
  let bound = false, ready = false, pendingPanel = null;

  function productTabs() {
    const root = document.querySelector('.product-tabs');
    return root && root.querySelector('#tabs-1') ? root : null;
  }

  function remember(hash) {
    if (!own(hash) || location.hash === hash) return;
    try {
      // No default anchor jump: existing PDP links retain their scroll behavior.
      history.pushState(history.state, '', hash);
    } catch (_) {
      location.hash = hash;
    }
  }

  function sync(resetEmpty) {
    const root = productTabs(), $ = window.jQuery;
    const hash = location.hash;
    const panel = own(hash) ? panels[hash] : (resetEmpty && !hash ? '#tabs-1' : '');
    if (!root || !$ || !$.fn.tabs || !panel || !root.classList.contains('ui-tabs')) return;
    const anchors = [...root.querySelectorAll('.ui-tabs-nav > li > a[href]')];
    const index = anchors.findIndex(a => a.getAttribute('href') === panel);
    if (index < 0) return;
    try {
      if ($(root).tabs('option', 'active') !== index) {
        pendingPanel = panel;
        $(root).tabs('option', 'active', index);
      }
    } catch (_) {
      pendingPanel = null;
    }
  }

  function bind() {
    const $ = window.jQuery;
    if (bound || !$) return;
    bound = true;
    $(document).on('tabscreate.ksPdpHash', '.product-tabs', function () {
      if (this === productTabs()) sync(false);
    });
    $(document).on('tabsactivate.ksPdpHash', '.product-tabs', function (_event, ui) {
      if (this !== productTabs()) return;
      const panel = ui && ui.newPanel && ui.newPanel[0] ? '#' + ui.newPanel[0].id : '';
      if (pendingPanel === panel) {
        pendingPanel = null;
        return;
      }
      pendingPanel = null;
      if (!ready || !own(panel)) return;
      if (panel === '#tabs-1' && location.hash === '#tabs-2') return;
      remember(panel);
    });
    sync(false);
  }

  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
    if (!link) return;
    const root = productTabs();
    if (!root) return;
    const hash = link.getAttribute('href');
    if (!own(hash)) return;
    const tabLink = root.contains(link) && link.closest('.ui-tabs-nav');
    const detailLink = link.matches('.ks-pdp-reviews-link, .ks-pdp-all-specs');
    if (!tabLink && !detailLink) return;
    // Remember the precise nested specs anchor even when the description is
    // already the active panel; the existing link handler still opens/scrolls.
    pendingPanel = null;
    remember(hash);
  }, true);

  function start() {
    bind();
    sync(false);
    ready = true;
  }
  bind();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind, { once: true });
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start, { once: true });
  window.addEventListener('hashchange', () => sync(true));
  window.addEventListener('popstate', () => sync(true));
})();
