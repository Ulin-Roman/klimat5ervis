
(function () {
  'use strict';
  const field = 'ks-store-city-v1';
  const cities = ['Москва','Балашиха','Видное','Долгопрудный','Домодедово','Жуковский','Зеленоград','Истра','Королёв','Красногорск','Лобня','Люберцы','Мытищи','Одинцово','Подольск','Пушкино','Раменское','Реутов','Сергиев Посад','Химки','Щёлково','Электросталь'];
  function initial() {
    const modal = document.getElementById('ks-city-dialog');
    if (!modal || typeof modal.showModal !== 'function') return;
    const opener = [...document.querySelectorAll('[data-ks-city-open]')];
    const form = modal.querySelector('[data-ks-city-search]');
    const input = modal.querySelector('#ks-city-input');
    const list = modal.querySelector('[data-ks-city-list]');
    const useTyped = modal.querySelector('[data-ks-city-custom]');
    const noMatches = modal.querySelector('[data-ks-city-empty]');
    const close = modal.querySelector('[data-ks-city-close]');
    let saved = 'Москва';
    const valid = raw => /^[\p{L}][\p{L}\p{M}\d\s.'’–-]{1,59}$/u.test(raw);
    const clean = raw => raw.trim().replace(/\s+/gu, ' ');
    const key = raw => raw.toLocaleLowerCase('ru-RU').replace(/ё/g, 'е');
    try {
      const prior = localStorage.getItem(field);
      if (prior && valid(prior)) saved = prior;
    } catch (_) {}
    let owner = null;
    function label() {
      opener.forEach(button => {
        button.querySelector('[data-ks-city-label]').textContent = saved;
        button.setAttribute('aria-label', 'Выбрать город. Сейчас: ' + saved);
      });
    }
    function apply(name) {
      saved = name;
      try { localStorage.setItem(field, name); } catch (_) {}
      label();
      modal.close();
    }
    function filter() {
      const typed = clean(input.value), n = key(typed);
      const matches = cities.filter(name => key(name).includes(n));
      list.replaceChildren(...matches.map(name => {
        const option = document.createElement('button');
        option.type = 'button';
        option.className = 'ks-city-option';
        option.textContent = name;
        if (name === saved) option.setAttribute('aria-current', 'true');
        option.addEventListener('click', () => apply(name));
        return option;
      }));
      noMatches.hidden = matches.length > 0 || typed.length === 0;
      useTyped.hidden = !valid(typed) || matches.some(name => key(name) === n);
      useTyped.textContent = typed ? 'Выбрать «' + typed + '»' : '';
      return { typed, matches };
    }
    opener.forEach(button => {
      button.hidden = false;
      button.addEventListener('click', () => {
        owner = button;
        input.value = '';
        filter();
        if (!modal.open) modal.showModal();
        input.focus();
      });
    });
    modal.addEventListener('close', () => { if (owner && owner.isConnected) owner.focus(); });
    close.addEventListener('click', () => modal.close());
    input.addEventListener('input', filter);
    form.addEventListener('submit', event => {
      event.preventDefault();
      const { typed, matches } = filter();
      if (!valid(typed)) return;
      const exact = matches.find(name => key(name) === key(typed));
      if (exact) apply(exact);
      else if (!useTyped.hidden) apply(typed);
    });
    label();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initial, { once: true });
  else initial();
}());
