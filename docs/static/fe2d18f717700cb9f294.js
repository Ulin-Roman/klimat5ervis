
(function () {
  'use strict';
  function init() {
    const header = document.querySelector('.modern-shared-header.ks-shell-header--two-row.header-ready');
    const nav = header?.querySelector('#ks-modern-menu');
    const toggle = header?.querySelector('.header-menu-toggle');
    const catalog = nav?.querySelector('#ks-header-catalog');
    const trigger = catalog?.querySelector('summary.ks-catalog-trigger');
    const panel = catalog?.querySelector('#ks-catalog-panel');
    const form = header?.querySelector('form.ks-shell-desktop-search');
    if (!header || !nav || !toggle || !catalog || !trigger || !panel || !form || header.classList.contains('ks-drawer-ready')) return;

    const mq = window.matchMedia('(max-width: 760px)');
    const root = document.documentElement;
    const placeholder = document.createComment('Shared search form desktop position');
    form.before(placeholder);
    const backdrop = document.createElement('div');
    backdrop.className = 'ks-drawer-backdrop';
    backdrop.setAttribute('aria-hidden','true');
    header.append(backdrop);
    // Reuse the live phone and the same public links/assets registered in the footer.
    const call = nav.querySelector('a.ks-shell-mobile-call[href^="tel:"]');
    const footerCall = document.querySelector('.ks-shell-footer-contact strong a[href^="tel:"]');
    const footerEmail = document.querySelector('.ks-shell-footer-contact a[href^="mailto:"]');
    const footerMessengers = document.querySelector('.ks-shell-footer-contact .ks-shell-messengers');
    const contacts = document.createElement('section');
    contacts.className = 'ks-mobile-drawer-contact';
    contacts.setAttribute('aria-label', 'Связаться с магазином');
    const callPlace = document.createComment('Shared mobile phone position');
    if (call) call.before(callPlace);
    const originalCallLabel = call?.textContent;
    function updateCallLabel() {
      if (!call || call.parentElement !== contacts) return;
      const dial = call.getAttribute('href');
      const footerNumber = footerCall?.textContent.trim();
      const digits = value => (value || '').replace(/\D/g, '');
      const phone = digits(dial);
      const sameNumber = phone && phone === digits(footerNumber);
      const russian = /^7(\d{3})(\d{3})(\d{2})(\d{2})$/.exec(phone);
      const label = sameNumber ? footerNumber : russian
        ? '+7 (' + russian[1] + ') ' + russian[2] + '-' + russian[3] + '-' + russian[4]
        : (dial || '').slice(4) || originalCallLabel;
      if (call.textContent !== label) call.textContent = label;
    }
    if (call) new MutationObserver(updateCallLabel).observe(call, {attributes:true,attributeFilter:['href']});
    if (footerEmail) {
      const email = footerEmail.cloneNode(true);
      email.className = 'ks-mobile-drawer-email';
      contacts.append(email);
    }
    if (footerMessengers) {
      const group = footerMessengers.cloneNode(true);
      group.classList.replace('ks-shell-messengers', 'ks-mobile-drawer-messengers');
      contacts.append(group);
    }

    let previousOpen = false, fromMobileCity = false;
    const active = () => mq.matches && header.classList.contains('is-menu-open');
    const visible = e => e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden';
    const focus = e => { if (visible(e)) e.focus({preventScroll:true}); };
    const adjust = () => {
      if (active()) header.style.setProperty('--ks-drawer-top', Math.max(0, Math.round(header.getBoundingClientRect().bottom)) + 'px');
    };
    function sync() {
      const open = active();
      if (open && form.parentElement !== nav) nav.prepend(form);
      if (!open && form.parentElement === nav) placeholder.after(form);
      if (mq.matches) nav.inert = !open; else nav.removeAttribute('inert');
      if (open && contacts.parentElement !== nav && (call || footerEmail || footerMessengers)) {
        if (call) contacts.prepend(call);
        nav.append(contacts);
        updateCallLabel();
      } else if (!open && contacts.parentElement === nav) {
        if (call) { callPlace.after(call); call.textContent = originalCallLabel; }
        contacts.remove();
      }
      adjust();
      root.classList.toggle('ks-mobile-drawer-lock', open);
      if (open && !previousOpen && !nav.contains(document.activeElement)) focus(trigger);
      previousOpen = open;
    }
    backdrop.addEventListener('click', () => {
      if (!active()) return;
      toggle.click();
      focus(toggle);
    });
    form.addEventListener('keydown', event => {
      if (active() && event.key === 'Escape' && event.defaultPrevented) event.stopPropagation();
    });
    document.addEventListener('keydown', event => {
      if (!active() || event.key !== 'Tab') return;
      const items = [...nav.querySelectorAll('a[href], button:not([disabled]), summary, input:not([disabled]), [tabindex="0"]')]
        .filter(e => !e.closest('[inert]') && e.tabIndex >= 0 && visible(e));
      if (visible(toggle)) items.push(toggle);
      if (!items.length) return;
      const i = items.indexOf(document.activeElement);
      const next = i < 0 ? (event.shiftKey ? items.length - 1 : 0)
        : (i + (event.shiftKey ? -1 : 1) + items.length) % items.length;
      event.preventDefault();
      items[next].focus();
    }, true);
    const city = nav.querySelector('.ks-shell-city-trigger--mobile');
    const cityDialog = document.getElementById('ks-city-dialog');
    city?.addEventListener('click', () => { if (active()) fromMobileCity = true; }, true);
    cityDialog?.addEventListener('close', () => {
      if (fromMobileCity && mq.matches) focus(active() ? city : toggle);
      fromMobileCity = false;
    });
    new MutationObserver(sync).observe(header, {attributes:true,attributeFilter:['class']});
    mq.addEventListener('change', () => {
      if (!mq.matches && header.classList.contains('is-menu-open')) toggle.click();
      sync();
    });
    if (typeof ResizeObserver === 'function') new ResizeObserver(adjust).observe(header);
    header.classList.add('ks-drawer-ready', 'ks-drawer-inline');
    sync();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true});
  else init();
}());
