(function () {
  'use strict';
  function addMax() {
    const group = document.querySelector('.ks-contact-messengers');
    const max = document.querySelector('.ks-shell-messengers a[title="MAX"]');
    if (!group || !max || group.querySelector('a[title="MAX"]')) return;
    const link = max.cloneNode(true);
    link.classList.add('ks-messenger-link');
    const icon = link.querySelector('img');
    if (icon) {
      icon.width = 40;
      icon.height = 40;
      icon.loading = 'eager';
    }
    group.insertBefore(link, group.querySelector('a[title="WhatsApp"]'));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addMax, { once: true });
  else addMax();
  window.addEventListener('load', addMax, { once: true });
}());