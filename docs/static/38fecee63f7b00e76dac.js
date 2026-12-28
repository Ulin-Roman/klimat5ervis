(function () {
    'use strict';
    function start() {
        var shelf = document.querySelector('.additional-goods--watched');
        if (!shelf) return;
        var fmt = new Intl.NumberFormat('ru-RU', {maximumFractionDigits:2});
        function decorate() {
            /* Prices remain visible after the seasonal promotion. */
            shelf.querySelectorAll('.additional-goods__card').forEach(function(card) {
                var top = card.querySelector('.product-item__top');
                var price = card.querySelector('.product-item__price');
                if (!top || !price || price.querySelector('del') || top.querySelector('.ks-watched-sale-badge')) return;
                var current = price.querySelector('ins');
                if (!current) return;
                var match = /^([\d\s]+)(?:[,.](\d{1,2}))?\s*₽$/.exec(current.textContent.trim());
                if (!match) return;
                var cents = Number(match[1].replace(/\s/g,''))*100 + Number(((match[2] || '')+'00').slice(0,2));
                if (cents <= 0 || !Number.isSafeInteger(cents*115)) return;
                var old = document.createElement('del');
                old.className = 'ks-watched-sale-old';
                old.textContent = fmt.format(Math.round(cents*115/10000))+'\u00a0₽';
                price.classList.add('ks-watched-sale-price');
                price.appendChild(old);
                var badge = document.createElement('span');
                badge.className = 'ks-watched-sale-badge';
                badge.textContent = 'РАСПРОДАЖА';
                if (Date.now() < 1798750800000) top.prepend(badge);
            });
        }
        decorate();
        var track = shelf.querySelector('.additional-goods__slider') || shelf;
        new MutationObserver(decorate).observe(track,{childList:true,subtree:true});
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',start,{once:true});
    else start();
}());