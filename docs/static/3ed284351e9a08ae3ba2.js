(function () {
    'use strict';
    function decorate() {
        /* Prices remain visible after the seasonal promotion. */
        var fmt = new Intl.NumberFormat('ru-RU');
        function add(price, anchor, label) {
            if (!price || !anchor || price.querySelector('del')) return false;
            var text = price.textContent.trim();
            var match = /^([\d\s]+)(?:[,.](\d{1,2}))?\s*₽$/.exec(text);
            if (!match) return false;
            var cents = Number(match[1].replace(/\s/g,''))*100 + Number(((match[2] || '')+'00').slice(0,2));
            if (cents <= 0 || !Number.isSafeInteger(cents*115)) return false;
            var current = document.createElement('span');
            current.className = 'ks-home-sale-current';
            current.textContent = text;
            var old = document.createElement('del');
            old.className = 'ks-home-sale-old';
            old.textContent = fmt.format(Math.round(cents*115/10000))+'\u00a0₽';
            price.classList.add('ks-home-sale-price');
            price.replaceChildren(current, old);
            var badge = document.createElement('span');
            badge.className = 'ks-home-sale-badge';
            badge.textContent = label;
            if (Date.now() < 1798750800000) anchor.prepend(badge);
            return true;
        }
        var feature = document.querySelector('.mh-feature .mh-feature-info');
        if (feature) add(feature.querySelector('.mh-feature-price'),feature,'Распродажа до 31 декабря');
        document.querySelectorAll('section[aria-labelledby="mh-products-title"] article.product').forEach(function(card) {
            if (add(card.querySelector(':scope > .bottom .price'),card,'РАСПРОДАЖА')) card.classList.add('ks-home-sale-card');
        });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',decorate,{once:true});
    else decorate();
}());