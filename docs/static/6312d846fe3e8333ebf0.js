(function () {
    'use strict';
    function decorateCatalogSale(root) {
        /* Prices remain visible after the seasonal promotion. */
        var catalog = root.querySelector('#ks-catalog-products') || root.querySelector('#main .layout .grid:has(> article.product)');
        if (!catalog) return;
        var formatter = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 2 });
        function decorate() {
            catalog.querySelectorAll(':scope > article.product').forEach(function (card) {
                if (card.classList.contains('ks-catalog-sale')) return;
                var price = card.querySelector(':scope > .bottom .price');
                var productLink = card.querySelector(':scope > .product-image');
                if (!price || !productLink || price.querySelector('del')) return;
                var match = /^([\d\s]+)(?:[,.](\d{1,2}))?\s*₽$/.exec(price.textContent.trim());
                if (!match) return;
                var rubles = Number(match[1].replace(/\s/g, ''));
                var cents = rubles * 100 + Number(((match[2] || '') + '00').slice(0, 2));
                if (!Number.isSafeInteger(cents * 115) || cents <= 0) return;
                var current = document.createElement('span');
                current.className = 'ks-catalog-sale-current';
                current.textContent = price.textContent.trim();
                var old = document.createElement('del');
                old.className = 'ks-catalog-sale-old';
                old.textContent = formatter.format(Math.round(cents * 115 / 10000)) + '\u00a0₽';
                old.setAttribute('aria-label', 'Обычная цена: ' + old.textContent);
                var badge = document.createElement('span');
                badge.className = 'ks-catalog-sale-badge';
                badge.textContent = 'РАСПРОДАЖА';
                price.replaceChildren(current, old);
                if (Date.now() < 1798750800000) card.appendChild(badge);
                card.classList.add('ks-catalog-sale');
            });
        }
        decorate();
        new MutationObserver(decorate).observe(catalog, { childList: true });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { decorateCatalogSale(document); }, { once: true });
    else decorateCatalogSale(document);
}());