(() => {
  'use strict';
  const instances = new WeakMap();
  let serial = 0;
  let opened = null;

  function labelFor(select) {
    const explicit = select.getAttribute('aria-label');
    if (explicit) return explicit;
    const labelledBy = select.getAttribute('aria-labelledby');
    if (labelledBy) {
      const text = labelledBy.split(/\s+/).map(id => document.getElementById(id)?.textContent || '').join(' ').trim();
      if (text) return text;
    }
    for (const label of Array.from(select.labels || [])) {
      const copy = label.cloneNode(true);
      copy.querySelectorAll('select, input, textarea, button, .ks-field-select').forEach(node => node.remove());
      const text = copy.textContent.replace(/\s+/g, ' ').trim();
      if (text) return text;
    }
    return select.title || select.name || 'Выберите вариант';
  }

  function enhance(select) {
    if (instances.has(select) || select.multiple || select.size > 1 || select.disabled || select.hidden
        || select.name === 'sort' || select.classList.contains('ks-sort-native') || select.closest('.ks-field-select')) return;
    if (!select.options.length) return;
    const id = 'ks-field-' + (++serial);
    const name = labelFor(select);
    const control = document.createElement('span');
    control.className = 'ks-field-select';
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'ks-field-trigger';
    trigger.setAttribute('role', 'combobox');
    trigger.setAttribute('aria-label', name);
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-controls', id + '-list');
    trigger.setAttribute('aria-expanded', 'false');
    if (select.getAttribute('aria-describedby')) trigger.setAttribute('aria-describedby', select.getAttribute('aria-describedby'));
    const value = document.createElement('span');
    value.className = 'ks-field-value';
    const arrow = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    arrow.setAttribute('viewBox', '0 0 16 16');
    arrow.setAttribute('fill', 'none');
    arrow.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(arrow.namespaceURI, 'path');
    path.setAttribute('d', 'm4 6 4 4 4-4');
    path.setAttribute('stroke', 'currentColor');
    path.setAttribute('stroke-width', '1.5');
    path.setAttribute('stroke-linecap', 'round');
    path.setAttribute('stroke-linejoin', 'round');
    arrow.append(path);
    trigger.append(value, arrow);
    const menu = document.createElement('span');
    menu.className = 'ks-field-menu';
    menu.hidden = true;
    const search = document.createElement('input');
    search.type = 'search';
    search.className = 'ks-field-search';
    search.placeholder = 'Найти в списке…';
    search.autocomplete = 'off';
    search.setAttribute('aria-label', 'Поиск: ' + name);
    search.setAttribute('role', 'combobox');
    search.setAttribute('aria-autocomplete', 'list');
    search.setAttribute('aria-controls', id + '-list');
    search.setAttribute('aria-expanded', 'false');
    const list = document.createElement('span');
    list.id = id + '-list';
    list.className = 'ks-field-list';
    list.setAttribute('role', 'listbox');
    list.setAttribute('aria-label', name);
    const empty = document.createElement('span');
    empty.className = 'ks-field-empty';
    empty.textContent = 'Ничего не найдено';
    empty.hidden = true;
    menu.append(search, list, empty);
    control.append(trigger, menu);
    let entries = [];
    let items = [];
    let active = -1;
    let searchable = false;
    let typeahead = '';
    let typedAt = 0;

    function enabled(index) {
      const option = entries[index];
      return option && !option.disabled && !option.parentElement?.disabled && !items[index].hidden;
    }
    function available() {
      return entries.map((_, i) => i).filter(enabled);
    }
    function highlight(index, scroll = true) {
      active = enabled(index) ? index : -1;
      items.forEach((item, i) => item.classList.toggle('is-active', i === active));
      trigger.removeAttribute('aria-activedescendant');
      search.removeAttribute('aria-activedescendant');
      if (menu.hidden || active < 0) return;
      const focused = document.activeElement === search ? search : trigger;
      focused.setAttribute('aria-activedescendant', items[active].id);
      if (scroll) {
        const itemRect = items[active].getBoundingClientRect();
        const listRect = list.getBoundingClientRect();
        if (itemRect.top < listRect.top) list.scrollTop -= listRect.top - itemRect.top;
        else if (itemRect.bottom > listRect.bottom) list.scrollTop += itemRect.bottom - listRect.bottom;
      }
    }
    function update() {
      value.textContent = select.selectedOptions[0]?.textContent || 'Выберите вариант';
      control.hidden = select.hidden;
      trigger.disabled = select.disabled;
      trigger.setAttribute('aria-required', String(select.required));
      items.forEach((item, i) => item.setAttribute('aria-selected', String(entries[i].selected)));
      if (select.validity.valid) trigger.removeAttribute('aria-invalid');
      if (select.disabled || select.hidden) close();
      const selected = entries.findIndex(option => option.selected);
      highlight(selected >= 0 && enabled(selected) ? selected : (available()[0] ?? -1), false);
    }
    function filter() {
      const query = search.value.trim().toLocaleLowerCase('ru');
      items.forEach((item, i) => {
        item.hidden = !!query && !entries[i].textContent.toLocaleLowerCase('ru').includes(query);
      });
      const visible = available();
      empty.hidden = visible.length > 0;
      const selected = visible.find(i => entries[i].selected);
      highlight(selected ?? visible[0] ?? -1);
    }
    function rebuild() {
      entries = Array.from(select.options).filter(option => !option.hidden);
      list.replaceChildren();
      items = entries.map((option, index) => {
        const item = document.createElement('span');
        item.id = id + '-option-' + index;
        item.className = 'ks-field-option';
        item.setAttribute('role', 'option');
        item.setAttribute('aria-disabled', String(option.disabled || !!option.parentElement?.disabled));
        item.textContent = option.textContent;
        item.addEventListener('pointermove', () => { if (enabled(index)) highlight(index, false); });
        item.addEventListener('click', event => {
          event.preventDefault();
          if (enabled(index)) commit(index);
        });
        list.append(item);
        return item;
      });
      searchable = entries.filter((option, i) => enabled(i)).length > 10;
      search.hidden = !searchable;
      update();
      if (!menu.hidden) filter();
    }
    function position() {
      const rect = trigger.getBoundingClientRect();
      const below = window.innerHeight - rect.bottom;
      const above = rect.top;
      const isAbove = below < 220 && above > below;
      control.classList.toggle('is-above', isAbove);
      const room = Math.max(140, Math.min(360, (isAbove ? above : below) - 20));
      control.style.setProperty('--ks-field-menu-max-height', room + 'px');
    }
    function open(useSearch = true) {
      update();
      if (select.disabled || select.hidden) return;
      if (opened && opened !== api) opened.close();
      opened = api;
      menu.hidden = false;
      trigger.setAttribute('aria-expanded', 'true');
      search.setAttribute('aria-expanded', 'true');
      search.value = '';
      position();
      if (searchable && useSearch) search.focus({ preventScroll: true });
      filter();
    }
    function close() {
      menu.hidden = true;
      trigger.setAttribute('aria-expanded', 'false');
      search.setAttribute('aria-expanded', 'false');
      trigger.removeAttribute('aria-activedescendant');
      search.removeAttribute('aria-activedescendant');
      if (opened === api) opened = null;
    }
    function commit(index) {
      const option = entries[index];
      if (!option || !enabled(index)) return;
      const changed = select.selectedIndex !== option.index;
      select.selectedIndex = option.index;
      update();
      close();
      trigger.focus({ preventScroll: true });
      if (changed) {
        select.dispatchEvent(new Event('input', { bubbles: true }));
        select.dispatchEvent(new Event('change', { bubbles: true }));
      }
    }
    function keydown(event) {
      const fromSearch = event.target === search;
      const key = event.key;
      if (key === 'ArrowDown' || key === 'ArrowUp') {
        event.preventDefault();
        if (menu.hidden) open(false);
        else {
          const choices = available();
          if (choices.length) {
            const at = choices.indexOf(active);
            highlight(choices[(at + (key === 'ArrowDown' ? 1 : -1) + choices.length) % choices.length]);
          }
        }
      } else if (key === 'Enter' || (key === ' ' && !fromSearch)) {
        event.preventDefault();
        if (menu.hidden) open();
        else if (active >= 0) commit(active);
      } else if (key === 'Escape' && !menu.hidden) {
        event.preventDefault();
        close();
        trigger.focus({ preventScroll: true });
      } else if ((key === 'Home' || key === 'End') && !fromSearch && !menu.hidden) {
        event.preventDefault();
        const choices = available();
        highlight(key === 'Home' ? choices[0] : choices[choices.length - 1]);
      } else if (key === 'Tab') {
        // Let Tab leave the search field before focusout hides its container.
        if (!fromSearch && (!searchable || event.shiftKey)) close();
      } else if (!fromSearch && key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
        event.preventDefault();
        if (menu.hidden) open(false);
        const now = Date.now();
        typeahead = now - typedAt < 700 ? typeahead + key : key;
        typedAt = now;
        const match = available().find(i => entries[i].textContent.trim().toLocaleLowerCase('ru').startsWith(typeahead.toLocaleLowerCase('ru')));
        if (match !== undefined) highlight(match);
      }
    }
    const api = { close, position, rebuild, update, control };
    trigger.addEventListener('click', event => {
      event.preventDefault();
      if (menu.hidden) open(); else close();
    });
    trigger.addEventListener('keydown', keydown);
    trigger.addEventListener('focus', () => highlight(active, false));
    search.addEventListener('keydown', keydown);
    search.addEventListener('focus', () => highlight(active, false));
    search.addEventListener('input', filter);
    menu.addEventListener('mousedown', event => { if (event.target !== search) event.preventDefault(); });
    control.addEventListener('focusout', event => { if (!control.contains(event.relatedTarget)) close(); });
    select.addEventListener('change', update);
    select.addEventListener('invalid', event => {
      event.preventDefault();
      trigger.setAttribute('aria-invalid', 'true');
      trigger.focus();
    });
    for (const label of Array.from(select.labels || [])) {
      label.addEventListener('click', event => {
        if (!control.contains(event.target) && (event.target === label || !event.target.closest('a, button, input, textarea'))) {
          event.preventDefault();
          trigger.focus({ preventScroll: true });
        }
      });
    }
    if (select.form) select.form.addEventListener('reset', () => setTimeout(() => { search.value = ''; rebuild(); }, 0));
    rebuild();
    select.after(control);
    instances.set(select, api);
    select.classList.add('ks-field-native');
  }

  function scan(root = document) {
    if (root.matches?.('select')) enhance(root);
    root.querySelectorAll?.('select').forEach(enhance);
  }
  function initialize() {
    scan();
    document.addEventListener('pointerdown', event => { if (opened && !opened.control.contains(event.target)) opened.close(); });
    window.addEventListener('resize', () => { if (opened) opened.position(); });
    const observer = new MutationObserver(records => {
      const changed = new Set();
      const added = [];
      records.forEach(record => {
        const select = record.target.matches?.('select') ? record.target : record.target.closest?.('select');
        if (select && instances.has(select)) changed.add(select);
        else if (select) enhance(select);
        if (record.type === 'childList') record.addedNodes.forEach(node => { if (node.nodeType === 1) added.push(node); });
      });
      changed.forEach(select => {
        if (select.multiple || select.size > 1) return;
        instances.get(select).rebuild();
      });
      added.forEach(scan);
      if (changed.size) document.querySelectorAll('select.ks-field-native').forEach(select => instances.get(select)?.update());
      if (opened && !opened.control.isConnected) opened.close();
    });
    observer.observe(document.body, { subtree: true, childList: true, attributes: true,
      attributeFilter: ['disabled', 'selected', 'label', 'value', 'required', 'hidden'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initialize, { once: true });
  else initialize();
})();
