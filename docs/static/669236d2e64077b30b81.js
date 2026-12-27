(function () {
  'use strict';
  var header = document.querySelector('.modern-shared-header');
  if (!header || header.classList.contains('header-ready')) return;

  function labelTools() {
    [['.ks-shell-cart-slot', 'Корзина'], ['.ks-shell-favorite-slot', 'Избранное']].forEach(function (entry) {
      var slot = header.querySelector(entry[0]);
      if (!slot) return;
      slot.querySelectorAll('a').forEach(function (link) {
        link.setAttribute('aria-label', entry[1]);
        link.title = entry[1];
      });
    });
  }
  labelTools();
  header.querySelectorAll('.ks-shell-cart-slot,.ks-shell-favorite-slot').forEach(function (slot) {
    new MutationObserver(labelTools).observe(slot, { childList: true, subtree: true });
  });

  var toggle = header.querySelector('.header-menu-toggle');
  var nav = header.querySelector('.header-nav');
  var catalog = header.querySelector('#ks-header-catalog');
  var trigger = catalog && catalog.querySelector('.ks-catalog-trigger');
  var panel = catalog && catalog.querySelector('#ks-catalog-panel');
  var hover = window.matchMedia('(min-width: 1101px) and (hover: hover) and (pointer: fine)');
  var leaveTimer = 0;

  function cancelLeave() {
    window.clearTimeout(leaveTimer);
    leaveTimer = 0;
  }
  function syncCatalog() {
    if (trigger) trigger.setAttribute('aria-expanded', String(catalog.open));
  }
  function closeCatalog(focus) {
    cancelLeave();
    if (!catalog || !trigger) return;
    catalog.open = false;
    syncCatalog();
    if (focus) trigger.focus();
  }
  function openCatalog(focusFirst) {
    cancelLeave();
    if (!catalog || !trigger) return;
    catalog.open = true;
    syncCatalog();
    if (focusFirst && panel) {
      var first = panel.querySelector('a[href]');
      if (first) first.focus();
    }
  }

  if (catalog && trigger) {
    syncCatalog();
    // Native summary clicks, Enter and Space continue to toggle the details.
    catalog.addEventListener('toggle', syncCatalog);
    catalog.addEventListener('pointerenter', function () {
      if (hover.matches) openCatalog(false);
    });
    catalog.addEventListener('pointerleave', function () {
      if (!hover.matches) return;
      cancelLeave();
      leaveTimer = window.setTimeout(function () {
        // Keyboard users keep the disclosure while tabbing through its links.
        if (!catalog.contains(document.activeElement)) closeCatalog(false);
      }, 120);
    });
    trigger.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        openCatalog(true);
      }
    });
    catalog.addEventListener('focusout', function (event) {
      if (event.relatedTarget && !catalog.contains(event.relatedTarget)) closeCatalog(false);
    });
  }

  function close(focus) {
    header.classList.remove('is-menu-open');
    closeCatalog(false);
    if (!toggle) return;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Открыть меню');
    if (focus) toggle.focus();
  }
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = header.classList.toggle('is-menu-open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
      if (open) {
        // A closed details hides its links; focus its visible summary first.
        var first = nav.querySelector('.ks-catalog-trigger') || nav.querySelector('a[href]');
        if (first) first.focus();
      } else {
        closeCatalog(false);
      }
    });
  }
  if (nav) {
    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) close(false);
    });
  }
  document.addEventListener('click', function (event) {
    if (catalog && !catalog.contains(event.target)) closeCatalog(false);
    if (!header.contains(event.target)) close(false);
  });
  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;
    if (catalog && catalog.open) {
      event.preventDefault();
      closeCatalog(catalog.contains(document.activeElement));
    } else if (header.classList.contains('is-menu-open')) {
      event.preventDefault();
      close(true);
    }
  });
  header.addEventListener('focusout', function (event) {
    if (event.relatedTarget && !header.contains(event.relatedTarget)) close(false);
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 1100) close(false);
    else if (!header.classList.contains('is-menu-open')) closeCatalog(false);
  });
  if (hover.addEventListener) {
    hover.addEventListener('change', function () { closeCatalog(false); });
  }
  header.classList.add('header-ready');
}());
