(function () {
    function placeYearEndPrice() {
        var note = document.querySelector('.ks-year-end-price-note');
        if (!note) return;
        var purchase = note.closest('.ks-pdp-purchase'); var box = purchase ? purchase.querySelector('.ks-pdp-buy-box') : null;
        if (!box) return;
        var column = box.parentElement;
        if (!column || !column.classList.contains('ks-pdp-purchase')) return;
        if (note.parentElement !== column || note.nextElementSibling !== box) column.insertBefore(note, box);
        note.removeAttribute('hidden');
        var row = box.querySelector('.product-card__price');
        var qty = box.querySelector('input.product-card__quantity');
        var current = row ? row.querySelector('ins strong') : null;
        var regular = row ? row.querySelector('.ks-year-end-regular-price') : null;
        if (!qty || !current || !regular) return;
        var unit = Number(regular.getAttribute('data-ks-unit-cents'));
        var usual = Number(regular.getAttribute('data-ks-regular-cents'));
        if (!Number.isSafeInteger(unit) || !Number.isSafeInteger(usual) || !unit || !usual) return;
        var formatter = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 2 });
        row.setAttribute('aria-live', 'polite');
        function updateQuantityTotal() {
            var count = Number(qty.value);
            if (!Number.isSafeInteger(count) || count === 0 || Math.sign(count) !== 1 || !Number.isSafeInteger(count * usual)) {
                count = 1;
            }
            var saleText = formatter.format(count * unit / 100);
            var usualText = formatter.format(count * usual / 100) + ' ₽';
            if (current.textContent !== saleText) current.textContent = saleText;
            if (regular.textContent !== usualText) regular.textContent = usualText;
            regular.setAttribute('aria-label', count === 1 ? 'Обычная цена: ' + usualText : 'Обычная сумма за ' + count + ' шт.: ' + usualText);
        }
        qty.addEventListener('input', updateQuantityTotal);
        qty.addEventListener('change', updateQuantityTotal);
        if (window.jQuery) window.jQuery(qty).on('input change', updateQuantityTotal);
        box.addEventListener('click', function (event) {
            if (event.target.closest('.nice-number button')) window.setTimeout(updateQuantityTotal, 0);
        });
        updateQuantityTotal();
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', placeYearEndPrice, { once: true });
    else placeYearEndPrice();
}());