(function () {
  'use strict';
  var main = document.querySelector('#main');
  if (!main) return;
  var gridSelector = '#ks-catalog-products';
  function decorate() {
    main.querySelectorAll(gridSelector + ' > article.product').forEach(function (card) {
      var span = card.querySelector(':scope > span.sku');
      if (!span || !card.querySelector('.bottom .actions') || card.querySelector(':scope > .ks-catalog-meta, :scope > .ks-catalog-standalone-sku')) return;
      var sku = span.textContent.trim().replace(/^Артикул\s*:\s*/i, '');
      if (!sku) return;
      var row = document.createElement('div'); row.className = 'ks-catalog-standalone-sku';
      var button = document.createElement('button'); button.type = 'button'; button.className = 'sku';
      var label = 'Скопировать артикул ' + sku;
      button.setAttribute('aria-label', label); button.title = label; button.textContent = sku;
      var icon = document.createElement('span'); icon.className = 'ks-sku-copy-icon'; icon.setAttribute('aria-hidden', 'true');
      button.appendChild(icon); row.appendChild(button); card.appendChild(row);
      var timer;
      button.addEventListener('click', function (event) {
        event.preventDefault(); event.stopPropagation();
        var promise = navigator.clipboard && navigator.clipboard.writeText
          ? navigator.clipboard.writeText(sku) : Promise.reject();
        promise.catch(function () {
          var field = document.createElement('textarea'); field.value = sku; field.readOnly = true;
          field.style.position = 'fixed'; field.style.opacity = '0'; document.body.appendChild(field);
          var copied = false;
          try { field.select(); copied = document.execCommand('copy'); }
          finally { field.remove(); button.focus({preventScroll:true}); }
          if (!copied) throw Error('Clipboard unavailable');
        }).then(function () { status('copied'); }, function () { status('error'); });
        function status(value) {
          window.clearTimeout(timer); button.setAttribute('data-ks-copy-state', value);
          timer = window.setTimeout(function () { button.removeAttribute('data-ks-copy-state'); }, 1600);
        }
      });
    });
  }
  decorate();
  new MutationObserver(function (mutations) {
    if (mutations.some(function (m) {
      return (m.target.nodeType === 1 && m.target.closest(gridSelector)) || Array.prototype.some.call(m.addedNodes, function (n) {
        return n.nodeType === 1 && (n.matches(gridSelector) || n.querySelector(gridSelector));
      });
    })) decorate();
  }).observe(main, {childList:true, subtree:true});
}());