(() => {
  'use strict';
  const header = document.querySelector('.ks-shell-header');
  if (!header || !document.querySelector('#tabs-ks-reviews')) return;
  const update = () => document.documentElement.style.setProperty('--ks-review-sticky-header-height', Math.ceil(header.getBoundingClientRect().height) + 'px');
  update();
  if (typeof ResizeObserver === 'function') new ResizeObserver(update).observe(header);
  else window.addEventListener('resize', update, { passive:true });
})();
