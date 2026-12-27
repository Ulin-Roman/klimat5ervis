/* Product details presentation. Reuses native content and existing spec search. */
(function () {
  'use strict';

  function clean(value) {
    return String(value || '').replace(/[\s\u00a0]+/g, ' ').replace(/^\s+|\s+$/g, '');
  }

  function labelKey(value) {
    return clean(value).toLocaleLowerCase('ru').replace(/\s*:\s*$/, '');
  }

  function element(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === 'string') node.textContent = text;
    return node;
  }

  // All images are local copies of lipis/flag-icons 4x3, MIT licensed.
  var countryFlagCodes = {
    'россия': 'ru', 'российская федерация': 'ru', 'рф': 'ru',
    'китай': 'cn', 'кнр': 'cn',
    'япония': 'jp',
    'швеция': 'se',
    'германия': 'de',
    'южная корея': 'kr', 'республика корея': 'kr',
    'великобритания': 'gb', 'соединенное королевство': 'gb',
    'сша': 'us', 'соединенные штаты америки': 'us', 'соединенные штаты': 'us',
    'италия': 'it',
    'франция': 'fr',
    'таиланд': 'th', 'тайланд': 'th',
    'малайзия': 'my',
    'турция': 'tr',
    'бельгия': 'be',
    'чехия': 'cz', 'чешская республика': 'cz',
    'австрия': 'at',
    'швейцария': 'ch',
    'финляндия': 'fi',
    'дания': 'dk',
    'нидерланды': 'nl', 'голландия': 'nl',
    'испания': 'es',
    'вьетнам': 'vn',
    'индонезия': 'id',
    'польша': 'pl',
    'индия': 'in',
    'сингапур': 'sg'
  };

  function countryFlag(value) {
    var key = clean(value).toLocaleLowerCase('ru').replace(/ё/g, 'е');
    var code = countryFlagCodes[key];
    if (!code) return null;
    var image = element('img', 'ks-details-country-flag');
    image.src = 'https://klimat5ervis.ru/assets/product-cards-20261117/flags-20261119/' + code + '.svg';
    image.alt = '';
    image.width = 24;
    image.height = 18;
    image.loading = 'lazy';
    image.decoding = 'async';
    image.setAttribute('aria-hidden', 'true');
    return image;
  }

  function nativeBrand() {
    var spans = document.querySelectorAll('.breadcrumbs span');
    var heading = document.querySelector('.product-card h1') || document.querySelector('h1');
    var brand = spans.length ? clean(spans[spans.length - 1].textContent) : '';
    var title = heading ? clean(heading.textContent).toLocaleLowerCase('ru') : '';
    return brand && brand.length <= 50 && title.indexOf(brand.toLocaleLowerCase('ru')) !== -1 ? brand : '';
  }

  function documentLinks(panel) {
    var links = [];
    var seen = {};
    var anchors = panel.querySelectorAll('a[href]');
    for (var i = 0; i < anchors.length; i++) {
      var source = anchors[i];
      var href = clean(source.getAttribute('href'));
      var text = clean(source.textContent);
      if (!text || !/^(?:https?:\/\/|\/(?!\/))/i.test(href)) continue;
      if (!/\.(?:pdf|docx?)(?:[?#]|$)/i.test(href)) continue;
      if (!/инструкц|паспорт|документ|сертифик|гарантийн/i.test(text)) continue;
      var visible = true;
      for (var ancestor = source; ancestor && ancestor !== panel; ancestor = ancestor.parentElement) {
        if (ancestor.hasAttribute('hidden')) { visible = false; break; }
        var style = window.getComputedStyle ? window.getComputedStyle(ancestor) : null;
        if (style && (style.display === 'none' || style.visibility === 'hidden')) { visible = false; break; }
      }
      if (!visible || Object.prototype.hasOwnProperty.call(seen, href)) continue;
      seen[href] = true;
      links.push({ href: href, text: text, title: source.getAttribute('title') || '' });
    }
    return links;
  }

  function matchingPairs(panel, pattern) {
    var pairs = [];
    for (var i = 0; i < panel.children.length; i++) {
      var heading = panel.children[i];
      if (!/^H[23]$/.test(heading.tagName) || !pattern.test(clean(heading.textContent))) continue;
      var list = heading.nextElementSibling;
      if (list && /^(?:UL|OL)$/.test(list.tagName)) pairs.push({ heading: heading, list: list });
    }
    return pairs;
  }

  // The full terms stay searchable in the specification table. The two shields share a single label.
  function warrantyCaption(item) {
    var value = item.value;
    if (/^Срок гарантии указан на заводской этикетке конкретного чиллера Haier\.$/i.test(value))
      return 'Срок гарантии на этикетке';
    var duration = /^(?:По данным MDV для этой серии — )?((?:(?:от|до) )?\d+(?:[.,]\d+)? (?:года?|лет|месяц(?:а|ев)?|мес\.?))(?=$|[\s.,;(])/i.exec(value);
    if (!duration) return item.label + ' ' + value;
    var term = duration[1] === '5 года' ? '5 лет' : duration[1];
    return item.label + ' ' + term;
  }

  function layout() {
    var panel = document.getElementById('tabs-1');
    var specs = document.getElementById('tabs-2');
    if (!panel || !specs || !panel.contains(specs) || panel.hasAttribute('data-ks-details-layout')) return;

    var rows = Array.prototype.slice.call(specs.querySelectorAll('[data-ks-spec-row]'));
    var groups = Array.prototype.slice.call(specs.querySelectorAll('[data-ks-spec-group]'));
    var brand = nativeBrand();
    var facts = [];
    var warranties = [];
    var factLabels = {
      'страна бренда': true,
      'родина бренда': true,
      'страна сборки': true,
      'страна производства': true,
      'страна-производитель': true,
      'гарантийный срок': true,
      'гарантия': true,
      'гарантия производителя': true
    };
    var factSeen = {};
    for (var i = 0; i < rows.length; i++) {
      rows[i].removeAttribute('hidden');
      var dt = rows[i].querySelector('dt');
      var dd = rows[i].querySelector('dd');
      var key = dt ? labelKey(dt.textContent) : '';
      var value = dd ? clean(dd.textContent) : '';
      if (Object.prototype.hasOwnProperty.call(factLabels, key) && value && !factSeen[key]) {
        var destination = /^гаранти/.test(key) ? warranties : facts;
        destination.push({ label: clean(dt.textContent), value: value });
        factSeen[key] = true;
      }
    }
    // Keep both country labels consistent for every product. Missing values are explicitly unknown.
    if (brand || facts.length) {
      var assembly = null, brandOrigin = null;
      for (var countryIdx = 0; countryIdx < facts.length; countryIdx++) {
        var countryKey = labelKey(facts[countryIdx].label);
        if (/^(страна сборки|страна производства|страна-производитель)$/.test(countryKey) && !assembly) assembly = facts[countryIdx].value;
        if (/^(страна бренда|родина бренда)$/.test(countryKey) && !brandOrigin) brandOrigin = facts[countryIdx].value;
      }
      facts = [];
      if (assembly && !/^(?:уточняется|не указано|неизвестно|[-—])$/i.test(assembly)) facts.push({ label: 'Страна сборки', value: assembly });
      if (brandOrigin && !/^(?:уточняется|не указано|неизвестно|[-—])$/i.test(brandOrigin)) facts.push({ label: 'Страна бренда', value: brandOrigin });
    }
    for (var g = 0; g < groups.length; g++) groups[g].removeAttribute('hidden');
    var toggles = panel.querySelectorAll('[data-ks-spec-toggle]');
    for (var t = 0; t < toggles.length; t++) toggles[t].parentNode.removeChild(toggles[t]);
    panel.setAttribute('data-ks-spec-limit', String(rows.length));
    specs.setAttribute('data-ks-spec-limit', String(rows.length));

    var documents = documentLinks(panel);
    var benefits = matchingPairs(panel, /особенности|преимущества/i);
    var packages = matchingPairs(panel, /^комплектаци[яи](?:\s|:|$)/i);
    var specsHeading = null;
    for (var h = 0; h < specs.children.length; h++) {
      if (specs.children[h].tagName === 'H2') { specsHeading = specs.children[h]; break; }
    }
    if (!specsHeading) {
      specsHeading = element('h2');
      specs.insertBefore(specsHeading, specs.firstChild);
    }
    specsHeading.textContent = 'Технические характеристики' + (brand ? ' ' + brand : '');

    if (rows.length) {
      var combined = element('section', 'ks-pdp-spec-group ks-details-spec-group');
      combined.setAttribute('data-ks-spec-group', '');
      var dl = element('dl');
      for (var r = 0; r < rows.length; r++) dl.appendChild(rows[r]);
      combined.appendChild(dl);
      var firstGroup = groups.length ? groups[0] : null;
      if (firstGroup && firstGroup.parentNode === specs) specs.insertBefore(combined, firstGroup);
      else {
        var empty = specs.querySelector('[data-ks-spec-empty]');
        if (empty && empty.parentNode === specs) specs.insertBefore(combined, empty);
        else specs.appendChild(combined);
      }
      for (var old = 0; old < groups.length; old++) {
        if (!groups[old].querySelector('[data-ks-spec-row]') && groups[old].parentNode) groups[old].parentNode.removeChild(groups[old]);
      }
    }

    var grid = element('div', 'ks-details-grid');
    var main = element('div', 'ks-details-main');
    var aside = element('aside', 'ks-details-aside');
    aside.setAttribute('aria-label', 'Сведения о товаре');
    while (panel.firstChild) main.appendChild(panel.firstChild);
    grid.appendChild(main);
    grid.appendChild(aside);
    panel.appendChild(grid);
    panel.setAttribute('data-ks-details-layout', '20261119');

    if (benefits.length) {
      var benefitSection = element('section', 'ks-details-benefits');
      for (var b = 0; b < benefits.length; b++) {
        benefitSection.appendChild(benefits[b].heading);
        benefitSection.appendChild(benefits[b].list);
      }
      main.insertBefore(benefitSection, specs.nextSibling);
    }

    if (brand || facts.length) {
      var card = element('section', 'ks-details-section ks-details-brand');
      var productHeading = document.querySelector('#main-content .product-card[data-ks-product-card] h1') || document.querySelector('#main-content .product-card h1') || document.querySelector('.product-card h1') || document.querySelector('#main-content h1');
      var productTitle = productHeading ? clean(productHeading.textContent) : '';
      card.appendChild(element('h3', '', productTitle || brand || 'О товаре'));
      if (facts.length) {
        var factList = element('dl', 'ks-details-brand-facts');
        for (var f = 0; f < facts.length; f++) {
          var fact = element('div', 'ks-details-fact');
          fact.appendChild(element('dt', '', facts[f].label));
          var countryValue = element('dd', 'ks-details-country-value');
          var flag = countryFlag(facts[f].value);
          if (flag) countryValue.appendChild(flag);
          countryValue.appendChild(element('span', '', facts[f].value));
          fact.appendChild(countryValue);
          factList.appendChild(fact);
        }
        card.appendChild(factList);
      }
      aside.appendChild(card);
    }
    if (warranties.length) {
      var warrantySection = element('section', 'ks-details-section ks-details-warranty');
      var warranty = warranties[0];
      var topNote = document.querySelector('#main-content .ks-pdp-summary .ks-pdp-warranty');
      var caption = warrantyCaption(warranty);
      var full = warranty.label + ' ' + warranty.value;
      var note = element('p', '', caption);
      if (full !== caption) note.title = full;
      if (topNote && clean(topNote.textContent) !== caption) topNote.textContent = caption;
      warrantySection.appendChild(note);
      aside.appendChild(warrantySection);
    }
    if (packages.length) {
      var packageSection = element('section', 'ks-details-section ks-details-package');
      for (var p = 0; p < packages.length; p++) {
        packageSection.appendChild(packages[p].heading);
        packageSection.appendChild(packages[p].list);
      }
      aside.appendChild(packageSection);
    }
    if (documents.length) {
      var documentSection = element('section', 'ks-details-section ks-details-documents');
      documentSection.appendChild(element('h3', '', 'Документация'));
      var documentList = element('ul');
      for (var d = 0; d < documents.length; d++) {
        var item = element('li');
        var link = element('a', 'ks-details-document-link', documents[d].text);
        link.setAttribute('href', documents[d].href);
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noopener noreferrer');
        if (documents[d].title) link.setAttribute('title', documents[d].title);
        item.appendChild(link);
        documentList.appendChild(item);
      }
      documentSection.appendChild(documentList);
      aside.appendChild(documentSection);
    }
    if (!aside.firstChild) {
      aside.setAttribute('hidden', 'hidden');
      grid.className += ' ks-details-grid--single';
    }
    var tabs = panel.closest('.ks-pdp-tabs');
    if (tabs) tabs.classList.add('ks-details-ready');
  }

  layout();
}());