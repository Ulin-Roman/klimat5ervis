(function () {
  'use strict';
  const scope = '.additional-goods--watched';
  const items = '.additional-goods__card.product-item';
  function decorate() {
    document.querySelectorAll(scope + ' ' + items).forEach(function (card) {
      const source = card.querySelector('.product-item__top > .product-item__tag--article');
      const title = card.querySelector('.product-item__body > .product-item__text');
      const sku = source && source.textContent.trim();
      if (!title) return;
      const body = title.parentElement;
      const price = body.querySelector(':scope > .product-item__price');
      if (price && (price.compareDocumentPosition(title) & Node.DOCUMENT_POSITION_PRECEDING)) body.insertBefore(price, title);
      const meta = card.querySelector('.ks-catalog-meta');
      if (price && meta && price.nextElementSibling !== meta) price.after(meta);
      if (!sku || card.querySelector('.ks-watched-sku')) return;
      const label = 'Скопировать артикул ' + sku;
      const button = document.createElement('button');
      button.type = 'button';
      if (card.closest('.slick-slide[aria-hidden="true"]')) button.tabIndex = -1;
      button.className = 'ks-watched-sku';
      button.setAttribute('aria-label', label);
      button.title = label;
      button.dataset.ksWatchedSku = sku;
      button.append(document.createTextNode(sku));
      const icon = document.createElement('span');
      icon.className = 'ks-watched-copy-icon';
      icon.setAttribute('aria-hidden', 'true');
      button.append(icon);
      source.replaceWith(button);
    });
  }
  function init() {
    decorate();
    const watchedRail = document.querySelector(scope);
    function labelQuantity() {
      document.querySelectorAll(scope + ' .nice-number > button').forEach(function (step) {
        step.setAttribute('aria-label', step.textContent.trim() === '+' ? 'Увеличить количество' : 'Уменьшить количество');
      });
    }
    if (watchedRail) {
      labelQuantity();
      new MutationObserver(labelQuantity).observe(watchedRail, { childList: true, subtree: true });
    }
    document.addEventListener('click', function (event) {
      const step = event.target.closest(scope + ' .nice-number > button');
      if (!step || step.disabled || step.closest('.slick-slide[aria-hidden="true"]')) return;
      const input = step.parentElement.querySelector('input.product-item__quantity[type="number"]');
      if (!input || input.disabled || input.readOnly) return;
      const before = input.value;
      const direction = step.textContent.trim();
      if (direction !== '+' && direction !== '–' && direction !== '-') return;
      queueMicrotask(function () {
        if (!input.isConnected || input.value !== before) return;
        try {
          if (direction === '+') input.stepUp();
          else input.stepDown();
          if (input.value !== before) {
            input.dispatchEvent(new Event('input', { bubbles: true }));
            input.dispatchEvent(new Event('change', { bubbles: true }));
          }
        } catch (_) {}
      });
    }, true);
    document.addEventListener('click', async function (event) {
      const button = event.target.closest(scope + ' button.ks-watched-sku');
      if (!button) return;
      try {
        await navigator.clipboard.writeText(button.dataset.ksWatchedSku);
        button.dataset.ksCopyState = 'copied';
        button.title = 'Артикул скопирован';
        window.setTimeout(function () {
          button.title = button.getAttribute('aria-label');
          delete button.dataset.ksCopyState;
        }, 1400);
      } catch (_) {
        button.title = 'Не удалось скопировать артикул';
      }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
  window.addEventListener('load', decorate, { once: true });
}());