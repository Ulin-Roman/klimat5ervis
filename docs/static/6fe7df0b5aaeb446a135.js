(() => {
    'use strict';

    const favoritesUrl = '/klimat5ervis/category/favorite/';
    const countSelector = '.header-actions__counter, .header-actions__count, .cart-count';
    let header = document.querySelector('#little-favorite');
    if (!header || readCount(header) === null) return;

    function productId(link) {
        if (!link) return '';
        const url = new URL(link.getAttribute('href'), location.origin);
        const product = /^\/klimat5ervis\/category\/(?:[\w-]+\/)+(\d+)\/$/.exec(url.pathname);
        if (url.origin !== location.origin || url.search || url.hash || !url.pathname.startsWith('/klimat5ervis/category/')) return '';
        const direct = link.getAttribute('data-ks-catalog-item-id') || link.getAttribute('data-ks-curated-cover') || link.getAttribute('data-ks-native-gallery-item');
        if (direct && /^\d+$/.test(direct)) return direct;
        if (product) return product[1];
        const image = link.querySelector('img')?.getAttribute('src') || '';
        const match = /\/(?:item_|images\/)(\d+)\//.exec(image);
        return match ? match[1] : '';
    }

    function findCount(container) {
        return container?.querySelector(countSelector);
    }

    function readCount(container) {
        const value = findCount(container)?.textContent.trim() || '';
        return /^\d+$/.test(value) && Number.isSafeInteger(Number(value)) ? Number(value) : null;
    }

    function parseFragment(html) {
        const template = document.createElement('template');
        template.innerHTML = html;
        return template.content;
    }

    function makeButton(title) {
        const svgNamespace = 'http://www.w3.org/2000/svg';
        const button = document.createElement('button');
        const svg = document.createElementNS(svgNamespace, 'svg');
        const icon = document.createElementNS(svgNamespace, 'path');
        button.type = 'button';
        button.className = 'ks-catalog-favorite';
        button.setAttribute('aria-label', `Избранное: ${title}`);
        button.setAttribute('aria-pressed', 'false');
        button.title = 'Добавить в избранное';
        svg.setAttribute('viewBox', '0 0 24 24');
        svg.setAttribute('aria-hidden', 'true');
        svg.setAttribute('focusable', 'false');
        icon.setAttribute('d', 'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z');
        svg.append(icon);
        button.append(svg);
        return button;
    }

    function render(id, selected) {
        for (const button of buttons.get(id) || []) {
            button.setAttribute('aria-pressed', String(selected));
            button.title = selected ? 'Удалить из избранного' : 'Добавить в избранное';
            if (button.classList.contains('product-card__wish-list-link')) {
                button.classList.toggle('product-card__wish-list-link--added', selected);
            }
        }
    }

    function checkHeader(force = false) {
        const current = document.querySelector('#little-favorite');
        const total = readCount(current);
        if (!force && current === header && total === headerTotal) return false;
        header = current;
        headerTotal = total;
        revision++;
        // A restored document can show an obsolete zero as well.
        selected = !force && total === 0 ? new Set() : null;
        if (selected) for (const id of buttons.keys()) render(id, false);
        return true;
    }

    function confirmHeader(token, total) {
        checkHeader();
        if (token !== revision || headerTotal === null) throw new Error('Favorites changed during request');
        headerTotal = total;
        findCount(header).textContent = String(total);
    }

    async function syncFavorites() {
        checkHeader();
        if (selected) return;
        if (headerTotal === null) throw new Error('Favorites count unavailable');
        const token = revision;
        const response = await fetch(favoritesUrl, { cache: 'no-store', credentials: 'same-origin', redirect: 'error' });
        if (!response.ok) throw new Error('Favorites page unavailable');
        const page = parseFragment(await response.text());
        const currentHeader = page.querySelector('#little-favorite');
        const total = currentHeader && readCount(currentHeader);
        const main = page.querySelector('main, #main-content');
        if (total === null || !main) throw new Error('Favorites page incomplete');
        // Recently viewed models are not favorites. Read only the saved product grid.
        const cards = main.querySelectorAll('.ks-favorite-catalog-card');
        const ids = new Set();
        if (total && cards.length) {
            for (const card of cards) {
                const id = productId(card.querySelector('a.product-image[href]')) ||
                    Array.from(card.querySelectorAll('a[href]'), productId).find(Boolean);
                if (id) ids.add(id);
            }
        } else if (total) {
            for (const link of main.querySelectorAll('a[href]')) {
                const id = productId(link);
                if (id) ids.add(id);
            }
        }
        if (ids.size !== total) throw new Error('Favorites list incomplete');

        confirmHeader(token, total);
        selected = total ? ids : new Set();
        for (const id of buttons.keys()) render(id, selected.has(id));
    }

    async function toggle(id) {
        checkHeader();
        if (!selected) throw new Error('Favorites out of date');
        const token = revision;
        const count = readCount(header);
        if (count === null) throw new Error('Favorites count unavailable');
        const response = await fetch(favoritesUrl + '?favorite=' + encodeURIComponent(id), {
            method: 'GET',
            credentials: 'same-origin',
            redirect: 'error',
            headers: { 'X-Requested-With': 'XMLHttpRequest', Accept: 'application/json' },
            body: new URLSearchParams({ _: Date.now().toString() })
        });
        if (!response.ok) throw new Error('Favorites request failed');
        const markup = await response.json();
        const fragment = typeof markup === 'string' && parseFragment(markup);
        const newHeader = fragment && fragment.querySelector('#little-favorite');
        const total = newHeader && readCount(newHeader);
        if (!Number.isSafeInteger(total) || Math.abs(total - count) !== 1) {
            throw new Error('Favorites result unconfirmed');
        }
        confirmHeader(token, total);
        if (total > count) selected.add(id);
        else selected.delete(id);
        if (!total) selected.clear();
        render(id, total > count);
        feedback.textContent = total > count ? 'Товар добавлен в избранное' : 'Товар удалён из избранного';
        if (location.pathname === '/klimat5ervis/category/favorite/' && total < count) location.reload();
    }

    const buttons = new Map();
    const busyIds = new Set();
    const initializedCards = new WeakSet();
    const cardSelector = 'main article.product, #main article.product, .additional-goods--watched .additional-goods__card.product-item, #tabs-ks-analogs .ks-pdp-analog-card, [data-ks-product-card] .ks-pdp-purchase';
    const feedback = document.createElement('p');
    feedback.className = 'visually-hidden';
    feedback.setAttribute('role', 'status');
    let headerTotal = readCount(header);
    // Session state for this document only. No storage or shared HTTP cache.
    let selected = headerTotal === 0 ? new Set() : null;
    let revision = 0;
    let queue = Promise.resolve();
    let pending = false;
    const nearby = new Set();
    const observer = typeof IntersectionObserver === 'function' ? new IntersectionObserver(entries => {
        for (const entry of entries) {
            if (entry.isIntersecting) nearby.add(entry.target);
            else nearby.delete(entry.target);
        }
        requestSync();
    }, { rootMargin: '400px' }) : null;

    function requestSync() {
        if (selected || pending || headerTotal === null || !buttons.size) return;
        if (observer && !Array.from(nearby).some(card => card.isConnected)) return;
        pending = true;
        queue = queue.then(async () => {
            const token = revision;
            try { await syncFavorites(); }
            catch { /* Leave unknown on failure. A click can retry the read. */ }
            finally {
                pending = false;
                if (token !== revision) requestSync();
            }
        });
    }

    function initialize(root) {
        if (!root || typeof root.querySelectorAll !== 'function') return;
        if (checkHeader()) requestSync();
        const cards = Array.from(root.querySelectorAll(cardSelector));
        if (typeof root.matches === 'function' && root.matches(cardSelector)) cards.unshift(root);
        let added = 0;
        for (const card of cards) {
            if (initializedCards.has(card)) continue;
            const detail = card.matches('.ks-pdp-purchase');
            const primary = detail && card.querySelector('.product-card__buttons > button.product-card__wish-list-link');
            const detailId = detail && card.closest('[data-ks-product-card]')?.getAttribute('data-ks-product-card');
            // Replace the single legacy handler only on a verified match. No second POST.
            if (detail && (!primary || !/^[1-9]\d*$/.test(detailId) ||
                primary.getAttribute('onclick') !== "return $.addFavorite('/klimat5ervis/category/favorite/', " + detailId + ", this)")) continue;
            const photo = card.querySelector(':scope > .product-image[href], .product-item__img-box > a[href]');
            const analogId = card.querySelector('[data-ks-analog-id]')?.getAttribute('data-ks-analog-id');
            const cart = card.querySelector('a[href*="/klimat5ervis/category/cart/?add="]');
            const cartId = cart ? new URL(cart.href, location.origin).searchParams.get('add') : '';
            const id = detailId || (analogId && /^\d+$/.test(analogId) ? analogId : '') || productId(photo) || (cartId && /^\d+$/.test(cartId) ? cartId : '');
            if (!id) continue;
            const title = card.querySelector(':scope > h2, .ks-pdp-analog-name, .product-item__text > a')?.textContent.trim() || 'товар';
            const button = primary || card.querySelector('.ks-catalog-favorite') || makeButton(title);
            if (primary) primary.setAttribute('aria-label', 'Избранное');
            const group = buttons.get(id) || [];
            if (!selected && group.length) button.setAttribute('aria-pressed', group[0].getAttribute('aria-pressed'));
            group.push(button);
            buttons.set(id, group);
            if (selected) render(id, selected.has(id));
            button.disabled = busyIds.has(id);
            card.setAttribute('data-ks-catalog-favorite-ready', '1');
            initializedCards.add(card);
            if (!button.isConnected) { const top = card.querySelector(':scope > .product-item__top, :scope > .ks-pdp-analog-top'); if (top) top.append(button); else card.prepend(button); }
            if (card.closest('.slick-slide[aria-hidden="true"]')) button.tabIndex=-1;
            if (primary) nearby.add(card);
            else observer?.observe(card);
            added++;

            button.addEventListener('click', () => {
                if (busyIds.has(id)) return;
                busyIds.add(id);
                for (const item of group) item.disabled = true;
                queue = queue.then(async () => {
                    let attempted = false;
                    try {
                        await syncFavorites();
                        attempted = true;
                        await toggle(id);
                    } catch {
                        // Never replay a POST. Its result may have reached the server.
                        if (attempted) {
                            checkHeader(true);
                            try { await syncFavorites(); } catch {}
                        }
                        feedback.textContent = 'Не удалось подтвердить изменение избранного';
                        button.title = 'Не удалось подтвердить изменение избранного';
                    } finally {
                        busyIds.delete(id);
                        for (const item of group) item.disabled = false;
                    }
                });
            });
            if (primary) primary.removeAttribute('onclick');
        }

        // Repeated append events leave existing controls, listeners and queues alone.
        if (!added) return;
        if (!feedback.isConnected) document.body.append(feedback);
        requestSync();
    }

    document.addEventListener('ks:catalog:append', (event) => {
        initialize(event.detail && event.detail.root);
    });
    // HostCMS can replace the whole native header, including with an equal count.
    new MutationObserver(() => {
        if (checkHeader()) requestSync();
    }).observe(document.body, {subtree:true, childList:true, characterData:true});
    window.addEventListener('pageshow', event => {
        if (event.persisted) {
            checkHeader(true);
            requestSync();
        }
    });
    initialize(document);
    const rail = document.querySelector('.additional-goods--watched');
    if (rail) new MutationObserver(() => initialize(rail)).observe(rail, {subtree:true, childList:true});
})();
