(() => {
  'use strict';
  const cache = new Map();
  let pending, serial = 0;
  const current = () => document.querySelector('#tabs-ks-reviews[data-ks-review-family-scope]');
  const showError = panel => {
    const nav = panel.querySelector('.ks-own-review-scopes');
    if (!nav) return;
    let msg = panel.querySelector('[data-ks-scope-error]');
    if (!msg) { msg = document.createElement('p'); msg.dataset.ksScopeError = ''; msg.setAttribute('role', 'status'); nav.after(msg); }
    msg.textContent = 'Не удалось обновить отзывы. Попробуйте ещё раз.';
  };
  async function switchScope(event) {
    const link = event.target.closest?.('a.ks-own-review-scope');
    const panel = current();
    if (!link || !panel?.contains(link) || event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    const url = new URL(location.href);
    const scope = new URL(link.href, location.href).searchParams.get('review_scope');
    if (!['all','variant'].includes(scope)) return;
    event.preventDefault(); event.stopImmediatePropagation();
    pending?.abort();
    const ticket = ++serial;
    panel.removeAttribute('aria-busy'); panel.querySelector('[data-ks-scope-error]')?.remove();
    const previous = panel.dataset.ksReviewScope || (panel.querySelector('[aria-current="page"]')?.href?.includes('review_scope=variant') ? 'variant' : 'all');
    if (previous === scope) return;
    cache.set(previous, panel);
    url.searchParams.set('review_scope', scope); url.hash = '#tabs-ks-reviews';
    panel.setAttribute('aria-busy','true');
    try {
      let replacement = cache.get(scope), fresh = !replacement;
      if (fresh) {
        pending = new AbortController();
        const response = await fetch(url.href, {credentials:'same-origin', signal:pending.signal});
        if (!response.ok) throw new Error('Review response');
        const doc = new DOMParser().parseFromString(await response.text(),'text/html');
        const candidate = doc.querySelector('#tabs-ks-reviews[data-ks-review-family-scope]');
        if (!candidate || candidate.dataset.ksReviewProduct !== panel.dataset.ksReviewProduct || candidate.dataset.ksReviewScope !== scope) throw new Error('Invalid review panel');
        replacement = document.importNode(candidate,true);
      }
      if (ticket !== serial || !panel.isConnected) return;
      panel.removeAttribute('aria-busy');
      const parent = panel.parentElement;
      replacement.className = panel.className;
      for (const attr of ['role','aria-labelledby','aria-hidden','style']) {
        if (panel.hasAttribute(attr)) replacement.setAttribute(attr,panel.getAttribute(attr)); else replacement.removeAttribute(attr);
      }
      panel.replaceWith(replacement);
      try { if (window.jQuery && window.jQuery(parent).hasClass('ui-tabs')) window.jQuery(parent).tabs('refresh'); } catch (_) {}
      if (fresh) document.dispatchEvent(new CustomEvent('ks-review-scope-mounted',{detail:{panel:replacement}}));
      cache.set(scope,replacement);
      history.replaceState(history.state,'',url.href);
      replacement.querySelector('[aria-current="page"]')?.focus({preventScroll:true});
    } catch (error) {
      if (ticket === serial && error.name !== 'AbortError') showError(panel);
    } finally {
      if (ticket === serial) { panel.removeAttribute('aria-busy'); pending = null; }
    }
  }
  document.addEventListener('click',switchScope,true);
})();
