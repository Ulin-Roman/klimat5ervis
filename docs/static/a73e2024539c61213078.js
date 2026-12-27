(function () {
					'use strict';
					var root = document.getElementById('ks-messenger-widget');
					if (!root) return;
					var toggle = root.querySelector('.ks-chat-toggle');
					var panel = root.querySelector('.ks-chat-panel');
					function close(restoreFocus) {
					panel.hidden = true;
					toggle.setAttribute('aria-expanded', 'false');
					toggle.setAttribute('aria-label', 'Открыть мессенджеры');
					if (restoreFocus) toggle.focus();
					}
					toggle.addEventListener('click', function () {
					var open = panel.hidden;
					panel.hidden = !open;
					toggle.setAttribute('aria-expanded', String(open));
					toggle.setAttribute('aria-label', open ? 'Закрыть мессенджеры' : 'Открыть мессенджеры');
					});
					document.addEventListener('click', function (event) {
					if (!root.contains(event.target)) close(false);
					});
					document.addEventListener('keydown', function (event) {
					if (panel.hidden) return;
					if (event.key === 'Escape') {
					event.preventDefault();
					close(root.contains(document.activeElement));
					}
					});
					root.addEventListener('focusout', function (event) {
					if (event.relatedTarget) {
					if (!root.contains(event.relatedTarget)) close(false);
					}
					});
					var notice = document.getElementById('ks-cookie-notice');
					function position() {
					var offset = 0;
					if (notice) {
					if (!notice.hidden) offset = notice.getBoundingClientRect().height + 12;
					}
					root.style.setProperty('--ks-chat-offset', offset + 'px');
					}
					if (notice) {
					new MutationObserver(position).observe(notice, {attributes:true, subtree:true, attributeFilter:['hidden','class']});
					}
					window.addEventListener('resize', position); if (notice && window.ResizeObserver) new ResizeObserver(position).observe(notice);
					position();
					}());