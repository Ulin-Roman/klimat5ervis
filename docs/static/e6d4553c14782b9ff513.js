(function () {
    'use strict';

    var timers = new WeakMap();
    var status;

    function announce(message) {
        if (!status) {
            status = document.createElement('span');
            status.className = 'ks-sku-copy-status';
            status.setAttribute('role', 'status');
            status.setAttribute('aria-live', 'polite');
            status.setAttribute('aria-atomic', 'true');
            status.style.cssText = 'position:fixed;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0';
            document.body.appendChild(status);
        }
        status.textContent = message;
    }

    function copyWithSelection(value) {
        var focused = document.activeElement;
        var field = document.createElement('textarea');
        field.value = value;
        field.readOnly = true;
        field.tabIndex = -1;
        field.setAttribute('aria-hidden', 'true');
        field.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0';
        document.body.appendChild(field);
        try {
            field.focus({ preventScroll: true });
            field.select();
            field.setSelectionRange(0, value.length);
            if (!document.execCommand('copy')) throw new Error('Copy unavailable');
        } finally {
            field.remove();
            if (focused && focused.isConnected && typeof focused.focus === 'function') {
                focused.focus({ preventScroll: true });
            }
        }
    }

    async function copy(value) {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
            try {
                await navigator.clipboard.writeText(value);
                return;
            } catch (error) {
                // The selection fallback supports browsers that deny the Clipboard API.
            }
        }
        copyWithSelection(value);
    }

    document.addEventListener('click', async function (event) {
        if (!(event.target instanceof Element)) return;
        var button = event.target.closest('button[data-ks-copy-sku]');
        if (!button || button.getAttribute('data-ks-copy-state') === 'copying') return;
        var value = button.getAttribute('data-ks-copy-sku');
        if (!value) return;

        event.preventDefault();
        clearTimeout(timers.get(button));
        button.setAttribute('data-ks-copy-state', 'copying');
        announce('');
        try {
            await copy(value);
            button.setAttribute('data-ks-copy-state', 'copied');
            announce('Артикул ' + value + ' скопирован');
        } catch (error) {
            button.setAttribute('data-ks-copy-state', 'error');
            announce('Не удалось скопировать артикул ' + value);
        }
        timers.set(button, setTimeout(function () {
            button.removeAttribute('data-ks-copy-state');
            timers.delete(button);
        }, 2000));
    });
}());
