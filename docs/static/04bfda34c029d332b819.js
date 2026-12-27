(() => {
  'use strict';

  function initializeSort() {
    const select = document.querySelector('#main .ks-catalog-sort select[name="sort"]');
    if (!select || select.classList.contains('ks-sort-native')) return;
    const entries = Array.from(select.options).filter(option => !option.disabled);
    if (!entries.length) return;

    const control = document.createElement('span');
    control.className = 'ks-sort-control';
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'ks-sort-trigger';
    trigger.setAttribute('role', 'combobox');
    trigger.setAttribute('aria-label', 'Сортировка товаров');
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.setAttribute('aria-controls', 'ks-sort-menu');
    const value = document.createElement('span');
    trigger.append(value);
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 16 16');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(svg.namespaceURI, 'path');
    path.setAttribute('d', 'm4 6 4 4 4-4');
    path.setAttribute('stroke', 'currentColor');
    path.setAttribute('stroke-width', '1.5');
    path.setAttribute('stroke-linecap', 'round');
    path.setAttribute('stroke-linejoin', 'round');
    svg.append(path);
    trigger.append(svg);

    const menu = document.createElement('span');
    menu.id = 'ks-sort-menu';
    menu.className = 'ks-sort-menu';
    menu.setAttribute('role', 'listbox');
    menu.setAttribute('aria-label', 'Порядок товаров');
    menu.hidden = true;
    // Keep keyboard focus on the combobox while choosing an option with a pointer.
    menu.addEventListener('mousedown', event => event.preventDefault());
    let active = Math.max(0, entries.findIndex(option => option.selected));
    const options = entries.map((option, index) => {
      const item = document.createElement('span');
      item.id = 'ks-sort-option-' + index;
      item.className = 'ks-sort-option';
      item.setAttribute('role', 'option');
      item.textContent = option.textContent;
      item.addEventListener('pointermove', () => highlight(index));
      item.addEventListener('click', event => {
        event.preventDefault();
        commit(index);
      });
      menu.append(item);
      return item;
    });

    function highlight(index) {
      active = index;
      options.forEach((item, i) => item.classList.toggle('is-active', i === active));
      if (!menu.hidden) trigger.setAttribute('aria-activedescendant', options[active].id);
    }
    function update() {
      const selected = Math.max(0, entries.findIndex(option => option.value === select.value));
      value.textContent = entries[selected].textContent;
      options.forEach((item, i) => item.setAttribute('aria-selected', String(i === selected)));
      highlight(selected);
    }
    function close() {
      menu.hidden = true;
      trigger.setAttribute('aria-expanded', 'false');
      trigger.removeAttribute('aria-activedescendant');
    }
    function open() {
      menu.hidden = false;
      trigger.setAttribute('aria-expanded', 'true');
      update();
    }
    function commit(index) {
      const changed = select.value !== entries[index].value;
      select.value = entries[index].value;
      update();
      close();
      trigger.focus();
      if (changed) select.dispatchEvent(new Event('change', { bubbles: true }));
    }
    trigger.addEventListener('click', event => {
      event.preventDefault();
      if (menu.hidden) open(); else close();
    });
    trigger.addEventListener('keydown', event => {
      const key = event.key;
      if (key === 'ArrowDown' || key === 'ArrowUp') {
        event.preventDefault();
        if (menu.hidden) open();
        else highlight((active + (key === 'ArrowDown' ? 1 : -1) + entries.length) % entries.length);
      } else if ((key === 'Enter' || key === ' ') && !menu.hidden) {
        event.preventDefault();
        commit(active);
      } else if (key === 'Escape') {
        event.preventDefault();
        close();
      } else if (key === 'Home' && !menu.hidden) {
        event.preventDefault();
        highlight(0);
      } else if (key === 'End' && !menu.hidden) {
        event.preventDefault();
        highlight(entries.length - 1);
      } else if (key === 'Tab') close();
    });
    document.addEventListener('pointerdown', event => { if (!control.contains(event.target)) close(); });
    control.addEventListener('focusout', event => { if (!control.contains(event.relatedTarget)) close(); });
    select.addEventListener('change', update);
    control.append(trigger, menu);
    select.after(control);
    select.classList.add('ks-sort-native');
    update();
    close();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initializeSort, { once: true });
  else initializeSort();
})();