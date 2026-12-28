// Product interactions shared by the public GitHub Pages snapshot.

;/* cc91d5ddfcfcb2dc7792.js */
(function(){
"use strict";
function init(){
const shade=document.createElement("div");
shade.className="ksf-search-shade";
shade.setAttribute("aria-hidden","true");
let field=null,group=null,results=null,header=null,drawer=null;
const contains=node=>!!node&&(group?.contains(node)||results?.contains(node));
function hide(){
if(!field)return;
header?.classList.remove("ksf-search-open");
group.classList.remove("ksf-search-front");
results?.classList.remove("ksf-search-front");
shade.remove();
field=group=results=header=drawer=null;
}
function show(event){
const input=event.target;
if(!(input instanceof HTMLInputElement)||input.type!=="search"||input.closest("dialog,.ks-field-select"))return;
const box=input.closest("form,.kj-search,.ks-pdp-spec-toolbar,[role=search]")||input.parentElement;
if(!box||!input.getClientRects().length)return;
const menu=input.closest("#ks-modern-menu");
if(input===field&&box===group&&menu===drawer)return;
hide();
field=input;
group=box;
drawer=menu;
header=input.closest("header.ks-shell-header");
if(header&&!drawer){
header.querySelector("#ks-header-catalog[open]")?.removeAttribute("open");
header.classList.add("ksf-search-open");
header.append(shade);
}else{
if(!drawer)document.body.append(shade);
group.classList.add("ksf-search-front");
if(group.matches(".kj-search"))results=group.closest("#ks-journal")?.querySelector("#kj-results");
if(group.matches(".ks-pdp-spec-toolbar"))results=group.closest(".ks-pdp-combined-specs");
results?.classList.add("ksf-search-front");
}
}
for(const ev of ["focusin","click","input"])document.addEventListener(ev,show,true);
document.addEventListener("keydown",event=>{
if(field&&event.key==="Escape"&&!event.isComposing&&contains(event.target)){
event.preventDefault();
hide();
}
},true);
document.addEventListener("focusout",event=>{
if(field&&contains(event.target)&&!contains(event.relatedTarget))hide();
},true);
document.addEventListener("submit",hide,true);
shade.addEventListener("pointerdown",event=>event.preventDefault());
shade.addEventListener("click",()=>{
const active=contains(document.activeElement)?document.activeElement:null;
hide();
active?.blur();
});
document.addEventListener("pointerdown",event=>{
if(field&&event.target!==shade&&!contains(event.target))hide();
},true);
window.addEventListener("resize",()=>{
if(field&&(!field.getClientRects().length||drawer!==field.closest("#ks-modern-menu")))hide();
});
window.addEventListener("pageshow",hide);
window.addEventListener("pagehide",hide);
show({target:document.activeElement});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});
else init();
}());

;
;/* 1df0fb2dc25af7dc51cc.js */
(function(){
"use strict";
function init(){
const header=document.querySelector("header.ks-shell-header");
const tools=header?.querySelector(".header-tools");
const nav=header?.querySelector("#ks-modern-menu");
const toggle=tools?.querySelector(".header-menu-toggle");
const catalog=nav?.querySelector("#ks-header-catalog");
if(!tools||!nav||!toggle||!catalog||nav.querySelector(".ksf-mobile-tools"))return;
const slots=["compare","favorite","cart"].map(key=>tools.querySelector(".ks-shell-"+key+"-slot"));
if(!slots.every(slot=>slot?.parentElement===tools)||toggle.parentElement!==tools)return;
const breakpoint=window.matchMedia("(max-width: 760px)");
const row=document.createElement("div");
row.className="ksf-mobile-tools";
function move(){
if(breakpoint.matches){
if(row.parentElement!==nav&&header.classList.contains("header-ready")){
row.append(...slots);
catalog.after(row);
}
}else if(row.parentElement===nav){
toggle.before(...slots);
row.remove();
}
}
if(!header.classList.contains("header-ready")){
const observer=new MutationObserver(()=>{
if(header.classList.contains("header-ready")){observer.disconnect();move();}
});
observer.observe(header,{attributes:true,attributeFilter:["class"]});
}
if(breakpoint.addEventListener)breakpoint.addEventListener("change",move);
else breakpoint.addListener(move);
move();
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});
else init();
})();
;
;/* 38fecee63f7b00e76dac.js */
(function () {
    'use strict';
    function start() {
        var shelf = document.querySelector('.additional-goods--watched');
        if (!shelf) return;
        var fmt = new Intl.NumberFormat('ru-RU', {maximumFractionDigits:2});
        function decorate() {
            /* Prices remain visible after the seasonal promotion. */
            shelf.querySelectorAll('.additional-goods__card').forEach(function(card) {
                var top = card.querySelector('.product-item__top');
                var price = card.querySelector('.product-item__price');
                if (!top || !price || price.querySelector('del') || top.querySelector('.ks-watched-sale-badge')) return;
                var current = price.querySelector('ins');
                if (!current) return;
                var match = /^([\d\s]+)(?:[,.](\d{1,2}))?\s*₽$/.exec(current.textContent.trim());
                if (!match) return;
                var cents = Number(match[1].replace(/\s/g,''))*100 + Number(((match[2] || '')+'00').slice(0,2));
                if (cents <= 0 || !Number.isSafeInteger(cents*115)) return;
                var old = document.createElement('del');
                old.className = 'ks-watched-sale-old';
                old.textContent = fmt.format(Math.round(cents*115/10000))+'\u00a0₽';
                price.classList.add('ks-watched-sale-price');
                price.appendChild(old);
                var badge = document.createElement('span');
                badge.className = 'ks-watched-sale-badge';
                badge.textContent = 'РАСПРОДАЖА';
                if (Date.now() < 1798750800000) top.prepend(badge);
            });
        }
        decorate();
        var track = shelf.querySelector('.additional-goods__slider') || shelf;
        new MutationObserver(decorate).observe(track,{childList:true,subtree:true});
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',start,{once:true});
    else start();
}());
;
;/* bfb63182ac49daa875c4.js */
(function(){var bar=document.getElementById('ks-newyear-2026');if(!bar)return;var key='ks-newyear-2026-closed';try{if(sessionStorage.getItem(key)==='1'){bar.hidden=true;return;}}catch(e){}var button=bar.querySelector('.ks-newyear-close');if(button)button.addEventListener('click',function(){bar.hidden=true;try{sessionStorage.setItem(key,'1');}catch(e){}});})();
;
;/* 274c4b86b5320ab09840.js */
(function(){
var a=document.querySelector('.ks-personal-discount a'),h=document.querySelector('a.header-phone.callibri-phone');
if(!a||!h)return;
function sync(){
var current=document.querySelector('a.header-phone.callibri-phone');
if(!current)return;
var n=(current.getAttribute('href')||'').replace(/\D/g,'').replace(/^8/,'7');
if(!/^7\d{10}$/.test(n)||n==='79054113948')return;
var href='tel:+'+n;
if(a.getAttribute('href')!==href)a.setAttribute('href',href);
if(a.textContent.replace(/\D/g,'')!==n)a.textContent=n.replace(/^7(\d{3})(\d{3})(\d{2})(\d{2})$/,'+7 ($1) $2-$3-$4');
}
sync();
if(window.MutationObserver)new MutationObserver(sync).observe(h.parentNode,{childList:true,subtree:true,attributes:true,attributeFilter:['href']});
})();
;
;/* da2e3d1f5b056f8ece7b.js */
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
;
;/* 5f04a3c2f7eb2b248d2b.js */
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
  window.addEventListener('resize', position);
  position();
}());
;
;/* eb4e1bae27a8150b874a.js */
(function () {
  'use strict';
  const scope = '.additional-goods--watched';
  const items = '.additional-goods__card.product-item';
  function decorate() {
    document.querySelectorAll(scope + ' ' + items).forEach(function (card) {
      const source = card.querySelector('.product-item__top > .product-item__tag--article');
      const title = card.querySelector('.product-item__body > .product-item__text');
      const sku = source && source.textContent.trim();
      if (!title) return;
      const body = title.parentElement;
      const price = body.querySelector(':scope > .product-item__price');
      if (price && (price.compareDocumentPosition(title) & Node.DOCUMENT_POSITION_PRECEDING)) body.insertBefore(price, title);
      const meta = card.querySelector('.ks-catalog-meta');
      if (price && meta && price.nextElementSibling !== meta) price.after(meta);
      if (!sku || card.querySelector('.ks-watched-sku')) return;
      const label = 'Скопировать артикул ' + sku;
      const button = document.createElement('button');
      button.type = 'button';
      if (card.closest('.slick-slide[aria-hidden="true"]')) button.tabIndex = -1;
      button.className = 'ks-watched-sku';
      button.setAttribute('aria-label', label);
      button.title = label;
      button.dataset.ksWatchedSku = sku;
      button.append(document.createTextNode(sku));
      const icon = document.createElement('span');
      icon.className = 'ks-watched-copy-icon';
      icon.setAttribute('aria-hidden', 'true');
      button.append(icon);
      source.replaceWith(button);
    });
  }
  function init() {
    decorate();
    const watchedRail = document.querySelector(scope);
    function labelQuantity() {
      document.querySelectorAll(scope + ' .nice-number > button').forEach(function (step) {
        step.setAttribute('aria-label', step.textContent.trim() === '+' ? 'Увеличить количество' : 'Уменьшить количество');
      });
    }
    if (watchedRail) {
      labelQuantity();
      new MutationObserver(labelQuantity).observe(watchedRail, { childList: true, subtree: true });
    }
    document.addEventListener('click', function (event) {
      const step = event.target.closest(scope + ' .nice-number > button');
      if (!step || step.disabled || step.closest('.slick-slide[aria-hidden="true"]')) return;
      const input = step.parentElement.querySelector('input.product-item__quantity[type="number"]');
      if (!input || input.disabled || input.readOnly) return;
      const before = input.value;
      const direction = step.textContent.trim();
      if (direction !== '+' && direction !== '–' && direction !== '-') return;
      queueMicrotask(function () {
        if (!input.isConnected || input.value !== before) return;
        try {
          if (direction === '+') input.stepUp();
          else input.stepDown();
          if (input.value !== before) {
            input.dispatchEvent(new Event('input', { bubbles: true }));
            input.dispatchEvent(new Event('change', { bubbles: true }));
          }
        } catch (_) {}
      });
    }, true);
    document.addEventListener('click', async function (event) {
      const button = event.target.closest(scope + ' button.ks-watched-sku');
      if (!button) return;
      try {
        await navigator.clipboard.writeText(button.dataset.ksWatchedSku);
        button.dataset.ksCopyState = 'copied';
        button.title = 'Артикул скопирован';
        window.setTimeout(function () {
          button.title = button.getAttribute('aria-label');
          delete button.dataset.ksCopyState;
        }, 1400);
      } catch (_) {
        button.title = 'Не удалось скопировать артикул';
      }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
  window.addEventListener('load', decorate, { once: true });
}());
;
;/* e5df6662e6e1884dd8a3.js */
(function(){
 'use strict';
 const asset='/klimat5ervis/static/a36447d458aaf5620b89.svg';
 function apply(){
  document.querySelectorAll('a[href^="https://wa.me/"],a[href^="https://api.whatsapp.com/"]').forEach(function(link){
   const image=link.querySelector('img[src*="whatsapp.svg"]');
   if(image&&image.getAttribute('src')!==asset){image.src=asset;image.removeAttribute('srcset');image.removeAttribute('sizes');}
   const logo=link.querySelector('.ks-chat-logo svg');
   if(logo){const img=document.createElement('img');img.src=asset;img.alt='';img.width=48;img.height=48;img.className='ks-wa-brand-img';logo.replaceWith(img);}
  });
  if(location.pathname.replace(/\/$/,'')!=='/klimat5ervis/kontakty')return;
  const list=document.querySelector('.contacts__list');
  if(!list)return;
  const phone=list.querySelector('.contacts__item--phone');
  const email=list.querySelector('.contacts__item--email');
  if(phone&&email&&phone.nextElementSibling!==email)phone.after(email);
  let badge=list.querySelector('.ks-contact-rating');
  if(!badge){
   badge=document.createElement('li');badge.className='contacts__item ks-contact-rating';
   const iframe=document.createElement('iframe');iframe.src='https://yandex.ru/sprav/widget/rating-badge/15994452109?type=rating';iframe.width='150';iframe.height='50';iframe.setAttribute('frameborder','0');iframe.title='Рейтинг Климат-Сервис в Яндексе';badge.appendChild(iframe);list.appendChild(badge);
  }
  const messengers=list.querySelector('.ks-contact-messengers');
  if(messengers&&messengers.nextElementSibling!==badge)messengers.after(badge);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply,{once:true});else apply();
 window.addEventListener('load',apply,{once:true});
})();
;
;/* b84c3a2ac3df9c5b146a.js */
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
;
;/* 0925e8ad7bd971391a8b.js */
/*! jQuery v3.4.1 | (c) JS Foundation and other contributors | jquery.org/license */
!function(e,t){"use strict";"object"==typeof module&&"object"==typeof module.exports?module.exports=e.document?t(e,!0):function(e){if(!e.document)throw new Error("jQuery requires a window with a document");return t(e)}:t(e)}("undefined"!=typeof window?window:this,function(C,e){"use strict";var t=[],E=C.document,r=Object.getPrototypeOf,s=t.slice,g=t.concat,u=t.push,i=t.indexOf,n={},o=n.toString,v=n.hasOwnProperty,a=v.toString,l=a.call(Object),y={},m=function(e){return"function"==typeof e&&"number"!=typeof e.nodeType},x=function(e){return null!=e&&e===e.window},c={type:!0,src:!0,nonce:!0,noModule:!0};function b(e,t,n){var r,i,o=(n=n||E).createElement("script");if(o.text=e,t)for(r in c)(i=t[r]||t.getAttribute&&t.getAttribute(r))&&o.setAttribute(r,i);n.head.appendChild(o).parentNode.removeChild(o)}function w(e){return null==e?e+"":"object"==typeof e||"function"==typeof e?n[o.call(e)]||"object":typeof e}var f="3.4.1",k=function(e,t){return new k.fn.init(e,t)},p=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g;function d(e){var t=!!e&&"length"in e&&e.length,n=w(e);return!m(e)&&!x(e)&&("array"===n||0===t||"number"==typeof t&&0<t&&t-1 in e)}k.fn=k.prototype={jquery:f,constructor:k,length:0,toArray:function(){return s.call(this)},get:function(e){return null==e?s.call(this):e<0?this[e+this.length]:this[e]},pushStack:function(e){var t=k.merge(this.constructor(),e);return t.prevObject=this,t},each:function(e){return k.each(this,e)},map:function(n){return this.pushStack(k.map(this,function(e,t){return n.call(e,t,e)}))},slice:function(){return this.pushStack(s.apply(this,arguments))},first:function(){return this.eq(0)},last:function(){return this.eq(-1)},eq:function(e){var t=this.length,n=+e+(e<0?t:0);return this.pushStack(0<=n&&n<t?[this[n]]:[])},end:function(){return this.prevObject||this.constructor()},push:u,sort:t.sort,splice:t.splice},k.extend=k.fn.extend=function(){var e,t,n,r,i,o,a=arguments[0]||{},s=1,u=arguments.length,l=!1;for("boolean"==typeof a&&(l=a,a=arguments[s]||{},s++),"object"==typeof a||m(a)||(a={}),s===u&&(a=this,s--);s<u;s++)if(null!=(e=arguments[s]))for(t in e)r=e[t],"__proto__"!==t&&a!==r&&(l&&r&&(k.isPlainObject(r)||(i=Array.isArray(r)))?(n=a[t],o=i&&!Array.isArray(n)?[]:i||k.isPlainObject(n)?n:{},i=!1,a[t]=k.extend(l,o,r)):void 0!==r&&(a[t]=r));return a},k.extend({expando:"jQuery"+(f+Math.random()).replace(/\D/g,""),isReady:!0,error:function(e){throw new Error(e)},noop:function(){},isPlainObject:function(e){var t,n;return!(!e||"[object Object]"!==o.call(e))&&(!(t=r(e))||"function"==typeof(n=v.call(t,"constructor")&&t.constructor)&&a.call(n)===l)},isEmptyObject:function(e){var t;for(t in e)return!1;return!0},globalEval:function(e,t){b(e,{nonce:t&&t.nonce})},each:function(e,t){var n,r=0;if(d(e)){for(n=e.length;r<n;r++)if(!1===t.call(e[r],r,e[r]))break}else for(r in e)if(!1===t.call(e[r],r,e[r]))break;return e},trim:function(e){return null==e?"":(e+"").replace(p,"")},makeArray:function(e,t){var n=t||[];return null!=e&&(d(Object(e))?k.merge(n,"string"==typeof e?[e]:e):u.call(n,e)),n},inArray:function(e,t,n){return null==t?-1:i.call(t,e,n)},merge:function(e,t){for(var n=+t.length,r=0,i=e.length;r<n;r++)e[i++]=t[r];return e.length=i,e},grep:function(e,t,n){for(var r=[],i=0,o=e.length,a=!n;i<o;i++)!t(e[i],i)!==a&&r.push(e[i]);return r},map:function(e,t,n){var r,i,o=0,a=[];if(d(e))for(r=e.length;o<r;o++)null!=(i=t(e[o],o,n))&&a.push(i);else for(o in e)null!=(i=t(e[o],o,n))&&a.push(i);return g.apply([],a)},guid:1,support:y}),"function"==typeof Symbol&&(k.fn[Symbol.iterator]=t[Symbol.iterator]),k.each("Boolean Number String Function Array Date RegExp Object Error Symbol".split(" "),function(e,t){n["[object "+t+"]"]=t.toLowerCase()});var h=function(n){var e,d,b,o,i,h,f,g,w,u,l,T,C,a,E,v,s,c,y,k="sizzle"+1*new Date,m=n.document,S=0,r=0,p=ue(),x=ue(),N=ue(),A=ue(),D=function(e,t){return e===t&&(l=!0),0},j={}.hasOwnProperty,t=[],q=t.pop,L=t.push,H=t.push,O=t.slice,P=function(e,t){for(var n=0,r=e.length;n<r;n++)if(e[n]===t)return n;return-1},R="checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped",M="[\\x20\\t\\r\\n\\f]",I="(?:\\\\.|[\\w-]|[^\0-\\xa0])+",W="\\["+M+"*("+I+")(?:"+M+"*([*^$|!~]?=)"+M+"*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|("+I+"))|)"+M+"*\\]",$=":("+I+")(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|"+W+")*)|.*)\\)|)",F=new RegExp(M+"+","g"),B=new RegExp("^"+M+"+|((?:^|[^\\\\])(?:\\\\.)*)"+M+"+$","g"),_=new RegExp("^"+M+"*,"+M+"*"),z=new RegExp("^"+M+"*([>+~]|"+M+")"+M+"*"),U=new RegExp(M+"|>"),X=new RegExp($),V=new RegExp("^"+I+"$"),G={ID:new RegExp("^#("+I+")"),CLASS:new RegExp("^\\.("+I+")"),TAG:new RegExp("^("+I+"|[*])"),ATTR:new RegExp("^"+W),PSEUDO:new RegExp("^"+$),CHILD:new RegExp("^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\("+M+"*(even|odd|(([+-]|)(\\d*)n|)"+M+"*(?:([+-]|)"+M+"*(\\d+)|))"+M+"*\\)|)","i"),bool:new RegExp("^(?:"+R+")$","i"),needsContext:new RegExp("^"+M+"*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\("+M+"*((?:-\\d)?\\d*)"+M+"*\\)|)(?=[^-]|$)","i")},Y=/HTML$/i,Q=/^(?:input|select|textarea|button)$/i,J=/^h\d$/i,K=/^[^{]+\{\s*\[native \w/,Z=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,ee=/[+~]/,te=new RegExp("\\\\([\\da-f]{1,6}"+M+"?|("+M+")|.)","ig"),ne=function(e,t,n){var r="0x"+t-65536;return r!=r||n?t:r<0?String.fromCharCode(r+65536):String.fromCharCode(r>>10|55296,1023&r|56320)},re=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,ie=function(e,t){return t?"\0"===e?"\ufffd":e.slice(0,-1)+"\\"+e.charCodeAt(e.length-1).toString(16)+" ":"\\"+e},oe=function(){T()},ae=be(function(e){return!0===e.disabled&&"fieldset"===e.nodeName.toLowerCase()},{dir:"parentNode",next:"legend"});try{H.apply(t=O.call(m.childNodes),m.childNodes),t[m.childNodes.length].nodeType}catch(e){H={apply:t.length?function(e,t){L.apply(e,O.call(t))}:function(e,t){var n=e.length,r=0;while(e[n++]=t[r++]);e.length=n-1}}}function se(t,e,n,r){var i,o,a,s,u,l,c,f=e&&e.ownerDocument,p=e?e.nodeType:9;if(n=n||[],"string"!=typeof t||!t||1!==p&&9!==p&&11!==p)return n;if(!r&&((e?e.ownerDocument||e:m)!==C&&T(e),e=e||C,E)){if(11!==p&&(u=Z.exec(t)))if(i=u[1]){if(9===p){if(!(a=e.getElementById(i)))return n;if(a.id===i)return n.push(a),n}else if(f&&(a=f.getElementById(i))&&y(e,a)&&a.id===i)return n.push(a),n}else{if(u[2])return H.apply(n,e.getElementsByTagName(t)),n;if((i=u[3])&&d.getElementsByClassName&&e.getElementsByClassName)return H.apply(n,e.getElementsByClassName(i)),n}if(d.qsa&&!A[t+" "]&&(!v||!v.test(t))&&(1!==p||"object"!==e.nodeName.toLowerCase())){if(c=t,f=e,1===p&&U.test(t)){(s=e.getAttribute("id"))?s=s.replace(re,ie):e.setAttribute("id",s=k),o=(l=h(t)).length;while(o--)l[o]="#"+s+" "+xe(l[o]);c=l.join(","),f=ee.test(t)&&ye(e.parentNode)||e}try{return H.apply(n,f.querySelectorAll(c)),n}catch(e){A(t,!0)}finally{s===k&&e.removeAttribute("id")}}}return g(t.replace(B,"$1"),e,n,r)}function ue(){var r=[];return function e(t,n){return r.push(t+" ")>b.cacheLength&&delete e[r.shift()],e[t+" "]=n}}function le(e){return e[k]=!0,e}function ce(e){var t=C.createElement("fieldset");try{return!!e(t)}catch(e){return!1}finally{t.parentNode&&t.parentNode.removeChild(t),t=null}}function fe(e,t){var n=e.split("|"),r=n.length;while(r--)b.attrHandle[n[r]]=t}function pe(e,t){var n=t&&e,r=n&&1===e.nodeType&&1===t.nodeType&&e.sourceIndex-t.sourceIndex;if(r)return r;if(n)while(n=n.nextSibling)if(n===t)return-1;return e?1:-1}function de(t){return function(e){return"input"===e.nodeName.toLowerCase()&&e.type===t}}function he(n){return function(e){var t=e.nodeName.toLowerCase();return("input"===t||"button"===t)&&e.type===n}}function ge(t){return function(e){return"form"in e?e.parentNode&&!1===e.disabled?"label"in e?"label"in e.parentNode?e.parentNode.disabled===t:e.disabled===t:e.isDisabled===t||e.isDisabled!==!t&&ae(e)===t:e.disabled===t:"label"in e&&e.disabled===t}}function ve(a){return le(function(o){return o=+o,le(function(e,t){var n,r=a([],e.length,o),i=r.length;while(i--)e[n=r[i]]&&(e[n]=!(t[n]=e[n]))})})}function ye(e){return e&&"undefined"!=typeof e.getElementsByTagName&&e}for(e in d=se.support={},i=se.isXML=function(e){var t=e.namespaceURI,n=(e.ownerDocument||e).documentElement;return!Y.test(t||n&&n.nodeName||"HTML")},T=se.setDocument=function(e){var t,n,r=e?e.ownerDocument||e:m;return r!==C&&9===r.nodeType&&r.documentElement&&(a=(C=r).documentElement,E=!i(C),m!==C&&(n=C.defaultView)&&n.top!==n&&(n.addEventListener?n.addEventListener("unload",oe,!1):n.attachEvent&&n.attachEvent("onunload",oe)),d.attributes=ce(function(e){return e.className="i",!e.getAttribute("className")}),d.getElementsByTagName=ce(function(e){return e.appendChild(C.createComment("")),!e.getElementsByTagName("*").length}),d.getElementsByClassName=K.test(C.getElementsByClassName),d.getById=ce(function(e){return a.appendChild(e).id=k,!C.getElementsByName||!C.getElementsByName(k).length}),d.getById?(b.filter.ID=function(e){var t=e.replace(te,ne);return function(e){return e.getAttribute("id")===t}},b.find.ID=function(e,t){if("undefined"!=typeof t.getElementById&&E){var n=t.getElementById(e);return n?[n]:[]}}):(b.filter.ID=function(e){var n=e.replace(te,ne);return function(e){var t="undefined"!=typeof e.getAttributeNode&&e.getAttributeNode("id");return t&&t.value===n}},b.find.ID=function(e,t){if("undefined"!=typeof t.getElementById&&E){var n,r,i,o=t.getElementById(e);if(o){if((n=o.getAttributeNode("id"))&&n.value===e)return[o];i=t.getElementsByName(e),r=0;while(o=i[r++])if((n=o.getAttributeNode("id"))&&n.value===e)return[o]}return[]}}),b.find.TAG=d.getElementsByTagName?function(e,t){return"undefined"!=typeof t.getElementsByTagName?t.getElementsByTagName(e):d.qsa?t.querySelectorAll(e):void 0}:function(e,t){var n,r=[],i=0,o=t.getElementsByTagName(e);if("*"===e){while(n=o[i++])1===n.nodeType&&r.push(n);return r}return o},b.find.CLASS=d.getElementsByClassName&&function(e,t){if("undefined"!=typeof t.getElementsByClassName&&E)return t.getElementsByClassName(e)},s=[],v=[],(d.qsa=K.test(C.querySelectorAll))&&(ce(function(e){a.appendChild(e).innerHTML="<a id='"+k+"'></a><select id='"+k+"-\r\\' msallowcapture=''><option selected=''></option></select>",e.querySelectorAll("[msallowcapture^='']").length&&v.push("[*^$]="+M+"*(?:''|\"\")"),e.querySelectorAll("[selected]").length||v.push("\\["+M+"*(?:value|"+R+")"),e.querySelectorAll("[id~="+k+"-]").length||v.push("~="),e.querySelectorAll(":checked").length||v.push(":checked"),e.querySelectorAll("a#"+k+"+*").length||v.push(".#.+[+~]")}),ce(function(e){e.innerHTML="<a href='' disabled='disabled'></a><select disabled='disabled'><option/></select>";var t=C.createElement("input");t.setAttribute("type","hidden"),e.appendChild(t).setAttribute("name","D"),e.querySelectorAll("[name=d]").length&&v.push("name"+M+"*[*^$|!~]?="),2!==e.querySelectorAll(":enabled").length&&v.push(":enabled",":disabled"),a.appendChild(e).disabled=!0,2!==e.querySelectorAll(":disabled").length&&v.push(":enabled",":disabled"),e.querySelectorAll("*,:x"),v.push(",.*:")})),(d.matchesSelector=K.test(c=a.matches||a.webkitMatchesSelector||a.mozMatchesSelector||a.oMatchesSelector||a.msMatchesSelector))&&ce(function(e){d.disconnectedMatch=c.call(e,"*"),c.call(e,"[s!='']:x"),s.push("!=",$)}),v=v.length&&new RegExp(v.join("|")),s=s.length&&new RegExp(s.join("|")),t=K.test(a.compareDocumentPosition),y=t||K.test(a.contains)?function(e,t){var n=9===e.nodeType?e.documentElement:e,r=t&&t.parentNode;return e===r||!(!r||1!==r.nodeType||!(n.contains?n.contains(r):e.compareDocumentPosition&&16&e.compareDocumentPosition(r)))}:function(e,t){if(t)while(t=t.parentNode)if(t===e)return!0;return!1},D=t?function(e,t){if(e===t)return l=!0,0;var n=!e.compareDocumentPosition-!t.compareDocumentPosition;return n||(1&(n=(e.ownerDocument||e)===(t.ownerDocument||t)?e.compareDocumentPosition(t):1)||!d.sortDetached&&t.compareDocumentPosition(e)===n?e===C||e.ownerDocument===m&&y(m,e)?-1:t===C||t.ownerDocument===m&&y(m,t)?1:u?P(u,e)-P(u,t):0:4&n?-1:1)}:function(e,t){if(e===t)return l=!0,0;var n,r=0,i=e.parentNode,o=t.parentNode,a=[e],s=[t];if(!i||!o)return e===C?-1:t===C?1:i?-1:o?1:u?P(u,e)-P(u,t):0;if(i===o)return pe(e,t);n=e;while(n=n.parentNode)a.unshift(n);n=t;while(n=n.parentNode)s.unshift(n);while(a[r]===s[r])r++;return r?pe(a[r],s[r]):a[r]===m?-1:s[r]===m?1:0}),C},se.matches=function(e,t){return se(e,null,null,t)},se.matchesSelector=function(e,t){if((e.ownerDocument||e)!==C&&T(e),d.matchesSelector&&E&&!A[t+" "]&&(!s||!s.test(t))&&(!v||!v.test(t)))try{var n=c.call(e,t);if(n||d.disconnectedMatch||e.document&&11!==e.document.nodeType)return n}catch(e){A(t,!0)}return 0<se(t,C,null,[e]).length},se.contains=function(e,t){return(e.ownerDocument||e)!==C&&T(e),y(e,t)},se.attr=function(e,t){(e.ownerDocument||e)!==C&&T(e);var n=b.attrHandle[t.toLowerCase()],r=n&&j.call(b.attrHandle,t.toLowerCase())?n(e,t,!E):void 0;return void 0!==r?r:d.attributes||!E?e.getAttribute(t):(r=e.getAttributeNode(t))&&r.specified?r.value:null},se.escape=function(e){return(e+"").replace(re,ie)},se.error=function(e){throw new Error("Syntax error, unrecognized expression: "+e)},se.uniqueSort=function(e){var t,n=[],r=0,i=0;if(l=!d.detectDuplicates,u=!d.sortStable&&e.slice(0),e.sort(D),l){while(t=e[i++])t===e[i]&&(r=n.push(i));while(r--)e.splice(n[r],1)}return u=null,e},o=se.getText=function(e){var t,n="",r=0,i=e.nodeType;if(i){if(1===i||9===i||11===i){if("string"==typeof e.textContent)return e.textContent;for(e=e.firstChild;e;e=e.nextSibling)n+=o(e)}else if(3===i||4===i)return e.nodeValue}else while(t=e[r++])n+=o(t);return n},(b=se.selectors={cacheLength:50,createPseudo:le,match:G,attrHandle:{},find:{},relative:{">":{dir:"parentNode",first:!0}," ":{dir:"parentNode"},"+":{dir:"previousSibling",first:!0},"~":{dir:"previousSibling"}},preFilter:{ATTR:function(e){return e[1]=e[1].replace(te,ne),e[3]=(e[3]||e[4]||e[5]||"").replace(te,ne),"~="===e[2]&&(e[3]=" "+e[3]+" "),e.slice(0,4)},CHILD:function(e){return e[1]=e[1].toLowerCase(),"nth"===e[1].slice(0,3)?(e[3]||se.error(e[0]),e[4]=+(e[4]?e[5]+(e[6]||1):2*("even"===e[3]||"odd"===e[3])),e[5]=+(e[7]+e[8]||"odd"===e[3])):e[3]&&se.error(e[0]),e},PSEUDO:function(e){var t,n=!e[6]&&e[2];return G.CHILD.test(e[0])?null:(e[3]?e[2]=e[4]||e[5]||"":n&&X.test(n)&&(t=h(n,!0))&&(t=n.indexOf(")",n.length-t)-n.length)&&(e[0]=e[0].slice(0,t),e[2]=n.slice(0,t)),e.slice(0,3))}},filter:{TAG:function(e){var t=e.replace(te,ne).toLowerCase();return"*"===e?function(){return!0}:function(e){return e.nodeName&&e.nodeName.toLowerCase()===t}},CLASS:function(e){var t=p[e+" "];return t||(t=new RegExp("(^|"+M+")"+e+"("+M+"|$)"))&&p(e,function(e){return t.test("string"==typeof e.className&&e.className||"undefined"!=typeof e.getAttribute&&e.getAttribute("class")||"")})},ATTR:function(n,r,i){return function(e){var t=se.attr(e,n);return null==t?"!="===r:!r||(t+="","="===r?t===i:"!="===r?t!==i:"^="===r?i&&0===t.indexOf(i):"*="===r?i&&-1<t.indexOf(i):"$="===r?i&&t.slice(-i.length)===i:"~="===r?-1<(" "+t.replace(F," ")+" ").indexOf(i):"|="===r&&(t===i||t.slice(0,i.length+1)===i+"-"))}},CHILD:function(h,e,t,g,v){var y="nth"!==h.slice(0,3),m="last"!==h.slice(-4),x="of-type"===e;return 1===g&&0===v?function(e){return!!e.parentNode}:function(e,t,n){var r,i,o,a,s,u,l=y!==m?"nextSibling":"previousSibling",c=e.parentNode,f=x&&e.nodeName.toLowerCase(),p=!n&&!x,d=!1;if(c){if(y){while(l){a=e;while(a=a[l])if(x?a.nodeName.toLowerCase()===f:1===a.nodeType)return!1;u=l="only"===h&&!u&&"nextSibling"}return!0}if(u=[m?c.firstChild:c.lastChild],m&&p){d=(s=(r=(i=(o=(a=c)[k]||(a[k]={}))[a.uniqueID]||(o[a.uniqueID]={}))[h]||[])[0]===S&&r[1])&&r[2],a=s&&c.childNodes[s];while(a=++s&&a&&a[l]||(d=s=0)||u.pop())if(1===a.nodeType&&++d&&a===e){i[h]=[S,s,d];break}}else if(p&&(d=s=(r=(i=(o=(a=e)[k]||(a[k]={}))[a.uniqueID]||(o[a.uniqueID]={}))[h]||[])[0]===S&&r[1]),!1===d)while(a=++s&&a&&a[l]||(d=s=0)||u.pop())if((x?a.nodeName.toLowerCase()===f:1===a.nodeType)&&++d&&(p&&((i=(o=a[k]||(a[k]={}))[a.uniqueID]||(o[a.uniqueID]={}))[h]=[S,d]),a===e))break;return(d-=v)===g||d%g==0&&0<=d/g}}},PSEUDO:function(e,o){var t,a=b.pseudos[e]||b.setFilters[e.toLowerCase()]||se.error("unsupported pseudo: "+e);return a[k]?a(o):1<a.length?(t=[e,e,"",o],b.setFilters.hasOwnProperty(e.toLowerCase())?le(function(e,t){var n,r=a(e,o),i=r.length;while(i--)e[n=P(e,r[i])]=!(t[n]=r[i])}):function(e){return a(e,0,t)}):a}},pseudos:{not:le(function(e){var r=[],i=[],s=f(e.replace(B,"$1"));return s[k]?le(function(e,t,n,r){var i,o=s(e,null,r,[]),a=e.length;while(a--)(i=o[a])&&(e[a]=!(t[a]=i))}):function(e,t,n){return r[0]=e,s(r,null,n,i),r[0]=null,!i.pop()}}),has:le(function(t){return function(e){return 0<se(t,e).length}}),contains:le(function(t){return t=t.replace(te,ne),function(e){return-1<(e.textContent||o(e)).indexOf(t)}}),lang:le(function(n){return V.test(n||"")||se.error("unsupported lang: "+n),n=n.replace(te,ne).toLowerCase(),function(e){var t;do{if(t=E?e.lang:e.getAttribute("xml:lang")||e.getAttribute("lang"))return(t=t.toLowerCase())===n||0===t.indexOf(n+"-")}while((e=e.parentNode)&&1===e.nodeType);return!1}}),target:function(e){var t=n.location&&n.location.hash;return t&&t.slice(1)===e.id},root:function(e){return e===a},focus:function(e){return e===C.activeElement&&(!C.hasFocus||C.hasFocus())&&!!(e.type||e.href||~e.tabIndex)},enabled:ge(!1),disabled:ge(!0),checked:function(e){var t=e.nodeName.toLowerCase();return"input"===t&&!!e.checked||"option"===t&&!!e.selected},selected:function(e){return e.parentNode&&e.parentNode.selectedIndex,!0===e.selected},empty:function(e){for(e=e.firstChild;e;e=e.nextSibling)if(e.nodeType<6)return!1;return!0},parent:function(e){return!b.pseudos.empty(e)},header:function(e){return J.test(e.nodeName)},input:function(e){return Q.test(e.nodeName)},button:function(e){var t=e.nodeName.toLowerCase();return"input"===t&&"button"===e.type||"button"===t},text:function(e){var t;return"input"===e.nodeName.toLowerCase()&&"text"===e.type&&(null==(t=e.getAttribute("type"))||"text"===t.toLowerCase())},first:ve(function(){return[0]}),last:ve(function(e,t){return[t-1]}),eq:ve(function(e,t,n){return[n<0?n+t:n]}),even:ve(function(e,t){for(var n=0;n<t;n+=2)e.push(n);return e}),odd:ve(function(e,t){for(var n=1;n<t;n+=2)e.push(n);return e}),lt:ve(function(e,t,n){for(var r=n<0?n+t:t<n?t:n;0<=--r;)e.push(r);return e}),gt:ve(function(e,t,n){for(var r=n<0?n+t:n;++r<t;)e.push(r);return e})}}).pseudos.nth=b.pseudos.eq,{radio:!0,checkbox:!0,file:!0,password:!0,image:!0})b.pseudos[e]=de(e);for(e in{submit:!0,reset:!0})b.pseudos[e]=he(e);function me(){}function xe(e){for(var t=0,n=e.length,r="";t<n;t++)r+=e[t].value;return r}function be(s,e,t){var u=e.dir,l=e.next,c=l||u,f=t&&"parentNode"===c,p=r++;return e.first?function(e,t,n){while(e=e[u])if(1===e.nodeType||f)return s(e,t,n);return!1}:function(e,t,n){var r,i,o,a=[S,p];if(n){while(e=e[u])if((1===e.nodeType||f)&&s(e,t,n))return!0}else while(e=e[u])if(1===e.nodeType||f)if(i=(o=e[k]||(e[k]={}))[e.uniqueID]||(o[e.uniqueID]={}),l&&l===e.nodeName.toLowerCase())e=e[u]||e;else{if((r=i[c])&&r[0]===S&&r[1]===p)return a[2]=r[2];if((i[c]=a)[2]=s(e,t,n))return!0}return!1}}function we(i){return 1<i.length?function(e,t,n){var r=i.length;while(r--)if(!i[r](e,t,n))return!1;return!0}:i[0]}function Te(e,t,n,r,i){for(var o,a=[],s=0,u=e.length,l=null!=t;s<u;s++)(o=e[s])&&(n&&!n(o,r,i)||(a.push(o),l&&t.push(s)));return a}function Ce(d,h,g,v,y,e){return v&&!v[k]&&(v=Ce(v)),y&&!y[k]&&(y=Ce(y,e)),le(function(e,t,n,r){var i,o,a,s=[],u=[],l=t.length,c=e||function(e,t,n){for(var r=0,i=t.length;r<i;r++)se(e,t[r],n);return n}(h||"*",n.nodeType?[n]:n,[]),f=!d||!e&&h?c:Te(c,s,d,n,r),p=g?y||(e?d:l||v)?[]:t:f;if(g&&g(f,p,n,r),v){i=Te(p,u),v(i,[],n,r),o=i.length;while(o--)(a=i[o])&&(p[u[o]]=!(f[u[o]]=a))}if(e){if(y||d){if(y){i=[],o=p.length;while(o--)(a=p[o])&&i.push(f[o]=a);y(null,p=[],i,r)}o=p.length;while(o--)(a=p[o])&&-1<(i=y?P(e,a):s[o])&&(e[i]=!(t[i]=a))}}else p=Te(p===t?p.splice(l,p.length):p),y?y(null,t,p,r):H.apply(t,p)})}function Ee(e){for(var i,t,n,r=e.length,o=b.relative[e[0].type],a=o||b.relative[" "],s=o?1:0,u=be(function(e){return e===i},a,!0),l=be(function(e){return-1<P(i,e)},a,!0),c=[function(e,t,n){var r=!o&&(n||t!==w)||((i=t).nodeType?u(e,t,n):l(e,t,n));return i=null,r}];s<r;s++)if(t=b.relative[e[s].type])c=[be(we(c),t)];else{if((t=b.filter[e[s].type].apply(null,e[s].matches))[k]){for(n=++s;n<r;n++)if(b.relative[e[n].type])break;return Ce(1<s&&we(c),1<s&&xe(e.slice(0,s-1).concat({value:" "===e[s-2].type?"*":""})).replace(B,"$1"),t,s<n&&Ee(e.slice(s,n)),n<r&&Ee(e=e.slice(n)),n<r&&xe(e))}c.push(t)}return we(c)}return me.prototype=b.filters=b.pseudos,b.setFilters=new me,h=se.tokenize=function(e,t){var n,r,i,o,a,s,u,l=x[e+" "];if(l)return t?0:l.slice(0);a=e,s=[],u=b.preFilter;while(a){for(o in n&&!(r=_.exec(a))||(r&&(a=a.slice(r[0].length)||a),s.push(i=[])),n=!1,(r=z.exec(a))&&(n=r.shift(),i.push({value:n,type:r[0].replace(B," ")}),a=a.slice(n.length)),b.filter)!(r=G[o].exec(a))||u[o]&&!(r=u[o](r))||(n=r.shift(),i.push({value:n,type:o,matches:r}),a=a.slice(n.length));if(!n)break}return t?a.length:a?se.error(e):x(e,s).slice(0)},f=se.compile=function(e,t){var n,v,y,m,x,r,i=[],o=[],a=N[e+" "];if(!a){t||(t=h(e)),n=t.length;while(n--)(a=Ee(t[n]))[k]?i.push(a):o.push(a);(a=N(e,(v=o,m=0<(y=i).length,x=0<v.length,r=function(e,t,n,r,i){var o,a,s,u=0,l="0",c=e&&[],f=[],p=w,d=e||x&&b.find.TAG("*",i),h=S+=null==p?1:Math.random()||.1,g=d.length;for(i&&(w=t===C||t||i);l!==g&&null!=(o=d[l]);l++){if(x&&o){a=0,t||o.ownerDocument===C||(T(o),n=!E);while(s=v[a++])if(s(o,t||C,n)){r.push(o);break}i&&(S=h)}m&&((o=!s&&o)&&u--,e&&c.push(o))}if(u+=l,m&&l!==u){a=0;while(s=y[a++])s(c,f,t,n);if(e){if(0<u)while(l--)c[l]||f[l]||(f[l]=q.call(r));f=Te(f)}H.apply(r,f),i&&!e&&0<f.length&&1<u+y.length&&se.uniqueSort(r)}return i&&(S=h,w=p),c},m?le(r):r))).selector=e}return a},g=se.select=function(e,t,n,r){var i,o,a,s,u,l="function"==typeof e&&e,c=!r&&h(e=l.selector||e);if(n=n||[],1===c.length){if(2<(o=c[0]=c[0].slice(0)).length&&"ID"===(a=o[0]).type&&9===t.nodeType&&E&&b.relative[o[1].type]){if(!(t=(b.find.ID(a.matches[0].replace(te,ne),t)||[])[0]))return n;l&&(t=t.parentNode),e=e.slice(o.shift().value.length)}i=G.needsContext.test(e)?0:o.length;while(i--){if(a=o[i],b.relative[s=a.type])break;if((u=b.find[s])&&(r=u(a.matches[0].replace(te,ne),ee.test(o[0].type)&&ye(t.parentNode)||t))){if(o.splice(i,1),!(e=r.length&&xe(o)))return H.apply(n,r),n;break}}}return(l||f(e,c))(r,t,!E,n,!t||ee.test(e)&&ye(t.parentNode)||t),n},d.sortStable=k.split("").sort(D).join("")===k,d.detectDuplicates=!!l,T(),d.sortDetached=ce(function(e){return 1&e.compareDocumentPosition(C.createElement("fieldset"))}),ce(function(e){return e.innerHTML="<a href='#'></a>","#"===e.firstChild.getAttribute("href")})||fe("type|href|height|width",function(e,t,n){if(!n)return e.getAttribute(t,"type"===t.toLowerCase()?1:2)}),d.attributes&&ce(function(e){return e.innerHTML="<input/>",e.firstChild.setAttribute("value",""),""===e.firstChild.getAttribute("value")})||fe("value",function(e,t,n){if(!n&&"input"===e.nodeName.toLowerCase())return e.defaultValue}),ce(function(e){return null==e.getAttribute("disabled")})||fe(R,function(e,t,n){var r;if(!n)return!0===e[t]?t.toLowerCase():(r=e.getAttributeNode(t))&&r.specified?r.value:null}),se}(C);k.find=h,k.expr=h.selectors,k.expr[":"]=k.expr.pseudos,k.uniqueSort=k.unique=h.uniqueSort,k.text=h.getText,k.isXMLDoc=h.isXML,k.contains=h.contains,k.escapeSelector=h.escape;var T=function(e,t,n){var r=[],i=void 0!==n;while((e=e[t])&&9!==e.nodeType)if(1===e.nodeType){if(i&&k(e).is(n))break;r.push(e)}return r},S=function(e,t){for(var n=[];e;e=e.nextSibling)1===e.nodeType&&e!==t&&n.push(e);return n},N=k.expr.match.needsContext;function A(e,t){return e.nodeName&&e.nodeName.toLowerCase()===t.toLowerCase()}var D=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i;function j(e,n,r){return m(n)?k.grep(e,function(e,t){return!!n.call(e,t,e)!==r}):n.nodeType?k.grep(e,function(e){return e===n!==r}):"string"!=typeof n?k.grep(e,function(e){return-1<i.call(n,e)!==r}):k.filter(n,e,r)}k.filter=function(e,t,n){var r=t[0];return n&&(e=":not("+e+")"),1===t.length&&1===r.nodeType?k.find.matchesSelector(r,e)?[r]:[]:k.find.matches(e,k.grep(t,function(e){return 1===e.nodeType}))},k.fn.extend({find:function(e){var t,n,r=this.length,i=this;if("string"!=typeof e)return this.pushStack(k(e).filter(function(){for(t=0;t<r;t++)if(k.contains(i[t],this))return!0}));for(n=this.pushStack([]),t=0;t<r;t++)k.find(e,i[t],n);return 1<r?k.uniqueSort(n):n},filter:function(e){return this.pushStack(j(this,e||[],!1))},not:function(e){return this.pushStack(j(this,e||[],!0))},is:function(e){return!!j(this,"string"==typeof e&&N.test(e)?k(e):e||[],!1).length}});var q,L=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;(k.fn.init=function(e,t,n){var r,i;if(!e)return this;if(n=n||q,"string"==typeof e){if(!(r="<"===e[0]&&">"===e[e.length-1]&&3<=e.length?[null,e,null]:L.exec(e))||!r[1]&&t)return!t||t.jquery?(t||n).find(e):this.constructor(t).find(e);if(r[1]){if(t=t instanceof k?t[0]:t,k.merge(this,k.parseHTML(r[1],t&&t.nodeType?t.ownerDocument||t:E,!0)),D.test(r[1])&&k.isPlainObject(t))for(r in t)m(this[r])?this[r](t[r]):this.attr(r,t[r]);return this}return(i=E.getElementById(r[2]))&&(this[0]=i,this.length=1),this}return e.nodeType?(this[0]=e,this.length=1,this):m(e)?void 0!==n.ready?n.ready(e):e(k):k.makeArray(e,this)}).prototype=k.fn,q=k(E);var H=/^(?:parents|prev(?:Until|All))/,O={children:!0,contents:!0,next:!0,prev:!0};function P(e,t){while((e=e[t])&&1!==e.nodeType);return e}k.fn.extend({has:function(e){var t=k(e,this),n=t.length;return this.filter(function(){for(var e=0;e<n;e++)if(k.contains(this,t[e]))return!0})},closest:function(e,t){var n,r=0,i=this.length,o=[],a="string"!=typeof e&&k(e);if(!N.test(e))for(;r<i;r++)for(n=this[r];n&&n!==t;n=n.parentNode)if(n.nodeType<11&&(a?-1<a.index(n):1===n.nodeType&&k.find.matchesSelector(n,e))){o.push(n);break}return this.pushStack(1<o.length?k.uniqueSort(o):o)},index:function(e){return e?"string"==typeof e?i.call(k(e),this[0]):i.call(this,e.jquery?e[0]:e):this[0]&&this[0].parentNode?this.first().prevAll().length:-1},add:function(e,t){return this.pushStack(k.uniqueSort(k.merge(this.get(),k(e,t))))},addBack:function(e){return this.add(null==e?this.prevObject:this.prevObject.filter(e))}}),k.each({parent:function(e){var t=e.parentNode;return t&&11!==t.nodeType?t:null},parents:function(e){return T(e,"parentNode")},parentsUntil:function(e,t,n){return T(e,"parentNode",n)},next:function(e){return P(e,"nextSibling")},prev:function(e){return P(e,"previousSibling")},nextAll:function(e){return T(e,"nextSibling")},prevAll:function(e){return T(e,"previousSibling")},nextUntil:function(e,t,n){return T(e,"nextSibling",n)},prevUntil:function(e,t,n){return T(e,"previousSibling",n)},siblings:function(e){return S((e.parentNode||{}).firstChild,e)},children:function(e){return S(e.firstChild)},contents:function(e){return"undefined"!=typeof e.contentDocument?e.contentDocument:(A(e,"template")&&(e=e.content||e),k.merge([],e.childNodes))}},function(r,i){k.fn[r]=function(e,t){var n=k.map(this,i,e);return"Until"!==r.slice(-5)&&(t=e),t&&"string"==typeof t&&(n=k.filter(t,n)),1<this.length&&(O[r]||k.uniqueSort(n),H.test(r)&&n.reverse()),this.pushStack(n)}});var R=/[^\x20\t\r\n\f]+/g;function M(e){return e}function I(e){throw e}function W(e,t,n,r){var i;try{e&&m(i=e.promise)?i.call(e).done(t).fail(n):e&&m(i=e.then)?i.call(e,t,n):t.apply(void 0,[e].slice(r))}catch(e){n.apply(void 0,[e])}}k.Callbacks=function(r){var e,n;r="string"==typeof r?(e=r,n={},k.each(e.match(R)||[],function(e,t){n[t]=!0}),n):k.extend({},r);var i,t,o,a,s=[],u=[],l=-1,c=function(){for(a=a||r.once,o=i=!0;u.length;l=-1){t=u.shift();while(++l<s.length)!1===s[l].apply(t[0],t[1])&&r.stopOnFalse&&(l=s.length,t=!1)}r.memory||(t=!1),i=!1,a&&(s=t?[]:"")},f={add:function(){return s&&(t&&!i&&(l=s.length-1,u.push(t)),function n(e){k.each(e,function(e,t){m(t)?r.unique&&f.has(t)||s.push(t):t&&t.length&&"string"!==w(t)&&n(t)})}(arguments),t&&!i&&c()),this},remove:function(){return k.each(arguments,function(e,t){var n;while(-1<(n=k.inArray(t,s,n)))s.splice(n,1),n<=l&&l--}),this},has:function(e){return e?-1<k.inArray(e,s):0<s.length},empty:function(){return s&&(s=[]),this},disable:function(){return a=u=[],s=t="",this},disabled:function(){return!s},lock:function(){return a=u=[],t||i||(s=t=""),this},locked:function(){return!!a},fireWith:function(e,t){return a||(t=[e,(t=t||[]).slice?t.slice():t],u.push(t),i||c()),this},fire:function(){return f.fireWith(this,arguments),this},fired:function(){return!!o}};return f},k.extend({Deferred:function(e){var o=[["notify","progress",k.Callbacks("memory"),k.Callbacks("memory"),2],["resolve","done",k.Callbacks("once memory"),k.Callbacks("once memory"),0,"resolved"],["reject","fail",k.Callbacks("once memory"),k.Callbacks("once memory"),1,"rejected"]],i="pending",a={state:function(){return i},always:function(){return s.done(arguments).fail(arguments),this},"catch":function(e){return a.then(null,e)},pipe:function(){var i=arguments;return k.Deferred(function(r){k.each(o,function(e,t){var n=m(i[t[4]])&&i[t[4]];s[t[1]](function(){var e=n&&n.apply(this,arguments);e&&m(e.promise)?e.promise().progress(r.notify).done(r.resolve).fail(r.reject):r[t[0]+"With"](this,n?[e]:arguments)})}),i=null}).promise()},then:function(t,n,r){var u=0;function l(i,o,a,s){return function(){var n=this,r=arguments,e=function(){var e,t;if(!(i<u)){if((e=a.apply(n,r))===o.promise())throw new TypeError("Thenable self-resolution");t=e&&("object"==typeof e||"function"==typeof e)&&e.then,m(t)?s?t.call(e,l(u,o,M,s),l(u,o,I,s)):(u++,t.call(e,l(u,o,M,s),l(u,o,I,s),l(u,o,M,o.notifyWith))):(a!==M&&(n=void 0,r=[e]),(s||o.resolveWith)(n,r))}},t=s?e:function(){try{e()}catch(e){k.Deferred.exceptionHook&&k.Deferred.exceptionHook(e,t.stackTrace),u<=i+1&&(a!==I&&(n=void 0,r=[e]),o.rejectWith(n,r))}};i?t():(k.Deferred.getStackHook&&(t.stackTrace=k.Deferred.getStackHook()),C.setTimeout(t))}}return k.Deferred(function(e){o[0][3].add(l(0,e,m(r)?r:M,e.notifyWith)),o[1][3].add(l(0,e,m(t)?t:M)),o[2][3].add(l(0,e,m(n)?n:I))}).promise()},promise:function(e){return null!=e?k.extend(e,a):a}},s={};return k.each(o,function(e,t){var n=t[2],r=t[5];a[t[1]]=n.add,r&&n.add(function(){i=r},o[3-e][2].disable,o[3-e][3].disable,o[0][2].lock,o[0][3].lock),n.add(t[3].fire),s[t[0]]=function(){return s[t[0]+"With"](this===s?void 0:this,arguments),this},s[t[0]+"With"]=n.fireWith}),a.promise(s),e&&e.call(s,s),s},when:function(e){var n=arguments.length,t=n,r=Array(t),i=s.call(arguments),o=k.Deferred(),a=function(t){return function(e){r[t]=this,i[t]=1<arguments.length?s.call(arguments):e,--n||o.resolveWith(r,i)}};if(n<=1&&(W(e,o.done(a(t)).resolve,o.reject,!n),"pending"===o.state()||m(i[t]&&i[t].then)))return o.then();while(t--)W(i[t],a(t),o.reject);return o.promise()}});var $=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;k.Deferred.exceptionHook=function(e,t){C.console&&C.console.warn&&e&&$.test(e.name)&&C.console.warn("jQuery.Deferred exception: "+e.message,e.stack,t)},k.readyException=function(e){C.setTimeout(function(){throw e})};var F=k.Deferred();function B(){E.removeEventListener("DOMContentLoaded",B),C.removeEventListener("load",B),k.ready()}k.fn.ready=function(e){return F.then(e)["catch"](function(e){k.readyException(e)}),this},k.extend({isReady:!1,readyWait:1,ready:function(e){(!0===e?--k.readyWait:k.isReady)||(k.isReady=!0)!==e&&0<--k.readyWait||F.resolveWith(E,[k])}}),k.ready.then=F.then,"complete"===E.readyState||"loading"!==E.readyState&&!E.documentElement.doScroll?C.setTimeout(k.ready):(E.addEventListener("DOMContentLoaded",B),C.addEventListener("load",B));var _=function(e,t,n,r,i,o,a){var s=0,u=e.length,l=null==n;if("object"===w(n))for(s in i=!0,n)_(e,t,s,n[s],!0,o,a);else if(void 0!==r&&(i=!0,m(r)||(a=!0),l&&(a?(t.call(e,r),t=null):(l=t,t=function(e,t,n){return l.call(k(e),n)})),t))for(;s<u;s++)t(e[s],n,a?r:r.call(e[s],s,t(e[s],n)));return i?e:l?t.call(e):u?t(e[0],n):o},z=/^-ms-/,U=/-([a-z])/g;function X(e,t){return t.toUpperCase()}function V(e){return e.replace(z,"ms-").replace(U,X)}var G=function(e){return 1===e.nodeType||9===e.nodeType||!+e.nodeType};function Y(){this.expando=k.expando+Y.uid++}Y.uid=1,Y.prototype={cache:function(e){var t=e[this.expando];return t||(t={},G(e)&&(e.nodeType?e[this.expando]=t:Object.defineProperty(e,this.expando,{value:t,configurable:!0}))),t},set:function(e,t,n){var r,i=this.cache(e);if("string"==typeof t)i[V(t)]=n;else for(r in t)i[V(r)]=t[r];return i},get:function(e,t){return void 0===t?this.cache(e):e[this.expando]&&e[this.expando][V(t)]},access:function(e,t,n){return void 0===t||t&&"string"==typeof t&&void 0===n?this.get(e,t):(this.set(e,t,n),void 0!==n?n:t)},remove:function(e,t){var n,r=e[this.expando];if(void 0!==r){if(void 0!==t){n=(t=Array.isArray(t)?t.map(V):(t=V(t))in r?[t]:t.match(R)||[]).length;while(n--)delete r[t[n]]}(void 0===t||k.isEmptyObject(r))&&(e.nodeType?e[this.expando]=void 0:delete e[this.expando])}},hasData:function(e){var t=e[this.expando];return void 0!==t&&!k.isEmptyObject(t)}};var Q=new Y,J=new Y,K=/^(?:\{[\w\W]*\}|\[[\w\W]*\])$/,Z=/[A-Z]/g;function ee(e,t,n){var r,i;if(void 0===n&&1===e.nodeType)if(r="data-"+t.replace(Z,"-$&").toLowerCase(),"string"==typeof(n=e.getAttribute(r))){try{n="true"===(i=n)||"false"!==i&&("null"===i?null:i===+i+""?+i:K.test(i)?JSON.parse(i):i)}catch(e){}J.set(e,t,n)}else n=void 0;return n}k.extend({hasData:function(e){return J.hasData(e)||Q.hasData(e)},data:function(e,t,n){return J.access(e,t,n)},removeData:function(e,t){J.remove(e,t)},_data:function(e,t,n){return Q.access(e,t,n)},_removeData:function(e,t){Q.remove(e,t)}}),k.fn.extend({data:function(n,e){var t,r,i,o=this[0],a=o&&o.attributes;if(void 0===n){if(this.length&&(i=J.get(o),1===o.nodeType&&!Q.get(o,"hasDataAttrs"))){t=a.length;while(t--)a[t]&&0===(r=a[t].name).indexOf("data-")&&(r=V(r.slice(5)),ee(o,r,i[r]));Q.set(o,"hasDataAttrs",!0)}return i}return"object"==typeof n?this.each(function(){J.set(this,n)}):_(this,function(e){var t;if(o&&void 0===e)return void 0!==(t=J.get(o,n))?t:void 0!==(t=ee(o,n))?t:void 0;this.each(function(){J.set(this,n,e)})},null,e,1<arguments.length,null,!0)},removeData:function(e){return this.each(function(){J.remove(this,e)})}}),k.extend({queue:function(e,t,n){var r;if(e)return t=(t||"fx")+"queue",r=Q.get(e,t),n&&(!r||Array.isArray(n)?r=Q.access(e,t,k.makeArray(n)):r.push(n)),r||[]},dequeue:function(e,t){t=t||"fx";var n=k.queue(e,t),r=n.length,i=n.shift(),o=k._queueHooks(e,t);"inprogress"===i&&(i=n.shift(),r--),i&&("fx"===t&&n.unshift("inprogress"),delete o.stop,i.call(e,function(){k.dequeue(e,t)},o)),!r&&o&&o.empty.fire()},_queueHooks:function(e,t){var n=t+"queueHooks";return Q.get(e,n)||Q.access(e,n,{empty:k.Callbacks("once memory").add(function(){Q.remove(e,[t+"queue",n])})})}}),k.fn.extend({queue:function(t,n){var e=2;return"string"!=typeof t&&(n=t,t="fx",e--),arguments.length<e?k.queue(this[0],t):void 0===n?this:this.each(function(){var e=k.queue(this,t,n);k._queueHooks(this,t),"fx"===t&&"inprogress"!==e[0]&&k.dequeue(this,t)})},dequeue:function(e){return this.each(function(){k.dequeue(this,e)})},clearQueue:function(e){return this.queue(e||"fx",[])},promise:function(e,t){var n,r=1,i=k.Deferred(),o=this,a=this.length,s=function(){--r||i.resolveWith(o,[o])};"string"!=typeof e&&(t=e,e=void 0),e=e||"fx";while(a--)(n=Q.get(o[a],e+"queueHooks"))&&n.empty&&(r++,n.empty.add(s));return s(),i.promise(t)}});var te=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/.source,ne=new RegExp("^(?:([+-])=|)("+te+")([a-z%]*)$","i"),re=["Top","Right","Bottom","Left"],ie=E.documentElement,oe=function(e){return k.contains(e.ownerDocument,e)},ae={composed:!0};ie.getRootNode&&(oe=function(e){return k.contains(e.ownerDocument,e)||e.getRootNode(ae)===e.ownerDocument});var se=function(e,t){return"none"===(e=t||e).style.display||""===e.style.display&&oe(e)&&"none"===k.css(e,"display")},ue=function(e,t,n,r){var i,o,a={};for(o in t)a[o]=e.style[o],e.style[o]=t[o];for(o in i=n.apply(e,r||[]),t)e.style[o]=a[o];return i};function le(e,t,n,r){var i,o,a=20,s=r?function(){return r.cur()}:function(){return k.css(e,t,"")},u=s(),l=n&&n[3]||(k.cssNumber[t]?"":"px"),c=e.nodeType&&(k.cssNumber[t]||"px"!==l&&+u)&&ne.exec(k.css(e,t));if(c&&c[3]!==l){u/=2,l=l||c[3],c=+u||1;while(a--)k.style(e,t,c+l),(1-o)*(1-(o=s()/u||.5))<=0&&(a=0),c/=o;c*=2,k.style(e,t,c+l),n=n||[]}return n&&(c=+c||+u||0,i=n[1]?c+(n[1]+1)*n[2]:+n[2],r&&(r.unit=l,r.start=c,r.end=i)),i}var ce={};function fe(e,t){for(var n,r,i,o,a,s,u,l=[],c=0,f=e.length;c<f;c++)(r=e[c]).style&&(n=r.style.display,t?("none"===n&&(l[c]=Q.get(r,"display")||null,l[c]||(r.style.display="")),""===r.style.display&&se(r)&&(l[c]=(u=a=o=void 0,a=(i=r).ownerDocument,s=i.nodeName,(u=ce[s])||(o=a.body.appendChild(a.createElement(s)),u=k.css(o,"display"),o.parentNode.removeChild(o),"none"===u&&(u="block"),ce[s]=u)))):"none"!==n&&(l[c]="none",Q.set(r,"display",n)));for(c=0;c<f;c++)null!=l[c]&&(e[c].style.display=l[c]);return e}k.fn.extend({show:function(){return fe(this,!0)},hide:function(){return fe(this)},toggle:function(e){return"boolean"==typeof e?e?this.show():this.hide():this.each(function(){se(this)?k(this).show():k(this).hide()})}});var pe=/^(?:checkbox|radio)$/i,de=/<([a-z][^\/\0>\x20\t\r\n\f]*)/i,he=/^$|^module$|\/(?:java|ecma)script/i,ge={option:[1,"<select multiple='multiple'>","</select>"],thead:[1,"<table>","</table>"],col:[2,"<table><colgroup>","</colgroup></table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],_default:[0,"",""]};function ve(e,t){var n;return n="undefined"!=typeof e.getElementsByTagName?e.getElementsByTagName(t||"*"):"undefined"!=typeof e.querySelectorAll?e.querySelectorAll(t||"*"):[],void 0===t||t&&A(e,t)?k.merge([e],n):n}function ye(e,t){for(var n=0,r=e.length;n<r;n++)Q.set(e[n],"globalEval",!t||Q.get(t[n],"globalEval"))}ge.optgroup=ge.option,ge.tbody=ge.tfoot=ge.colgroup=ge.caption=ge.thead,ge.th=ge.td;var me,xe,be=/<|&#?\w+;/;function we(e,t,n,r,i){for(var o,a,s,u,l,c,f=t.createDocumentFragment(),p=[],d=0,h=e.length;d<h;d++)if((o=e[d])||0===o)if("object"===w(o))k.merge(p,o.nodeType?[o]:o);else if(be.test(o)){a=a||f.appendChild(t.createElement("div")),s=(de.exec(o)||["",""])[1].toLowerCase(),u=ge[s]||ge._default,a.innerHTML=u[1]+k.htmlPrefilter(o)+u[2],c=u[0];while(c--)a=a.lastChild;k.merge(p,a.childNodes),(a=f.firstChild).textContent=""}else p.push(t.createTextNode(o));f.textContent="",d=0;while(o=p[d++])if(r&&-1<k.inArray(o,r))i&&i.push(o);else if(l=oe(o),a=ve(f.appendChild(o),"script"),l&&ye(a),n){c=0;while(o=a[c++])he.test(o.type||"")&&n.push(o)}return f}me=E.createDocumentFragment().appendChild(E.createElement("div")),(xe=E.createElement("input")).setAttribute("type","radio"),xe.setAttribute("checked","checked"),xe.setAttribute("name","t"),me.appendChild(xe),y.checkClone=me.cloneNode(!0).cloneNode(!0).lastChild.checked,me.innerHTML="<textarea>x</textarea>",y.noCloneChecked=!!me.cloneNode(!0).lastChild.defaultValue;var Te=/^key/,Ce=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,Ee=/^([^.]*)(?:\.(.+)|)/;function ke(){return!0}function Se(){return!1}function Ne(e,t){return e===function(){try{return E.activeElement}catch(e){}}()==("focus"===t)}function Ae(e,t,n,r,i,o){var a,s;if("object"==typeof t){for(s in"string"!=typeof n&&(r=r||n,n=void 0),t)Ae(e,s,n,r,t[s],o);return e}if(null==r&&null==i?(i=n,r=n=void 0):null==i&&("string"==typeof n?(i=r,r=void 0):(i=r,r=n,n=void 0)),!1===i)i=Se;else if(!i)return e;return 1===o&&(a=i,(i=function(e){return k().off(e),a.apply(this,arguments)}).guid=a.guid||(a.guid=k.guid++)),e.each(function(){k.event.add(this,t,i,r,n)})}function De(e,i,o){o?(Q.set(e,i,!1),k.event.add(e,i,{namespace:!1,handler:function(e){var t,n,r=Q.get(this,i);if(1&e.isTrigger&&this[i]){if(r.length)(k.event.special[i]||{}).delegateType&&e.stopPropagation();else if(r=s.call(arguments),Q.set(this,i,r),t=o(this,i),this[i](),r!==(n=Q.get(this,i))||t?Q.set(this,i,!1):n={},r!==n)return e.stopImmediatePropagation(),e.preventDefault(),n.value}else r.length&&(Q.set(this,i,{value:k.event.trigger(k.extend(r[0],k.Event.prototype),r.slice(1),this)}),e.stopImmediatePropagation())}})):void 0===Q.get(e,i)&&k.event.add(e,i,ke)}k.event={global:{},add:function(t,e,n,r,i){var o,a,s,u,l,c,f,p,d,h,g,v=Q.get(t);if(v){n.handler&&(n=(o=n).handler,i=o.selector),i&&k.find.matchesSelector(ie,i),n.guid||(n.guid=k.guid++),(u=v.events)||(u=v.events={}),(a=v.handle)||(a=v.handle=function(e){return"undefined"!=typeof k&&k.event.triggered!==e.type?k.event.dispatch.apply(t,arguments):void 0}),l=(e=(e||"").match(R)||[""]).length;while(l--)d=g=(s=Ee.exec(e[l])||[])[1],h=(s[2]||"").split(".").sort(),d&&(f=k.event.special[d]||{},d=(i?f.delegateType:f.bindType)||d,f=k.event.special[d]||{},c=k.extend({type:d,origType:g,data:r,handler:n,guid:n.guid,selector:i,needsContext:i&&k.expr.match.needsContext.test(i),namespace:h.join(".")},o),(p=u[d])||((p=u[d]=[]).delegateCount=0,f.setup&&!1!==f.setup.call(t,r,h,a)||t.addEventListener&&t.addEventListener(d,a)),f.add&&(f.add.call(t,c),c.handler.guid||(c.handler.guid=n.guid)),i?p.splice(p.delegateCount++,0,c):p.push(c),k.event.global[d]=!0)}},remove:function(e,t,n,r,i){var o,a,s,u,l,c,f,p,d,h,g,v=Q.hasData(e)&&Q.get(e);if(v&&(u=v.events)){l=(t=(t||"").match(R)||[""]).length;while(l--)if(d=g=(s=Ee.exec(t[l])||[])[1],h=(s[2]||"").split(".").sort(),d){f=k.event.special[d]||{},p=u[d=(r?f.delegateType:f.bindType)||d]||[],s=s[2]&&new RegExp("(^|\\.)"+h.join("\\.(?:.*\\.|)")+"(\\.|$)"),a=o=p.length;while(o--)c=p[o],!i&&g!==c.origType||n&&n.guid!==c.guid||s&&!s.test(c.namespace)||r&&r!==c.selector&&("**"!==r||!c.selector)||(p.splice(o,1),c.selector&&p.delegateCount--,f.remove&&f.remove.call(e,c));a&&!p.length&&(f.teardown&&!1!==f.teardown.call(e,h,v.handle)||k.removeEvent(e,d,v.handle),delete u[d])}else for(d in u)k.event.remove(e,d+t[l],n,r,!0);k.isEmptyObject(u)&&Q.remove(e,"handle events")}},dispatch:function(e){var t,n,r,i,o,a,s=k.event.fix(e),u=new Array(arguments.length),l=(Q.get(this,"events")||{})[s.type]||[],c=k.event.special[s.type]||{};for(u[0]=s,t=1;t<arguments.length;t++)u[t]=arguments[t];if(s.delegateTarget=this,!c.preDispatch||!1!==c.preDispatch.call(this,s)){a=k.event.handlers.call(this,s,l),t=0;while((i=a[t++])&&!s.isPropagationStopped()){s.currentTarget=i.elem,n=0;while((o=i.handlers[n++])&&!s.isImmediatePropagationStopped())s.rnamespace&&!1!==o.namespace&&!s.rnamespace.test(o.namespace)||(s.handleObj=o,s.data=o.data,void 0!==(r=((k.event.special[o.origType]||{}).handle||o.handler).apply(i.elem,u))&&!1===(s.result=r)&&(s.preventDefault(),s.stopPropagation()))}return c.postDispatch&&c.postDispatch.call(this,s),s.result}},handlers:function(e,t){var n,r,i,o,a,s=[],u=t.delegateCount,l=e.target;if(u&&l.nodeType&&!("click"===e.type&&1<=e.button))for(;l!==this;l=l.parentNode||this)if(1===l.nodeType&&("click"!==e.type||!0!==l.disabled)){for(o=[],a={},n=0;n<u;n++)void 0===a[i=(r=t[n]).selector+" "]&&(a[i]=r.needsContext?-1<k(i,this).index(l):k.find(i,this,null,[l]).length),a[i]&&o.push(r);o.length&&s.push({elem:l,handlers:o})}return l=this,u<t.length&&s.push({elem:l,handlers:t.slice(u)}),s},addProp:function(t,e){Object.defineProperty(k.Event.prototype,t,{enumerable:!0,configurable:!0,get:m(e)?function(){if(this.originalEvent)return e(this.originalEvent)}:function(){if(this.originalEvent)return this.originalEvent[t]},set:function(e){Object.defineProperty(this,t,{enumerable:!0,configurable:!0,writable:!0,value:e})}})},fix:function(e){return e[k.expando]?e:new k.Event(e)},special:{load:{noBubble:!0},click:{setup:function(e){var t=this||e;return pe.test(t.type)&&t.click&&A(t,"input")&&De(t,"click",ke),!1},trigger:function(e){var t=this||e;return pe.test(t.type)&&t.click&&A(t,"input")&&De(t,"click"),!0},_default:function(e){var t=e.target;return pe.test(t.type)&&t.click&&A(t,"input")&&Q.get(t,"click")||A(t,"a")}},beforeunload:{postDispatch:function(e){void 0!==e.result&&e.originalEvent&&(e.originalEvent.returnValue=e.result)}}}},k.removeEvent=function(e,t,n){e.removeEventListener&&e.removeEventListener(t,n)},k.Event=function(e,t){if(!(this instanceof k.Event))return new k.Event(e,t);e&&e.type?(this.originalEvent=e,this.type=e.type,this.isDefaultPrevented=e.defaultPrevented||void 0===e.defaultPrevented&&!1===e.returnValue?ke:Se,this.target=e.target&&3===e.target.nodeType?e.target.parentNode:e.target,this.currentTarget=e.currentTarget,this.relatedTarget=e.relatedTarget):this.type=e,t&&k.extend(this,t),this.timeStamp=e&&e.timeStamp||Date.now(),this[k.expando]=!0},k.Event.prototype={constructor:k.Event,isDefaultPrevented:Se,isPropagationStopped:Se,isImmediatePropagationStopped:Se,isSimulated:!1,preventDefault:function(){var e=this.originalEvent;this.isDefaultPrevented=ke,e&&!this.isSimulated&&e.preventDefault()},stopPropagation:function(){var e=this.originalEvent;this.isPropagationStopped=ke,e&&!this.isSimulated&&e.stopPropagation()},stopImmediatePropagation:function(){var e=this.originalEvent;this.isImmediatePropagationStopped=ke,e&&!this.isSimulated&&e.stopImmediatePropagation(),this.stopPropagation()}},k.each({altKey:!0,bubbles:!0,cancelable:!0,changedTouches:!0,ctrlKey:!0,detail:!0,eventPhase:!0,metaKey:!0,pageX:!0,pageY:!0,shiftKey:!0,view:!0,"char":!0,code:!0,charCode:!0,key:!0,keyCode:!0,button:!0,buttons:!0,clientX:!0,clientY:!0,offsetX:!0,offsetY:!0,pointerId:!0,pointerType:!0,screenX:!0,screenY:!0,targetTouches:!0,toElement:!0,touches:!0,which:function(e){var t=e.button;return null==e.which&&Te.test(e.type)?null!=e.charCode?e.charCode:e.keyCode:!e.which&&void 0!==t&&Ce.test(e.type)?1&t?1:2&t?3:4&t?2:0:e.which}},k.event.addProp),k.each({focus:"focusin",blur:"focusout"},function(e,t){k.event.special[e]={setup:function(){return De(this,e,Ne),!1},trigger:function(){return De(this,e),!0},delegateType:t}}),k.each({mouseenter:"mouseover",mouseleave:"mouseout",pointerenter:"pointerover",pointerleave:"pointerout"},function(e,i){k.event.special[e]={delegateType:i,bindType:i,handle:function(e){var t,n=e.relatedTarget,r=e.handleObj;return n&&(n===this||k.contains(this,n))||(e.type=r.origType,t=r.handler.apply(this,arguments),e.type=i),t}}}),k.fn.extend({on:function(e,t,n,r){return Ae(this,e,t,n,r)},one:function(e,t,n,r){return Ae(this,e,t,n,r,1)},off:function(e,t,n){var r,i;if(e&&e.preventDefault&&e.handleObj)return r=e.handleObj,k(e.delegateTarget).off(r.namespace?r.origType+"."+r.namespace:r.origType,r.selector,r.handler),this;if("object"==typeof e){for(i in e)this.off(i,t,e[i]);return this}return!1!==t&&"function"!=typeof t||(n=t,t=void 0),!1===n&&(n=Se),this.each(function(){k.event.remove(this,e,n,t)})}});var je=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,qe=/<script|<style|<link/i,Le=/checked\s*(?:[^=]|=\s*.checked.)/i,He=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;function Oe(e,t){return A(e,"table")&&A(11!==t.nodeType?t:t.firstChild,"tr")&&k(e).children("tbody")[0]||e}function Pe(e){return e.type=(null!==e.getAttribute("type"))+"/"+e.type,e}function Re(e){return"true/"===(e.type||"").slice(0,5)?e.type=e.type.slice(5):e.removeAttribute("type"),e}function Me(e,t){var n,r,i,o,a,s,u,l;if(1===t.nodeType){if(Q.hasData(e)&&(o=Q.access(e),a=Q.set(t,o),l=o.events))for(i in delete a.handle,a.events={},l)for(n=0,r=l[i].length;n<r;n++)k.event.add(t,i,l[i][n]);J.hasData(e)&&(s=J.access(e),u=k.extend({},s),J.set(t,u))}}function Ie(n,r,i,o){r=g.apply([],r);var e,t,a,s,u,l,c=0,f=n.length,p=f-1,d=r[0],h=m(d);if(h||1<f&&"string"==typeof d&&!y.checkClone&&Le.test(d))return n.each(function(e){var t=n.eq(e);h&&(r[0]=d.call(this,e,t.html())),Ie(t,r,i,o)});if(f&&(t=(e=we(r,n[0].ownerDocument,!1,n,o)).firstChild,1===e.childNodes.length&&(e=t),t||o)){for(s=(a=k.map(ve(e,"script"),Pe)).length;c<f;c++)u=e,c!==p&&(u=k.clone(u,!0,!0),s&&k.merge(a,ve(u,"script"))),i.call(n[c],u,c);if(s)for(l=a[a.length-1].ownerDocument,k.map(a,Re),c=0;c<s;c++)u=a[c],he.test(u.type||"")&&!Q.access(u,"globalEval")&&k.contains(l,u)&&(u.src&&"module"!==(u.type||"").toLowerCase()?k._evalUrl&&!u.noModule&&k._evalUrl(u.src,{nonce:u.nonce||u.getAttribute("nonce")}):b(u.textContent.replace(He,""),u,l))}return n}function We(e,t,n){for(var r,i=t?k.filter(t,e):e,o=0;null!=(r=i[o]);o++)n||1!==r.nodeType||k.cleanData(ve(r)),r.parentNode&&(n&&oe(r)&&ye(ve(r,"script")),r.parentNode.removeChild(r));return e}k.extend({htmlPrefilter:function(e){return e.replace(je,"<$1></$2>")},clone:function(e,t,n){var r,i,o,a,s,u,l,c=e.cloneNode(!0),f=oe(e);if(!(y.noCloneChecked||1!==e.nodeType&&11!==e.nodeType||k.isXMLDoc(e)))for(a=ve(c),r=0,i=(o=ve(e)).length;r<i;r++)s=o[r],u=a[r],void 0,"input"===(l=u.nodeName.toLowerCase())&&pe.test(s.type)?u.checked=s.checked:"input"!==l&&"textarea"!==l||(u.defaultValue=s.defaultValue);if(t)if(n)for(o=o||ve(e),a=a||ve(c),r=0,i=o.length;r<i;r++)Me(o[r],a[r]);else Me(e,c);return 0<(a=ve(c,"script")).length&&ye(a,!f&&ve(e,"script")),c},cleanData:function(e){for(var t,n,r,i=k.event.special,o=0;void 0!==(n=e[o]);o++)if(G(n)){if(t=n[Q.expando]){if(t.events)for(r in t.events)i[r]?k.event.remove(n,r):k.removeEvent(n,r,t.handle);n[Q.expando]=void 0}n[J.expando]&&(n[J.expando]=void 0)}}}),k.fn.extend({detach:function(e){return We(this,e,!0)},remove:function(e){return We(this,e)},text:function(e){return _(this,function(e){return void 0===e?k.text(this):this.empty().each(function(){1!==this.nodeType&&11!==this.nodeType&&9!==this.nodeType||(this.textContent=e)})},null,e,arguments.length)},append:function(){return Ie(this,arguments,function(e){1!==this.nodeType&&11!==this.nodeType&&9!==this.nodeType||Oe(this,e).appendChild(e)})},prepend:function(){return Ie(this,arguments,function(e){if(1===this.nodeType||11===this.nodeType||9===this.nodeType){var t=Oe(this,e);t.insertBefore(e,t.firstChild)}})},before:function(){return Ie(this,arguments,function(e){this.parentNode&&this.parentNode.insertBefore(e,this)})},after:function(){return Ie(this,arguments,function(e){this.parentNode&&this.parentNode.insertBefore(e,this.nextSibling)})},empty:function(){for(var e,t=0;null!=(e=this[t]);t++)1===e.nodeType&&(k.cleanData(ve(e,!1)),e.textContent="");return this},clone:function(e,t){return e=null!=e&&e,t=null==t?e:t,this.map(function(){return k.clone(this,e,t)})},html:function(e){return _(this,function(e){var t=this[0]||{},n=0,r=this.length;if(void 0===e&&1===t.nodeType)return t.innerHTML;if("string"==typeof e&&!qe.test(e)&&!ge[(de.exec(e)||["",""])[1].toLowerCase()]){e=k.htmlPrefilter(e);try{for(;n<r;n++)1===(t=this[n]||{}).nodeType&&(k.cleanData(ve(t,!1)),t.innerHTML=e);t=0}catch(e){}}t&&this.empty().append(e)},null,e,arguments.length)},replaceWith:function(){var n=[];return Ie(this,arguments,function(e){var t=this.parentNode;k.inArray(this,n)<0&&(k.cleanData(ve(this)),t&&t.replaceChild(e,this))},n)}}),k.each({appendTo:"append",prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"},function(e,a){k.fn[e]=function(e){for(var t,n=[],r=k(e),i=r.length-1,o=0;o<=i;o++)t=o===i?this:this.clone(!0),k(r[o])[a](t),u.apply(n,t.get());return this.pushStack(n)}});var $e=new RegExp("^("+te+")(?!px)[a-z%]+$","i"),Fe=function(e){var t=e.ownerDocument.defaultView;return t&&t.opener||(t=C),t.getComputedStyle(e)},Be=new RegExp(re.join("|"),"i");function _e(e,t,n){var r,i,o,a,s=e.style;return(n=n||Fe(e))&&(""!==(a=n.getPropertyValue(t)||n[t])||oe(e)||(a=k.style(e,t)),!y.pixelBoxStyles()&&$e.test(a)&&Be.test(t)&&(r=s.width,i=s.minWidth,o=s.maxWidth,s.minWidth=s.maxWidth=s.width=a,a=n.width,s.width=r,s.minWidth=i,s.maxWidth=o)),void 0!==a?a+"":a}function ze(e,t){return{get:function(){if(!e())return(this.get=t).apply(this,arguments);delete this.get}}}!function(){function e(){if(u){s.style.cssText="position:absolute;left:-11111px;width:60px;margin-top:1px;padding:0;border:0",u.style.cssText="position:relative;display:block;box-sizing:border-box;overflow:scroll;margin:auto;border:1px;padding:1px;width:60%;top:1%",ie.appendChild(s).appendChild(u);var e=C.getComputedStyle(u);n="1%"!==e.top,a=12===t(e.marginLeft),u.style.right="60%",o=36===t(e.right),r=36===t(e.width),u.style.position="absolute",i=12===t(u.offsetWidth/3),ie.removeChild(s),u=null}}function t(e){return Math.round(parseFloat(e))}var n,r,i,o,a,s=E.createElement("div"),u=E.createElement("div");u.style&&(u.style.backgroundClip="content-box",u.cloneNode(!0).style.backgroundClip="",y.clearCloneStyle="content-box"===u.style.backgroundClip,k.extend(y,{boxSizingReliable:function(){return e(),r},pixelBoxStyles:function(){return e(),o},pixelPosition:function(){return e(),n},reliableMarginLeft:function(){return e(),a},scrollboxSize:function(){return e(),i}}))}();var Ue=["Webkit","Moz","ms"],Xe=E.createElement("div").style,Ve={};function Ge(e){var t=k.cssProps[e]||Ve[e];return t||(e in Xe?e:Ve[e]=function(e){var t=e[0].toUpperCase()+e.slice(1),n=Ue.length;while(n--)if((e=Ue[n]+t)in Xe)return e}(e)||e)}var Ye=/^(none|table(?!-c[ea]).+)/,Qe=/^--/,Je={position:"absolute",visibility:"hidden",display:"block"},Ke={letterSpacing:"0",fontWeight:"400"};function Ze(e,t,n){var r=ne.exec(t);return r?Math.max(0,r[2]-(n||0))+(r[3]||"px"):t}function et(e,t,n,r,i,o){var a="width"===t?1:0,s=0,u=0;if(n===(r?"border":"content"))return 0;for(;a<4;a+=2)"margin"===n&&(u+=k.css(e,n+re[a],!0,i)),r?("content"===n&&(u-=k.css(e,"padding"+re[a],!0,i)),"margin"!==n&&(u-=k.css(e,"border"+re[a]+"Width",!0,i))):(u+=k.css(e,"padding"+re[a],!0,i),"padding"!==n?u+=k.css(e,"border"+re[a]+"Width",!0,i):s+=k.css(e,"border"+re[a]+"Width",!0,i));return!r&&0<=o&&(u+=Math.max(0,Math.ceil(e["offset"+t[0].toUpperCase()+t.slice(1)]-o-u-s-.5))||0),u}function tt(e,t,n){var r=Fe(e),i=(!y.boxSizingReliable()||n)&&"border-box"===k.css(e,"boxSizing",!1,r),o=i,a=_e(e,t,r),s="offset"+t[0].toUpperCase()+t.slice(1);if($e.test(a)){if(!n)return a;a="auto"}return(!y.boxSizingReliable()&&i||"auto"===a||!parseFloat(a)&&"inline"===k.css(e,"display",!1,r))&&e.getClientRects().length&&(i="border-box"===k.css(e,"boxSizing",!1,r),(o=s in e)&&(a=e[s])),(a=parseFloat(a)||0)+et(e,t,n||(i?"border":"content"),o,r,a)+"px"}function nt(e,t,n,r,i){return new nt.prototype.init(e,t,n,r,i)}k.extend({cssHooks:{opacity:{get:function(e,t){if(t){var n=_e(e,"opacity");return""===n?"1":n}}}},cssNumber:{animationIterationCount:!0,columnCount:!0,fillOpacity:!0,flexGrow:!0,flexShrink:!0,fontWeight:!0,gridArea:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnStart:!0,gridRow:!0,gridRowEnd:!0,gridRowStart:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0},cssProps:{},style:function(e,t,n,r){if(e&&3!==e.nodeType&&8!==e.nodeType&&e.style){var i,o,a,s=V(t),u=Qe.test(t),l=e.style;if(u||(t=Ge(s)),a=k.cssHooks[t]||k.cssHooks[s],void 0===n)return a&&"get"in a&&void 0!==(i=a.get(e,!1,r))?i:l[t];"string"===(o=typeof n)&&(i=ne.exec(n))&&i[1]&&(n=le(e,t,i),o="number"),null!=n&&n==n&&("number"!==o||u||(n+=i&&i[3]||(k.cssNumber[s]?"":"px")),y.clearCloneStyle||""!==n||0!==t.indexOf("background")||(l[t]="inherit"),a&&"set"in a&&void 0===(n=a.set(e,n,r))||(u?l.setProperty(t,n):l[t]=n))}},css:function(e,t,n,r){var i,o,a,s=V(t);return Qe.test(t)||(t=Ge(s)),(a=k.cssHooks[t]||k.cssHooks[s])&&"get"in a&&(i=a.get(e,!0,n)),void 0===i&&(i=_e(e,t,r)),"normal"===i&&t in Ke&&(i=Ke[t]),""===n||n?(o=parseFloat(i),!0===n||isFinite(o)?o||0:i):i}}),k.each(["height","width"],function(e,u){k.cssHooks[u]={get:function(e,t,n){if(t)return!Ye.test(k.css(e,"display"))||e.getClientRects().length&&e.getBoundingClientRect().width?tt(e,u,n):ue(e,Je,function(){return tt(e,u,n)})},set:function(e,t,n){var r,i=Fe(e),o=!y.scrollboxSize()&&"absolute"===i.position,a=(o||n)&&"border-box"===k.css(e,"boxSizing",!1,i),s=n?et(e,u,n,a,i):0;return a&&o&&(s-=Math.ceil(e["offset"+u[0].toUpperCase()+u.slice(1)]-parseFloat(i[u])-et(e,u,"border",!1,i)-.5)),s&&(r=ne.exec(t))&&"px"!==(r[3]||"px")&&(e.style[u]=t,t=k.css(e,u)),Ze(0,t,s)}}}),k.cssHooks.marginLeft=ze(y.reliableMarginLeft,function(e,t){if(t)return(parseFloat(_e(e,"marginLeft"))||e.getBoundingClientRect().left-ue(e,{marginLeft:0},function(){return e.getBoundingClientRect().left}))+"px"}),k.each({margin:"",padding:"",border:"Width"},function(i,o){k.cssHooks[i+o]={expand:function(e){for(var t=0,n={},r="string"==typeof e?e.split(" "):[e];t<4;t++)n[i+re[t]+o]=r[t]||r[t-2]||r[0];return n}},"margin"!==i&&(k.cssHooks[i+o].set=Ze)}),k.fn.extend({css:function(e,t){return _(this,function(e,t,n){var r,i,o={},a=0;if(Array.isArray(t)){for(r=Fe(e),i=t.length;a<i;a++)o[t[a]]=k.css(e,t[a],!1,r);return o}return void 0!==n?k.style(e,t,n):k.css(e,t)},e,t,1<arguments.length)}}),((k.Tween=nt).prototype={constructor:nt,init:function(e,t,n,r,i,o){this.elem=e,this.prop=n,this.easing=i||k.easing._default,this.options=t,this.start=this.now=this.cur(),this.end=r,this.unit=o||(k.cssNumber[n]?"":"px")},cur:function(){var e=nt.propHooks[this.prop];return e&&e.get?e.get(this):nt.propHooks._default.get(this)},run:function(e){var t,n=nt.propHooks[this.prop];return this.options.duration?this.pos=t=k.easing[this.easing](e,this.options.duration*e,0,1,this.options.duration):this.pos=t=e,this.now=(this.end-this.start)*t+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),n&&n.set?n.set(this):nt.propHooks._default.set(this),this}}).init.prototype=nt.prototype,(nt.propHooks={_default:{get:function(e){var t;return 1!==e.elem.nodeType||null!=e.elem[e.prop]&&null==e.elem.style[e.prop]?e.elem[e.prop]:(t=k.css(e.elem,e.prop,""))&&"auto"!==t?t:0},set:function(e){k.fx.step[e.prop]?k.fx.step[e.prop](e):1!==e.elem.nodeType||!k.cssHooks[e.prop]&&null==e.elem.style[Ge(e.prop)]?e.elem[e.prop]=e.now:k.style(e.elem,e.prop,e.now+e.unit)}}}).scrollTop=nt.propHooks.scrollLeft={set:function(e){e.elem.nodeType&&e.elem.parentNode&&(e.elem[e.prop]=e.now)}},k.easing={linear:function(e){return e},swing:function(e){return.5-Math.cos(e*Math.PI)/2},_default:"swing"},k.fx=nt.prototype.init,k.fx.step={};var rt,it,ot,at,st=/^(?:toggle|show|hide)$/,ut=/queueHooks$/;function lt(){it&&(!1===E.hidden&&C.requestAnimationFrame?C.requestAnimationFrame(lt):C.setTimeout(lt,k.fx.interval),k.fx.tick())}function ct(){return C.setTimeout(function(){rt=void 0}),rt=Date.now()}function ft(e,t){var n,r=0,i={height:e};for(t=t?1:0;r<4;r+=2-t)i["margin"+(n=re[r])]=i["padding"+n]=e;return t&&(i.opacity=i.width=e),i}function pt(e,t,n){for(var r,i=(dt.tweeners[t]||[]).concat(dt.tweeners["*"]),o=0,a=i.length;o<a;o++)if(r=i[o].call(n,t,e))return r}function dt(o,e,t){var n,a,r=0,i=dt.prefilters.length,s=k.Deferred().always(function(){delete u.elem}),u=function(){if(a)return!1;for(var e=rt||ct(),t=Math.max(0,l.startTime+l.duration-e),n=1-(t/l.duration||0),r=0,i=l.tweens.length;r<i;r++)l.tweens[r].run(n);return s.notifyWith(o,[l,n,t]),n<1&&i?t:(i||s.notifyWith(o,[l,1,0]),s.resolveWith(o,[l]),!1)},l=s.promise({elem:o,props:k.extend({},e),opts:k.extend(!0,{specialEasing:{},easing:k.easing._default},t),originalProperties:e,originalOptions:t,startTime:rt||ct(),duration:t.duration,tweens:[],createTween:function(e,t){var n=k.Tween(o,l.opts,e,t,l.opts.specialEasing[e]||l.opts.easing);return l.tweens.push(n),n},stop:function(e){var t=0,n=e?l.tweens.length:0;if(a)return this;for(a=!0;t<n;t++)l.tweens[t].run(1);return e?(s.notifyWith(o,[l,1,0]),s.resolveWith(o,[l,e])):s.rejectWith(o,[l,e]),this}}),c=l.props;for(!function(e,t){var n,r,i,o,a;for(n in e)if(i=t[r=V(n)],o=e[n],Array.isArray(o)&&(i=o[1],o=e[n]=o[0]),n!==r&&(e[r]=o,delete e[n]),(a=k.cssHooks[r])&&"expand"in a)for(n in o=a.expand(o),delete e[r],o)n in e||(e[n]=o[n],t[n]=i);else t[r]=i}(c,l.opts.specialEasing);r<i;r++)if(n=dt.prefilters[r].call(l,o,c,l.opts))return m(n.stop)&&(k._queueHooks(l.elem,l.opts.queue).stop=n.stop.bind(n)),n;return k.map(c,pt,l),m(l.opts.start)&&l.opts.start.call(o,l),l.progress(l.opts.progress).done(l.opts.done,l.opts.complete).fail(l.opts.fail).always(l.opts.always),k.fx.timer(k.extend(u,{elem:o,anim:l,queue:l.opts.queue})),l}k.Animation=k.extend(dt,{tweeners:{"*":[function(e,t){var n=this.createTween(e,t);return le(n.elem,e,ne.exec(t),n),n}]},tweener:function(e,t){m(e)?(t=e,e=["*"]):e=e.match(R);for(var n,r=0,i=e.length;r<i;r++)n=e[r],dt.tweeners[n]=dt.tweeners[n]||[],dt.tweeners[n].unshift(t)},prefilters:[function(e,t,n){var r,i,o,a,s,u,l,c,f="width"in t||"height"in t,p=this,d={},h=e.style,g=e.nodeType&&se(e),v=Q.get(e,"fxshow");for(r in n.queue||(null==(a=k._queueHooks(e,"fx")).unqueued&&(a.unqueued=0,s=a.empty.fire,a.empty.fire=function(){a.unqueued||s()}),a.unqueued++,p.always(function(){p.always(function(){a.unqueued--,k.queue(e,"fx").length||a.empty.fire()})})),t)if(i=t[r],st.test(i)){if(delete t[r],o=o||"toggle"===i,i===(g?"hide":"show")){if("show"!==i||!v||void 0===v[r])continue;g=!0}d[r]=v&&v[r]||k.style(e,r)}if((u=!k.isEmptyObject(t))||!k.isEmptyObject(d))for(r in f&&1===e.nodeType&&(n.overflow=[h.overflow,h.overflowX,h.overflowY],null==(l=v&&v.display)&&(l=Q.get(e,"display")),"none"===(c=k.css(e,"display"))&&(l?c=l:(fe([e],!0),l=e.style.display||l,c=k.css(e,"display"),fe([e]))),("inline"===c||"inline-block"===c&&null!=l)&&"none"===k.css(e,"float")&&(u||(p.done(function(){h.display=l}),null==l&&(c=h.display,l="none"===c?"":c)),h.display="inline-block")),n.overflow&&(h.overflow="hidden",p.always(function(){h.overflow=n.overflow[0],h.overflowX=n.overflow[1],h.overflowY=n.overflow[2]})),u=!1,d)u||(v?"hidden"in v&&(g=v.hidden):v=Q.access(e,"fxshow",{display:l}),o&&(v.hidden=!g),g&&fe([e],!0),p.done(function(){for(r in g||fe([e]),Q.remove(e,"fxshow"),d)k.style(e,r,d[r])})),u=pt(g?v[r]:0,r,p),r in v||(v[r]=u.start,g&&(u.end=u.start,u.start=0))}],prefilter:function(e,t){t?dt.prefilters.unshift(e):dt.prefilters.push(e)}}),k.speed=function(e,t,n){var r=e&&"object"==typeof e?k.extend({},e):{complete:n||!n&&t||m(e)&&e,duration:e,easing:n&&t||t&&!m(t)&&t};return k.fx.off?r.duration=0:"number"!=typeof r.duration&&(r.duration in k.fx.speeds?r.duration=k.fx.speeds[r.duration]:r.duration=k.fx.speeds._default),null!=r.queue&&!0!==r.queue||(r.queue="fx"),r.old=r.complete,r.complete=function(){m(r.old)&&r.old.call(this),r.queue&&k.dequeue(this,r.queue)},r},k.fn.extend({fadeTo:function(e,t,n,r){return this.filter(se).css("opacity",0).show().end().animate({opacity:t},e,n,r)},animate:function(t,e,n,r){var i=k.isEmptyObject(t),o=k.speed(e,n,r),a=function(){var e=dt(this,k.extend({},t),o);(i||Q.get(this,"finish"))&&e.stop(!0)};return a.finish=a,i||!1===o.queue?this.each(a):this.queue(o.queue,a)},stop:function(i,e,o){var a=function(e){var t=e.stop;delete e.stop,t(o)};return"string"!=typeof i&&(o=e,e=i,i=void 0),e&&!1!==i&&this.queue(i||"fx",[]),this.each(function(){var e=!0,t=null!=i&&i+"queueHooks",n=k.timers,r=Q.get(this);if(t)r[t]&&r[t].stop&&a(r[t]);else for(t in r)r[t]&&r[t].stop&&ut.test(t)&&a(r[t]);for(t=n.length;t--;)n[t].elem!==this||null!=i&&n[t].queue!==i||(n[t].anim.stop(o),e=!1,n.splice(t,1));!e&&o||k.dequeue(this,i)})},finish:function(a){return!1!==a&&(a=a||"fx"),this.each(function(){var e,t=Q.get(this),n=t[a+"queue"],r=t[a+"queueHooks"],i=k.timers,o=n?n.length:0;for(t.finish=!0,k.queue(this,a,[]),r&&r.stop&&r.stop.call(this,!0),e=i.length;e--;)i[e].elem===this&&i[e].queue===a&&(i[e].anim.stop(!0),i.splice(e,1));for(e=0;e<o;e++)n[e]&&n[e].finish&&n[e].finish.call(this);delete t.finish})}}),k.each(["toggle","show","hide"],function(e,r){var i=k.fn[r];k.fn[r]=function(e,t,n){return null==e||"boolean"==typeof e?i.apply(this,arguments):this.animate(ft(r,!0),e,t,n)}}),k.each({slideDown:ft("show"),slideUp:ft("hide"),slideToggle:ft("toggle"),fadeIn:{opacity:"show"},fadeOut:{opacity:"hide"},fadeToggle:{opacity:"toggle"}},function(e,r){k.fn[e]=function(e,t,n){return this.animate(r,e,t,n)}}),k.timers=[],k.fx.tick=function(){var e,t=0,n=k.timers;for(rt=Date.now();t<n.length;t++)(e=n[t])()||n[t]!==e||n.splice(t--,1);n.length||k.fx.stop(),rt=void 0},k.fx.timer=function(e){k.timers.push(e),k.fx.start()},k.fx.interval=13,k.fx.start=function(){it||(it=!0,lt())},k.fx.stop=function(){it=null},k.fx.speeds={slow:600,fast:200,_default:400},k.fn.delay=function(r,e){return r=k.fx&&k.fx.speeds[r]||r,e=e||"fx",this.queue(e,function(e,t){var n=C.setTimeout(e,r);t.stop=function(){C.clearTimeout(n)}})},ot=E.createElement("input"),at=E.createElement("select").appendChild(E.createElement("option")),ot.type="checkbox",y.checkOn=""!==ot.value,y.optSelected=at.selected,(ot=E.createElement("input")).value="t",ot.type="radio",y.radioValue="t"===ot.value;var ht,gt=k.expr.attrHandle;k.fn.extend({attr:function(e,t){return _(this,k.attr,e,t,1<arguments.length)},removeAttr:function(e){return this.each(function(){k.removeAttr(this,e)})}}),k.extend({attr:function(e,t,n){var r,i,o=e.nodeType;if(3!==o&&8!==o&&2!==o)return"undefined"==typeof e.getAttribute?k.prop(e,t,n):(1===o&&k.isXMLDoc(e)||(i=k.attrHooks[t.toLowerCase()]||(k.expr.match.bool.test(t)?ht:void 0)),void 0!==n?null===n?void k.removeAttr(e,t):i&&"set"in i&&void 0!==(r=i.set(e,n,t))?r:(e.setAttribute(t,n+""),n):i&&"get"in i&&null!==(r=i.get(e,t))?r:null==(r=k.find.attr(e,t))?void 0:r)},attrHooks:{type:{set:function(e,t){if(!y.radioValue&&"radio"===t&&A(e,"input")){var n=e.value;return e.setAttribute("type",t),n&&(e.value=n),t}}}},removeAttr:function(e,t){var n,r=0,i=t&&t.match(R);if(i&&1===e.nodeType)while(n=i[r++])e.removeAttribute(n)}}),ht={set:function(e,t,n){return!1===t?k.removeAttr(e,n):e.setAttribute(n,n),n}},k.each(k.expr.match.bool.source.match(/\w+/g),function(e,t){var a=gt[t]||k.find.attr;gt[t]=function(e,t,n){var r,i,o=t.toLowerCase();return n||(i=gt[o],gt[o]=r,r=null!=a(e,t,n)?o:null,gt[o]=i),r}});var vt=/^(?:input|select|textarea|button)$/i,yt=/^(?:a|area)$/i;function mt(e){return(e.match(R)||[]).join(" ")}function xt(e){return e.getAttribute&&e.getAttribute("class")||""}function bt(e){return Array.isArray(e)?e:"string"==typeof e&&e.match(R)||[]}k.fn.extend({prop:function(e,t){return _(this,k.prop,e,t,1<arguments.length)},removeProp:function(e){return this.each(function(){delete this[k.propFix[e]||e]})}}),k.extend({prop:function(e,t,n){var r,i,o=e.nodeType;if(3!==o&&8!==o&&2!==o)return 1===o&&k.isXMLDoc(e)||(t=k.propFix[t]||t,i=k.propHooks[t]),void 0!==n?i&&"set"in i&&void 0!==(r=i.set(e,n,t))?r:e[t]=n:i&&"get"in i&&null!==(r=i.get(e,t))?r:e[t]},propHooks:{tabIndex:{get:function(e){var t=k.find.attr(e,"tabindex");return t?parseInt(t,10):vt.test(e.nodeName)||yt.test(e.nodeName)&&e.href?0:-1}}},propFix:{"for":"htmlFor","class":"className"}}),y.optSelected||(k.propHooks.selected={get:function(e){var t=e.parentNode;return t&&t.parentNode&&t.parentNode.selectedIndex,null},set:function(e){var t=e.parentNode;t&&(t.selectedIndex,t.parentNode&&t.parentNode.selectedIndex)}}),k.each(["tabIndex","readOnly","maxLength","cellSpacing","cellPadding","rowSpan","colSpan","useMap","frameBorder","contentEditable"],function(){k.propFix[this.toLowerCase()]=this}),k.fn.extend({addClass:function(t){var e,n,r,i,o,a,s,u=0;if(m(t))return this.each(function(e){k(this).addClass(t.call(this,e,xt(this)))});if((e=bt(t)).length)while(n=this[u++])if(i=xt(n),r=1===n.nodeType&&" "+mt(i)+" "){a=0;while(o=e[a++])r.indexOf(" "+o+" ")<0&&(r+=o+" ");i!==(s=mt(r))&&n.setAttribute("class",s)}return this},removeClass:function(t){var e,n,r,i,o,a,s,u=0;if(m(t))return this.each(function(e){k(this).removeClass(t.call(this,e,xt(this)))});if(!arguments.length)return this.attr("class","");if((e=bt(t)).length)while(n=this[u++])if(i=xt(n),r=1===n.nodeType&&" "+mt(i)+" "){a=0;while(o=e[a++])while(-1<r.indexOf(" "+o+" "))r=r.replace(" "+o+" "," ");i!==(s=mt(r))&&n.setAttribute("class",s)}return this},toggleClass:function(i,t){var o=typeof i,a="string"===o||Array.isArray(i);return"boolean"==typeof t&&a?t?this.addClass(i):this.removeClass(i):m(i)?this.each(function(e){k(this).toggleClass(i.call(this,e,xt(this),t),t)}):this.each(function(){var e,t,n,r;if(a){t=0,n=k(this),r=bt(i);while(e=r[t++])n.hasClass(e)?n.removeClass(e):n.addClass(e)}else void 0!==i&&"boolean"!==o||((e=xt(this))&&Q.set(this,"__className__",e),this.setAttribute&&this.setAttribute("class",e||!1===i?"":Q.get(this,"__className__")||""))})},hasClass:function(e){var t,n,r=0;t=" "+e+" ";while(n=this[r++])if(1===n.nodeType&&-1<(" "+mt(xt(n))+" ").indexOf(t))return!0;return!1}});var wt=/\r/g;k.fn.extend({val:function(n){var r,e,i,t=this[0];return arguments.length?(i=m(n),this.each(function(e){var t;1===this.nodeType&&(null==(t=i?n.call(this,e,k(this).val()):n)?t="":"number"==typeof t?t+="":Array.isArray(t)&&(t=k.map(t,function(e){return null==e?"":e+""})),(r=k.valHooks[this.type]||k.valHooks[this.nodeName.toLowerCase()])&&"set"in r&&void 0!==r.set(this,t,"value")||(this.value=t))})):t?(r=k.valHooks[t.type]||k.valHooks[t.nodeName.toLowerCase()])&&"get"in r&&void 0!==(e=r.get(t,"value"))?e:"string"==typeof(e=t.value)?e.replace(wt,""):null==e?"":e:void 0}}),k.extend({valHooks:{option:{get:function(e){var t=k.find.attr(e,"value");return null!=t?t:mt(k.text(e))}},select:{get:function(e){var t,n,r,i=e.options,o=e.selectedIndex,a="select-one"===e.type,s=a?null:[],u=a?o+1:i.length;for(r=o<0?u:a?o:0;r<u;r++)if(((n=i[r]).selected||r===o)&&!n.disabled&&(!n.parentNode.disabled||!A(n.parentNode,"optgroup"))){if(t=k(n).val(),a)return t;s.push(t)}return s},set:function(e,t){var n,r,i=e.options,o=k.makeArray(t),a=i.length;while(a--)((r=i[a]).selected=-1<k.inArray(k.valHooks.option.get(r),o))&&(n=!0);return n||(e.selectedIndex=-1),o}}}}),k.each(["radio","checkbox"],function(){k.valHooks[this]={set:function(e,t){if(Array.isArray(t))return e.checked=-1<k.inArray(k(e).val(),t)}},y.checkOn||(k.valHooks[this].get=function(e){return null===e.getAttribute("value")?"on":e.value})}),y.focusin="onfocusin"in C;var Tt=/^(?:focusinfocus|focusoutblur)$/,Ct=function(e){e.stopPropagation()};k.extend(k.event,{trigger:function(e,t,n,r){var i,o,a,s,u,l,c,f,p=[n||E],d=v.call(e,"type")?e.type:e,h=v.call(e,"namespace")?e.namespace.split("."):[];if(o=f=a=n=n||E,3!==n.nodeType&&8!==n.nodeType&&!Tt.test(d+k.event.triggered)&&(-1<d.indexOf(".")&&(d=(h=d.split(".")).shift(),h.sort()),u=d.indexOf(":")<0&&"on"+d,(e=e[k.expando]?e:new k.Event(d,"object"==typeof e&&e)).isTrigger=r?2:3,e.namespace=h.join("."),e.rnamespace=e.namespace?new RegExp("(^|\\.)"+h.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,e.result=void 0,e.target||(e.target=n),t=null==t?[e]:k.makeArray(t,[e]),c=k.event.special[d]||{},r||!c.trigger||!1!==c.trigger.apply(n,t))){if(!r&&!c.noBubble&&!x(n)){for(s=c.delegateType||d,Tt.test(s+d)||(o=o.parentNode);o;o=o.parentNode)p.push(o),a=o;a===(n.ownerDocument||E)&&p.push(a.defaultView||a.parentWindow||C)}i=0;while((o=p[i++])&&!e.isPropagationStopped())f=o,e.type=1<i?s:c.bindType||d,(l=(Q.get(o,"events")||{})[e.type]&&Q.get(o,"handle"))&&l.apply(o,t),(l=u&&o[u])&&l.apply&&G(o)&&(e.result=l.apply(o,t),!1===e.result&&e.preventDefault());return e.type=d,r||e.isDefaultPrevented()||c._default&&!1!==c._default.apply(p.pop(),t)||!G(n)||u&&m(n[d])&&!x(n)&&((a=n[u])&&(n[u]=null),k.event.triggered=d,e.isPropagationStopped()&&f.addEventListener(d,Ct),n[d](),e.isPropagationStopped()&&f.removeEventListener(d,Ct),k.event.triggered=void 0,a&&(n[u]=a)),e.result}},simulate:function(e,t,n){var r=k.extend(new k.Event,n,{type:e,isSimulated:!0});k.event.trigger(r,null,t)}}),k.fn.extend({trigger:function(e,t){return this.each(function(){k.event.trigger(e,t,this)})},triggerHandler:function(e,t){var n=this[0];if(n)return k.event.trigger(e,t,n,!0)}}),y.focusin||k.each({focus:"focusin",blur:"focusout"},function(n,r){var i=function(e){k.event.simulate(r,e.target,k.event.fix(e))};k.event.special[r]={setup:function(){var e=this.ownerDocument||this,t=Q.access(e,r);t||e.addEventListener(n,i,!0),Q.access(e,r,(t||0)+1)},teardown:function(){var e=this.ownerDocument||this,t=Q.access(e,r)-1;t?Q.access(e,r,t):(e.removeEventListener(n,i,!0),Q.remove(e,r))}}});var Et=C.location,kt=Date.now(),St=/\?/;k.parseXML=function(e){var t;if(!e||"string"!=typeof e)return null;try{t=(new C.DOMParser).parseFromString(e,"text/xml")}catch(e){t=void 0}return t&&!t.getElementsByTagName("parsererror").length||k.error("Invalid XML: "+e),t};var Nt=/\[\]$/,At=/\r?\n/g,Dt=/^(?:submit|button|image|reset|file)$/i,jt=/^(?:input|select|textarea|keygen)/i;function qt(n,e,r,i){var t;if(Array.isArray(e))k.each(e,function(e,t){r||Nt.test(n)?i(n,t):qt(n+"["+("object"==typeof t&&null!=t?e:"")+"]",t,r,i)});else if(r||"object"!==w(e))i(n,e);else for(t in e)qt(n+"["+t+"]",e[t],r,i)}k.param=function(e,t){var n,r=[],i=function(e,t){var n=m(t)?t():t;r[r.length]=encodeURIComponent(e)+"="+encodeURIComponent(null==n?"":n)};if(null==e)return"";if(Array.isArray(e)||e.jquery&&!k.isPlainObject(e))k.each(e,function(){i(this.name,this.value)});else for(n in e)qt(n,e[n],t,i);return r.join("&")},k.fn.extend({serialize:function(){return k.param(this.serializeArray())},serializeArray:function(){return this.map(function(){var e=k.prop(this,"elements");return e?k.makeArray(e):this}).filter(function(){var e=this.type;return this.name&&!k(this).is(":disabled")&&jt.test(this.nodeName)&&!Dt.test(e)&&(this.checked||!pe.test(e))}).map(function(e,t){var n=k(this).val();return null==n?null:Array.isArray(n)?k.map(n,function(e){return{name:t.name,value:e.replace(At,"\r\n")}}):{name:t.name,value:n.replace(At,"\r\n")}}).get()}});var Lt=/%20/g,Ht=/#.*$/,Ot=/([?&])_=[^&]*/,Pt=/^(.*?):[ \t]*([^\r\n]*)$/gm,Rt=/^(?:GET|HEAD)$/,Mt=/^\/\//,It={},Wt={},$t="*/".concat("*"),Ft=E.createElement("a");function Bt(o){return function(e,t){"string"!=typeof e&&(t=e,e="*");var n,r=0,i=e.toLowerCase().match(R)||[];if(m(t))while(n=i[r++])"+"===n[0]?(n=n.slice(1)||"*",(o[n]=o[n]||[]).unshift(t)):(o[n]=o[n]||[]).push(t)}}function _t(t,i,o,a){var s={},u=t===Wt;function l(e){var r;return s[e]=!0,k.each(t[e]||[],function(e,t){var n=t(i,o,a);return"string"!=typeof n||u||s[n]?u?!(r=n):void 0:(i.dataTypes.unshift(n),l(n),!1)}),r}return l(i.dataTypes[0])||!s["*"]&&l("*")}function zt(e,t){var n,r,i=k.ajaxSettings.flatOptions||{};for(n in t)void 0!==t[n]&&((i[n]?e:r||(r={}))[n]=t[n]);return r&&k.extend(!0,e,r),e}Ft.href=Et.href,k.extend({active:0,lastModified:{},etag:{},ajaxSettings:{url:Et.href,type:"GET",isLocal:/^(?:about|app|app-storage|.+-extension|file|res|widget):$/.test(Et.protocol),global:!0,processData:!0,async:!0,contentType:"application/x-www-form-urlencoded; charset=UTF-8",accepts:{"*":$t,text:"text/plain",html:"text/html",xml:"application/xml, text/xml",json:"application/json, text/javascript"},contents:{xml:/\bxml\b/,html:/\bhtml/,json:/\bjson\b/},responseFields:{xml:"responseXML",text:"responseText",json:"responseJSON"},converters:{"* text":String,"text html":!0,"text json":JSON.parse,"text xml":k.parseXML},flatOptions:{url:!0,context:!0}},ajaxSetup:function(e,t){return t?zt(zt(e,k.ajaxSettings),t):zt(k.ajaxSettings,e)},ajaxPrefilter:Bt(It),ajaxTransport:Bt(Wt),ajax:function(e,t){"object"==typeof e&&(t=e,e=void 0),t=t||{};var c,f,p,n,d,r,h,g,i,o,v=k.ajaxSetup({},t),y=v.context||v,m=v.context&&(y.nodeType||y.jquery)?k(y):k.event,x=k.Deferred(),b=k.Callbacks("once memory"),w=v.statusCode||{},a={},s={},u="canceled",T={readyState:0,getResponseHeader:function(e){var t;if(h){if(!n){n={};while(t=Pt.exec(p))n[t[1].toLowerCase()+" "]=(n[t[1].toLowerCase()+" "]||[]).concat(t[2])}t=n[e.toLowerCase()+" "]}return null==t?null:t.join(", ")},getAllResponseHeaders:function(){return h?p:null},setRequestHeader:function(e,t){return null==h&&(e=s[e.toLowerCase()]=s[e.toLowerCase()]||e,a[e]=t),this},overrideMimeType:function(e){return null==h&&(v.mimeType=e),this},statusCode:function(e){var t;if(e)if(h)T.always(e[T.status]);else for(t in e)w[t]=[w[t],e[t]];return this},abort:function(e){var t=e||u;return c&&c.abort(t),l(0,t),this}};if(x.promise(T),v.url=((e||v.url||Et.href)+"").replace(Mt,Et.protocol+"//"),v.type=t.method||t.type||v.method||v.type,v.dataTypes=(v.dataType||"*").toLowerCase().match(R)||[""],null==v.crossDomain){r=E.createElement("a");try{r.href=v.url,r.href=r.href,v.crossDomain=Ft.protocol+"//"+Ft.host!=r.protocol+"//"+r.host}catch(e){v.crossDomain=!0}}if(v.data&&v.processData&&"string"!=typeof v.data&&(v.data=k.param(v.data,v.traditional)),_t(It,v,t,T),h)return T;for(i in(g=k.event&&v.global)&&0==k.active++&&k.event.trigger("ajaxStart"),v.type=v.type.toUpperCase(),v.hasContent=!Rt.test(v.type),f=v.url.replace(Ht,""),v.hasContent?v.data&&v.processData&&0===(v.contentType||"").indexOf("application/x-www-form-urlencoded")&&(v.data=v.data.replace(Lt,"+")):(o=v.url.slice(f.length),v.data&&(v.processData||"string"==typeof v.data)&&(f+=(St.test(f)?"&":"?")+v.data,delete v.data),!1===v.cache&&(f=f.replace(Ot,"$1"),o=(St.test(f)?"&":"?")+"_="+kt+++o),v.url=f+o),v.ifModified&&(k.lastModified[f]&&T.setRequestHeader("If-Modified-Since",k.lastModified[f]),k.etag[f]&&T.setRequestHeader("If-None-Match",k.etag[f])),(v.data&&v.hasContent&&!1!==v.contentType||t.contentType)&&T.setRequestHeader("Content-Type",v.contentType),T.setRequestHeader("Accept",v.dataTypes[0]&&v.accepts[v.dataTypes[0]]?v.accepts[v.dataTypes[0]]+("*"!==v.dataTypes[0]?", "+$t+"; q=0.01":""):v.accepts["*"]),v.headers)T.setRequestHeader(i,v.headers[i]);if(v.beforeSend&&(!1===v.beforeSend.call(y,T,v)||h))return T.abort();if(u="abort",b.add(v.complete),T.done(v.success),T.fail(v.error),c=_t(Wt,v,t,T)){if(T.readyState=1,g&&m.trigger("ajaxSend",[T,v]),h)return T;v.async&&0<v.timeout&&(d=C.setTimeout(function(){T.abort("timeout")},v.timeout));try{h=!1,c.send(a,l)}catch(e){if(h)throw e;l(-1,e)}}else l(-1,"No Transport");function l(e,t,n,r){var i,o,a,s,u,l=t;h||(h=!0,d&&C.clearTimeout(d),c=void 0,p=r||"",T.readyState=0<e?4:0,i=200<=e&&e<300||304===e,n&&(s=function(e,t,n){var r,i,o,a,s=e.contents,u=e.dataTypes;while("*"===u[0])u.shift(),void 0===r&&(r=e.mimeType||t.getResponseHeader("Content-Type"));if(r)for(i in s)if(s[i]&&s[i].test(r)){u.unshift(i);break}if(u[0]in n)o=u[0];else{for(i in n){if(!u[0]||e.converters[i+" "+u[0]]){o=i;break}a||(a=i)}o=o||a}if(o)return o!==u[0]&&u.unshift(o),n[o]}(v,T,n)),s=function(e,t,n,r){var i,o,a,s,u,l={},c=e.dataTypes.slice();if(c[1])for(a in e.converters)l[a.toLowerCase()]=e.converters[a];o=c.shift();while(o)if(e.responseFields[o]&&(n[e.responseFields[o]]=t),!u&&r&&e.dataFilter&&(t=e.dataFilter(t,e.dataType)),u=o,o=c.shift())if("*"===o)o=u;else if("*"!==u&&u!==o){if(!(a=l[u+" "+o]||l["* "+o]))for(i in l)if((s=i.split(" "))[1]===o&&(a=l[u+" "+s[0]]||l["* "+s[0]])){!0===a?a=l[i]:!0!==l[i]&&(o=s[0],c.unshift(s[1]));break}if(!0!==a)if(a&&e["throws"])t=a(t);else try{t=a(t)}catch(e){return{state:"parsererror",error:a?e:"No conversion from "+u+" to "+o}}}return{state:"success",data:t}}(v,s,T,i),i?(v.ifModified&&((u=T.getResponseHeader("Last-Modified"))&&(k.lastModified[f]=u),(u=T.getResponseHeader("etag"))&&(k.etag[f]=u)),204===e||"HEAD"===v.type?l="nocontent":304===e?l="notmodified":(l=s.state,o=s.data,i=!(a=s.error))):(a=l,!e&&l||(l="error",e<0&&(e=0))),T.status=e,T.statusText=(t||l)+"",i?x.resolveWith(y,[o,l,T]):x.rejectWith(y,[T,l,a]),T.statusCode(w),w=void 0,g&&m.trigger(i?"ajaxSuccess":"ajaxError",[T,v,i?o:a]),b.fireWith(y,[T,l]),g&&(m.trigger("ajaxComplete",[T,v]),--k.active||k.event.trigger("ajaxStop")))}return T},getJSON:function(e,t,n){return k.get(e,t,n,"json")},getScript:function(e,t){return k.get(e,void 0,t,"script")}}),k.each(["get","post"],function(e,i){k[i]=function(e,t,n,r){return m(t)&&(r=r||n,n=t,t=void 0),k.ajax(k.extend({url:e,type:i,dataType:r,data:t,success:n},k.isPlainObject(e)&&e))}}),k._evalUrl=function(e,t){return k.ajax({url:e,type:"GET",dataType:"script",cache:!0,async:!1,global:!1,converters:{"text script":function(){}},dataFilter:function(e){k.globalEval(e,t)}})},k.fn.extend({wrapAll:function(e){var t;return this[0]&&(m(e)&&(e=e.call(this[0])),t=k(e,this[0].ownerDocument).eq(0).clone(!0),this[0].parentNode&&t.insertBefore(this[0]),t.map(function(){var e=this;while(e.firstElementChild)e=e.firstElementChild;return e}).append(this)),this},wrapInner:function(n){return m(n)?this.each(function(e){k(this).wrapInner(n.call(this,e))}):this.each(function(){var e=k(this),t=e.contents();t.length?t.wrapAll(n):e.append(n)})},wrap:function(t){var n=m(t);return this.each(function(e){k(this).wrapAll(n?t.call(this,e):t)})},unwrap:function(e){return this.parent(e).not("body").each(function(){k(this).replaceWith(this.childNodes)}),this}}),k.expr.pseudos.hidden=function(e){return!k.expr.pseudos.visible(e)},k.expr.pseudos.visible=function(e){return!!(e.offsetWidth||e.offsetHeight||e.getClientRects().length)},k.ajaxSettings.xhr=function(){try{return new C.XMLHttpRequest}catch(e){}};var Ut={0:200,1223:204},Xt=k.ajaxSettings.xhr();y.cors=!!Xt&&"withCredentials"in Xt,y.ajax=Xt=!!Xt,k.ajaxTransport(function(i){var o,a;if(y.cors||Xt&&!i.crossDomain)return{send:function(e,t){var n,r=i.xhr();if(r.open(i.type,i.url,i.async,i.username,i.password),i.xhrFields)for(n in i.xhrFields)r[n]=i.xhrFields[n];for(n in i.mimeType&&r.overrideMimeType&&r.overrideMimeType(i.mimeType),i.crossDomain||e["X-Requested-With"]||(e["X-Requested-With"]="XMLHttpRequest"),e)r.setRequestHeader(n,e[n]);o=function(e){return function(){o&&(o=a=r.onload=r.onerror=r.onabort=r.ontimeout=r.onreadystatechange=null,"abort"===e?r.abort():"error"===e?"number"!=typeof r.status?t(0,"error"):t(r.status,r.statusText):t(Ut[r.status]||r.status,r.statusText,"text"!==(r.responseType||"text")||"string"!=typeof r.responseText?{binary:r.response}:{text:r.responseText},r.getAllResponseHeaders()))}},r.onload=o(),a=r.onerror=r.ontimeout=o("error"),void 0!==r.onabort?r.onabort=a:r.onreadystatechange=function(){4===r.readyState&&C.setTimeout(function(){o&&a()})},o=o("abort");try{r.send(i.hasContent&&i.data||null)}catch(e){if(o)throw e}},abort:function(){o&&o()}}}),k.ajaxPrefilter(function(e){e.crossDomain&&(e.contents.script=!1)}),k.ajaxSetup({accepts:{script:"text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"},contents:{script:/\b(?:java|ecma)script\b/},converters:{"text script":function(e){return k.globalEval(e),e}}}),k.ajaxPrefilter("script",function(e){void 0===e.cache&&(e.cache=!1),e.crossDomain&&(e.type="GET")}),k.ajaxTransport("script",function(n){var r,i;if(n.crossDomain||n.scriptAttrs)return{send:function(e,t){r=k("<script>").attr(n.scriptAttrs||{}).prop({charset:n.scriptCharset,src:n.url}).on("load error",i=function(e){r.remove(),i=null,e&&t("error"===e.type?404:200,e.type)}),E.head.appendChild(r[0])},abort:function(){i&&i()}}});var Vt,Gt=[],Yt=/(=)\?(?=&|$)|\?\?/;k.ajaxSetup({jsonp:"callback",jsonpCallback:function(){var e=Gt.pop()||k.expando+"_"+kt++;return this[e]=!0,e}}),k.ajaxPrefilter("json jsonp",function(e,t,n){var r,i,o,a=!1!==e.jsonp&&(Yt.test(e.url)?"url":"string"==typeof e.data&&0===(e.contentType||"").indexOf("application/x-www-form-urlencoded")&&Yt.test(e.data)&&"data");if(a||"jsonp"===e.dataTypes[0])return r=e.jsonpCallback=m(e.jsonpCallback)?e.jsonpCallback():e.jsonpCallback,a?e[a]=e[a].replace(Yt,"$1"+r):!1!==e.jsonp&&(e.url+=(St.test(e.url)?"&":"?")+e.jsonp+"="+r),e.converters["script json"]=function(){return o||k.error(r+" was not called"),o[0]},e.dataTypes[0]="json",i=C[r],C[r]=function(){o=arguments},n.always(function(){void 0===i?k(C).removeProp(r):C[r]=i,e[r]&&(e.jsonpCallback=t.jsonpCallback,Gt.push(r)),o&&m(i)&&i(o[0]),o=i=void 0}),"script"}),y.createHTMLDocument=((Vt=E.implementation.createHTMLDocument("").body).innerHTML="<form></form><form></form>",2===Vt.childNodes.length),k.parseHTML=function(e,t,n){return"string"!=typeof e?[]:("boolean"==typeof t&&(n=t,t=!1),t||(y.createHTMLDocument?((r=(t=E.implementation.createHTMLDocument("")).createElement("base")).href=E.location.href,t.head.appendChild(r)):t=E),o=!n&&[],(i=D.exec(e))?[t.createElement(i[1])]:(i=we([e],t,o),o&&o.length&&k(o).remove(),k.merge([],i.childNodes)));var r,i,o},k.fn.load=function(e,t,n){var r,i,o,a=this,s=e.indexOf(" ");return-1<s&&(r=mt(e.slice(s)),e=e.slice(0,s)),m(t)?(n=t,t=void 0):t&&"object"==typeof t&&(i="POST"),0<a.length&&k.ajax({url:e,type:i||"GET",dataType:"html",data:t}).done(function(e){o=arguments,a.html(r?k("<div>").append(k.parseHTML(e)).find(r):e)}).always(n&&function(e,t){a.each(function(){n.apply(this,o||[e.responseText,t,e])})}),this},k.each(["ajaxStart","ajaxStop","ajaxComplete","ajaxError","ajaxSuccess","ajaxSend"],function(e,t){k.fn[t]=function(e){return this.on(t,e)}}),k.expr.pseudos.animated=function(t){return k.grep(k.timers,function(e){return t===e.elem}).length},k.offset={setOffset:function(e,t,n){var r,i,o,a,s,u,l=k.css(e,"position"),c=k(e),f={};"static"===l&&(e.style.position="relative"),s=c.offset(),o=k.css(e,"top"),u=k.css(e,"left"),("absolute"===l||"fixed"===l)&&-1<(o+u).indexOf("auto")?(a=(r=c.position()).top,i=r.left):(a=parseFloat(o)||0,i=parseFloat(u)||0),m(t)&&(t=t.call(e,n,k.extend({},s))),null!=t.top&&(f.top=t.top-s.top+a),null!=t.left&&(f.left=t.left-s.left+i),"using"in t?t.using.call(e,f):c.css(f)}},k.fn.extend({offset:function(t){if(arguments.length)return void 0===t?this:this.each(function(e){k.offset.setOffset(this,t,e)});var e,n,r=this[0];return r?r.getClientRects().length?(e=r.getBoundingClientRect(),n=r.ownerDocument.defaultView,{top:e.top+n.pageYOffset,left:e.left+n.pageXOffset}):{top:0,left:0}:void 0},position:function(){if(this[0]){var e,t,n,r=this[0],i={top:0,left:0};if("fixed"===k.css(r,"position"))t=r.getBoundingClientRect();else{t=this.offset(),n=r.ownerDocument,e=r.offsetParent||n.documentElement;while(e&&(e===n.body||e===n.documentElement)&&"static"===k.css(e,"position"))e=e.parentNode;e&&e!==r&&1===e.nodeType&&((i=k(e).offset()).top+=k.css(e,"borderTopWidth",!0),i.left+=k.css(e,"borderLeftWidth",!0))}return{top:t.top-i.top-k.css(r,"marginTop",!0),left:t.left-i.left-k.css(r,"marginLeft",!0)}}},offsetParent:function(){return this.map(function(){var e=this.offsetParent;while(e&&"static"===k.css(e,"position"))e=e.offsetParent;return e||ie})}}),k.each({scrollLeft:"pageXOffset",scrollTop:"pageYOffset"},function(t,i){var o="pageYOffset"===i;k.fn[t]=function(e){return _(this,function(e,t,n){var r;if(x(e)?r=e:9===e.nodeType&&(r=e.defaultView),void 0===n)return r?r[i]:e[t];r?r.scrollTo(o?r.pageXOffset:n,o?n:r.pageYOffset):e[t]=n},t,e,arguments.length)}}),k.each(["top","left"],function(e,n){k.cssHooks[n]=ze(y.pixelPosition,function(e,t){if(t)return t=_e(e,n),$e.test(t)?k(e).position()[n]+"px":t})}),k.each({Height:"height",Width:"width"},function(a,s){k.each({padding:"inner"+a,content:s,"":"outer"+a},function(r,o){k.fn[o]=function(e,t){var n=arguments.length&&(r||"boolean"!=typeof e),i=r||(!0===e||!0===t?"margin":"border");return _(this,function(e,t,n){var r;return x(e)?0===o.indexOf("outer")?e["inner"+a]:e.document.documentElement["client"+a]:9===e.nodeType?(r=e.documentElement,Math.max(e.body["scroll"+a],r["scroll"+a],e.body["offset"+a],r["offset"+a],r["client"+a])):void 0===n?k.css(e,t,i):k.style(e,t,n,i)},s,n?e:void 0,n)}})}),k.each("blur focus focusin focusout resize scroll click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup contextmenu".split(" "),function(e,n){k.fn[n]=function(e,t){return 0<arguments.length?this.on(n,null,e,t):this.trigger(n)}}),k.fn.extend({hover:function(e,t){return this.mouseenter(e).mouseleave(t||e)}}),k.fn.extend({bind:function(e,t,n){return this.on(e,null,t,n)},unbind:function(e,t){return this.off(e,null,t)},delegate:function(e,t,n,r){return this.on(t,e,n,r)},undelegate:function(e,t,n){return 1===arguments.length?this.off(e,"**"):this.off(t,e||"**",n)}}),k.proxy=function(e,t){var n,r,i;if("string"==typeof t&&(n=e[t],t=e,e=n),m(e))return r=s.call(arguments,2),(i=function(){return e.apply(t||this,r.concat(s.call(arguments)))}).guid=e.guid=e.guid||k.guid++,i},k.holdReady=function(e){e?k.readyWait++:k.ready(!0)},k.isArray=Array.isArray,k.parseJSON=JSON.parse,k.nodeName=A,k.isFunction=m,k.isWindow=x,k.camelCase=V,k.type=w,k.now=Date.now,k.isNumeric=function(e){var t=k.type(e);return("number"===t||"string"===t)&&!isNaN(e-parseFloat(e))},"function"==typeof define&&define.amd&&define("jquery",[],function(){return k});var Qt=C.jQuery,Jt=C.$;return k.noConflict=function(e){return C.$===k&&(C.$=Jt),e&&C.jQuery===k&&(C.jQuery=Qt),k},e||(C.jQuery=C.$=k),k});

;
;/* e0fc13c46901fcb6997a.js */
!function(t){t.fn.niceNumber=function(n){var a=t.extend({autoSize:!0,autoSizeBuffer:1,buttonDecrement:"-",buttonIncrement:"+",buttonPosition:"around"},n);return this.each(function(){var n=this,u=t(n),o=null,i=null;void 0!==u.attr("max")&&!1!==u.attr("max")&&(o=parseFloat(u.attr("max"))),void 0!==u.attr("min")&&!1!==u.attr("min")&&(i=parseFloat(u.attr("min"))),i&&!n.value&&u.val(i);var r=t("<div/>",{class:"nice-number"}).insertAfter(n),l={},p=t("<button/>").attr("type","button").html(a.buttonDecrement).on("mousedown mouseup mouseleave",function(t){e(t.type,l,function(){(null==i||i<parseFloat(n.value))&&n.value--}),"mouseup"!=t.type&&"mouseleave"!=t.type||u.trigger("input")}),m=t("<button/>").attr("type","button").html(a.buttonIncrement).on("mousedown mouseup mouseleave",function(t){e(t.type,l,function(){(null==o||o>parseFloat(n.value))&&n.value++}),"mouseup"!=t.type&&"mouseleave"!=t.type||u.trigger("input")});switch(a.buttonPosition){case"left":p.appendTo(r),m.appendTo(r),u.appendTo(r);break;case"right":u.appendTo(r),p.appendTo(r),m.appendTo(r);break;case"around":default:p.appendTo(r),u.appendTo(r),m.appendTo(r)}a.autoSize&&(u.width(u.val().length+a.autoSizeBuffer+"ch"),u.on("keyup input",function(){u.animate({width:u.val().length+a.autoSizeBuffer+"ch"},200)}))})};function e(t,e,n){"mousedown"==t?(e.timeout=setTimeout(function(){e.actualInterval=setInterval(function(){n()},100)},200),n()):(e.timeout&&clearTimeout(e.timeout),e.actualInterval&&clearInterval(e.actualInterval))}}(jQuery);
;
;/* 3afd01c222243aa4ae8e.js */
/* No dependencies: the existing shop's AJAX handlers and counters remain unchanged. */
(function () {
  'use strict';
  var header = document.querySelector('.ks-header');
  if (!header) return;
  var menu = header.querySelector('.ks-menu-toggle');
  var nav = header.querySelector('.ks-navigation');
  var backdrop = document.querySelector('.ks-backdrop');
  var search = header.querySelector('.ks-search-toggle');
  var contact = header.querySelector('.ks-contact-toggle');
  var mobile = window.matchMedia('(max-width: 1289.98px)');
  function closePanels(returnFocus) {
    [search, contact].forEach(function (button) {
      var opened = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', 'false');
      document.getElementById(button.getAttribute('aria-controls')).hidden = true;
      if (opened && returnFocus) button.focus();
    });
  }
  function closeMenu(returnFocus) {
    var opened = header.classList.contains('ks-menu-open');
    header.classList.remove('ks-menu-open');
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', 'Открыть меню');
    backdrop.hidden = true;
    header.querySelectorAll('.ks-submenu-toggle').forEach(function (button) {
      button.setAttribute('aria-expanded', 'false');
      button.closest('.main-nav__item').classList.remove('ks-submenu-open');
    });
    if (opened && returnFocus) menu.focus();
  }
  menu.addEventListener('click', function () {
    var open = !header.classList.contains('ks-menu-open');
    closePanels(false);
    header.classList.toggle('ks-menu-open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    backdrop.hidden = !open;
    if (open) { var first = Array.from(nav.querySelectorAll('input, a, button')).find(function (item) { return item.getClientRects().length; }); if (first) first.focus(); }
  });
  [search, contact].forEach(function (button) {
    button.addEventListener('click', function () {
      var open = button.getAttribute('aria-expanded') !== 'true';
      closePanels(false); closeMenu(false);
      button.setAttribute('aria-expanded', String(open));
      var panel = document.getElementById(button.getAttribute('aria-controls'));
      panel.hidden = !open;
      if (open) panel.querySelector('input, a').focus();
    });
  });
  header.querySelectorAll('.ks-submenu-toggle').forEach(function (button) {
    button.addEventListener('click', function () {
      var open = button.getAttribute('aria-expanded') !== 'true';
      button.setAttribute('aria-expanded', String(open));
      button.closest('.main-nav__item').classList.toggle('ks-submenu-open', open);
    });
  });
  backdrop.addEventListener('click', function () { closeMenu(true); });
  document.addEventListener('click', function (event) {
    if (!header.contains(event.target)) { closePanels(false); closeMenu(false); }
  });
  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;
    closePanels(true); closeMenu(true);
    header.querySelectorAll('.ks-submenu-toggle').forEach(function (button) {
      if (button.getAttribute('aria-expanded') === 'true') {
        button.setAttribute('aria-expanded', 'false');
        button.closest('.main-nav__item').classList.remove('ks-submenu-open');
        if (button.closest('.main-nav__item').contains(document.activeElement)) button.blur();
      }
    });
  });
  header.addEventListener('focusout', function () {
    window.setTimeout(function () {
      if (!header.contains(document.activeElement)) { closePanels(false); closeMenu(false); }
    }, 0);
  });
  mobile.addEventListener('change', function () { closeMenu(false); closePanels(false); });
  // Avoid leaving a hidden panel open when moving between compact and wide phone layouts.
  window.matchMedia('(max-width: 600px)').addEventListener('change', function () { closePanels(false); });
})();

;
;/* bc19c0d80a0d231638d9.js */
(function(){
  'use strict';
  var notice=document.getElementById('ks-cookie-notice');
  if(!notice)return;
  var key='ks-cookie-notice-v1', dismissed=false, returnFocus=null;
  try{dismissed=Number(localStorage.getItem(key))>Date.now();}catch(e){}
  notice.hidden=dismissed;
  var close=notice.querySelector('[data-cookie-dismiss]');
  close.addEventListener('click',function(){
    try{localStorage.setItem(key,String(Date.now()+31536000000));}catch(e){}
    notice.hidden=true;
    if(returnFocus){returnFocus.focus();returnFocus=null;}
  });
  document.querySelectorAll('[data-cookie-open]').forEach(function(button){
    button.addEventListener('click',function(){returnFocus=button;notice.hidden=false;close.focus();});
  });
  var toggle=notice.querySelector('.ks-cookie-details-toggle'),details=document.getElementById('ks-cookie-details');
  toggle.addEventListener('click',function(){var open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));details.hidden=!open;});
})();

;
;/* 2c636afa847a0234ae80.js */
(function () {
  'use strict';
  function init() {
    function messengerIcons() {
      var providers = {
        't.me': ['Telegram','/klimat5ervis/static/85059d5e5bf7bda91eba.svg'],
        'telegram.me': ['Telegram','/klimat5ervis/static/85059d5e5bf7bda91eba.svg'],
        'wa.me': ['WhatsApp','/klimat5ervis/static/a36447d458aaf5620b89.svg'],
        'api.whatsapp.com': ['WhatsApp','/klimat5ervis/static/a36447d458aaf5620b89.svg'],
        'max.ru': ['MAX','/klimat5ervis/static/3084c9255b9d09deff56.webp']
      };
      document.querySelectorAll('a[href]').forEach(function (link) {
        if (link.querySelector('img,svg') || link.classList.contains('ks-messenger-link')) return;
        var url;
        try { url = new URL(link.href); } catch (ignore) { return; }
        var provider = providers[url.hostname];
        if (!provider) return;
        var text = link.textContent.trim();
        var paragraph = link.closest('p');
        if (paragraph && paragraph.textContent.trim() === text && paragraph.querySelectorAll('a').length === 1) {
          paragraph.classList.add('ks-messenger-paragraph');
        }
        var icon = document.createElement('img');
        icon.src = provider[1]; icon.width = 40; icon.height = 40; icon.alt = '';
        link.textContent = ''; link.appendChild(icon);
        link.classList.add('ks-messenger-link');
        link.setAttribute('aria-label','Написать в ' + provider[0]);
        link.title = provider[0];
      });
    }
    messengerIcons();
    // A contact row is horizontal only when its entire remaining content is
    // messenger links; phone, email, address and labelled rows remain intact.
    var messengerRows = Array.prototype.filter.call(document.querySelectorAll('.contacts__item'), function (item) {
      if (!item.querySelector('a.ks-messenger-link')) return false;
      var remainder = item.cloneNode(true);
      remainder.querySelectorAll('a.ks-messenger-link').forEach(function (link) { link.remove(); });
      return remainder.textContent.trim() === '' &&
        !remainder.querySelector('a,button,input,select,textarea,iframe,video,audio,img,svg,script,style');
    });
    messengerRows.forEach(function (item) { item.classList.add('ks-contact-messengers'); });
    // Consecutive messenger-only list items form one row, retaining link nodes
    // and their href/aria attributes. Mixed contact rows are never combined.
    messengerRows.forEach(function (item) {
      if (!item.parentNode) return;
      var next = item.nextElementSibling;
      while (next && next.classList.contains('ks-contact-messengers')) {
        var following = next.nextElementSibling;
        next.querySelectorAll('a.ks-messenger-link').forEach(function (link) { item.appendChild(link); });
        next.remove();
        next = following;
      }
    });
    if (document.getElementById('ks-back-to-top')) return;
    var button = document.createElement('button');
    button.id = 'ks-back-to-top';
    button.type = 'button';
    button.hidden = true;
    button.setAttribute('aria-label', 'Наверх страницы');
    button.title = 'Наверх';
    button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5m-6 6 6-6 6 6"/></svg>';
    document.body.appendChild(button);
    var notice = document.getElementById('ks-cookie-notice');
    var scheduled = false;
    function update() {
      scheduled = false;
      button.hidden = window.scrollY < 500;
      var offset = notice && !notice.hidden ? notice.getBoundingClientRect().height + 12 : 0;
      button.style.setProperty('--ks-top-offset', Math.max(0, offset) + 'px');
    }
    function schedule() {
      if (!scheduled) { scheduled = true; window.requestAnimationFrame(update); }
    }
    button.addEventListener('click', function () {
      var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({top:0,behavior:reduced ? 'auto' : 'smooth'});
      var home = document.querySelector('header a');
      if (home) home.focus({preventScroll:true});
    });
    window.addEventListener('scroll', schedule, {passive:true});
    window.addEventListener('resize', schedule);
    if (notice) new MutationObserver(schedule).observe(notice, {attributes:true,attributeFilter:['hidden','class']});
    update();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true});
  else init();
}());

;
;/* 669236d2e64077b30b81.js */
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

;
;/* 6f48c5b433019317672a.js */
(()=>{'use strict';
const KEY='ks-compare-v1',MAX=8,ROOT='/klimat5ervis/compare/',T='ks-compare-toggle',selector='article.product, .product-card[data-ks-product-card], .ks-pdp-analog-card, .additional-goods--watched .product-item';
const groups={'mobilnye-kondicionery':'Мобильные кондиционеры','okonnye-kondicionery':'Оконные кондиционеры','avtomobilnye-kondicionery':'Автомобильные кондиционеры','kryshnye-kondicionery':'Крышные кондиционеры','precizionnye-kondicionery':'Прецизионные кондиционеры','nastennye-split-sistemy':'Бытовые сплит-системы','multi-split-sistemy':'Мульти сплит-системы','kanalnye-split-sistemy':'Канальные','kassetnye-split-sistemy':'Кассетные','napolno-potolochnye-split-sistemy':'Напольно-потолочные','brizery-i-ventilyatsiya':'Вентиляция для квартиры и офиса','promyshlennye-kondicionery':'Промышленные кондиционеры','teplovye-nasosy':'Тепловые насосы','teplovoe-oborudovanie':'Тепловое оборудование','kolonnye-i-konsolnye-konditsionery':'Колонные и консольные кондиционеры'};
const icon='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 19V11M12 19V5M19 19V14"/></svg>';
const text=(el)=>el?.textContent?.replace(/\s+/g,' ').trim()||'',pathOf=(x)=>{try{let u=new URL(x,location.origin);return u.origin===location.origin&&/^\/klimat5ervis\/category\/(?:[^/]+\/){2,}$/.test(u.pathname)?u.pathname:''}catch{return ''}},imgOf=(x)=>{if(!x)return '';try{let u=new URL(x,location.origin);return u.origin===location.origin?u.pathname+u.search:u.origin==='https://klimat5ervis.ru'?u.href:''}catch{return ''}};
const clean=(r)=>{let id=String(r?.id||''),path=pathOf(r?.path);return /^\d{1,8}$/.test(id)&&path?{id,path,name:String(r.name||'').slice(0,300),img:imgOf(r.img||'')}:null};
function read(){try{let arr=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(arr)?arr.map(clean).filter(Boolean).filter((v,i,a)=>a.findIndex(x=>x.id===v.id)===i).slice(0,MAX):[]}catch{return []}}
let list=read();let app,cat='',diff=false,pinned=new Map(),products=new Map(),inflight=new Map();
const SNAP_KEY=KEY+':snapshots:catalog-3',SNAP_TTL=5*60*1000;
function snapContext(){return document.querySelector('[aria-label^="Выбрать город"]')?.getAttribute('aria-label')||''}
function snapRead(){try{const d=JSON.parse(localStorage.getItem(SNAP_KEY)||'{}');return d&&typeof d==='object'&&!Array.isArray(d)?d:{}}catch{return {}}}
function safeCart(href,id){try{const u=new URL(href||'',location.origin);return u.origin===location.origin&&u.pathname==='/klimat5ervis/category/cart/'&&u.searchParams.get('add')===id?u.pathname+u.search:''}catch{return ''}}
function snapGet(item){try{const e=snapRead()[item.id];if(!e||e.context!==snapContext()||!Number.isFinite(e.at)||Date.now()-e.at>SNAP_TTL||Date.now()<e.at)return null;const d=e.data,base=clean(d);if(!base||base.id!==item.id||d.ok!==true||typeof d.price!=='string')return null;const specs=new Map((Array.isArray(d.specs)?d.specs:[]).slice(0,250).filter(x=>Array.isArray(x)&&typeof x[0]==='string'&&Array.isArray(x[1])&&x[1].length===2&&x[1].every(v=>typeof v==='string')));return {...base,price:d.price.slice(0,100),old:String(d.old||'').slice(0,100),rating:String(d.rating||'').slice(0,10),count:String(d.count||'').slice(0,10),ratingLabel:String(d.ratingLabel||'').slice(0,500),series:d.series===true,photos:(Array.isArray(d.photos)?d.photos:[]).slice(0,5).map(imgOf).filter(Boolean),specs,cartLink:safeCart(d.cartLink,item.id),cat:group(base.path),ok:true,partial:d.partial===true}}catch{return null}}
function snapSave(r){try{if(!r?.ok||!list.some(x=>x.id===r.id))return;const all=snapRead(),out={};for(const it of list){const e=all[it.id];if(e&&Date.now()-e.at<=SNAP_TTL)out[it.id]=e}out[r.id]={at:Date.now(),context:snapContext(),data:{...r,specs:[...r.specs]}};localStorage.setItem(SNAP_KEY,JSON.stringify(out))}catch{}}
function captureSnapshot(item,card){try{if(!card)return;if(card.matches('.product-card[data-ks-product-card]')){const r=parse(document,item,location.href);snapSave(r);return}const priceBox=card.querySelector('.bottom .price,.product-item__price,.ks-pdp-analog-price');if(!priceBox)return;let price=text(priceBox.querySelector('.ks-catalog-sale-current,ins')),old=text(priceBox.querySelector('del'));if(!price){const p=priceBox.cloneNode(true);p.querySelectorAll('del,button').forEach(e=>e.remove());price=text(p)}if(!price)return;const rate=card.querySelector('.ks-catalog-rating[href]'),label=rate?.getAttribute('aria-label')||rate?.title||'',rating=text(rate?.querySelector('.ks-catalog-rating__value'))||label.match(/Средняя оценка\s*([\d.,]+)/)?.[1]||'',count=label.match(/(\d+)\s+отзыв/)?.[1]||text(rate?.querySelector('small')).replace(/\D/g,''),sku=card.querySelector('[data-ks-copy-sku]')?.getAttribute('data-ks-copy-sku')||'';const specs=new Map();if(sku)specs.set('артикул',['Артикул',sku]);const a=card.querySelector('a.product-image'),img=imgOf(a?.getAttribute('data-ks-hover-cover-src')||a?.querySelector('img')?.getAttribute('src')||item.img);let frames=[];try{const f=JSON.parse(a?.getAttribute('data-ks-hover-frames')||'[]');if(Array.isArray(f))frames=f}catch{}const photos=[...new Set([img,...frames.map(imgOf)].filter(Boolean))].slice(0,5);const cart=card.querySelector('a[href*="/klimat5ervis/category/cart/"][href*="add="]');snapSave({...item,price,old,img,photos,rating,count,ratingLabel:label,series:/серии/i.test(label),specs,cartLink:safeCart(cart?.getAttribute('href'),item.id),cat:group(item.path),ok:true,partial:true})}catch{}}
function restoreSnapshots(){for(const item of list){if(!products.has(item.id)){const saved=snapGet(item);if(saved)products.set(item.id,saved)}}}
function updateFloatingCompare(){const scroll=app?.querySelector('.ks-compare-scroll'),table=scroll?.querySelector('table'),mini=app?.querySelector('.ks-compare-float');if(!table||!mini)return;const header=document.querySelector('header.ks-shell-header'),top=Math.max(0,header?.getBoundingClientRect().bottom||0),head=table.tHead?.getBoundingClientRect(),rect=scroll.getBoundingClientRect(),end=table.getBoundingClientRect().bottom;const show=!!head&&head.bottom<=top+1&&end>top+Math.min(125,innerHeight*.25);mini.hidden=!show;if(!show)return;mini.style.left=Math.max(0,rect.left)+'px';mini.style.top=top+'px';mini.style.width=Math.min(rect.width,innerWidth-Math.max(0,rect.left))+'px';mini.querySelector('.ks-compare-float-track').style.width=table.getBoundingClientRect().width+'px';if(Math.abs(mini.scrollLeft-scroll.scrollLeft)>1)mini.scrollLeft=scroll.scrollLeft}
function mountFloatingCompare(selected,scroll,table){const mini=el('div','ks-compare-float');mini.hidden=true;mini.setAttribute('aria-label','Выбранные товары');const track=el('div','ks-compare-float-track');track.style.setProperty('--ks-compare-cols',String(selected.length));const controls=el('div','ks-compare-float-options');for(const [value,label] of [[false,'Все характеристики'],[true,'Только различия']]){const b=button(label,value===diff?'is-active':'',()=>{if(diff===value)return;diff=value;render()});b.disabled=value&&selected.length<2;b.setAttribute('aria-pressed',String(diff===value));controls.append(b)}track.append(controls);for(const r of selected){const card=el('div','ks-compare-float-product'),photo=anchor('',r.path,'ks-compare-float-photo');photo.setAttribute('aria-label',r.name||'Открыть товар');if(r.img||r.photos?.[0]){const i=el('img');i.src=r.photos?.[0]||r.img;i.alt='';photo.append(i)}card.append(photo);const price=el('div','ks-compare-float-price',r.price||'');if(r.ok&&r.old&&Number(String(r.old).replace(/\D/g,''))>Number(String(r.price).replace(/\D/g,''))){price.classList.add('is-sale');price.append(el('del','ks-compare-float-old',r.old))}card.append(price,anchor(r.name||'Товар',r.path,'ks-compare-float-name'));track.append(card)}mini.append(track);app.append(mini);scroll.addEventListener('scroll',()=>{if(!mini.hidden&&Math.abs(mini.scrollLeft-scroll.scrollLeft)>1)mini.scrollLeft=scroll.scrollLeft},{passive:true});mini.addEventListener('scroll',()=>{if(!mini.hidden&&Math.abs(mini.scrollLeft-scroll.scrollLeft)>1)scroll.scrollLeft=mini.scrollLeft},{passive:true});updateFloatingCompare()}
function compareOverflow(){const scroll=app?.querySelector('.ks-compare-scroll'),table=scroll?.querySelector('table');if(!table)return;const needs=table.getBoundingClientRect().width>scroll.clientWidth+1;scroll.classList.toggle('ks-compare-horizontal',needs);scroll.tabIndex=needs?0:-1}
function put(){try{localStorage.setItem(KEY,JSON.stringify(list))}catch{}sync();if(app)refresh()}
function group(path){return path.split('/category/')[1]?.split('/')[0]||'other'}
function groupName(id){return groups[id]||'Оборудование'}
function status(msg){let n=document.getElementById('ks-compare-toast');if(!n){n=document.createElement('div');n.id='ks-compare-toast';n.setAttribute('role','status');document.body.append(n)}n.replaceChildren(document.createTextNode(msg));if(list.length){let a=document.createElement('a');a.href=ROOT;a.textContent='Перейти к сравнению';n.append(a)}n.classList.add('is-visible');clearTimeout(status.timer);status.timer=setTimeout(()=>n.classList.remove('is-visible'),2800)}
function toggle(item,card){if(list.some(r=>r.id===item.id)){list=list.filter(r=>r.id!==item.id);put();return}if(list.length>=MAX){status('Можно сравнить до '+MAX+' товаров');return}list.push(item);captureSnapshot(item,card);put();}
function fromCard(card){let pdp=card.matches('.product-card[data-ks-product-card]'),a=pdp?null:(card.querySelector('a.product-image[data-ks-catalog-item-id]')||card.querySelector('a[href*="/klimat5ervis/category/"]:not([href*="/cart/"])')),btn=card.querySelector('.ks-catalog-favorite,.product-card__wish-list-link');let id=pdp?card.getAttribute('data-ks-product-card'):(a?.getAttribute('data-ks-catalog-item-id')||card.getAttribute('data-item-id')||card.getAttribute('data-ks-item-id')||btn?.getAttribute('data-item-id')||card.querySelector('a[href*="?add="]')?.href.match(/[?&]add=(\d+)/)?.[1]);let path=pdp?location.pathname:pathOf(a?.href);let name=pdp?text(card.querySelector('h1')||document.querySelector('h1')):text(card.querySelector('h2 a,.product-item__title,.ks-pdp-analog-title,.product-item__name')||a);let img=card.querySelector('a.product-image img,.gallery img[data-ks-pdp-photo],img');return clean({id,path,name,img:img?.getAttribute('data-ks-photo-full')||img?.getAttribute('src')})}
function sync(){let ids=new Set(list.map(r=>r.id));document.querySelectorAll('[data-ks-compare-count]').forEach(n=>{n.textContent=list.length;n.closest('a')?.setAttribute('aria-label','Сравнение: '+list.length+' '+plural(list.length,'товар','товара','товаров'))});document.querySelectorAll('.'+T).forEach(b=>{let active=ids.has(b.dataset.compareId);b.classList.toggle('is-active',active);b.setAttribute('aria-pressed',String(active));b.setAttribute('aria-label',active?'Убрать из сравнения':'Добавить в сравнение');b.title=active?'Убрать из сравнения':'Добавить в сравнение';let s=b.querySelector('span');if(s)s.textContent=active?'В сравнении':'Сравнить'})}
function scan(root=document){let cards=[...root.querySelectorAll(selector)];if(root.matches?.(selector))cards.unshift(root);for(let card of cards){if(card.querySelector('.'+T))continue;let item=fromCard(card);if(!item)continue;let pdp=card.matches('.product-card[data-ks-product-card]'),b=document.createElement('button');b.type='button';b.className=T+(pdp?' ks-compare-pdp':' ks-compare-card');b.dataset.compareId=item.id;b.innerHTML=icon;b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();toggle(item,card)});if(pdp){let dest=card.querySelector('.product-card__buttons');if(!dest)continue;dest.append(b)}else{card.classList.add('ks-compare-host-card');
const row=card.querySelector(':scope > .product-item__top, :scope > .ks-pdp-analog-top');
if(row && card.matches('.additional-goods--watched .product-item, .ks-pdp-analog-card')){
  row.insertBefore(b,row.querySelector(':scope > .ks-catalog-favorite'));
}else card.append(b)}}sync()}
function el(tag,cls,txt){let n=document.createElement(tag);if(cls)n.className=cls;if(txt!=null)n.textContent=txt;return n}
function button(txt,cls,action){let n=el('button',cls,txt);n.type='button';n.addEventListener('click',action);return n}
function anchor(txt,href,cls){let n=el('a',cls,txt);n.href=href;return n}
const normalized=s=>String(s||'').trim().toLowerCase().replace(/\s+/g,' ');const plural=(n,a,b,c)=>{n=Number(n)||0;let v=n%100;return v>=11&&v<=14?c:n%10===1?a:n%10>=2&&n%10<=4?b:c};const aliases={'хладагент':'тип хладагента','хладопроизводительность':'мощность охлаждения','теплопроизводительность':'мощность обогрева','потребляемая мощность (обогрев)':'потр. мощность (обогрев)','потребляемая мощность (охлаждение)':'потр. мощность (охлаждение)','инверторное управление':'инвертор'};const specKey=k=>aliases[normalized(k)]||normalized(k);const valKey=v=>normalized(v).replace(/(\d),(\d)/g,'$1.$2').replace(/\s+/g,'');
function parse(doc,item,finalURL){let card=doc.querySelector('.product-card[data-ks-product-card]');if(!card||card.getAttribute('data-ks-product-card')!==item.id)throw Error('Товар недоступен');const name=text(card.querySelector('h1')||doc.querySelector('h1'))||item.name;let priceBox=card.querySelector('.product-card__price'),price=text(priceBox?.querySelector('ins')),old=text(priceBox?.querySelector('del'));if(!price&&priceBox){let clone=priceBox.cloneNode(true);clone.querySelectorAll('del,button').forEach(n=>n.remove());price=text(clone)}if(!price)price='Уточняйте цену';let im=card.querySelector('.gallery[data-ks-native-gallery-item] img[data-ks-pdp-photo],.gallery img[data-ks-pdp-photo],.gallery img');let image=imgOf(im?.getAttribute('data-ks-photo-full')||im?.getAttribute('src')||item.img);let photoNodes=card.querySelectorAll('.gallery[data-ks-native-gallery-item] img[data-ks-pdp-photo]');if(!photoNodes.length)photoNodes=card.querySelectorAll('.gallery img[data-ks-pdp-photo]');if(!photoNodes.length)photoNodes=card.querySelectorAll('.gallery img');let photos=[...new Set([image,...Array.from(photoNodes).slice(1,5).map(n=>imgOf(n.getAttribute('src')||n.getAttribute('data-ks-photo-full')))].filter(Boolean))].slice(0,5);let specs=new Map();function add(k,v){k=k.replace(/\s*:\s*$/,'').trim();let key=specKey(k);if(k&&v&&!specs.has(key))specs.set(key,[key==='тип хладагента'?'Тип хладагента':key==='инвертор'?'Инвертор':k,v])}let sku=card.querySelector('button[data-ks-copy-sku]');if(sku)add('Артикул',sku.getAttribute('data-ks-copy-sku')||text(sku).replace(/^Артикул:\s*/,''));let rate=card.querySelector('.ks-pdp-reviews-link');let rating=text(rate?.querySelector('.ks-pdp-rating-value'));let ratingLabel=rate?.getAttribute('aria-label')||'';if(!rating){let m=ratingLabel.match(/Средняя оценка\s*([\d.,]+)/);rating=m?.[1]||''}let count=ratingLabel.match(/(\d+)\s+отзыв/)?.[1]||'';let series=/серии/i.test(ratingLabel);try{series=series||JSON.parse(rate?.getAttribute('data-ks-review-popover')||'{}').family===true}catch{}if(rating)add(series?'Рейтинг серии':'Рейтинг товара',rating+(count?' ('+count+' '+plural(count,'отзыв','отзыва','отзывов')+')':''));let area=card.querySelector('.ks-pdp-summary__area,.ks-pdp-area');if(area)add('Рекомендуемая площадь',text(area).replace(/^Рекомендуемая площадь\s*/i,''));doc.querySelectorAll('#tabs-2 [data-ks-spec-row],#tabs-2 dl > div,dl.ks-pdp-summary__facts > div').forEach(r=>{let dt=r.querySelector('dt'),dd=r.querySelector('dd');if(dt&&dd)add(text(dt),text(dd))});if(specs.size<4)doc.querySelectorAll('#tabs-2 tr').forEach(r=>{let a=r.querySelectorAll('th,td');if(a.length===2)add(text(a[0]),text(a[1]))});let cart=card.querySelector('a[href*="/klimat5ervis/category/cart/"][href*="add="]');let cartLink='';if(cart){let u=new URL(cart.getAttribute('href'),location.origin);if(u.origin===location.origin&&u.pathname==='/klimat5ervis/category/cart/'&&u.searchParams.get('add')===item.id)cartLink=u.pathname+u.search}return {...item,path:pathOf(finalURL)||item.path,name,price,old,img:image,photos,specs,rating,count,series,ratingLabel,cartLink,cat:group(pathOf(finalURL)||item.path),ok:true}}
async function load(item){if(products.get(item.id)?.ok&&!products.get(item.id)?.partial)return;if(inflight.has(item.id))return inflight.get(item.id);let job=(async()=>{try{let ctl=new AbortController();let timer=setTimeout(()=>ctl.abort(),12000);let r;try{r=await fetch(item.path,{credentials:'same-origin',signal:ctl.signal})}finally{clearTimeout(timer)}if(!r.ok||!pathOf(r.url))throw Error('Товар недоступен');let d=new DOMParser().parseFromString(await r.text(),'text/html');const record=parse(d,item,r.url);products.set(item.id,record);snapSave(record)}catch{products.set(item.id,{...item,cat:group(item.path),ok:false,specs:new Map(),price:'Не удалось обновить'})}finally{inflight.delete(item.id)}})();inflight.set(item.id,job);return job}
let rev=0;async function refresh(){let gen=++rev;if(!app)return;restoreSnapshots();render();let todo=list.filter(r=>!products.has(r.id)||products.get(r.id)?.partial);for(let i=0;i<todo.length;i+=3){await Promise.all(todo.slice(i,i+3).map(load));if(gen!==rev)return;render()}}
function deleteIds(ids){list=list.filter(r=>!ids.has(r.id));put()}
function modelCard(r){
 const box=el('div','ks-compare-model ks-compare-catalog-tile');
 const del=button('×','ks-compare-remove',()=>deleteIds(new Set([r.id])));del.setAttribute('aria-label','Убрать из сравнения: '+(r.name||'товар'));del.title='Убрать товар';box.append(del);
 const sale=!!(r.ok&&r.old&&Number(String(r.old).replace(/\D/g,''))>Number(String(r.price).replace(/\D/g,'')));if(sale){box.classList.add('is-sale');box.append(el('span','ks-compare-sale','РАСПРОДАЖА'))}
 const a=anchor('',r.path,'ks-compare-img');a.setAttribute('aria-label',r.name||'Открыть товар');const photos=(r.photos?.length?r.photos:[r.img]).filter(Boolean);const dots=el('div','ks-compare-dots');let active=0;
 if(photos.length){const i=el('img');i.src=photos[0];i.alt=r.name||'';i.loading='eager';i.decoding='async';a.append(i);if(photos.length>1){dots.setAttribute('role','group');dots.setAttribute('aria-label','Фотографии товара');const setSlide=n=>{n=Math.max(0,Math.min(photos.length-1,n));if(n===active)return;active=n;i.src=photos[n];dots.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===n)))};photos.forEach((_,n)=>{const b=button('','',()=>setSlide(n));b.setAttribute('aria-label','Фото '+(n+1));b.setAttribute('aria-pressed',String(n===0));b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')setSlide(n)});dots.append(b)});a.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const q=a.getBoundingClientRect();setSlide(Math.floor((e.clientX-q.left)/q.width*photos.length))});a.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&!dots.contains(e.relatedTarget))setSlide(0)})}}else a.append(el('span','ks-compare-noimg','Фото'));
 box.append(a,dots);
 if(r.ok){const line=el('div','ks-compare-prices');line.append(el('strong','',r.price));if(sale)line.append(el('del','',r.old));box.append(line);
 const meta=el('div','ks-compare-meta');const score=Number(String(r.rating||'').replace(',','.'));if(Number.isFinite(score)&&score>0&&score<=5){const rating=anchor('',r.path+'#tabs-ks-reviews','ks-compare-stars');const value=el('span','ks-compare-score',r.rating);const stars=el('span','ks-compare-star-grid');stars.setAttribute('aria-hidden','true');for(let n=0;n<5;n++){const star=el('span','ks-compare-star');star.style.setProperty('--ks-star-fill',Math.max(0,Math.min(100,(score-n)*100))+'%');stars.append(star)}rating.append(value,stars);if(r.count)rating.append(el('small','ks-compare-rating-count','('+r.count+')'));let description=r.ratingLabel||('Средняя оценка '+r.rating+' из 5; оценок: '+(r.count||0));if(r.series&&!/серии/i.test(description))description='Оценки серии. '+description;rating.title=description.replace(/\.\s*Открыть отзывы\.?$/i,'');rating.setAttribute('aria-label',description);meta.append(rating)}
 const sku=r.specs?.get('артикул')?.[1];if(sku){let timer;const copy=button(sku,'ks-compare-sku ks-compare-copy-sku',async()=>{let ok=false;try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(sku);ok=true}}catch{}if(!ok){const t=el('textarea');t.value=sku;t.setAttribute('readonly','');t.style.cssText='position:fixed;left:-9999px;top:0;';document.body.append(t);t.select();try{ok=document.execCommand('copy')}catch{}t.remove();copy.focus({preventScroll:true})}copy.dataset.ksCopyState=ok?'copied':'error';clearTimeout(timer);timer=setTimeout(()=>delete copy.dataset.ksCopyState,1600)});copy.title='Скопировать артикул '+sku;copy.setAttribute('aria-label',copy.title);const icon=el('span','ks-compare-copy-icon');icon.setAttribute('aria-hidden','true');copy.append(icon);meta.append(copy)}box.append(meta)}else box.append(el('div','ks-compare-muted',r.price||'Загрузка…'));
 const name=anchor(r.name||'Товар',r.path,'ks-compare-model-name');name.title=r.name||'Товар';box.append(name);if(r.cartLink){const buy=anchor('В корзину',r.cartLink,'ks-compare-buy');buy.rel='nofollow';box.append(buy)}else box.append(anchor('К товару',r.path,'ks-compare-buy ks-compare-buy-alt'));return box
}
function render(){if(!app)return;let oldScroll=app.querySelector('.ks-compare-scroll'),sx=oldScroll?.scrollLeft||0,sy=oldScroll?.scrollTop||0;app.replaceChildren();let all=el('div','ks-compare-top');all.append(el('p','ks-compare-count',list.length?'Выбрано товаров: '+list.length:'Список пока пуст'));if(list.length)all.append(button('Очистить сравнение','ks-compare-quiet',()=>deleteIds(new Set(list.map(r=>r.id)))));app.append(all);if(!list.length){let empty=el('div','ks-compare-empty');empty.append(el('div','ks-compare-empty-icon'));empty.firstChild.innerHTML=icon;empty.append(el('h2','','Добавьте товары для сравнения'),el('p','','Нажмите значок сравнения в каталоге или карточке товара. Выбранные модели сохранятся в этом браузере.'),anchor('Перейти в каталог','/klimat5ervis/category/','ks-compare-buy'));app.append(empty);return}
let rs=list.map(r=>products.get(r.id)||{...r,cat:group(r.path),specs:new Map()});let cats=[...new Set(rs.map(r=>r.cat))];if(!cats.includes(cat))cat=cats[0];let tabs=el('div','ks-compare-tabs');tabs.setAttribute('aria-label','Категории сравнения');for(let c of cats){let b=button(groupName(c)+' · '+rs.filter(r=>r.cat===c).length,c===cat?'is-active':'',()=>{cat=c;render()});b.setAttribute('aria-pressed',String(c===cat));tabs.append(b)}app.append(tabs);let selected=rs.filter(r=>r.cat===cat);if(selected.length<2)diff=false;let controls=el('div','ks-compare-controls'),opts=el('div','ks-compare-segment');for(let [value,label] of [[false,'Все характеристики'],[true,'Только различия']]){let b=button(label,diff===value?'is-active':'',()=>{diff=value;render()});b.disabled=value&&selected.length<2;b.setAttribute('aria-pressed',String(diff===value));opts.append(b)}controls.append(opts,button('Очистить категорию','ks-compare-quiet',()=>deleteIds(new Set(selected.map(r=>r.id)))));app.append(controls);
if(selected.some(r=>!products.has(r.id))){const waiting=el('p','ks-compare-loading','Загружаем товары…');waiting.setAttribute('role','status');app.append(waiting);return;}let scroll=el('div','ks-compare-scroll');scroll.tabIndex=0;scroll.setAttribute('aria-label','Таблица сравнения товаров, прокручивается');let table=el('table','ks-compare-table');table.style.setProperty('--ks-compare-cols',String(selected.length));let head=el('thead'),hr=el('tr'),th=el('th','ks-compare-label ks-compare-head-label');th.scope='col';th.setAttribute('aria-label','Характеристики');hr.append(th);selected.forEach(r=>{let h=el('th','ks-compare-product');h.scope='col';h.append(modelCard(r));hr.append(h)});head.append(hr);table.append(head);if(selected.some(r=>r.partial)){const loading=el('tbody'),tr=el('tr'),td=el('td','ks-compare-loading','Загружаем характеристики…');td.colSpan=selected.length+1;td.setAttribute('role','status');tr.append(td);loading.append(tr);table.append(loading);scroll.append(table);app.append(scroll);compareOverflow();scroll.scrollLeft=sx;return;}let body=el('tbody'),keys=new Map();selected.forEach(r=>r.specs?.forEach((v,k)=>{if(!keys.has(k))keys.set(k,v[0])}));let pin=pinned.get(cat)||new Set();pinned.set(cat,pin);let rows=[...keys].filter(([k])=>!diff||selected.length<2||new Set(selected.map(r=>valKey(r.specs?.get(k)?.[1]))).size>1);let rowId=0;function section(label){const tr=el('tr','ks-compare-section-row'),cell=el('th','ks-compare-section-title',label);cell.colSpan=selected.length+1;tr.append(cell);body.append(tr)}
 function message(label){const tr=el('tr','ks-compare-message-row'),cell=el('td','ks-compare-muted',label);cell.colSpan=selected.length+1;tr.append(cell);body.append(tr)}
 function specRow([k,label],important=false){const head=el('tr','ks-compare-spec ks-compare-spec-label'),h=el('th','ks-compare-label ks-compare-field');h.scope='row';h.id='ks-compare-field-'+(++rowId);head.dataset.ksSpecKey=k;head.dataset.ksSpecSection=important?'important':'all';const l=el('label','ks-compare-check'),cb=el('input');cb.type='checkbox';cb.checked=pin.has(k);cb.addEventListener('change',()=>{const y=head.getBoundingClientRect().top;const sect=head.dataset.ksSpecSection;cb.checked?pin.add(k):pin.delete(k);render();const next=[...app.querySelectorAll('.ks-compare-spec-label')].find(e=>e.dataset.ksSpecKey===k&&e.dataset.ksSpecSection===sect);if(next){const shift=next.getBoundingClientRect().top-y;if(Math.abs(shift)>1)window.scrollBy(0,shift);next.querySelector('input')?.focus({preventScroll:true})}});l.append(cb,el('span','',label));h.append(l);head.append(h);const different=new Set(selected.map(r=>valKey(r.specs?.get(k)?.[1]))).size>1;selected.forEach(r=>{const val=r.specs?.get(k)?.[1],td=el('td',different&&selected.length>1?'ks-compare-distinct':'',val||'—');td.setAttribute('headers',h.id);head.append(td)});body.append(head)}
 const chosen=rows.filter(([k])=>pin.has(k));section('Важные характеристики');if(chosen.length)chosen.forEach(r=>specRow(r,true));else message('Выберите характеристики ниже');section('Характеристики оборудования');rows.forEach(r=>specRow(r,false));if(!rows.length)message(selected.some(r=>!products.has(r.id))?'Загружаем данные…':diff?'Нет различий в доступных характеристиках':'Характеристики не указаны');table.append(body);scroll.append(table);app.append(scroll);compareOverflow();scroll.scrollLeft=sx;mountFloatingCompare(selected,scroll,table);}
function init(){window.addEventListener('resize',()=>{compareOverflow();updateFloatingCompare()},{passive:true});window.addEventListener('scroll',updateFloatingCompare,{passive:true});app=document.getElementById('ks-compare-app');scan();if(app)refresh();let timer;new MutationObserver(records=>{if(records.some(r=>Array.from(r.addedNodes).some(n=>n.nodeType===1&&(n.matches?.(selector)||n.querySelector?.(selector))))){clearTimeout(timer);timer=setTimeout(()=>scan(),80)}}).observe(document.body,{childList:true,subtree:true});window.addEventListener('storage',e=>{if(e.key===KEY){list=read();sync();if(app)refresh()}});window.addEventListener('pageshow',()=>{list=read();sync();if(app)refresh()})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();})();

;
;/* fe2d18f717700cb9f294.js */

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

;
;/* 871b44e28c49b2bf1fa4.js */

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

;
;/* 22931386e382a32378e8.js */

(function () {
  'use strict';
  const sections = [
    ['nastennye-split-sistemy','Бытовые сплит-системы','настенные бытовые сплит системы кондиционеры'],
    ['multi-split-sistemy','Мульти сплит-системы','мульти мультисплит блок наружный внутренний'],
    ['kanalnye-split-sistemy','Канальные кондиционеры','канальные канальный канальник'],
    ['kassetnye-split-sistemy','Кассетные кондиционеры','кассетные кассетный кассета'],
    ['napolno-potolochnye-split-sistemy','Напольно-потолочные','напольные потолочные напольно потолочные потолочный напольный'],
    ['brizery-i-ventilyatsiya','Вентиляция для квартиры и офиса','бризер вентиляция приточная'],
    ['promyshlennye-kondicionery','Промышленные кондиционеры','промышленный vrf mrv чиллер фанкойл'],
    ['multizonalnye-sistemy-mrv','Мультизональные системы MRV','мультизональный mrv vrf'],
    ['chillery-i-fankoyly','Чиллеры и фанкойлы','чиллер фанкойл'],
    ['teplovye-nasosy','Тепловые насосы','тепловой насос'],
        ['teplovoe-oborudovanie','Тепловое оборудование','конвектор тепловая завеса тепловая пушка обогреватель тепловентилятор дестратификатор'],
    ['vnutrennie-i-naruzhnye-bloki','Внутренние и наружные блоки','блок внутренний наружный'],
    ['kolonnye-i-konsolnye-konditsionery','Колонные и консольные','колонный консольный'],
  ];
  const clean = v => String(v).normalize('NFKC').toLocaleLowerCase('ru-RU').replace(/ё/g,'е').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  function findSections(raw) {
    const q = clean(raw);
    if (q.length < 2) return [];
    const parts = q.split(' ');
    return sections.filter(s => {
      const label = clean(s[1]+' '+s[2]);
      return parts.every(t => label.split(' ').some(w => w.startsWith(t)));
    }).slice(0,3);
  }
  function lookup(raw, form, signal) {
    const target = new URL('/klimat5ervis/assets/unified-shell-20261117/catalog-smart-suggest-20261204.php', location.origin);
    target.searchParams.set('q', raw);
    if (!form.classList.contains('ks-shell-desktop-search')) {
      const path = new URL(form.action, location.origin).pathname;
      const m = /^\/klimat5ervis\/category\/([a-z0-9-]+(?:\/[a-z0-9-]+)*)\/$/.exec(path);
      if (m) target.searchParams.set('scope', m[1]);
    }
    return fetch(target.href, {signal, credentials:'omit', cache:'no-store', headers:{Accept:'application/json'}})
      .then(r => {if (!r.ok) throw new Error('Search unavailable'); return r.json();})
      .then(d => Array.isArray(d.products) ? d.products.filter(p => Number.isInteger(p.id) && typeof p.title === 'string' && /^\/klimat5ervis\/category\/(?:[a-z0-9_-]+\/){2,}$/i.test(p.url)).slice(0,8) : [])
      .catch(e => {if (e && e.name === 'AbortError') return null; return null;});
  }
  const searchPanelId = 'ks-search-suggestions';
  const searchTargets = [
    ['form.ks-shell-desktop-search', 'input[name="q"]', searchPanelId],
    ['main.mh form.catalog-search.mh-search', 'input#home-query[name="q"]', searchPanelId + '-home'],
    ['main form.catalog-search', 'input#catalog-query[name="q"]', searchPanelId + '-catalog']
  ];
  let activeSearchClose;
  const starterCache = new Map();
  function allResults(form, raw) {
    if (form.classList.contains('ks-shell-desktop-search')) {
      const result = new URL('/klimat5ervis/category/', location.origin);
      result.searchParams.set('q', raw);
      return result.pathname + result.search;
    }
    const result = new URL(form.action, location.origin);
    result.search = new URLSearchParams(new FormData(form)).toString();
    result.searchParams.set('q', raw);
    result.searchParams.delete('page');
    if (raw.trim()) result.searchParams.set('sort','relevance');
    return result.pathname + result.search;
  }
  function installForm(form, input, panelId) {
    if (!input || form.querySelector('.ks-search-suggestions')) return;
    const panel = document.createElement('div');
    panel.id = panelId;
    form.classList.add('ks-catalog-suggest-ready');
    panel.className = 'ks-search-suggestions';
    panel.setAttribute('role','listbox');
    panel.setAttribute('aria-label','Подсказки каталога');
    panel.hidden = true;
    form.append(panel);
    const live = document.createElement('p');
    live.className = 'ks-search-status';
    live.setAttribute('role','status');
    form.append(live);
    input.setAttribute('role','combobox');
    input.setAttribute('aria-autocomplete','list');
    input.setAttribute('aria-controls',panel.id);
    input.setAttribute('aria-expanded','false');
    input.setAttribute('autocomplete','off');
    let timer, coverTimer, coverJob, serial = 0, selected = -1, options = [], composing = false;
    function close() {
      if (activeSearchClose === close) activeSearchClose = undefined;
      serial++;
      clearTimeout(timer);
      clearTimeout(coverTimer);
      coverJob?.abort();
      panel.hidden = true;
      options = [];
      selected = -1;
      input.setAttribute('aria-expanded','false');
      input.removeAttribute('aria-activedescendant');
      live.textContent = '';
    }
    function link(href, title, subtitle, thumb) {
      const a = document.createElement('a');
      a.className = 'ks-search-option';
      a.href = href;
      a.role = 'option';
      a.id = panel.id + '-item-' + options.length;
      a.tabIndex = -1;
      a.setAttribute('aria-selected','false');
      const name = document.createElement('span');
      name.className = 'ks-search-option-title';
      name.textContent = title;
      let copy=a;
      if (thumb) {
        const wrap=document.createElement('span');
        wrap.className='ks-search-option-thumb';
        const img=document.createElement('img');
        img.alt='';
        img.width=48;
        img.height=36;
        img.decoding='async';
        img.loading='lazy';
        img.addEventListener('error',()=>img.remove(),{once:true});
        img.src=thumb;
        wrap.append(img);
        copy=document.createElement('span');
        copy.className='ks-search-option-copy';
        a.classList.add('ks-search-option--product');
        a.append(wrap,copy);
      }
      copy.append(name);
      if (subtitle) {
        const sub = document.createElement('small');
        sub.textContent = subtitle;
        copy.append(sub);
      }
      options.push(a);
      return a;
    }
    function addGroup(title, rows, compact=false) {
      if (!rows.length) return;
      const group = document.createElement('div');
      group.className = 'ks-search-group';
      if(compact) group.classList.add('ks-search-group--compact');
      group.role = 'group';
      group.setAttribute('aria-label',title);
      const heading = document.createElement('div');
      heading.className = 'ks-search-group-title';
      heading.setAttribute('aria-hidden','true');
      heading.textContent = title;
      group.append(heading,...rows.map(row=>link(...row)));
      panel.append(group);
    }
    function renderStarter(raw,products,pending) {
      const previous=options[selected]?.getAttribute('href');
      options=[];selected=-1;input.removeAttribute('aria-activedescendant');
      panel.replaceChildren();panel.dataset.ksStarter='true';
      const quick=['nastennye-split-sistemy','multi-split-sistemy','brizery-i-ventilyatsiya','teplovye-nasosy'];
      addGroup('Разделы каталога',quick.map(id=>sections.find(s=>s[0]===id)).filter(Boolean).map(s=>['/klimat5ervis/category/'+s[0]+'/',s[1],'']),true);
      addGroup('Поиск по брендам',['Ballu','Haier','MDV','Midea','Energolux','Hisense'].map(brand=>['/klimat5ervis/category/?q='+encodeURIComponent(brand)+'&sort=relevance',brand,'']),true);
      addGroup('Подборка товаров',products.slice(0,3).map(p=>[p.url,p.title,[p.brand,p.sku?'Арт. '+p.sku:'',p.price>0?new Intl.NumberFormat('ru-RU',{maximumFractionDigits:0}).format(p.price)+' ₽':'Уточняйте цену'].filter(Boolean).join(' · '),p.thumb]));
      if(pending){const status=document.createElement('div');status.className='ks-search-group-title';status.textContent='Подбираем товары…';panel.append(status);}
      const all=link('/klimat5ervis/category/','Весь каталог','');all.classList.add('ks-search-all');panel.append(all);
      panel.hidden=false;input.setAttribute('aria-expanded','true');
      if(previous) setActive(options.findIndex(a=>a.getAttribute('href')===previous),false);
      live.textContent='Быстрые подсказки: '+options.length;
    }
    function render(raw, local, products, pending) {
      const previous = options[selected]?.getAttribute('href');
      options = [];
      selected = -1;
      input.removeAttribute('aria-activedescendant');
      panel.replaceChildren();delete panel.dataset.ksStarter;
      addGroup('Разделы',local.map(s=>['/klimat5ervis/category/'+s[0]+'/',s[1],'']));
      addGroup('Товары',products.map(p=>[p.url,p.title,[p.brand,p.sku?'Арт. '+p.sku:'',p.price>0?new Intl.NumberFormat('ru-RU',{maximumFractionDigits:0}).format(p.price)+' ₽':'Уточняйте цену'].filter(Boolean).join(' · '),p.thumb]));
      const all = link(allResults(form, raw), 'Показать все результаты', '');
      all.classList.add('ks-search-all');
      if (pending || (!products.length && !local.length)) {
        const progress = document.createElement('div');
        progress.className='ks-search-group-title';
        progress.textContent=pending?'Ищем товары…':'Товары не найдены';
        panel.append(progress);
      }
      panel.append(all);
      panel.hidden = false;
      input.setAttribute('aria-expanded','true');
      if (previous) setActive(options.findIndex(a=>a.getAttribute('href')===previous),false);
      if (!pending) live.textContent = 'Подсказки: ' + (options.length - 1);
    }
    function setActive(n, scroll) {
      if (selected>=0) options[selected]?.setAttribute('aria-selected','false');
      selected = n;
      if (n<0 || !options[n]) { input.removeAttribute('aria-activedescendant'); return; }
      const el=options[n];
      el.setAttribute('aria-selected','true');
      input.setAttribute('aria-activedescendant',el.id);
      if (scroll) {
        const a=el.getBoundingClientRect(), b=panel.getBoundingClientRect();
        if(a.top < b.top) panel.scrollTop += a.top-b.top;
        if(a.bottom > b.bottom) panel.scrollTop += a.bottom-b.bottom;
      }
    }
    function update() {
      if (composing || document.activeElement !== input) return;
      if (activeSearchClose !== close) { activeSearchClose?.(); activeSearchClose = close; }
      const raw=input.value.trim(), normalized=clean(raw);
      clearTimeout(timer); clearTimeout(coverTimer); coverJob?.abort();
      if(normalized.length<2 && !/^\d$/.test(normalized)) {
        const token=++serial;
        const key=form.classList.contains('ks-shell-desktop-search')?'/klimat5ervis/category/':new URL(form.action,location.origin).pathname;
        const cached=starterCache.get(key);
        renderStarter(raw,cached||[],!cached);
        if(!cached){
          coverJob=new AbortController();
          lookup('',form,coverJob.signal).then(products=>{
            if(token!==serial||input.value.trim()!==raw||composing||document.activeElement!==input)return;
            if(products!==null)starterCache.set(key,products.slice(0,3));
            renderStarter(raw,products||[],false);
          });
        }
        return;
      }
      const token=++serial, local=findSections(raw);
      render(raw,local,[],true);
      const current=()=>token===serial && input.value.trim()===raw && !composing && document.activeElement===input;
      timer=setTimeout(()=>{
        if (!current()) return;
        coverJob=new AbortController();
        lookup(raw,form,coverJob.signal).then(products=>{
          if (!current()) return;
          render(raw,local,products||[],false);
        });
      },120);
    }
    form.addEventListener('submit',()=>{
      const sort=form.querySelector('input[name="sort"][type="hidden"]');
      if(sort && input.value.trim())sort.value='relevance';
    });
    input.addEventListener('input',update);
    input.addEventListener('focus',update);
    input.addEventListener('click',()=>{if(panel.hidden)update();});
    input.addEventListener('compositionstart',()=>{composing=true;close();});
    input.addEventListener('compositionend',()=>{composing=false;update();});
    input.addEventListener('keydown',event=>{
      if (event.isComposing || composing) return;
      if (event.key==='Escape' && !panel.hidden) { event.preventDefault(); close(); return; }
      if (panel.hidden || !options.length) return;
      if (event.key==='ArrowDown'||event.key==='ArrowUp') {
        event.preventDefault();
        setActive(selected<0 ? (event.key==='ArrowDown'?0:options.length-1) : (selected+(event.key==='ArrowDown'?1:-1)+options.length)%options.length,true);
      } else if (event.key==='Enter'&&selected>=0) {
        event.preventDefault();
        options[selected].click();
      } else if (event.key==='Tab') close();
    });
    document.addEventListener('pointerdown',e=>{if(!form.contains(e.target)) close();});
    window.addEventListener('pageshow',close);
  }
  function install() {
    for (const [selector, query, panelId] of searchTargets) {
      const form = document.querySelector(selector);
      const input = form?.querySelector(query);
      if (!input || form.method !== 'get' || new URL(form.action, location.origin).origin !== location.origin) continue;
      installForm(form, input, panelId);
    }
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',install,{once:true});
  else install();
}());

;
;/* 29c4979cea670d40c6af.js */
(()=>{'use strict';const selector='button, a, summary, input[type="button"], input[type="submit"], [role="button"]';const blue=c=>{const m=String(c).match(/rgba?\(\s*(\d+)[ ,]+(\d+)[ ,]+(\d+)(?:\s*[,/]\s*([\d.]+))?/i);if(!m)return false;const r=+m[1],g=+m[2],b=+m[3],a=m[4]===undefined?1:+m[4];return a>.5&&r<115&&b>140&&b>r+55&&b>g+28;};
function mark(el){if(!el||el.id==='ks-back-to-top')return;const s=getComputedStyle(el);let isBlue=blue(s.backgroundColor);if(!isBlue&&s.backgroundImage.startsWith('linear-gradient(')){const colors=s.backgroundImage.match(/rgba?\([^)]*\)/g)||[];isBlue=colors.length>0&&colors.every(blue);}if(isBlue)el.setAttribute('data-ks-blue-press','1');else if(el.hasAttribute('data-ks-blue-press'))el.removeAttribute('data-ks-blue-press');}
function scan(){document.querySelectorAll(selector).forEach(mark);}function handle(e){const t=e.target instanceof Element?e.target.closest(selector):null;if(t)mark(t);}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',scan,{once:true});else scan();document.addEventListener('pointerover',handle,{passive:true});document.addEventListener('pointerdown',handle,{passive:true,capture:true});document.addEventListener('focusin',handle);document.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter')handle(e);});})();

;
;/* 4c03b7d6301812b1dd17.js */
(() => {
  'use strict';
  const header = document.querySelector('.ks-shell-header');
  if (!header || !document.querySelector('#tabs-ks-reviews')) return;
  const update = () => document.documentElement.style.setProperty('--ks-review-sticky-header-height', Math.ceil(header.getBoundingClientRect().height) + 'px');
  update();
  if (typeof ResizeObserver === 'function') new ResizeObserver(update).observe(header);
  else window.addEventListener('resize', update, { passive:true });
})();

;
;/* c425c95c3a669e9cf1ba.js */
(() => {
  'use strict';

  // Keep only product-tab fragments in browser history. The native jQuery UI
  // widget remains responsible for visibility, ARIA, focus and keyboard control.
  const panels = {
    '#tabs-1': '#tabs-1',
    '#tabs-2': '#tabs-1',
    '#tabs-ks-analogs': '#tabs-ks-analogs',
    '#tabs-ks-reviews': '#tabs-ks-reviews'
  };
  const own = hash => Object.prototype.hasOwnProperty.call(panels, hash);
  let bound = false, ready = false, pendingPanel = null;

  function productTabs() {
    const root = document.querySelector('.product-tabs');
    return root && root.querySelector('#tabs-1') ? root : null;
  }

  function remember(hash) {
    if (!own(hash) || location.hash === hash) return;
    try {
      // No default anchor jump: existing PDP links retain their scroll behavior.
      history.pushState(history.state, '', hash);
    } catch (_) {
      location.hash = hash;
    }
  }

  function sync(resetEmpty) {
    const root = productTabs(), $ = window.jQuery;
    const hash = location.hash;
    const panel = own(hash) ? panels[hash] : (resetEmpty && !hash ? '#tabs-1' : '');
    if (!root || !$ || !$.fn.tabs || !panel || !root.classList.contains('ui-tabs')) return;
    const anchors = [...root.querySelectorAll('.ui-tabs-nav > li > a[href]')];
    const index = anchors.findIndex(a => a.getAttribute('href') === panel);
    if (index < 0) return;
    try {
      if ($(root).tabs('option', 'active') !== index) {
        pendingPanel = panel;
        $(root).tabs('option', 'active', index);
      }
    } catch (_) {
      pendingPanel = null;
    }
  }

  function bind() {
    const $ = window.jQuery;
    if (bound || !$) return;
    bound = true;
    $(document).on('tabscreate.ksPdpHash', '.product-tabs', function () {
      if (this === productTabs()) sync(false);
    });
    $(document).on('tabsactivate.ksPdpHash', '.product-tabs', function (_event, ui) {
      if (this !== productTabs()) return;
      const panel = ui && ui.newPanel && ui.newPanel[0] ? '#' + ui.newPanel[0].id : '';
      if (pendingPanel === panel) {
        pendingPanel = null;
        return;
      }
      pendingPanel = null;
      if (!ready || !own(panel)) return;
      if (panel === '#tabs-1' && location.hash === '#tabs-2') return;
      remember(panel);
    });
    sync(false);
  }

  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
    if (!link) return;
    const root = productTabs();
    if (!root) return;
    const hash = link.getAttribute('href');
    if (!own(hash)) return;
    const tabLink = root.contains(link) && link.closest('.ui-tabs-nav');
    const detailLink = link.matches('.ks-pdp-reviews-link, .ks-pdp-all-specs');
    if (!tabLink && !detailLink) return;
    // Remember the precise nested specs anchor even when the description is
    // already the active panel; the existing link handler still opens/scrolls.
    pendingPanel = null;
    remember(hash);
  }, true);

  function start() {
    bind();
    sync(false);
    ready = true;
  }
  bind();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind, { once: true });
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start, { once: true });
  window.addEventListener('hashchange', () => sync(true));
  window.addEventListener('popstate', () => sync(true));
})();

;
;/* f18d618548e811cc9d68.js */
/*! jQuery UI - v1.12.1 - 2019-05-28
* http://jqueryui.com
* Includes: widget.js, keycode.js, unique-id.js, widgets/tabs.js
* Copyright jQuery Foundation and other contributors; Licensed MIT */

(function(t){"function"==typeof define&&define.amd?define(["jquery"],t):t(jQuery)})(function(t){t.ui=t.ui||{},t.ui.version="1.12.1";var e=0,i=Array.prototype.slice;t.cleanData=function(e){return function(i){var s,n,o;for(o=0;null!=(n=i[o]);o++)try{s=t._data(n,"events"),s&&s.remove&&t(n).triggerHandler("remove")}catch(a){}e(i)}}(t.cleanData),t.widget=function(e,i,s){var n,o,a,r={},l=e.split(".")[0];e=e.split(".")[1];var h=l+"-"+e;return s||(s=i,i=t.Widget),t.isArray(s)&&(s=t.extend.apply(null,[{}].concat(s))),t.expr[":"][h.toLowerCase()]=function(e){return!!t.data(e,h)},t[l]=t[l]||{},n=t[l][e],o=t[l][e]=function(t,e){return this._createWidget?(arguments.length&&this._createWidget(t,e),void 0):new o(t,e)},t.extend(o,n,{version:s.version,_proto:t.extend({},s),_childConstructors:[]}),a=new i,a.options=t.widget.extend({},a.options),t.each(s,function(e,s){return t.isFunction(s)?(r[e]=function(){function t(){return i.prototype[e].apply(this,arguments)}function n(t){return i.prototype[e].apply(this,t)}return function(){var e,i=this._super,o=this._superApply;return this._super=t,this._superApply=n,e=s.apply(this,arguments),this._super=i,this._superApply=o,e}}(),void 0):(r[e]=s,void 0)}),o.prototype=t.widget.extend(a,{widgetEventPrefix:n?a.widgetEventPrefix||e:e},r,{constructor:o,namespace:l,widgetName:e,widgetFullName:h}),n?(t.each(n._childConstructors,function(e,i){var s=i.prototype;t.widget(s.namespace+"."+s.widgetName,o,i._proto)}),delete n._childConstructors):i._childConstructors.push(o),t.widget.bridge(e,o),o},t.widget.extend=function(e){for(var s,n,o=i.call(arguments,1),a=0,r=o.length;r>a;a++)for(s in o[a])n=o[a][s],o[a].hasOwnProperty(s)&&void 0!==n&&(e[s]=t.isPlainObject(n)?t.isPlainObject(e[s])?t.widget.extend({},e[s],n):t.widget.extend({},n):n);return e},t.widget.bridge=function(e,s){var n=s.prototype.widgetFullName||e;t.fn[e]=function(o){var a="string"==typeof o,r=i.call(arguments,1),l=this;return a?this.length||"instance"!==o?this.each(function(){var i,s=t.data(this,n);return"instance"===o?(l=s,!1):s?t.isFunction(s[o])&&"_"!==o.charAt(0)?(i=s[o].apply(s,r),i!==s&&void 0!==i?(l=i&&i.jquery?l.pushStack(i.get()):i,!1):void 0):t.error("no such method '"+o+"' for "+e+" widget instance"):t.error("cannot call methods on "+e+" prior to initialization; "+"attempted to call method '"+o+"'")}):l=void 0:(r.length&&(o=t.widget.extend.apply(null,[o].concat(r))),this.each(function(){var e=t.data(this,n);e?(e.option(o||{}),e._init&&e._init()):t.data(this,n,new s(o,this))})),l}},t.Widget=function(){},t.Widget._childConstructors=[],t.Widget.prototype={widgetName:"widget",widgetEventPrefix:"",defaultElement:"<div>",options:{classes:{},disabled:!1,create:null},_createWidget:function(i,s){s=t(s||this.defaultElement||this)[0],this.element=t(s),this.uuid=e++,this.eventNamespace="."+this.widgetName+this.uuid,this.bindings=t(),this.hoverable=t(),this.focusable=t(),this.classesElementLookup={},s!==this&&(t.data(s,this.widgetFullName,this),this._on(!0,this.element,{remove:function(t){t.target===s&&this.destroy()}}),this.document=t(s.style?s.ownerDocument:s.document||s),this.window=t(this.document[0].defaultView||this.document[0].parentWindow)),this.options=t.widget.extend({},this.options,this._getCreateOptions(),i),this._create(),this.options.disabled&&this._setOptionDisabled(this.options.disabled),this._trigger("create",null,this._getCreateEventData()),this._init()},_getCreateOptions:function(){return{}},_getCreateEventData:t.noop,_create:t.noop,_init:t.noop,destroy:function(){var e=this;this._destroy(),t.each(this.classesElementLookup,function(t,i){e._removeClass(i,t)}),this.element.off(this.eventNamespace).removeData(this.widgetFullName),this.widget().off(this.eventNamespace).removeAttr("aria-disabled"),this.bindings.off(this.eventNamespace)},_destroy:t.noop,widget:function(){return this.element},option:function(e,i){var s,n,o,a=e;if(0===arguments.length)return t.widget.extend({},this.options);if("string"==typeof e)if(a={},s=e.split("."),e=s.shift(),s.length){for(n=a[e]=t.widget.extend({},this.options[e]),o=0;s.length-1>o;o++)n[s[o]]=n[s[o]]||{},n=n[s[o]];if(e=s.pop(),1===arguments.length)return void 0===n[e]?null:n[e];n[e]=i}else{if(1===arguments.length)return void 0===this.options[e]?null:this.options[e];a[e]=i}return this._setOptions(a),this},_setOptions:function(t){var e;for(e in t)this._setOption(e,t[e]);return this},_setOption:function(t,e){return"classes"===t&&this._setOptionClasses(e),this.options[t]=e,"disabled"===t&&this._setOptionDisabled(e),this},_setOptionClasses:function(e){var i,s,n;for(i in e)n=this.classesElementLookup[i],e[i]!==this.options.classes[i]&&n&&n.length&&(s=t(n.get()),this._removeClass(n,i),s.addClass(this._classes({element:s,keys:i,classes:e,add:!0})))},_setOptionDisabled:function(t){this._toggleClass(this.widget(),this.widgetFullName+"-disabled",null,!!t),t&&(this._removeClass(this.hoverable,null,"ui-state-hover"),this._removeClass(this.focusable,null,"ui-state-focus"))},enable:function(){return this._setOptions({disabled:!1})},disable:function(){return this._setOptions({disabled:!0})},_classes:function(e){function i(i,o){var a,r;for(r=0;i.length>r;r++)a=n.classesElementLookup[i[r]]||t(),a=e.add?t(t.unique(a.get().concat(e.element.get()))):t(a.not(e.element).get()),n.classesElementLookup[i[r]]=a,s.push(i[r]),o&&e.classes[i[r]]&&s.push(e.classes[i[r]])}var s=[],n=this;return e=t.extend({element:this.element,classes:this.options.classes||{}},e),this._on(e.element,{remove:"_untrackClassesElement"}),e.keys&&i(e.keys.match(/\S+/g)||[],!0),e.extra&&i(e.extra.match(/\S+/g)||[]),s.join(" ")},_untrackClassesElement:function(e){var i=this;t.each(i.classesElementLookup,function(s,n){-1!==t.inArray(e.target,n)&&(i.classesElementLookup[s]=t(n.not(e.target).get()))})},_removeClass:function(t,e,i){return this._toggleClass(t,e,i,!1)},_addClass:function(t,e,i){return this._toggleClass(t,e,i,!0)},_toggleClass:function(t,e,i,s){s="boolean"==typeof s?s:i;var n="string"==typeof t||null===t,o={extra:n?e:i,keys:n?t:e,element:n?this.element:t,add:s};return o.element.toggleClass(this._classes(o),s),this},_on:function(e,i,s){var n,o=this;"boolean"!=typeof e&&(s=i,i=e,e=!1),s?(i=n=t(i),this.bindings=this.bindings.add(i)):(s=i,i=this.element,n=this.widget()),t.each(s,function(s,a){function r(){return e||o.options.disabled!==!0&&!t(this).hasClass("ui-state-disabled")?("string"==typeof a?o[a]:a).apply(o,arguments):void 0}"string"!=typeof a&&(r.guid=a.guid=a.guid||r.guid||t.guid++);var l=s.match(/^([\w:-]*)\s*(.*)$/),h=l[1]+o.eventNamespace,c=l[2];c?n.on(h,c,r):i.on(h,r)})},_off:function(e,i){i=(i||"").split(" ").join(this.eventNamespace+" ")+this.eventNamespace,e.off(i).off(i),this.bindings=t(this.bindings.not(e).get()),this.focusable=t(this.focusable.not(e).get()),this.hoverable=t(this.hoverable.not(e).get())},_delay:function(t,e){function i(){return("string"==typeof t?s[t]:t).apply(s,arguments)}var s=this;return setTimeout(i,e||0)},_hoverable:function(e){this.hoverable=this.hoverable.add(e),this._on(e,{mouseenter:function(e){this._addClass(t(e.currentTarget),null,"ui-state-hover")},mouseleave:function(e){this._removeClass(t(e.currentTarget),null,"ui-state-hover")}})},_focusable:function(e){this.focusable=this.focusable.add(e),this._on(e,{focusin:function(e){this._addClass(t(e.currentTarget),null,"ui-state-focus")},focusout:function(e){this._removeClass(t(e.currentTarget),null,"ui-state-focus")}})},_trigger:function(e,i,s){var n,o,a=this.options[e];if(s=s||{},i=t.Event(i),i.type=(e===this.widgetEventPrefix?e:this.widgetEventPrefix+e).toLowerCase(),i.target=this.element[0],o=i.originalEvent)for(n in o)n in i||(i[n]=o[n]);return this.element.trigger(i,s),!(t.isFunction(a)&&a.apply(this.element[0],[i].concat(s))===!1||i.isDefaultPrevented())}},t.each({show:"fadeIn",hide:"fadeOut"},function(e,i){t.Widget.prototype["_"+e]=function(s,n,o){"string"==typeof n&&(n={effect:n});var a,r=n?n===!0||"number"==typeof n?i:n.effect||i:e;n=n||{},"number"==typeof n&&(n={duration:n}),a=!t.isEmptyObject(n),n.complete=o,n.delay&&s.delay(n.delay),a&&t.effects&&t.effects.effect[r]?s[e](n):r!==e&&s[r]?s[r](n.duration,n.easing,o):s.queue(function(i){t(this)[e](),o&&o.call(s[0]),i()})}}),t.widget,t.ui.keyCode={BACKSPACE:8,COMMA:188,DELETE:46,DOWN:40,END:35,ENTER:13,ESCAPE:27,HOME:36,LEFT:37,PAGE_DOWN:34,PAGE_UP:33,PERIOD:190,RIGHT:39,SPACE:32,TAB:9,UP:38},t.fn.extend({uniqueId:function(){var t=0;return function(){return this.each(function(){this.id||(this.id="ui-id-"+ ++t)})}}(),removeUniqueId:function(){return this.each(function(){/^ui-id-\d+$/.test(this.id)&&t(this).removeAttr("id")})}}),t.ui.escapeSelector=function(){var t=/([!"#$%&'()*+,./:;<=>?@[\]^`{|}~])/g;return function(e){return e.replace(t,"\\$1")}}(),t.ui.safeActiveElement=function(t){var e;try{e=t.activeElement}catch(i){e=t.body}return e||(e=t.body),e.nodeName||(e=t.body),e},t.widget("ui.tabs",{version:"1.12.1",delay:300,options:{active:null,classes:{"ui-tabs":"ui-corner-all","ui-tabs-nav":"ui-corner-all","ui-tabs-panel":"ui-corner-bottom","ui-tabs-tab":"ui-corner-top"},collapsible:!1,event:"click",heightStyle:"content",hide:null,show:null,activate:null,beforeActivate:null,beforeLoad:null,load:null},_isLocal:function(){var t=/#.*$/;return function(e){var i,s;i=e.href.replace(t,""),s=location.href.replace(t,"");try{i=decodeURIComponent(i)}catch(n){}try{s=decodeURIComponent(s)}catch(n){}return e.hash.length>1&&i===s}}(),_create:function(){var e=this,i=this.options;this.running=!1,this._addClass("ui-tabs","ui-widget ui-widget-content"),this._toggleClass("ui-tabs-collapsible",null,i.collapsible),this._processTabs(),i.active=this._initialActive(),t.isArray(i.disabled)&&(i.disabled=t.unique(i.disabled.concat(t.map(this.tabs.filter(".ui-state-disabled"),function(t){return e.tabs.index(t)}))).sort()),this.active=this.options.active!==!1&&this.anchors.length?this._findActive(i.active):t(),this._refresh(),this.active.length&&this.load(i.active)},_initialActive:function(){var e=this.options.active,i=this.options.collapsible,s=location.hash.substring(1);return null===e&&(s&&this.tabs.each(function(i,n){return t(n).attr("aria-controls")===s?(e=i,!1):void 0}),null===e&&(e=this.tabs.index(this.tabs.filter(".ui-tabs-active"))),(null===e||-1===e)&&(e=this.tabs.length?0:!1)),e!==!1&&(e=this.tabs.index(this.tabs.eq(e)),-1===e&&(e=i?!1:0)),!i&&e===!1&&this.anchors.length&&(e=0),e},_getCreateEventData:function(){return{tab:this.active,panel:this.active.length?this._getPanelForTab(this.active):t()}},_tabKeydown:function(e){var i=t(t.ui.safeActiveElement(this.document[0])).closest("li"),s=this.tabs.index(i),n=!0;if(!this._handlePageNav(e)){switch(e.keyCode){case t.ui.keyCode.RIGHT:case t.ui.keyCode.DOWN:s++;break;case t.ui.keyCode.UP:case t.ui.keyCode.LEFT:n=!1,s--;break;case t.ui.keyCode.END:s=this.anchors.length-1;break;case t.ui.keyCode.HOME:s=0;break;case t.ui.keyCode.SPACE:return e.preventDefault(),clearTimeout(this.activating),this._activate(s),void 0;case t.ui.keyCode.ENTER:return e.preventDefault(),clearTimeout(this.activating),this._activate(s===this.options.active?!1:s),void 0;default:return}e.preventDefault(),clearTimeout(this.activating),s=this._focusNextTab(s,n),e.ctrlKey||e.metaKey||(i.attr("aria-selected","false"),this.tabs.eq(s).attr("aria-selected","true"),this.activating=this._delay(function(){this.option("active",s)},this.delay))}},_panelKeydown:function(e){this._handlePageNav(e)||e.ctrlKey&&e.keyCode===t.ui.keyCode.UP&&(e.preventDefault(),this.active.trigger("focus"))},_handlePageNav:function(e){return e.altKey&&e.keyCode===t.ui.keyCode.PAGE_UP?(this._activate(this._focusNextTab(this.options.active-1,!1)),!0):e.altKey&&e.keyCode===t.ui.keyCode.PAGE_DOWN?(this._activate(this._focusNextTab(this.options.active+1,!0)),!0):void 0},_findNextTab:function(e,i){function s(){return e>n&&(e=0),0>e&&(e=n),e}for(var n=this.tabs.length-1;-1!==t.inArray(s(),this.options.disabled);)e=i?e+1:e-1;return e},_focusNextTab:function(t,e){return t=this._findNextTab(t,e),this.tabs.eq(t).trigger("focus"),t},_setOption:function(t,e){return"active"===t?(this._activate(e),void 0):(this._super(t,e),"collapsible"===t&&(this._toggleClass("ui-tabs-collapsible",null,e),e||this.options.active!==!1||this._activate(0)),"event"===t&&this._setupEvents(e),"heightStyle"===t&&this._setupHeightStyle(e),void 0)},_sanitizeSelector:function(t){return t?t.replace(/[!"$%&'()*+,.\/:;<=>?@\[\]\^`{|}~]/g,"\\$&"):""},refresh:function(){var e=this.options,i=this.tablist.children(":has(a[href])");e.disabled=t.map(i.filter(".ui-state-disabled"),function(t){return i.index(t)}),this._processTabs(),e.active!==!1&&this.anchors.length?this.active.length&&!t.contains(this.tablist[0],this.active[0])?this.tabs.length===e.disabled.length?(e.active=!1,this.active=t()):this._activate(this._findNextTab(Math.max(0,e.active-1),!1)):e.active=this.tabs.index(this.active):(e.active=!1,this.active=t()),this._refresh()},_refresh:function(){this._setOptionDisabled(this.options.disabled),this._setupEvents(this.options.event),this._setupHeightStyle(this.options.heightStyle),this.tabs.not(this.active).attr({"aria-selected":"false","aria-expanded":"false",tabIndex:-1}),this.panels.not(this._getPanelForTab(this.active)).hide().attr({"aria-hidden":"true"}),this.active.length?(this.active.attr({"aria-selected":"true","aria-expanded":"true",tabIndex:0}),this._addClass(this.active,"ui-tabs-active","ui-state-active"),this._getPanelForTab(this.active).show().attr({"aria-hidden":"false"})):this.tabs.eq(0).attr("tabIndex",0)},_processTabs:function(){var e=this,i=this.tabs,s=this.anchors,n=this.panels;this.tablist=this._getList().attr("role","tablist"),this._addClass(this.tablist,"ui-tabs-nav","ui-helper-reset ui-helper-clearfix ui-widget-header"),this.tablist.on("mousedown"+this.eventNamespace,"> li",function(e){t(this).is(".ui-state-disabled")&&e.preventDefault()}).on("focus"+this.eventNamespace,".ui-tabs-anchor",function(){t(this).closest("li").is(".ui-state-disabled")&&this.blur()}),this.tabs=this.tablist.find("> li:has(a[href])").attr({role:"tab",tabIndex:-1}),this._addClass(this.tabs,"ui-tabs-tab","ui-state-default"),this.anchors=this.tabs.map(function(){return t("a",this)[0]}).attr({role:"presentation",tabIndex:-1}),this._addClass(this.anchors,"ui-tabs-anchor"),this.panels=t(),this.anchors.each(function(i,s){var n,o,a,r=t(s).uniqueId().attr("id"),l=t(s).closest("li"),h=l.attr("aria-controls");e._isLocal(s)?(n=s.hash,a=n.substring(1),o=e.element.find(e._sanitizeSelector(n))):(a=l.attr("aria-controls")||t({}).uniqueId()[0].id,n="#"+a,o=e.element.find(n),o.length||(o=e._createPanel(a),o.insertAfter(e.panels[i-1]||e.tablist)),o.attr("aria-live","polite")),o.length&&(e.panels=e.panels.add(o)),h&&l.data("ui-tabs-aria-controls",h),l.attr({"aria-controls":a,"aria-labelledby":r}),o.attr("aria-labelledby",r)}),this.panels.attr("role","tabpanel"),this._addClass(this.panels,"ui-tabs-panel","ui-widget-content"),i&&(this._off(i.not(this.tabs)),this._off(s.not(this.anchors)),this._off(n.not(this.panels)))},_getList:function(){return this.tablist||this.element.find("ol, ul").eq(0)},_createPanel:function(e){return t("<div>").attr("id",e).data("ui-tabs-destroy",!0)},_setOptionDisabled:function(e){var i,s,n;for(t.isArray(e)&&(e.length?e.length===this.anchors.length&&(e=!0):e=!1),n=0;s=this.tabs[n];n++)i=t(s),e===!0||-1!==t.inArray(n,e)?(i.attr("aria-disabled","true"),this._addClass(i,null,"ui-state-disabled")):(i.removeAttr("aria-disabled"),this._removeClass(i,null,"ui-state-disabled"));this.options.disabled=e,this._toggleClass(this.widget(),this.widgetFullName+"-disabled",null,e===!0)},_setupEvents:function(e){var i={};e&&t.each(e.split(" "),function(t,e){i[e]="_eventHandler"}),this._off(this.anchors.add(this.tabs).add(this.panels)),this._on(!0,this.anchors,{click:function(t){t.preventDefault()}}),this._on(this.anchors,i),this._on(this.tabs,{keydown:"_tabKeydown"}),this._on(this.panels,{keydown:"_panelKeydown"}),this._focusable(this.tabs),this._hoverable(this.tabs)},_setupHeightStyle:function(e){var i,s=this.element.parent();"fill"===e?(i=s.height(),i-=this.element.outerHeight()-this.element.height(),this.element.siblings(":visible").each(function(){var e=t(this),s=e.css("position");"absolute"!==s&&"fixed"!==s&&(i-=e.outerHeight(!0))}),this.element.children().not(this.panels).each(function(){i-=t(this).outerHeight(!0)}),this.panels.each(function(){t(this).height(Math.max(0,i-t(this).innerHeight()+t(this).height()))}).css("overflow","auto")):"auto"===e&&(i=0,this.panels.each(function(){i=Math.max(i,t(this).height("").height())}).height(i))},_eventHandler:function(e){var i=this.options,s=this.active,n=t(e.currentTarget),o=n.closest("li"),a=o[0]===s[0],r=a&&i.collapsible,l=r?t():this._getPanelForTab(o),h=s.length?this._getPanelForTab(s):t(),c={oldTab:s,oldPanel:h,newTab:r?t():o,newPanel:l};e.preventDefault(),o.hasClass("ui-state-disabled")||o.hasClass("ui-tabs-loading")||this.running||a&&!i.collapsible||this._trigger("beforeActivate",e,c)===!1||(i.active=r?!1:this.tabs.index(o),this.active=a?t():o,this.xhr&&this.xhr.abort(),h.length||l.length||t.error("jQuery UI Tabs: Mismatching fragment identifier."),l.length&&this.load(this.tabs.index(o),e),this._toggle(e,c))},_toggle:function(e,i){function s(){o.running=!1,o._trigger("activate",e,i)}function n(){o._addClass(i.newTab.closest("li"),"ui-tabs-active","ui-state-active"),a.length&&o.options.show?o._show(a,o.options.show,s):(a.show(),s())}var o=this,a=i.newPanel,r=i.oldPanel;this.running=!0,r.length&&this.options.hide?this._hide(r,this.options.hide,function(){o._removeClass(i.oldTab.closest("li"),"ui-tabs-active","ui-state-active"),n()}):(this._removeClass(i.oldTab.closest("li"),"ui-tabs-active","ui-state-active"),r.hide(),n()),r.attr("aria-hidden","true"),i.oldTab.attr({"aria-selected":"false","aria-expanded":"false"}),a.length&&r.length?i.oldTab.attr("tabIndex",-1):a.length&&this.tabs.filter(function(){return 0===t(this).attr("tabIndex")}).attr("tabIndex",-1),a.attr("aria-hidden","false"),i.newTab.attr({"aria-selected":"true","aria-expanded":"true",tabIndex:0})},_activate:function(e){var i,s=this._findActive(e);s[0]!==this.active[0]&&(s.length||(s=this.active),i=s.find(".ui-tabs-anchor")[0],this._eventHandler({target:i,currentTarget:i,preventDefault:t.noop}))},_findActive:function(e){return e===!1?t():this.tabs.eq(e)},_getIndex:function(e){return"string"==typeof e&&(e=this.anchors.index(this.anchors.filter("[href$='"+t.ui.escapeSelector(e)+"']"))),e},_destroy:function(){this.xhr&&this.xhr.abort(),this.tablist.removeAttr("role").off(this.eventNamespace),this.anchors.removeAttr("role tabIndex").removeUniqueId(),this.tabs.add(this.panels).each(function(){t.data(this,"ui-tabs-destroy")?t(this).remove():t(this).removeAttr("role tabIndex aria-live aria-busy aria-selected aria-labelledby aria-hidden aria-expanded")}),this.tabs.each(function(){var e=t(this),i=e.data("ui-tabs-aria-controls");i?e.attr("aria-controls",i).removeData("ui-tabs-aria-controls"):e.removeAttr("aria-controls")}),this.panels.show(),"content"!==this.options.heightStyle&&this.panels.css("height","")},enable:function(e){var i=this.options.disabled;i!==!1&&(void 0===e?i=!1:(e=this._getIndex(e),i=t.isArray(i)?t.map(i,function(t){return t!==e?t:null}):t.map(this.tabs,function(t,i){return i!==e?i:null})),this._setOptionDisabled(i))},disable:function(e){var i=this.options.disabled;if(i!==!0){if(void 0===e)i=!0;else{if(e=this._getIndex(e),-1!==t.inArray(e,i))return;i=t.isArray(i)?t.merge([e],i).sort():[e]}this._setOptionDisabled(i)}},load:function(e,i){e=this._getIndex(e);var s=this,n=this.tabs.eq(e),o=n.find(".ui-tabs-anchor"),a=this._getPanelForTab(n),r={tab:n,panel:a},l=function(t,e){"abort"===e&&s.panels.stop(!1,!0),s._removeClass(n,"ui-tabs-loading"),a.removeAttr("aria-busy"),t===s.xhr&&delete s.xhr};this._isLocal(o[0])||(this.xhr=t.ajax(this._ajaxSettings(o,i,r)),this.xhr&&"canceled"!==this.xhr.statusText&&(this._addClass(n,"ui-tabs-loading"),a.attr("aria-busy","true"),this.xhr.done(function(t,e,n){setTimeout(function(){a.html(t),s._trigger("load",i,r),l(n,e)},1)}).fail(function(t,e){setTimeout(function(){l(t,e)},1)})))},_ajaxSettings:function(e,i,s){var n=this;return{url:e.attr("href").replace(/#.*$/,""),beforeSend:function(e,o){return n._trigger("beforeLoad",i,t.extend({jqXHR:e,ajaxSettings:o},s))}}},_getPanelForTab:function(e){var i=t(e).attr("aria-controls");return this.element.find(this._sanitizeSelector("#"+i))}}),t.uiBackCompat!==!1&&t.widget("ui.tabs",t.ui.tabs,{_processTabs:function(){this._superApply(arguments),this._addClass(this.tabs,"ui-tab")}}),t.ui.tabs});
;
;/* c38f37ffcc1244f9fe67.js */
/*
     _ _      _       _
 ___| (_) ___| | __  (_)___
/ __| | |/ __| |/ /  | / __|
\__ \ | | (__|   < _ | \__ \
|___/_|_|\___|_|\_(_)/ |___/
                   |__/
 Version: 1.9.0
  Author: Ken Wheeler
 Website: http://kenwheeler.github.io
    Docs: http://kenwheeler.github.io/slick
    Repo: http://github.com/kenwheeler/slick
  Issues: http://github.com/kenwheeler/slick/issues
 */
/* global window, document, define, jQuery, setInterval, clearInterval */
;(function(factory) {
    'use strict';
    if (typeof define === 'function' && define.amd) {
        define(['jquery'], factory);
    } else if (typeof exports !== 'undefined') {
        module.exports = factory(require('jquery'));
    } else {
        factory(jQuery);
    }

}(function($) {
    'use strict';
    var Slick = window.Slick || {};

    Slick = (function() {

        var instanceUid = 0;

        function Slick(element, settings) {

            var _ = this, dataSettings;

            _.defaults = {
                accessibility: true,
                adaptiveHeight: false,
                appendArrows: $(element),
                appendDots: $(element),
                arrows: true,
                asNavFor: null,
                prevArrow: '<button class="slick-prev" aria-label="Previous" type="button">Previous</button>',
                nextArrow: '<button class="slick-next" aria-label="Next" type="button">Next</button>',
                autoplay: false,
                autoplaySpeed: 3000,
                centerMode: false,
                centerPadding: '50px',
                cssEase: 'ease',
                customPaging: function(slider, i) {
                    return $('<button type="button" />').text(i + 1);
                },
                dots: false,
                dotsClass: 'slick-dots',
                draggable: true,
                easing: 'linear',
                edgeFriction: 0.35,
                fade: false,
                focusOnSelect: false,
                focusOnChange: false,
                infinite: true,
                initialSlide: 0,
                lazyLoad: 'ondemand',
                mobileFirst: false,
                pauseOnHover: true,
                pauseOnFocus: true,
                pauseOnDotsHover: false,
                respondTo: 'window',
                responsive: null,
                rows: 1,
                rtl: false,
                slide: '',
                slidesPerRow: 1,
                slidesToShow: 1,
                slidesToScroll: 1,
                speed: 500,
                swipe: true,
                swipeToSlide: false,
                touchMove: true,
                touchThreshold: 5,
                useCSS: true,
                useTransform: true,
                variableWidth: false,
                vertical: false,
                verticalSwiping: false,
                waitForAnimate: true,
                zIndex: 1000
            };

            _.initials = {
                animating: false,
                dragging: false,
                autoPlayTimer: null,
                currentDirection: 0,
                currentLeft: null,
                currentSlide: 0,
                direction: 1,
                $dots: null,
                listWidth: null,
                listHeight: null,
                loadIndex: 0,
                $nextArrow: null,
                $prevArrow: null,
                scrolling: false,
                slideCount: null,
                slideWidth: null,
                $slideTrack: null,
                $slides: null,
                sliding: false,
                slideOffset: 0,
                swipeLeft: null,
                swiping: false,
                $list: null,
                touchObject: {},
                transformsEnabled: false,
                unslicked: false
            };

            $.extend(_, _.initials);

            _.activeBreakpoint = null;
            _.animType = null;
            _.animProp = null;
            _.breakpoints = [];
            _.breakpointSettings = [];
            _.cssTransitions = false;
            _.focussed = false;
            _.interrupted = false;
            _.hidden = 'hidden';
            _.paused = true;
            _.positionProp = null;
            _.respondTo = null;
            _.rowCount = 1;
            _.shouldClick = true;
            _.$slider = $(element);
            _.$slidesCache = null;
            _.transformType = null;
            _.transitionType = null;
            _.visibilityChange = 'visibilitychange';
            _.windowWidth = 0;
            _.windowTimer = null;

            dataSettings = $(element).data('slick') || {};

            _.options = $.extend({}, _.defaults, settings, dataSettings);

            _.currentSlide = _.options.initialSlide;

            _.originalSettings = _.options;

            if (typeof document.mozHidden !== 'undefined') {
                _.hidden = 'mozHidden';
                _.visibilityChange = 'mozvisibilitychange';
            } else if (typeof document.webkitHidden !== 'undefined') {
                _.hidden = 'webkitHidden';
                _.visibilityChange = 'webkitvisibilitychange';
            }

            _.autoPlay = $.proxy(_.autoPlay, _);
            _.autoPlayClear = $.proxy(_.autoPlayClear, _);
            _.autoPlayIterator = $.proxy(_.autoPlayIterator, _);
            _.changeSlide = $.proxy(_.changeSlide, _);
            _.clickHandler = $.proxy(_.clickHandler, _);
            _.selectHandler = $.proxy(_.selectHandler, _);
            _.setPosition = $.proxy(_.setPosition, _);
            _.swipeHandler = $.proxy(_.swipeHandler, _);
            _.dragHandler = $.proxy(_.dragHandler, _);
            _.keyHandler = $.proxy(_.keyHandler, _);

            _.instanceUid = instanceUid++;

            // A simple way to check for HTML strings
            // Strict HTML recognition (must start with <)
            // Extracted from jQuery v1.11 source
            _.htmlExpr = /^(?:\s*(<[\w\W]+>)[^>]*)$/;


            _.registerBreakpoints();
            _.init(true);

        }

        return Slick;

    }());

    Slick.prototype.activateADA = function() {
        var _ = this;

        _.$slideTrack.find('.slick-active').attr({
            'aria-hidden': 'false'
        }).find('a, input, button, select').attr({
            'tabindex': '0'
        });

    };

    Slick.prototype.addSlide = Slick.prototype.slickAdd = function(markup, index, addBefore) {

        var _ = this;

        if (typeof(index) === 'boolean') {
            addBefore = index;
            index = null;
        } else if (index < 0 || (index >= _.slideCount)) {
            return false;
        }

        _.unload();

        if (typeof(index) === 'number') {
            if (index === 0 && _.$slides.length === 0) {
                $(markup).appendTo(_.$slideTrack);
            } else if (addBefore) {
                $(markup).insertBefore(_.$slides.eq(index));
            } else {
                $(markup).insertAfter(_.$slides.eq(index));
            }
        } else {
            if (addBefore === true) {
                $(markup).prependTo(_.$slideTrack);
            } else {
                $(markup).appendTo(_.$slideTrack);
            }
        }

        _.$slides = _.$slideTrack.children(this.options.slide);

        _.$slideTrack.children(this.options.slide).detach();

        _.$slideTrack.append(_.$slides);

        _.$slides.each(function(index, element) {
            $(element).attr('data-slick-index', index);
        });

        _.$slidesCache = _.$slides;

        _.reinit();

    };

    Slick.prototype.animateHeight = function() {
        var _ = this;
        if (_.options.slidesToShow === 1 && _.options.adaptiveHeight === true && _.options.vertical === false) {
            var targetHeight = _.$slides.eq(_.currentSlide).outerHeight(true);
            _.$list.animate({
                height: targetHeight
            }, _.options.speed);
        }
    };

    Slick.prototype.animateSlide = function(targetLeft, callback) {

        var animProps = {},
            _ = this;

        _.animateHeight();

        if (_.options.rtl === true && _.options.vertical === false) {
            targetLeft = -targetLeft;
        }
        if (_.transformsEnabled === false) {
            if (_.options.vertical === false) {
                _.$slideTrack.animate({
                    left: targetLeft
                }, _.options.speed, _.options.easing, callback);
            } else {
                _.$slideTrack.animate({
                    top: targetLeft
                }, _.options.speed, _.options.easing, callback);
            }

        } else {

            if (_.cssTransitions === false) {
                if (_.options.rtl === true) {
                    _.currentLeft = -(_.currentLeft);
                }
                $({
                    animStart: _.currentLeft
                }).animate({
                    animStart: targetLeft
                }, {
                    duration: _.options.speed,
                    easing: _.options.easing,
                    step: function(now) {
                        now = Math.ceil(now);
                        if (_.options.vertical === false) {
                            animProps[_.animType] = 'translate(' +
                                now + 'px, 0px)';
                            _.$slideTrack.css(animProps);
                        } else {
                            animProps[_.animType] = 'translate(0px,' +
                                now + 'px)';
                            _.$slideTrack.css(animProps);
                        }
                    },
                    complete: function() {
                        if (callback) {
                            callback.call();
                        }
                    }
                });

            } else {

                _.applyTransition();
                targetLeft = Math.ceil(targetLeft);

                if (_.options.vertical === false) {
                    animProps[_.animType] = 'translate3d(' + targetLeft + 'px, 0px, 0px)';
                } else {
                    animProps[_.animType] = 'translate3d(0px,' + targetLeft + 'px, 0px)';
                }
                _.$slideTrack.css(animProps);

                if (callback) {
                    setTimeout(function() {

                        _.disableTransition();

                        callback.call();
                    }, _.options.speed);
                }

            }

        }

    };

    Slick.prototype.getNavTarget = function() {

        var _ = this,
            asNavFor = _.options.asNavFor;

        if ( asNavFor && asNavFor !== null ) {
            asNavFor = $(asNavFor).not(_.$slider);
        }

        return asNavFor;

    };

    Slick.prototype.asNavFor = function(index) {

        var _ = this,
            asNavFor = _.getNavTarget();

        if ( asNavFor !== null && typeof asNavFor === 'object' ) {
            asNavFor.each(function() {
                var target = $(this).slick('getSlick');
                if(!target.unslicked) {
                    target.slideHandler(index, true);
                }
            });
        }

    };

    Slick.prototype.applyTransition = function(slide) {

        var _ = this,
            transition = {};

        if (_.options.fade === false) {
            transition[_.transitionType] = _.transformType + ' ' + _.options.speed + 'ms ' + _.options.cssEase;
        } else {
            transition[_.transitionType] = 'opacity ' + _.options.speed + 'ms ' + _.options.cssEase;
        }

        if (_.options.fade === false) {
            _.$slideTrack.css(transition);
        } else {
            _.$slides.eq(slide).css(transition);
        }

    };

    Slick.prototype.autoPlay = function() {

        var _ = this;

        _.autoPlayClear();

        if ( _.slideCount > _.options.slidesToShow ) {
            _.autoPlayTimer = setInterval( _.autoPlayIterator, _.options.autoplaySpeed );
        }

    };

    Slick.prototype.autoPlayClear = function() {

        var _ = this;

        if (_.autoPlayTimer) {
            clearInterval(_.autoPlayTimer);
        }

    };

    Slick.prototype.autoPlayIterator = function() {

        var _ = this,
            slideTo = _.currentSlide + _.options.slidesToScroll;

        if ( !_.paused && !_.interrupted && !_.focussed ) {

            if ( _.options.infinite === false ) {

                if ( _.direction === 1 && ( _.currentSlide + 1 ) === ( _.slideCount - 1 )) {
                    _.direction = 0;
                }

                else if ( _.direction === 0 ) {

                    slideTo = _.currentSlide - _.options.slidesToScroll;

                    if ( _.currentSlide - 1 === 0 ) {
                        _.direction = 1;
                    }

                }

            }

            _.slideHandler( slideTo );

        }

    };

    Slick.prototype.buildArrows = function() {

        var _ = this;

        if (_.options.arrows === true ) {

            _.$prevArrow = $(_.options.prevArrow).addClass('slick-arrow');
            _.$nextArrow = $(_.options.nextArrow).addClass('slick-arrow');

            if( _.slideCount > _.options.slidesToShow ) {

                _.$prevArrow.removeClass('slick-hidden').removeAttr('aria-hidden tabindex');
                _.$nextArrow.removeClass('slick-hidden').removeAttr('aria-hidden tabindex');

                if (_.htmlExpr.test(_.options.prevArrow)) {
                    _.$prevArrow.prependTo(_.options.appendArrows);
                }

                if (_.htmlExpr.test(_.options.nextArrow)) {
                    _.$nextArrow.appendTo(_.options.appendArrows);
                }

                if (_.options.infinite !== true) {
                    _.$prevArrow
                        .addClass('slick-disabled')
                        .attr('aria-disabled', 'true');
                }

            } else {

                _.$prevArrow.add( _.$nextArrow )

                    .addClass('slick-hidden')
                    .attr({
                        'aria-disabled': 'true',
                        'tabindex': '-1'
                    });

            }

        }

    };

    Slick.prototype.buildDots = function() {

        var _ = this,
            i, dot;

        if (_.options.dots === true && _.slideCount > _.options.slidesToShow) {

            _.$slider.addClass('slick-dotted');

            dot = $('<ul />').addClass(_.options.dotsClass);

            for (i = 0; i <= _.getDotCount(); i += 1) {
                dot.append($('<li />').append(_.options.customPaging.call(this, _, i)));
            }

            _.$dots = dot.appendTo(_.options.appendDots);

            _.$dots.find('li').first().addClass('slick-active');

        }

    };

    Slick.prototype.buildOut = function() {

        var _ = this;

        _.$slides =
            _.$slider
                .children( _.options.slide + ':not(.slick-cloned)')
                .addClass('slick-slide');

        _.slideCount = _.$slides.length;

        _.$slides.each(function(index, element) {
            $(element)
                .attr('data-slick-index', index)
                .data('originalStyling', $(element).attr('style') || '');
        });

        _.$slider.addClass('slick-slider');

        _.$slideTrack = (_.slideCount === 0) ?
            $('<div class="slick-track"/>').appendTo(_.$slider) :
            _.$slides.wrapAll('<div class="slick-track"/>').parent();

        _.$list = _.$slideTrack.wrap(
            '<div class="slick-list"/>').parent();
        _.$slideTrack.css('opacity', 0);

        if (_.options.centerMode === true || _.options.swipeToSlide === true) {
            _.options.slidesToScroll = 1;
        }

        $('img[data-lazy]', _.$slider).not('[src]').addClass('slick-loading');

        _.setupInfinite();

        _.buildArrows();

        _.buildDots();

        _.updateDots();


        _.setSlideClasses(typeof _.currentSlide === 'number' ? _.currentSlide : 0);

        if (_.options.draggable === true) {
            _.$list.addClass('draggable');
        }

    };

    Slick.prototype.buildRows = function() {

        var _ = this, a, b, c, newSlides, numOfSlides, originalSlides,slidesPerSection;

        newSlides = document.createDocumentFragment();
        originalSlides = _.$slider.children();

        if(_.options.rows > 0) {

            slidesPerSection = _.options.slidesPerRow * _.options.rows;
            numOfSlides = Math.ceil(
                originalSlides.length / slidesPerSection
            );

            for(a = 0; a < numOfSlides; a++){
                var slide = document.createElement('div');
                for(b = 0; b < _.options.rows; b++) {
                    var row = document.createElement('div');
                    for(c = 0; c < _.options.slidesPerRow; c++) {
                        var target = (a * slidesPerSection + ((b * _.options.slidesPerRow) + c));
                        if (originalSlides.get(target)) {
                            row.appendChild(originalSlides.get(target));
                        }
                    }
                    slide.appendChild(row);
                }
                newSlides.appendChild(slide);
            }

            _.$slider.empty().append(newSlides);
            _.$slider.children().children().children()
                .css({
                    'width':(100 / _.options.slidesPerRow) + '%',
                    'display': 'inline-block'
                });

        }

    };

    Slick.prototype.checkResponsive = function(initial, forceUpdate) {

        var _ = this,
            breakpoint, targetBreakpoint, respondToWidth, triggerBreakpoint = false;
        var sliderWidth = _.$slider.width();
        var windowWidth = window.innerWidth || $(window).width();

        if (_.respondTo === 'window') {
            respondToWidth = windowWidth;
        } else if (_.respondTo === 'slider') {
            respondToWidth = sliderWidth;
        } else if (_.respondTo === 'min') {
            respondToWidth = Math.min(windowWidth, sliderWidth);
        }

        if ( _.options.responsive &&
            _.options.responsive.length &&
            _.options.responsive !== null) {

            targetBreakpoint = null;

            for (breakpoint in _.breakpoints) {
                if (_.breakpoints.hasOwnProperty(breakpoint)) {
                    if (_.originalSettings.mobileFirst === false) {
                        if (respondToWidth < _.breakpoints[breakpoint]) {
                            targetBreakpoint = _.breakpoints[breakpoint];
                        }
                    } else {
                        if (respondToWidth > _.breakpoints[breakpoint]) {
                            targetBreakpoint = _.breakpoints[breakpoint];
                        }
                    }
                }
            }

            if (targetBreakpoint !== null) {
                if (_.activeBreakpoint !== null) {
                    if (targetBreakpoint !== _.activeBreakpoint || forceUpdate) {
                        _.activeBreakpoint =
                            targetBreakpoint;
                        if (_.breakpointSettings[targetBreakpoint] === 'unslick') {
                            _.unslick(targetBreakpoint);
                        } else {
                            _.options = $.extend({}, _.originalSettings,
                                _.breakpointSettings[
                                    targetBreakpoint]);
                            if (initial === true) {
                                _.currentSlide = _.options.initialSlide;
                            }
                            _.refresh(initial);
                        }
                        triggerBreakpoint = targetBreakpoint;
                    }
                } else {
                    _.activeBreakpoint = targetBreakpoint;
                    if (_.breakpointSettings[targetBreakpoint] === 'unslick') {
                        _.unslick(targetBreakpoint);
                    } else {
                        _.options = $.extend({}, _.originalSettings,
                            _.breakpointSettings[
                                targetBreakpoint]);
                        if (initial === true) {
                            _.currentSlide = _.options.initialSlide;
                        }
                        _.refresh(initial);
                    }
                    triggerBreakpoint = targetBreakpoint;
                }
            } else {
                if (_.activeBreakpoint !== null) {
                    _.activeBreakpoint = null;
                    _.options = _.originalSettings;
                    if (initial === true) {
                        _.currentSlide = _.options.initialSlide;
                    }
                    _.refresh(initial);
                    triggerBreakpoint = targetBreakpoint;
                }
            }

            // only trigger breakpoints during an actual break. not on initialize.
            if( !initial && triggerBreakpoint !== false ) {
                _.$slider.trigger('breakpoint', [_, triggerBreakpoint]);
            }
        }

    };

    Slick.prototype.changeSlide = function(event, dontAnimate) {

        var _ = this,
            $target = $(event.currentTarget),
            indexOffset, slideOffset, unevenOffset;

        // If target is a link, prevent default action.
        if($target.is('a')) {
            event.preventDefault();
        }

        // If target is not the <li> element (ie: a child), find the <li>.
        if(!$target.is('li')) {
            $target = $target.closest('li');
        }

        unevenOffset = (_.slideCount % _.options.slidesToScroll !== 0);
        indexOffset = unevenOffset ? 0 : (_.slideCount - _.currentSlide) % _.options.slidesToScroll;

        switch (event.data.message) {

            case 'previous':
                slideOffset = indexOffset === 0 ? _.options.slidesToScroll : _.options.slidesToShow - indexOffset;
                if (_.slideCount > _.options.slidesToShow) {
                    _.slideHandler(_.currentSlide - slideOffset, false, dontAnimate);
                }
                break;

            case 'next':
                slideOffset = indexOffset === 0 ? _.options.slidesToScroll : indexOffset;
                if (_.slideCount > _.options.slidesToShow) {
                    _.slideHandler(_.currentSlide + slideOffset, false, dontAnimate);
                }
                break;

            case 'index':

                var index = event.data.index === 0 ? 0 :
                    event.data.index || $target.index() * _.options.slidesToScroll;
                _.slideHandler(_.checkNavigable(index), false, dontAnimate);
                $target.children().trigger('focus');
                break;

            default:
                return;
        }

    };

    Slick.prototype.checkNavigable = function(index) {

        var _ = this,
            navigables, prevNavigable;

        navigables = _.getNavigableIndexes();
        prevNavigable = 0;
        if (index > navigables[navigables.length - 1]) {
            index = navigables[navigables.length - 1];
        } else {
            for (var n in navigables) {
                if (index < navigables[n]) {
                    index = prevNavigable;
                    break;
                }
                prevNavigable = navigables[n];
            }
        }

        return index;
    };

    Slick.prototype.cleanUpEvents = function() {

        var _ = this;

        if (_.options.dots && _.$dots !== null) {

            $('li', _.$dots)
                .off('click.slick', _.changeSlide)
                .off('mouseenter.slick', $.proxy(_.interrupt, _, true))
                .off('mouseleave.slick', $.proxy(_.interrupt, _, false));

            if (_.options.accessibility === true) {
                _.$dots.off('keydown.slick', _.keyHandler);
            }
        }

        _.$slider.off('focus.slick blur.slick');

        if (_.options.arrows === true && _.slideCount > _.options.slidesToShow) {
            _.$prevArrow && _.$prevArrow.off('click.slick', _.changeSlide);
            _.$nextArrow && _.$nextArrow.off('click.slick', _.changeSlide);

            if (_.options.accessibility === true) {
                _.$prevArrow && _.$prevArrow.off('keydown.slick', _.keyHandler);
                _.$nextArrow && _.$nextArrow.off('keydown.slick', _.keyHandler);
            }
        }

        _.$list.off('touchstart.slick mousedown.slick', _.swipeHandler);
        _.$list.off('touchmove.slick mousemove.slick', _.swipeHandler);
        _.$list.off('touchend.slick mouseup.slick', _.swipeHandler);
        _.$list.off('touchcancel.slick mouseleave.slick', _.swipeHandler);

        _.$list.off('click.slick', _.clickHandler);

        $(document).off(_.visibilityChange, _.visibility);

        _.cleanUpSlideEvents();

        if (_.options.accessibility === true) {
            _.$list.off('keydown.slick', _.keyHandler);
        }

        if (_.options.focusOnSelect === true) {
            $(_.$slideTrack).children().off('click.slick', _.selectHandler);
        }

        $(window).off('orientationchange.slick.slick-' + _.instanceUid, _.orientationChange);

        $(window).off('resize.slick.slick-' + _.instanceUid, _.resize);

        $('[draggable!=true]', _.$slideTrack).off('dragstart', _.preventDefault);

        $(window).off('load.slick.slick-' + _.instanceUid, _.setPosition);

    };

    Slick.prototype.cleanUpSlideEvents = function() {

        var _ = this;

        _.$list.off('mouseenter.slick', $.proxy(_.interrupt, _, true));
        _.$list.off('mouseleave.slick', $.proxy(_.interrupt, _, false));

    };

    Slick.prototype.cleanUpRows = function() {

        var _ = this, originalSlides;

        if(_.options.rows > 0) {
            originalSlides = _.$slides.children().children();
            originalSlides.removeAttr('style');
            _.$slider.empty().append(originalSlides);
        }

    };

    Slick.prototype.clickHandler = function(event) {

        var _ = this;

        if (_.shouldClick === false) {
            event.stopImmediatePropagation();
            event.stopPropagation();
            event.preventDefault();
        }

    };

    Slick.prototype.destroy = function(refresh) {

        var _ = this;

        _.autoPlayClear();

        _.touchObject = {};

        _.cleanUpEvents();

        $('.slick-cloned', _.$slider).detach();

        if (_.$dots) {
            _.$dots.remove();
        }

        if ( _.$prevArrow && _.$prevArrow.length ) {

            _.$prevArrow
                .removeClass('slick-disabled slick-arrow slick-hidden')
                .removeAttr('aria-hidden aria-disabled tabindex')
                .css('display','');

            if ( _.htmlExpr.test( _.options.prevArrow )) {
                _.$prevArrow.remove();
            }
        }

        if ( _.$nextArrow && _.$nextArrow.length ) {

            _.$nextArrow
                .removeClass('slick-disabled slick-arrow slick-hidden')
                .removeAttr('aria-hidden aria-disabled tabindex')
                .css('display','');

            if ( _.htmlExpr.test( _.options.nextArrow )) {
                _.$nextArrow.remove();
            }
        }


        if (_.$slides) {

            _.$slides
                .removeClass('slick-slide slick-active slick-center slick-visible slick-current')
                .removeAttr('aria-hidden')
                .removeAttr('data-slick-index')
                .each(function(){
                    $(this).attr('style', $(this).data('originalStyling'));
                });

            _.$slideTrack.children(this.options.slide).detach();

            _.$slideTrack.detach();

            _.$list.detach();

            _.$slider.append(_.$slides);
        }

        _.cleanUpRows();

        _.$slider.removeClass('slick-slider');
        _.$slider.removeClass('slick-initialized');
        _.$slider.removeClass('slick-dotted');

        _.unslicked = true;

        if(!refresh) {
            _.$slider.trigger('destroy', [_]);
        }

    };

    Slick.prototype.disableTransition = function(slide) {

        var _ = this,
            transition = {};

        transition[_.transitionType] = '';

        if (_.options.fade === false) {
            _.$slideTrack.css(transition);
        } else {
            _.$slides.eq(slide).css(transition);
        }

    };

    Slick.prototype.fadeSlide = function(slideIndex, callback) {

        var _ = this;

        if (_.cssTransitions === false) {

            _.$slides.eq(slideIndex).css({
                zIndex: _.options.zIndex
            });

            _.$slides.eq(slideIndex).animate({
                opacity: 1
            }, _.options.speed, _.options.easing, callback);

        } else {

            _.applyTransition(slideIndex);

            _.$slides.eq(slideIndex).css({
                opacity: 1,
                zIndex: _.options.zIndex
            });

            if (callback) {
                setTimeout(function() {

                    _.disableTransition(slideIndex);

                    callback.call();
                }, _.options.speed);
            }

        }

    };

    Slick.prototype.fadeSlideOut = function(slideIndex) {

        var _ = this;

        if (_.cssTransitions === false) {

            _.$slides.eq(slideIndex).animate({
                opacity: 0,
                zIndex: _.options.zIndex - 2
            }, _.options.speed, _.options.easing);

        } else {

            _.applyTransition(slideIndex);

            _.$slides.eq(slideIndex).css({
                opacity: 0,
                zIndex: _.options.zIndex - 2
            });

        }

    };

    Slick.prototype.filterSlides = Slick.prototype.slickFilter = function(filter) {

        var _ = this;

        if (filter !== null) {

            _.$slidesCache = _.$slides;

            _.unload();

            _.$slideTrack.children(this.options.slide).detach();

            _.$slidesCache.filter(filter).appendTo(_.$slideTrack);

            _.reinit();

        }

    };

    Slick.prototype.focusHandler = function() {

        var _ = this;

        // If any child element receives focus within the slider we need to pause the autoplay
        _.$slider
            .off('focus.slick blur.slick')
            .on(
                'focus.slick',
                '*',
                function(event) {
                    var $sf = $(this);

                    setTimeout(function() {
                        if( _.options.pauseOnFocus ) {
                            if ($sf.is(':focus')) {
                                _.focussed = true;
                                _.autoPlay();
                            }
                        }
                    }, 0);
                }
            ).on(
                'blur.slick',
                '*',
                function(event) {
                    var $sf = $(this);

                    // When a blur occurs on any elements within the slider we become unfocused
                    if( _.options.pauseOnFocus ) {
                        _.focussed = false;
                        _.autoPlay();
                    }
                }
            );
    };

    Slick.prototype.getCurrent = Slick.prototype.slickCurrentSlide = function() {

        var _ = this;
        return _.currentSlide;

    };

    Slick.prototype.getDotCount = function() {

        var _ = this;

        var breakPoint = 0;
        var counter = 0;
        var pagerQty = 0;

        if (_.options.infinite === true) {
            if (_.slideCount <= _.options.slidesToShow) {
                 ++pagerQty;
            } else {
                while (breakPoint < _.slideCount) {
                    ++pagerQty;
                    breakPoint = counter + _.options.slidesToScroll;
                    counter += _.options.slidesToScroll <= _.options.slidesToShow ? _.options.slidesToScroll : _.options.slidesToShow;
                }
            }
        } else if (_.options.centerMode === true) {
            pagerQty = _.slideCount;
        } else if(!_.options.asNavFor) {
            pagerQty = 1 + Math.ceil((_.slideCount - _.options.slidesToShow) / _.options.slidesToScroll);
        }else {
            while (breakPoint < _.slideCount) {
                ++pagerQty;
                breakPoint = counter + _.options.slidesToScroll;
                counter += _.options.slidesToScroll <= _.options.slidesToShow ? _.options.slidesToScroll : _.options.slidesToShow;
            }
        }

        return pagerQty - 1;

    };

    Slick.prototype.getLeft = function(slideIndex) {

        var _ = this,
            targetLeft,
            verticalHeight,
            verticalOffset = 0,
            targetSlide,
            coef;

        _.slideOffset = 0;
        verticalHeight = _.$slides.first().outerHeight(true);

        if (_.options.infinite === true) {
            if (_.slideCount > _.options.slidesToShow) {
                _.slideOffset = (_.slideWidth * _.options.slidesToShow) * -1;
                coef = -1

                if (_.options.vertical === true && _.options.centerMode === true) {
                    if (_.options.slidesToShow === 2) {
                        coef = -1.5;
                    } else if (_.options.slidesToShow === 1) {
                        coef = -2
                    }
                }
                verticalOffset = (verticalHeight * _.options.slidesToShow) * coef;
            }
            if (_.slideCount % _.options.slidesToScroll !== 0) {
                if (slideIndex + _.options.slidesToScroll > _.slideCount && _.slideCount > _.options.slidesToShow) {
                    if (slideIndex > _.slideCount) {
                        _.slideOffset = ((_.options.slidesToShow - (slideIndex - _.slideCount)) * _.slideWidth) * -1;
                        verticalOffset = ((_.options.slidesToShow - (slideIndex - _.slideCount)) * verticalHeight) * -1;
                    } else {
                        _.slideOffset = ((_.slideCount % _.options.slidesToScroll) * _.slideWidth) * -1;
                        verticalOffset = ((_.slideCount % _.options.slidesToScroll) * verticalHeight) * -1;
                    }
                }
            }
        } else {
            if (slideIndex + _.options.slidesToShow > _.slideCount) {
                _.slideOffset = ((slideIndex + _.options.slidesToShow) - _.slideCount) * _.slideWidth;
                verticalOffset = ((slideIndex + _.options.slidesToShow) - _.slideCount) * verticalHeight;
            }
        }

        if (_.slideCount <= _.options.slidesToShow) {
            _.slideOffset = 0;
            verticalOffset = 0;
        }

        if (_.options.centerMode === true && _.slideCount <= _.options.slidesToShow) {
            _.slideOffset = ((_.slideWidth * Math.floor(_.options.slidesToShow)) / 2) - ((_.slideWidth * _.slideCount) / 2);
        } else if (_.options.centerMode === true && _.options.infinite === true) {
            _.slideOffset += _.slideWidth * Math.floor(_.options.slidesToShow / 2) - _.slideWidth;
        } else if (_.options.centerMode === true) {
            _.slideOffset = 0;
            _.slideOffset += _.slideWidth * Math.floor(_.options.slidesToShow / 2);
        }

        if (_.options.vertical === false) {
            targetLeft = ((slideIndex * _.slideWidth) * -1) + _.slideOffset;
        } else {
            targetLeft = ((slideIndex * verticalHeight) * -1) + verticalOffset;
        }

        if (_.options.variableWidth === true) {

            if (_.slideCount <= _.options.slidesToShow || _.options.infinite === false) {
                targetSlide = _.$slideTrack.children('.slick-slide').eq(slideIndex);
            } else {
                targetSlide = _.$slideTrack.children('.slick-slide').eq(slideIndex + _.options.slidesToShow);
            }

            if (_.options.rtl === true) {
                if (targetSlide[0]) {
                    targetLeft = (_.$slideTrack.width() - targetSlide[0].offsetLeft - targetSlide.width()) * -1;
                } else {
                    targetLeft =  0;
                }
            } else {
                targetLeft = targetSlide[0] ? targetSlide[0].offsetLeft * -1 : 0;
            }

            if (_.options.centerMode === true) {
                if (_.slideCount <= _.options.slidesToShow || _.options.infinite === false) {
                    targetSlide = _.$slideTrack.children('.slick-slide').eq(slideIndex);
                } else {
                    targetSlide = _.$slideTrack.children('.slick-slide').eq(slideIndex + _.options.slidesToShow + 1);
                }

                if (_.options.rtl === true) {
                    if (targetSlide[0]) {
                        targetLeft = (_.$slideTrack.width() - targetSlide[0].offsetLeft - targetSlide.width()) * -1;
                    } else {
                        targetLeft =  0;
                    }
                } else {
                    targetLeft = targetSlide[0] ? targetSlide[0].offsetLeft * -1 : 0;
                }

                targetLeft += (_.$list.width() - targetSlide.outerWidth()) / 2;
            }
        }

        return targetLeft;

    };

    Slick.prototype.getOption = Slick.prototype.slickGetOption = function(option) {

        var _ = this;

        return _.options[option];

    };

    Slick.prototype.getNavigableIndexes = function() {

        var _ = this,
            breakPoint = 0,
            counter = 0,
            indexes = [],
            max;

        if (_.options.infinite === false) {
            max = _.slideCount;
        } else {
            breakPoint = _.options.slidesToScroll * -1;
            counter = _.options.slidesToScroll * -1;
            max = _.slideCount * 2;
        }

        while (breakPoint < max) {
            indexes.push(breakPoint);
            breakPoint = counter + _.options.slidesToScroll;
            counter += _.options.slidesToScroll <= _.options.slidesToShow ? _.options.slidesToScroll : _.options.slidesToShow;
        }

        return indexes;

    };

    Slick.prototype.getSlick = function() {

        return this;

    };

    Slick.prototype.getSlideCount = function() {

        var _ = this,
            slidesTraversed, swipedSlide, swipeTarget, centerOffset;

        centerOffset = _.options.centerMode === true ? Math.floor(_.$list.width() / 2) : 0;
        swipeTarget = (_.swipeLeft * -1) + centerOffset;

        if (_.options.swipeToSlide === true) {

            _.$slideTrack.find('.slick-slide').each(function(index, slide) {

                var slideOuterWidth, slideOffset, slideRightBoundary;
                slideOuterWidth = $(slide).outerWidth();
                slideOffset = slide.offsetLeft;
                if (_.options.centerMode !== true) {
                    slideOffset += (slideOuterWidth / 2);
                }

                slideRightBoundary = slideOffset + (slideOuterWidth);

                if (swipeTarget < slideRightBoundary) {
                    swipedSlide = slide;
                    return false;
                }
            });

            slidesTraversed = Math.abs($(swipedSlide).attr('data-slick-index') - _.currentSlide) || 1;

            return slidesTraversed;

        } else {
            return _.options.slidesToScroll;
        }

    };

    Slick.prototype.goTo = Slick.prototype.slickGoTo = function(slide, dontAnimate) {

        var _ = this;

        _.changeSlide({
            data: {
                message: 'index',
                index: parseInt(slide)
            }
        }, dontAnimate);

    };

    Slick.prototype.init = function(creation) {

        var _ = this;

        if (!$(_.$slider).hasClass('slick-initialized')) {

            $(_.$slider).addClass('slick-initialized');

            _.buildRows();
            _.buildOut();
            _.setProps();
            _.startLoad();
            _.loadSlider();
            _.initializeEvents();
            _.updateArrows();
            _.updateDots();
            _.checkResponsive(true);
            _.focusHandler();

        }

        if (creation) {
            _.$slider.trigger('init', [_]);
        }

        if (_.options.accessibility === true) {
            _.initADA();
        }

        if ( _.options.autoplay ) {

            _.paused = false;
            _.autoPlay();

        }

    };

    Slick.prototype.initADA = function() {
        var _ = this,
                numDotGroups = Math.ceil(_.slideCount / _.options.slidesToShow),
                tabControlIndexes = _.getNavigableIndexes().filter(function(val) {
                    return (val >= 0) && (val < _.slideCount);
                });

        _.$slides.add(_.$slideTrack.find('.slick-cloned')).attr({
            'aria-hidden': 'true',
            'tabindex': '-1'
        }).find('a, input, button, select').attr({
            'tabindex': '-1'
        });

        if (_.$dots !== null) {
            _.$slides.not(_.$slideTrack.find('.slick-cloned')).each(function(i) {
                var slideControlIndex = tabControlIndexes.indexOf(i);

                $(this).attr({
                    'role': 'tabpanel',
                    'id': 'slick-slide' + _.instanceUid + i,
                    'tabindex': -1
                });

                if (slideControlIndex !== -1) {
                   var ariaButtonControl = 'slick-slide-control' + _.instanceUid + slideControlIndex
                   if ($('#' + ariaButtonControl).length) {
                     $(this).attr({
                         'aria-describedby': ariaButtonControl
                     });
                   }
                }
            });

            _.$dots.attr('role', 'tablist').find('li').each(function(i) {
                var mappedSlideIndex = tabControlIndexes[i];

                $(this).attr({
                    'role': 'presentation'
                });

                $(this).find('button').first().attr({
                    'role': 'tab',
                    'id': 'slick-slide-control' + _.instanceUid + i,
                    'aria-controls': 'slick-slide' + _.instanceUid + mappedSlideIndex,
                    'aria-label': (i + 1) + ' of ' + numDotGroups,
                    'aria-selected': null,
                    'tabindex': '-1'
                });

            }).eq(_.currentSlide).find('button').attr({
                'aria-selected': 'true',
                'tabindex': '0'
            }).end();
        }

        for (var i=_.currentSlide, max=i+_.options.slidesToShow; i < max; i++) {
          if (_.options.focusOnChange) {
            _.$slides.eq(i).attr({'tabindex': '0'});
          } else {
            _.$slides.eq(i).removeAttr('tabindex');
          }
        }

        _.activateADA();

    };

    Slick.prototype.initArrowEvents = function() {

        var _ = this;

        if (_.options.arrows === true && _.slideCount > _.options.slidesToShow) {
            _.$prevArrow
               .off('click.slick')
               .on('click.slick', {
                    message: 'previous'
               }, _.changeSlide);
            _.$nextArrow
               .off('click.slick')
               .on('click.slick', {
                    message: 'next'
               }, _.changeSlide);

            if (_.options.accessibility === true) {
                _.$prevArrow.on('keydown.slick', _.keyHandler);
                _.$nextArrow.on('keydown.slick', _.keyHandler);
            }
        }

    };

    Slick.prototype.initDotEvents = function() {

        var _ = this;

        if (_.options.dots === true && _.slideCount > _.options.slidesToShow) {
            $('li', _.$dots).on('click.slick', {
                message: 'index'
            }, _.changeSlide);

            if (_.options.accessibility === true) {
                _.$dots.on('keydown.slick', _.keyHandler);
            }
        }

        if (_.options.dots === true && _.options.pauseOnDotsHover === true && _.slideCount > _.options.slidesToShow) {

            $('li', _.$dots)
                .on('mouseenter.slick', $.proxy(_.interrupt, _, true))
                .on('mouseleave.slick', $.proxy(_.interrupt, _, false));

        }

    };

    Slick.prototype.initSlideEvents = function() {

        var _ = this;

        if ( _.options.pauseOnHover ) {

            _.$list.on('mouseenter.slick', $.proxy(_.interrupt, _, true));
            _.$list.on('mouseleave.slick', $.proxy(_.interrupt, _, false));

        }

    };

    Slick.prototype.initializeEvents = function() {

        var _ = this;

        _.initArrowEvents();

        _.initDotEvents();
        _.initSlideEvents();

        _.$list.on('touchstart.slick mousedown.slick', {
            action: 'start'
        }, _.swipeHandler);
        _.$list.on('touchmove.slick mousemove.slick', {
            action: 'move'
        }, _.swipeHandler);
        _.$list.on('touchend.slick mouseup.slick', {
            action: 'end'
        }, _.swipeHandler);
        _.$list.on('touchcancel.slick mouseleave.slick', {
            action: 'end'
        }, _.swipeHandler);

        _.$list.on('click.slick', _.clickHandler);

        $(document).on(_.visibilityChange, $.proxy(_.visibility, _));

        if (_.options.accessibility === true) {
            _.$list.on('keydown.slick', _.keyHandler);
        }

        if (_.options.focusOnSelect === true) {
            $(_.$slideTrack).children().on('click.slick', _.selectHandler);
        }

        $(window).on('orientationchange.slick.slick-' + _.instanceUid, $.proxy(_.orientationChange, _));

        $(window).on('resize.slick.slick-' + _.instanceUid, $.proxy(_.resize, _));

        $('[draggable!=true]', _.$slideTrack).on('dragstart', _.preventDefault);

        $(window).on('load.slick.slick-' + _.instanceUid, _.setPosition);
        $(_.setPosition);

    };

    Slick.prototype.initUI = function() {

        var _ = this;

        if (_.options.arrows === true && _.slideCount > _.options.slidesToShow) {

            _.$prevArrow.show();
            _.$nextArrow.show();

        }

        if (_.options.dots === true && _.slideCount > _.options.slidesToShow) {

            _.$dots.show();

        }

    };

    Slick.prototype.keyHandler = function(event) {

        var _ = this;
         //Dont slide if the cursor is inside the form fields and arrow keys are pressed
        if(!event.target.tagName.match('TEXTAREA|INPUT|SELECT')) {
            if (event.keyCode === 37 && _.options.accessibility === true) {
                _.changeSlide({
                    data: {
                        message: _.options.rtl === true ? 'next' :  'previous'
                    }
                });
            } else if (event.keyCode === 39 && _.options.accessibility === true) {
                _.changeSlide({
                    data: {
                        message: _.options.rtl === true ? 'previous' : 'next'
                    }
                });
            }
        }

    };

    Slick.prototype.lazyLoad = function() {

        var _ = this,
            loadRange, cloneRange, rangeStart, rangeEnd;

        function loadImages(imagesScope) {

            $('img[data-lazy]', imagesScope).each(function() {

                var image = $(this),
                    imageSource = $(this).attr('data-lazy'),
                    imageSrcSet = $(this).attr('data-srcset'),
                    imageSizes  = $(this).attr('data-sizes') || _.$slider.attr('data-sizes'),
                    imageToLoad = document.createElement('img');

                imageToLoad.onload = function() {

                    image
                        .animate({ opacity: 0 }, 100, function() {

                            if (imageSrcSet) {
                                image
                                    .attr('srcset', imageSrcSet );

                                if (imageSizes) {
                                    image
                                        .attr('sizes', imageSizes );
                                }
                            }

                            image
                                .attr('src', imageSource)
                                .animate({ opacity: 1 }, 200, function() {
                                    image
                                        .removeAttr('data-lazy data-srcset data-sizes')
                                        .removeClass('slick-loading');
                                });
                            _.$slider.trigger('lazyLoaded', [_, image, imageSource]);
                        });

                };

                imageToLoad.onerror = function() {

                    image
                        .removeAttr( 'data-lazy' )
                        .removeClass( 'slick-loading' )
                        .addClass( 'slick-lazyload-error' );

                    _.$slider.trigger('lazyLoadError', [ _, image, imageSource ]);

                };

                imageToLoad.src = imageSource;

            });

        }

        if (_.options.centerMode === true) {
            if (_.options.infinite === true) {
                rangeStart = _.currentSlide + (_.options.slidesToShow / 2 + 1);
                rangeEnd = rangeStart + _.options.slidesToShow + 2;
            } else {
                rangeStart = Math.max(0, _.currentSlide - (_.options.slidesToShow / 2 + 1));
                rangeEnd = 2 + (_.options.slidesToShow / 2 + 1) + _.currentSlide;
            }
        } else {
            rangeStart = _.options.infinite ? _.options.slidesToShow + _.currentSlide : _.currentSlide;
            rangeEnd = Math.ceil(rangeStart + _.options.slidesToShow);
            if (_.options.fade === true) {
                if (rangeStart > 0) rangeStart--;
                if (rangeEnd <= _.slideCount) rangeEnd++;
            }
        }

        loadRange = _.$slider.find('.slick-slide').slice(rangeStart, rangeEnd);

        if (_.options.lazyLoad === 'anticipated') {
            var prevSlide = rangeStart - 1,
                nextSlide = rangeEnd,
                $slides = _.$slider.find('.slick-slide');

            for (var i = 0; i < _.options.slidesToScroll; i++) {
                if (prevSlide < 0) prevSlide = _.slideCount - 1;
                loadRange = loadRange.add($slides.eq(prevSlide));
                loadRange = loadRange.add($slides.eq(nextSlide));
                prevSlide--;
                nextSlide++;
            }
        }

        loadImages(loadRange);

        if (_.slideCount <= _.options.slidesToShow) {
            cloneRange = _.$slider.find('.slick-slide');
            loadImages(cloneRange);
        } else
        if (_.currentSlide >= _.slideCount - _.options.slidesToShow) {
            cloneRange = _.$slider.find('.slick-cloned').slice(0, _.options.slidesToShow);
            loadImages(cloneRange);
        } else if (_.currentSlide === 0) {
            cloneRange = _.$slider.find('.slick-cloned').slice(_.options.slidesToShow * -1);
            loadImages(cloneRange);
        }

    };

    Slick.prototype.loadSlider = function() {

        var _ = this;

        _.setPosition();

        _.$slideTrack.css({
            opacity: 1
        });

        _.$slider.removeClass('slick-loading');

        _.initUI();

        if (_.options.lazyLoad === 'progressive') {
            _.progressiveLazyLoad();
        }

    };

    Slick.prototype.next = Slick.prototype.slickNext = function() {

        var _ = this;

        _.changeSlide({
            data: {
                message: 'next'
            }
        });

    };

    Slick.prototype.orientationChange = function() {

        var _ = this;

        _.checkResponsive();
        _.setPosition();

    };

    Slick.prototype.pause = Slick.prototype.slickPause = function() {

        var _ = this;

        _.autoPlayClear();
        _.paused = true;

    };

    Slick.prototype.play = Slick.prototype.slickPlay = function() {

        var _ = this;

        _.autoPlay();
        _.options.autoplay = true;
        _.paused = false;
        _.focussed = false;
        _.interrupted = false;

    };

    Slick.prototype.postSlide = function(index) {

        var _ = this;

        if( !_.unslicked ) {

            _.$slider.trigger('afterChange', [_, index]);

            _.animating = false;

            if (_.slideCount > _.options.slidesToShow) {
                _.setPosition();
            }

            _.swipeLeft = null;

            if ( _.options.autoplay ) {
                _.autoPlay();
            }

            if (_.options.accessibility === true) {
                _.initADA();

                if (_.options.focusOnChange) {
                    var $currentSlide = $(_.$slides.get(_.currentSlide));
                    $currentSlide.attr('tabindex', 0).focus();
                }
            }

        }

    };

    Slick.prototype.prev = Slick.prototype.slickPrev = function() {

        var _ = this;

        _.changeSlide({
            data: {
                message: 'previous'
            }
        });

    };

    Slick.prototype.preventDefault = function(event) {

        event.preventDefault();

    };

    Slick.prototype.progressiveLazyLoad = function( tryCount ) {

        tryCount = tryCount || 1;

        var _ = this,
            $imgsToLoad = $( 'img[data-lazy]', _.$slider ),
            image,
            imageSource,
            imageSrcSet,
            imageSizes,
            imageToLoad;

        if ( $imgsToLoad.length ) {

            image = $imgsToLoad.first();
            imageSource = image.attr('data-lazy');
            imageSrcSet = image.attr('data-srcset');
            imageSizes  = image.attr('data-sizes') || _.$slider.attr('data-sizes');
            imageToLoad = document.createElement('img');

            imageToLoad.onload = function() {

                if (imageSrcSet) {
                    image
                        .attr('srcset', imageSrcSet );

                    if (imageSizes) {
                        image
                            .attr('sizes', imageSizes );
                    }
                }

                image
                    .attr( 'src', imageSource )
                    .removeAttr('data-lazy data-srcset data-sizes')
                    .removeClass('slick-loading');

                if ( _.options.adaptiveHeight === true ) {
                    _.setPosition();
                }

                _.$slider.trigger('lazyLoaded', [ _, image, imageSource ]);
                _.progressiveLazyLoad();

            };

            imageToLoad.onerror = function() {

                if ( tryCount < 3 ) {

                    /**
                     * try to load the image 3 times,
                     * leave a slight delay so we don't get
                     * servers blocking the request.
                     */
                    setTimeout( function() {
                        _.progressiveLazyLoad( tryCount + 1 );
                    }, 500 );

                } else {

                    image
                        .removeAttr( 'data-lazy' )
                        .removeClass( 'slick-loading' )
                        .addClass( 'slick-lazyload-error' );

                    _.$slider.trigger('lazyLoadError', [ _, image, imageSource ]);

                    _.progressiveLazyLoad();

                }

            };

            imageToLoad.src = imageSource;

        } else {

            _.$slider.trigger('allImagesLoaded', [ _ ]);

        }

    };

    Slick.prototype.refresh = function( initializing ) {

        var _ = this, currentSlide, lastVisibleIndex;

        lastVisibleIndex = _.slideCount - _.options.slidesToShow;

        // in non-infinite sliders, we don't want to go past the
        // last visible index.
        if( !_.options.infinite && ( _.currentSlide > lastVisibleIndex )) {
            _.currentSlide = lastVisibleIndex;
        }

        // if less slides than to show, go to start.
        if ( _.slideCount <= _.options.slidesToShow ) {
            _.currentSlide = 0;

        }

        currentSlide = _.currentSlide;

        _.destroy(true);

        $.extend(_, _.initials, { currentSlide: currentSlide });

        _.init();

        if( !initializing ) {

            _.changeSlide({
                data: {
                    message: 'index',
                    index: currentSlide
                }
            }, false);

        }

    };

    Slick.prototype.registerBreakpoints = function() {

        var _ = this, breakpoint, currentBreakpoint, l,
            responsiveSettings = _.options.responsive || null;

        if ( $.type(responsiveSettings) === 'array' && responsiveSettings.length ) {

            _.respondTo = _.options.respondTo || 'window';

            for ( breakpoint in responsiveSettings ) {

                l = _.breakpoints.length-1;

                if (responsiveSettings.hasOwnProperty(breakpoint)) {
                    currentBreakpoint = responsiveSettings[breakpoint].breakpoint;

                    // loop through the breakpoints and cut out any existing
                    // ones with the same breakpoint number, we don't want dupes.
                    while( l >= 0 ) {
                        if( _.breakpoints[l] && _.breakpoints[l] === currentBreakpoint ) {
                            _.breakpoints.splice(l,1);
                        }
                        l--;
                    }

                    _.breakpoints.push(currentBreakpoint);
                    _.breakpointSettings[currentBreakpoint] = responsiveSettings[breakpoint].settings;

                }

            }

            _.breakpoints.sort(function(a, b) {
                return ( _.options.mobileFirst ) ? a-b : b-a;
            });

        }

    };

    Slick.prototype.reinit = function() {

        var _ = this;

        _.$slides =
            _.$slideTrack
                .children(_.options.slide)
                .addClass('slick-slide');

        _.slideCount = _.$slides.length;

        if (_.currentSlide >= _.slideCount && _.currentSlide !== 0) {
            _.currentSlide = _.currentSlide - _.options.slidesToScroll;
        }

        if (_.slideCount <= _.options.slidesToShow) {
            _.currentSlide = 0;
        }

        _.registerBreakpoints();

        _.setProps();
        _.setupInfinite();
        _.buildArrows();
        _.updateArrows();
        _.initArrowEvents();
        _.buildDots();
        _.updateDots();
        _.initDotEvents();
        _.cleanUpSlideEvents();
        _.initSlideEvents();

        _.checkResponsive(false, true);

        if (_.options.focusOnSelect === true) {
            $(_.$slideTrack).children().on('click.slick', _.selectHandler);
        }

        _.setSlideClasses(typeof _.currentSlide === 'number' ? _.currentSlide : 0);

        _.setPosition();
        _.focusHandler();

        _.paused = !_.options.autoplay;
        _.autoPlay();

        _.$slider.trigger('reInit', [_]);

    };

    Slick.prototype.resize = function() {

        var _ = this;

        if ($(window).width() !== _.windowWidth) {
            clearTimeout(_.windowDelay);
            _.windowDelay = window.setTimeout(function() {
                _.windowWidth = $(window).width();
                _.checkResponsive();
                if( !_.unslicked ) { _.setPosition(); }
            }, 50);
        }
    };

    Slick.prototype.removeSlide = Slick.prototype.slickRemove = function(index, removeBefore, removeAll) {

        var _ = this;

        if (typeof(index) === 'boolean') {
            removeBefore = index;
            index = removeBefore === true ? 0 : _.slideCount - 1;
        } else {
            index = removeBefore === true ? --index : index;
        }

        if (_.slideCount < 1 || index < 0 || index > _.slideCount - 1) {
            return false;
        }

        _.unload();

        if (removeAll === true) {
            _.$slideTrack.children().remove();
        } else {
            _.$slideTrack.children(this.options.slide).eq(index).remove();
        }

        _.$slides = _.$slideTrack.children(this.options.slide);

        _.$slideTrack.children(this.options.slide).detach();

        _.$slideTrack.append(_.$slides);

        _.$slidesCache = _.$slides;

        _.reinit();

    };

    Slick.prototype.setCSS = function(position) {

        var _ = this,
            positionProps = {},
            x, y;

        if (_.options.rtl === true) {
            position = -position;
        }
        x = _.positionProp == 'left' ? Math.ceil(position) + 'px' : '0px';
        y = _.positionProp == 'top' ? Math.ceil(position) + 'px' : '0px';

        positionProps[_.positionProp] = position;

        if (_.transformsEnabled === false) {
            _.$slideTrack.css(positionProps);
        } else {
            positionProps = {};
            if (_.cssTransitions === false) {
                positionProps[_.animType] = 'translate(' + x + ', ' + y + ')';
                _.$slideTrack.css(positionProps);

            } else if (_.slideCount > _.options.slidesToShow) {
                positionProps[_.animType] = 'translate3d(' + x + ', ' + y + ', 0px)';
                _.$slideTrack.css(positionProps);
            }
        }

    };

    Slick.prototype.setDimensions = function() {

        var _ = this;

        if (_.options.vertical === false) {
            if (_.options.centerMode === true) {
                _.$list.css({
                    padding: ('0px ' + _.options.centerPadding)
                });
            }
        } else {
            _.$list.height(_.$slides.first().outerHeight(true) * _.options.slidesToShow);
            if (_.options.centerMode === true) {
                _.$list.css({
                    padding: (_.options.centerPadding + ' 0px')
                });
            }
        }

        _.listWidth = _.$list.width();
        _.listHeight = _.$list.height();


        if (_.options.vertical === false && _.options.variableWidth === false) {
            _.slideWidth = Math.ceil(_.listWidth / _.options.slidesToShow);
            _.$slideTrack.width(Math.ceil((_.slideWidth * _.$slideTrack.children('.slick-slide').length)));

        } else if (_.options.variableWidth === true) {
            _.$slideTrack.width(5000 * _.slideCount);
        } else {
            _.slideWidth = Math.ceil(_.listWidth);
            _.$slideTrack.height(Math.ceil((_.$slides.first().outerHeight(true) * _.$slideTrack.children('.slick-slide').length)));
        }

        var offset = _.$slides.first().outerWidth(true) - _.$slides.first().width();
        if (_.options.variableWidth === false) _.$slideTrack.children('.slick-slide').width(_.slideWidth - offset);

    };

    Slick.prototype.setFade = function() {

        var _ = this,
            targetLeft;

        _.$slides.each(function(index, element) {
            targetLeft = (_.slideWidth * index) * -1;
            if (_.options.rtl === true) {
                $(element).css({
                    position: 'relative',
                    right: targetLeft,
                    top: 0,
                    zIndex: _.options.zIndex - 2,
                    opacity: 0
                });
            } else {
                $(element).css({
                    position: 'relative',
                    left: targetLeft,
                    top: 0,
                    zIndex: _.options.zIndex - 2,
                    opacity: 0
                });
            }
        });

        _.$slides.eq(_.currentSlide).css({
            zIndex: _.options.zIndex - 1,
            opacity: 1
        });

    };

    Slick.prototype.setHeight = function() {

        var _ = this;

        if (_.options.slidesToShow === 1 && _.options.adaptiveHeight === true && _.options.vertical === false) {
            var targetHeight = _.$slides.eq(_.currentSlide).outerHeight(true);
            _.$list.css('height', targetHeight);
        }

    };

    Slick.prototype.setOption =
    Slick.prototype.slickSetOption = function() {

        /**
         * accepts arguments in format of:
         *
         *  - for changing a single option's value:
         *     .slick("setOption", option, value, refresh )
         *
         *  - for changing a set of responsive options:
         *     .slick("setOption", 'responsive', [{}, ...], refresh )
         *
         *  - for updating multiple values at once (not responsive)
         *     .slick("setOption", { 'option': value, ... }, refresh )
         */

        var _ = this, l, item, option, value, refresh = false, type;

        if( $.type( arguments[0] ) === 'object' ) {

            option =  arguments[0];
            refresh = arguments[1];
            type = 'multiple';

        } else if ( $.type( arguments[0] ) === 'string' ) {

            option =  arguments[0];
            value = arguments[1];
            refresh = arguments[2];

            if ( arguments[0] === 'responsive' && $.type( arguments[1] ) === 'array' ) {

                type = 'responsive';

            } else if ( typeof arguments[1] !== 'undefined' ) {

                type = 'single';

            }

        }

        if ( type === 'single' ) {

            _.options[option] = value;


        } else if ( type === 'multiple' ) {

            $.each( option , function( opt, val ) {

                _.options[opt] = val;

            });


        } else if ( type === 'responsive' ) {

            for ( item in value ) {

                if( $.type( _.options.responsive ) !== 'array' ) {

                    _.options.responsive = [ value[item] ];

                } else {

                    l = _.options.responsive.length-1;

                    // loop through the responsive object and splice out duplicates.
                    while( l >= 0 ) {

                        if( _.options.responsive[l].breakpoint === value[item].breakpoint ) {

                            _.options.responsive.splice(l,1);

                        }

                        l--;

                    }

                    _.options.responsive.push( value[item] );

                }

            }

        }

        if ( refresh ) {

            _.unload();
            _.reinit();

        }

    };

    Slick.prototype.setPosition = function() {

        var _ = this;

        _.setDimensions();

        _.setHeight();

        if (_.options.fade === false) {
            _.setCSS(_.getLeft(_.currentSlide));
        } else {
            _.setFade();
        }

        _.$slider.trigger('setPosition', [_]);

    };

    Slick.prototype.setProps = function() {

        var _ = this,
            bodyStyle = document.body.style;

        _.positionProp = _.options.vertical === true ? 'top' : 'left';

        if (_.positionProp === 'top') {
            _.$slider.addClass('slick-vertical');
        } else {
            _.$slider.removeClass('slick-vertical');
        }

        if (bodyStyle.WebkitTransition !== undefined ||
            bodyStyle.MozTransition !== undefined ||
            bodyStyle.msTransition !== undefined) {
            if (_.options.useCSS === true) {
                _.cssTransitions = true;
            }
        }

        if ( _.options.fade ) {
            if ( typeof _.options.zIndex === 'number' ) {
                if( _.options.zIndex < 3 ) {
                    _.options.zIndex = 3;
                }
            } else {
                _.options.zIndex = _.defaults.zIndex;
            }
        }

        if (bodyStyle.OTransform !== undefined) {
            _.animType = 'OTransform';
            _.transformType = '-o-transform';
            _.transitionType = 'OTransition';
            if (bodyStyle.perspectiveProperty === undefined && bodyStyle.webkitPerspective === undefined) _.animType = false;
        }
        if (bodyStyle.MozTransform !== undefined) {
            _.animType = 'MozTransform';
            _.transformType = '-moz-transform';
            _.transitionType = 'MozTransition';
            if (bodyStyle.perspectiveProperty === undefined && bodyStyle.MozPerspective === undefined) _.animType = false;
        }
        if (bodyStyle.webkitTransform !== undefined) {
            _.animType = 'webkitTransform';
            _.transformType = '-webkit-transform';
            _.transitionType = 'webkitTransition';
            if (bodyStyle.perspectiveProperty === undefined && bodyStyle.webkitPerspective === undefined) _.animType = false;
        }
        if (bodyStyle.msTransform !== undefined) {
            _.animType = 'msTransform';
            _.transformType = '-ms-transform';
            _.transitionType = 'msTransition';
            if (bodyStyle.msTransform === undefined) _.animType = false;
        }
        if (bodyStyle.transform !== undefined && _.animType !== false) {
            _.animType = 'transform';
            _.transformType = 'transform';
            _.transitionType = 'transition';
        }
        _.transformsEnabled = _.options.useTransform && (_.animType !== null && _.animType !== false);
    };


    Slick.prototype.setSlideClasses = function(index) {

        var _ = this,
            centerOffset, allSlides, indexOffset, remainder;


        allSlides = _.$slider
            .find('.slick-slide')
            .removeClass('slick-active slick-center slick-current')
            .attr('aria-hidden', 'true');

        _.$slides
            .eq(index)
            .addClass('slick-current');
			

        if (_.options.centerMode === true) {

            var evenCoef = _.options.slidesToShow % 2 === 0 ? 1 : 0;

            centerOffset = Math.floor(_.options.slidesToShow / 2);

            if (_.options.infinite === true) {

                if (index >= centerOffset && index <= (_.slideCount - 1) - centerOffset) {
                    _.$slides
                        .slice(index - centerOffset + evenCoef, index + centerOffset + 1)
                        .addClass('slick-active')
                        .attr('aria-hidden', 'false');

                } else {

                    indexOffset = _.options.slidesToShow + index;
                    allSlides
                        .slice(indexOffset - centerOffset + 1 + evenCoef, indexOffset + centerOffset + 2)
                        .addClass('slick-active')
                        .attr('aria-hidden', 'false');

                }

                if (index === 0) {

                    allSlides
                        .eq(allSlides.length - 1 - _.options.slidesToShow)
                        .addClass('slick-center');

                } else if (index === _.slideCount - 1) {

                    allSlides
                        .eq(_.options.slidesToShow)
                        .addClass('slick-center');

                }

            }

            _.$slides
                .eq(index)
                .addClass('slick-center');

        } else {

            if (index >= 0 && index <= (_.slideCount - _.options.slidesToShow)) {

                _.$slides
                    .slice(index, index + _.options.slidesToShow)
                    .addClass('slick-active')
                    .attr('aria-hidden', 'false');

            } else if (allSlides.length <= _.options.slidesToShow) {

                allSlides
                    .addClass('slick-active')
                    .attr('aria-hidden', 'false');

            } else {

                remainder = _.slideCount % _.options.slidesToShow;
                indexOffset = _.options.infinite === true ? _.options.slidesToShow + index : index;

                if (_.options.slidesToShow == _.options.slidesToScroll && (_.slideCount - index) < _.options.slidesToShow) {

                    allSlides
                        .slice(indexOffset - (_.options.slidesToShow - remainder), indexOffset + remainder)
                        .addClass('slick-active')
                        .attr('aria-hidden', 'false');

                } else {

                    allSlides
                        .slice(indexOffset, indexOffset + _.options.slidesToShow)
                        .addClass('slick-active')
                        .attr('aria-hidden', 'false');

                }

            }

        }

        if (_.options.lazyLoad === 'ondemand' || _.options.lazyLoad === 'anticipated') {
            _.lazyLoad();
        }
    };

    Slick.prototype.setupInfinite = function() {

        var _ = this,
            i, slideIndex, infiniteCount;

        if (_.options.fade === true) {
            _.options.centerMode = false;
        }

        if (_.options.infinite === true && _.options.fade === false) {

            slideIndex = null;

            if (_.slideCount > _.options.slidesToShow) {

                if (_.options.centerMode === true) {
                    infiniteCount = _.options.slidesToShow + 1;
                } else {
                    infiniteCount = _.options.slidesToShow;
                }

                for (i = _.slideCount; i > (_.slideCount -
                        infiniteCount); i -= 1) {
                    slideIndex = i - 1;
                    $(_.$slides[slideIndex]).clone(true).attr('id', '')
                        .attr('data-slick-index', slideIndex - _.slideCount)
                        .prependTo(_.$slideTrack).addClass('slick-cloned');
                }
                for (i = 0; i < infiniteCount  + _.slideCount; i += 1) {
                    slideIndex = i;
                    $(_.$slides[slideIndex]).clone(true).attr('id', '')
                        .attr('data-slick-index', slideIndex + _.slideCount)
                        .appendTo(_.$slideTrack).addClass('slick-cloned');
                }
                _.$slideTrack.find('.slick-cloned').find('[id]').each(function() {
                    $(this).attr('id', '');
                });

            }

        }

    };

    Slick.prototype.interrupt = function( toggle ) {

        var _ = this;

        if( !toggle ) {
            _.autoPlay();
        }
        _.interrupted = toggle;

    };

    Slick.prototype.selectHandler = function(event) {

        var _ = this;

        var targetElement =
            $(event.target).is('.slick-slide') ?
                $(event.target) :
                $(event.target).parents('.slick-slide');

        var index = parseInt(targetElement.attr('data-slick-index'));

        if (!index) index = 0;

        if (_.slideCount <= _.options.slidesToShow) {

            _.slideHandler(index, false, true);
            return;

        }

        _.slideHandler(index);

    };

    Slick.prototype.slideHandler = function(index, sync, dontAnimate) {

        var targetSlide, animSlide, oldSlide, slideLeft, targetLeft = null,
            _ = this, navTarget;

        sync = sync || false;

        if (_.animating === true && _.options.waitForAnimate === true) {
            return;
        }

        if (_.options.fade === true && _.currentSlide === index) {
            return;
        }

        if (sync === false) {
            _.asNavFor(index);
        }

        targetSlide = index;
        targetLeft = _.getLeft(targetSlide);
        slideLeft = _.getLeft(_.currentSlide);

        _.currentLeft = _.swipeLeft === null ? slideLeft : _.swipeLeft;

        if (_.options.infinite === false && _.options.centerMode === false && (index < 0 || index > _.getDotCount() * _.options.slidesToScroll)) {
            if (_.options.fade === false) {
                targetSlide = _.currentSlide;
                if (dontAnimate !== true && _.slideCount > _.options.slidesToShow) {
                    _.animateSlide(slideLeft, function() {
                        _.postSlide(targetSlide);
                    });
                } else {
                    _.postSlide(targetSlide);
                }
            }
            return;
        } else if (_.options.infinite === false && _.options.centerMode === true && (index < 0 || index > (_.slideCount - _.options.slidesToScroll))) {
            if (_.options.fade === false) {
                targetSlide = _.currentSlide;
                if (dontAnimate !== true && _.slideCount > _.options.slidesToShow) {
                    _.animateSlide(slideLeft, function() {
                        _.postSlide(targetSlide);
                    });
                } else {
                    _.postSlide(targetSlide);
                }
            }
            return;
        }

        if ( _.options.autoplay ) {
            clearInterval(_.autoPlayTimer);
        }

        if (targetSlide < 0) {
            if (_.slideCount % _.options.slidesToScroll !== 0) {
                animSlide = _.slideCount - (_.slideCount % _.options.slidesToScroll);
            } else {
                animSlide = _.slideCount + targetSlide;
            }
        } else if (targetSlide >= _.slideCount) {
            if (_.slideCount % _.options.slidesToScroll !== 0) {
                animSlide = 0;
            } else {
                animSlide = targetSlide - _.slideCount;
            }
        } else {
            animSlide = targetSlide;
        }

        _.animating = true;

        _.$slider.trigger('beforeChange', [_, _.currentSlide, animSlide]);

        oldSlide = _.currentSlide;
        _.currentSlide = animSlide;

        _.setSlideClasses(_.currentSlide);

        if ( _.options.asNavFor ) {

            navTarget = _.getNavTarget();
            navTarget = navTarget.slick('getSlick');

            if ( navTarget.slideCount <= navTarget.options.slidesToShow ) {
                navTarget.setSlideClasses(_.currentSlide);
            }

        }

        _.updateDots();
        _.updateArrows();

        if (_.options.fade === true) {
            if (dontAnimate !== true) {

                _.fadeSlideOut(oldSlide);

                _.fadeSlide(animSlide, function() {
                    _.postSlide(animSlide);
                });

            } else {
                _.postSlide(animSlide);
            }
            _.animateHeight();
            return;
        }

        if (dontAnimate !== true && _.slideCount > _.options.slidesToShow) {
            _.animateSlide(targetLeft, function() {
                _.postSlide(animSlide);
            });
        } else {
            _.postSlide(animSlide);
        }

    };

    Slick.prototype.startLoad = function() {

        var _ = this;

        if (_.options.arrows === true && _.slideCount > _.options.slidesToShow) {

            _.$prevArrow.hide();
            _.$nextArrow.hide();

        }

        if (_.options.dots === true && _.slideCount > _.options.slidesToShow) {

            _.$dots.hide();

        }

        _.$slider.addClass('slick-loading');

    };

    Slick.prototype.swipeDirection = function() {

        var xDist, yDist, r, swipeAngle, _ = this;

        xDist = _.touchObject.startX - _.touchObject.curX;
        yDist = _.touchObject.startY - _.touchObject.curY;
        r = Math.atan2(yDist, xDist);

        swipeAngle = Math.round(r * 180 / Math.PI);
        if (swipeAngle < 0) {
            swipeAngle = 360 - Math.abs(swipeAngle);
        }

        if ((swipeAngle <= 45) && (swipeAngle >= 0)) {
            return (_.options.rtl === false ? 'left' : 'right');
        }
        if ((swipeAngle <= 360) && (swipeAngle >= 315)) {
            return (_.options.rtl === false ? 'left' : 'right');
        }
        if ((swipeAngle >= 135) && (swipeAngle <= 225)) {
            return (_.options.rtl === false ? 'right' : 'left');
        }
        if (_.options.verticalSwiping === true) {
            if ((swipeAngle >= 35) && (swipeAngle <= 135)) {
                return 'down';
            } else {
                return 'up';
            }
        }

        return 'vertical';

    };

    Slick.prototype.swipeEnd = function(event) {

        var _ = this,
            slideCount,
            direction;

        _.dragging = false;
        _.swiping = false;

        if (_.scrolling) {
            _.scrolling = false;
            return false;
        }

        _.interrupted = false;
        _.shouldClick = ( _.touchObject.swipeLength > 10 ) ? false : true;

        if ( _.touchObject.curX === undefined ) {
            return false;
        }

        if ( _.touchObject.edgeHit === true ) {
            _.$slider.trigger('edge', [_, _.swipeDirection() ]);
        }

        if ( _.touchObject.swipeLength >= _.touchObject.minSwipe ) {

            direction = _.swipeDirection();

            switch ( direction ) {

                case 'left':
                case 'down':

                    slideCount =
                        _.options.swipeToSlide ?
                            _.checkNavigable( _.currentSlide + _.getSlideCount() ) :
                            _.currentSlide + _.getSlideCount();

                    _.currentDirection = 0;

                    break;

                case 'right':
                case 'up':

                    slideCount =
                        _.options.swipeToSlide ?
                            _.checkNavigable( _.currentSlide - _.getSlideCount() ) :
                            _.currentSlide - _.getSlideCount();

                    _.currentDirection = 1;

                    break;

                default:


            }

            if( direction != 'vertical' ) {

                _.slideHandler( slideCount );
                _.touchObject = {};
                _.$slider.trigger('swipe', [_, direction ]);

            }

        } else {

            if ( _.touchObject.startX !== _.touchObject.curX ) {

                _.slideHandler( _.currentSlide );
                _.touchObject = {};

            }

        }

    };

    Slick.prototype.swipeHandler = function(event) {

        var _ = this;

        if ((_.options.swipe === false) || ('ontouchend' in document && _.options.swipe === false)) {
            return;
        } else if (_.options.draggable === false && event.type.indexOf('mouse') !== -1) {
            return;
        }

        _.touchObject.fingerCount = event.originalEvent && event.originalEvent.touches !== undefined ?
            event.originalEvent.touches.length : 1;

        _.touchObject.minSwipe = _.listWidth / _.options
            .touchThreshold;

        if (_.options.verticalSwiping === true) {
            _.touchObject.minSwipe = _.listHeight / _.options
                .touchThreshold;
        }

        switch (event.data.action) {

            case 'start':
                _.swipeStart(event);
                break;

            case 'move':
                _.swipeMove(event);
                break;

            case 'end':
                _.swipeEnd(event);
                break;

        }

    };

    Slick.prototype.swipeMove = function(event) {

        var _ = this,
            edgeWasHit = false,
            curLeft, swipeDirection, swipeLength, positionOffset, touches, verticalSwipeLength;

        touches = event.originalEvent !== undefined ? event.originalEvent.touches : null;

        if (!_.dragging || _.scrolling || touches && touches.length !== 1) {
            return false;
        }

        curLeft = _.getLeft(_.currentSlide);

        _.touchObject.curX = touches !== undefined ? touches[0].pageX : event.clientX;
        _.touchObject.curY = touches !== undefined ? touches[0].pageY : event.clientY;

        _.touchObject.swipeLength = Math.round(Math.sqrt(
            Math.pow(_.touchObject.curX - _.touchObject.startX, 2)));

        verticalSwipeLength = Math.round(Math.sqrt(
            Math.pow(_.touchObject.curY - _.touchObject.startY, 2)));

        if (!_.options.verticalSwiping && !_.swiping && verticalSwipeLength > 4) {
            _.scrolling = true;
            return false;
        }

        if (_.options.verticalSwiping === true) {
            _.touchObject.swipeLength = verticalSwipeLength;
        }

        swipeDirection = _.swipeDirection();

        if (event.originalEvent !== undefined && _.touchObject.swipeLength > 4) {
            _.swiping = true;
            event.preventDefault();
        }

        positionOffset = (_.options.rtl === false ? 1 : -1) * (_.touchObject.curX > _.touchObject.startX ? 1 : -1);
        if (_.options.verticalSwiping === true) {
            positionOffset = _.touchObject.curY > _.touchObject.startY ? 1 : -1;
        }


        swipeLength = _.touchObject.swipeLength;

        _.touchObject.edgeHit = false;

        if (_.options.infinite === false) {
            if ((_.currentSlide === 0 && swipeDirection === 'right') || (_.currentSlide >= _.getDotCount() && swipeDirection === 'left')) {
                swipeLength = _.touchObject.swipeLength * _.options.edgeFriction;
                _.touchObject.edgeHit = true;
            }
        }

        if (_.options.vertical === false) {
            _.swipeLeft = curLeft + swipeLength * positionOffset;
        } else {
            _.swipeLeft = curLeft + (swipeLength * (_.$list.height() / _.listWidth)) * positionOffset;
        }
        if (_.options.verticalSwiping === true) {
            _.swipeLeft = curLeft + swipeLength * positionOffset;
        }

        if (_.options.fade === true || _.options.touchMove === false) {
            return false;
        }

        if (_.animating === true) {
            _.swipeLeft = null;
            return false;
        }

        _.setCSS(_.swipeLeft);

    };

    Slick.prototype.swipeStart = function(event) {

        var _ = this,
            touches;

        _.interrupted = true;

        if (_.touchObject.fingerCount !== 1 || _.slideCount <= _.options.slidesToShow) {
            _.touchObject = {};
            return false;
        }

        if (event.originalEvent !== undefined && event.originalEvent.touches !== undefined) {
            touches = event.originalEvent.touches[0];
        }

        _.touchObject.startX = _.touchObject.curX = touches !== undefined ? touches.pageX : event.clientX;
        _.touchObject.startY = _.touchObject.curY = touches !== undefined ? touches.pageY : event.clientY;

        _.dragging = true;

    };

    Slick.prototype.unfilterSlides = Slick.prototype.slickUnfilter = function() {

        var _ = this;

        if (_.$slidesCache !== null) {

            _.unload();

            _.$slideTrack.children(this.options.slide).detach();

            _.$slidesCache.appendTo(_.$slideTrack);

            _.reinit();

        }

    };

    Slick.prototype.unload = function() {

        var _ = this;

        $('.slick-cloned', _.$slider).remove();

        if (_.$dots) {
            _.$dots.remove();
        }

        if (_.$prevArrow && _.htmlExpr.test(_.options.prevArrow)) {
            _.$prevArrow.remove();
        }

        if (_.$nextArrow && _.htmlExpr.test(_.options.nextArrow)) {
            _.$nextArrow.remove();
        }

        _.$slides
            .removeClass('slick-slide slick-active slick-visible slick-current')
            .attr('aria-hidden', 'true')
            .css('width', '');

    };

    Slick.prototype.unslick = function(fromBreakpoint) {

        var _ = this;
        _.$slider.trigger('unslick', [_, fromBreakpoint]);
        _.destroy();

    };

    Slick.prototype.updateArrows = function() {

        var _ = this,
            centerOffset;

        centerOffset = Math.floor(_.options.slidesToShow / 2);

        if ( _.options.arrows === true &&
            _.slideCount > _.options.slidesToShow &&
            !_.options.infinite ) {

            _.$prevArrow.removeClass('slick-disabled').attr('aria-disabled', 'false');
            _.$nextArrow.removeClass('slick-disabled').attr('aria-disabled', 'false');

            if (_.currentSlide === 0) {

                _.$prevArrow.addClass('slick-disabled').attr('aria-disabled', 'true');
                _.$nextArrow.removeClass('slick-disabled').attr('aria-disabled', 'false');

            } else if (_.currentSlide >= _.slideCount - _.options.slidesToShow && _.options.centerMode === false) {

                _.$nextArrow.addClass('slick-disabled').attr('aria-disabled', 'true');
                _.$prevArrow.removeClass('slick-disabled').attr('aria-disabled', 'false');

            } else if (_.currentSlide >= _.slideCount - 1 && _.options.centerMode === true) {

                _.$nextArrow.addClass('slick-disabled').attr('aria-disabled', 'true');
                _.$prevArrow.removeClass('slick-disabled').attr('aria-disabled', 'false');

            }

        }

    };

    Slick.prototype.updateDots = function() {

        var _ = this;

        if (_.$dots !== null) {

            _.$dots
                .find('li')
                    .removeClass('slick-active')
                    .end();

            _.$dots
                .find('li')
                .eq(Math.floor(_.currentSlide / _.options.slidesToScroll))
                .addClass('slick-active');

        }

    };

    Slick.prototype.visibility = function() {

        var _ = this;

        if ( _.options.autoplay ) {

            if ( document[_.hidden] ) {

                _.interrupted = true;

            } else {

                _.interrupted = false;

            }

        }

    };

    $.fn.slick = function() {
        var _ = this,
            opt = arguments[0],
            args = Array.prototype.slice.call(arguments, 1),
            l = _.length,
            i,
            ret;
        for (i = 0; i < l; i++) {
            if (typeof opt == 'object' || typeof opt == 'undefined')
                _[i].slick = new Slick(_[i], opt);
            else
                ret = _[i].slick[opt].apply(_[i].slick, args);
            if (typeof ret != 'undefined') return ret;
        }
        return _;
    };

}));
;
;/* e202f92ffa7ff7e7e36e.js */
/*

 arcticModal — jQuery plugin
 Version: 0.3
 Author: Sergey Predvoditelev (sergey.predvoditelev@gmail.com)
 Company: Arctic Laboratory (http://arcticlab.ru/)

 Docs & Examples: http://arcticlab.ru/arcticmodal/

 */
(function(d){var g={type:"html",content:"",url:"",ajax:{},ajax_request:null,closeOnEsc:!0,closeOnOverlayClick:!0,clone:!1,overlay:{block:void 0,tpl:'<div class="arcticmodal-overlay"></div>',css:{backgroundColor:"#000",opacity:0.6}},container:{block:void 0,tpl:'<div class="arcticmodal-container"><table class="arcticmodal-container_i"><tr><td class="arcticmodal-container_i2"></td></tr></table></div>'},wrap:void 0,body:void 0,errors:{tpl:'<div class="arcticmodal-error arcticmodal-close"></div>',autoclose_delay:2E3,
ajax_unsuccessful_load:"Error"},openEffect:{type:"fade",speed:400},closeEffect:{type:"fade",speed:400},beforeOpen:d.noop,afterOpen:d.noop,beforeClose:d.noop,afterClose:d.noop,afterLoading:d.noop,afterLoadingOnShow:d.noop,errorLoading:d.noop},j=0,e=d([]),m={isEventOut:function(a,b){var c=!0;d(a).each(function(){d(b.target).get(0)==d(this).get(0)&&(c=!1);0==d(b.target).closest("HTML",d(this).get(0)).length&&(c=!1)});return c}},f={getParentEl:function(a){var b=d(a);return b.data("arcticmodal")?b:(b=
d(a).closest(".arcticmodal-container").data("arcticmodalParentEl"))?b:!1},transition:function(a,b,c,e){e=void 0==e?d.noop:e;switch(c.type){case "fade":"show"==b?a.fadeIn(c.speed,e):a.fadeOut(c.speed,e);break;case "none":"show"==b?a.show():a.hide(),e()}},prepare_body:function(a,b){d(".arcticmodal-close",a.body).unbind("click.arcticmodal").bind("click.arcticmodal",function(){b.arcticmodal("close");return!1})},init_el:function(a,b){var c=a.data("arcticmodal");if(!c){c=b;j++;c.modalID=j;c.overlay.block=
d(c.overlay.tpl);c.overlay.block.css(c.overlay.css);c.container.block=d(c.container.tpl);c.body=d(".arcticmodal-container_i2",c.container.block);b.clone?c.body.html(a.clone(!0)):(a.before('<div id="arcticmodalReserve'+c.modalID+'" style="display: none" />'),c.body.html(a));f.prepare_body(c,a);c.closeOnOverlayClick&&c.overlay.block.add(c.container.block).click(function(b){m.isEventOut(d(">*",c.body),b)&&a.arcticmodal("close")});c.container.block.data("arcticmodalParentEl",a);a.data("arcticmodal",c);
e=d.merge(e,a);d.proxy(h.show,a)();if("html"==c.type)return a;if(void 0!=c.ajax.beforeSend){var k=c.ajax.beforeSend;delete c.ajax.beforeSend}if(void 0!=c.ajax.success){var g=c.ajax.success;delete c.ajax.success}if(void 0!=c.ajax.error){var l=c.ajax.error;delete c.ajax.error}var n=d.extend(!0,{url:c.url,beforeSend:function(){void 0==k?c.body.html('<div class="arcticmodal-loading" />'):k(c,a)},success:function(b){a.trigger("afterLoading");c.afterLoading(c,a,b);void 0==g?c.body.html(b):g(c,a,b);f.prepare_body(c,
a);a.trigger("afterLoadingOnShow");c.afterLoadingOnShow(c,a,b)},error:function(){a.trigger("errorLoading");c.errorLoading(c,a);void 0==l?(c.body.html(c.errors.tpl),d(".arcticmodal-error",c.body).html(c.errors.ajax_unsuccessful_load),d(".arcticmodal-close",c.body).click(function(){a.arcticmodal("close");return!1}),c.errors.autoclose_delay&&setTimeout(function(){a.arcticmodal("close")},c.errors.autoclose_delay)):l(c,a)}},c.ajax);c.ajax_request=d.ajax(n);a.data("arcticmodal",c)}},init:function(a){a=
d.extend(!0,{},g,a);if(d.isFunction(this))if(void 0==a)d.error("jquery.arcticmodal: Uncorrect parameters");else if(""==a.type)d.error('jquery.arcticmodal: Don\'t set parameter "type"');else switch(a.type){case "html":if(""==a.content){d.error('jquery.arcticmodal: Don\'t set parameter "content"');break}var b=a.content;a.content="";return f.init_el(d(b),a);case "ajax":if(""==a.url){d.error('jquery.arcticmodal: Don\'t set parameter "url"');break}return f.init_el(d("<div />"),a)}else return this.each(function(){f.init_el(d(this),
d.extend(!0,{},a))})}},h={show:function(){var a=f.getParentEl(this);if(!1===a)d.error("jquery.arcticmodal: Uncorrect call");else{var b=a.data("arcticmodal");b.overlay.block.hide();b.container.block.hide();d("BODY").append(b.overlay.block);d("BODY").append(b.container.block);b.beforeOpen(b,a);a.trigger("beforeOpen");if("hidden"!=b.wrap.css("overflow")){b.wrap.data("arcticmodalOverflow",b.wrap.css("overflow"));var c=b.wrap.outerWidth(!0);b.wrap.css("overflow","hidden");var g=b.wrap.outerWidth(!0);g!=
c&&b.wrap.css("marginRight",g-c+"px")}e.not(a).each(function(){d(this).data("arcticmodal").overlay.block.hide()});f.transition(b.overlay.block,"show",1<e.length?{type:"none"}:b.openEffect);f.transition(b.container.block,"show",1<e.length?{type:"none"}:b.openEffect,function(){b.afterOpen(b,a);a.trigger("afterOpen")});return a}},close:function(){if(d.isFunction(this))e.each(function(){d(this).arcticmodal("close")});else return this.each(function(){var a=f.getParentEl(this);if(!1===a)d.error("jquery.arcticmodal: Uncorrect call");
else{var b=a.data("arcticmodal");!1!==b.beforeClose(b,a)&&(a.trigger("beforeClose"),e.not(a).last().each(function(){d(this).data("arcticmodal").overlay.block.show()}),f.transition(b.overlay.block,"hide",1<e.length?{type:"none"}:b.closeEffect),f.transition(b.container.block,"hide",1<e.length?{type:"none"}:b.closeEffect,function(){b.afterClose(b,a);a.trigger("afterClose");b.clone||d("#arcticmodalReserve"+b.modalID).replaceWith(b.body.find(">*"));b.overlay.block.remove();b.container.block.remove();a.data("arcticmodal",
null);d(".arcticmodal-container").length||(b.wrap.data("arcticmodalOverflow")&&b.wrap.css("overflow",b.wrap.data("arcticmodalOverflow")),b.wrap.css("marginRight",0))}),"ajax"==b.type&&b.ajax_request.abort(),e=e.not(a))}})},setDefault:function(a){d.extend(!0,g,a)}};d(function(){g.wrap=d(document.all&&!document.querySelector?"html":"body")});d(document).bind("keyup.arcticmodal",function(a){var b=e.last();b.length&&b.data("arcticmodal").closeOnEsc&&27===a.keyCode&&b.arcticmodal("close")});d.arcticmodal=
d.fn.arcticmodal=function(a){if(h[a])return h[a].apply(this,Array.prototype.slice.call(arguments,1));if("object"===typeof a||!a)return f.init.apply(this,arguments);d.error("jquery.arcticmodal: Method "+a+" does not exist")}})(jQuery);
;
;/* fb82877818fa23c8c028.js */
/*
    jQuery Masked Input Plugin
    Copyright (c) 2007 - 2015 Josh Bush (digitalbush.com)
    Licensed under the MIT license (http://digitalbush.com/projects/masked-input-plugin/#license)
    Version: 1.4.1
*/
!function(a){"function"==typeof define&&define.amd?define(["jquery"],a):a("object"==typeof exports?require("jquery"):jQuery)}(function(a){var b,c=navigator.userAgent,d=/iphone/i.test(c),e=/chrome/i.test(c),f=/android/i.test(c);a.mask={definitions:{9:"[0-9]",a:"[A-Za-z]","*":"[A-Za-z0-9]"},autoclear:!0,dataName:"rawMaskFn",placeholder:"_"},a.fn.extend({caret:function(a,b){var c;if(0!==this.length&&!this.is(":hidden"))return"number"==typeof a?(b="number"==typeof b?b:a,this.each(function(){this.setSelectionRange?this.setSelectionRange(a,b):this.createTextRange&&(c=this.createTextRange(),c.collapse(!0),c.moveEnd("character",b),c.moveStart("character",a),c.select())})):(this[0].setSelectionRange?(a=this[0].selectionStart,b=this[0].selectionEnd):document.selection&&document.selection.createRange&&(c=document.selection.createRange(),a=0-c.duplicate().moveStart("character",-1e5),b=a+c.text.length),{begin:a,end:b})},unmask:function(){return this.trigger("unmask")},mask:function(c,g){var h,i,j,k,l,m,n,o;if(!c&&this.length>0){h=a(this[0]);var p=h.data(a.mask.dataName);return p?p():void 0}return g=a.extend({autoclear:a.mask.autoclear,placeholder:a.mask.placeholder,completed:null},g),i=a.mask.definitions,j=[],k=n=c.length,l=null,a.each(c.split(""),function(a,b){"?"==b?(n--,k=a):i[b]?(j.push(new RegExp(i[b])),null===l&&(l=j.length-1),k>a&&(m=j.length-1)):j.push(null)}),this.trigger("unmask").each(function(){function h(){if(g.completed){for(var a=l;m>=a;a++)if(j[a]&&C[a]===p(a))return;g.completed.call(B)}}function p(a){return g.placeholder.charAt(a<g.placeholder.length?a:0)}function q(a){for(;++a<n&&!j[a];);return a}function r(a){for(;--a>=0&&!j[a];);return a}function s(a,b){var c,d;if(!(0>a)){for(c=a,d=q(b);n>c;c++)if(j[c]){if(!(n>d&&j[c].test(C[d])))break;C[c]=C[d],C[d]=p(d),d=q(d)}z(),B.caret(Math.max(l,a))}}function t(a){var b,c,d,e;for(b=a,c=p(a);n>b;b++)if(j[b]){if(d=q(b),e=C[b],C[b]=c,!(n>d&&j[d].test(e)))break;c=e}}function u(){var a=B.val(),b=B.caret();if(o&&o.length&&o.length>a.length){for(A(!0);b.begin>0&&!j[b.begin-1];)b.begin--;if(0===b.begin)for(;b.begin<l&&!j[b.begin];)b.begin++;B.caret(b.begin,b.begin)}else{for(A(!0);b.begin<n&&!j[b.begin];)b.begin++;B.caret(b.begin,b.begin)}h()}function v(){A(),B.val()!=E&&B.change()}function w(a){if(!B.prop("readonly")){var b,c,e,f=a.which||a.keyCode;o=B.val(),8===f||46===f||d&&127===f?(b=B.caret(),c=b.begin,e=b.end,e-c===0&&(c=46!==f?r(c):e=q(c-1),e=46===f?q(e):e),y(c,e),s(c,e-1),a.preventDefault()):13===f?v.call(this,a):27===f&&(B.val(E),B.caret(0,A()),a.preventDefault())}}function x(b){if(!B.prop("readonly")){var c,d,e,g=b.which||b.keyCode,i=B.caret();if(!(b.ctrlKey||b.altKey||b.metaKey||32>g)&&g&&13!==g){if(i.end-i.begin!==0&&(y(i.begin,i.end),s(i.begin,i.end-1)),c=q(i.begin-1),n>c&&(d=String.fromCharCode(g),j[c].test(d))){if(t(c),C[c]=d,z(),e=q(c),f){var k=function(){a.proxy(a.fn.caret,B,e)()};setTimeout(k,0)}else B.caret(e);i.begin<=m&&h()}b.preventDefault()}}}function y(a,b){var c;for(c=a;b>c&&n>c;c++)j[c]&&(C[c]=p(c))}function z(){B.val(C.join(""))}function A(a){var b,c,d,e=B.val(),f=-1;for(b=0,d=0;n>b;b++)if(j[b]){for(C[b]=p(b);d++<e.length;)if(c=e.charAt(d-1),j[b].test(c)){C[b]=c,f=b;break}if(d>e.length){y(b+1,n);break}}else C[b]===e.charAt(d)&&d++,k>b&&(f=b);return a?z():k>f+1?g.autoclear||C.join("")===D?(B.val()&&B.val(""),y(0,n)):z():(z(),B.val(B.val().substring(0,f+1))),k?b:l}var B=a(this),C=a.map(c.split(""),function(a,b){return"?"!=a?i[a]?p(b):a:void 0}),D=C.join(""),E=B.val();B.data(a.mask.dataName,function(){return a.map(C,function(a,b){return j[b]&&a!=p(b)?a:null}).join("")}),B.one("unmask",function(){B.off(".mask").removeData(a.mask.dataName)}).on("focus.mask",function(){if(!B.prop("readonly")){clearTimeout(b);var a;E=B.val(),a=A(),b=setTimeout(function(){B.get(0)===document.activeElement&&(z(),a==c.replace("?","").length?B.caret(0,a):B.caret(a))},10)}}).on("blur.mask",v).on("keydown.mask",w).on("keypress.mask",x).on("input.mask paste.mask",function(){B.prop("readonly")||setTimeout(function(){var a=A(!0);B.caret(a),h()},0)}),e&&f&&B.off("input.mask").on("input.mask",u),A()})}})});
;
;/* 9b7e206ec027cad38abe.js */
$(document).ready(function () {
    'use strict';

    // show/hide mobile menu (mobile)
    $('.main-header__hamburger').on('click', function () {
        $('html').toggleClass('show-main-nav');
        $('.main-nav__item').removeClass('main-nav__item--open');
        $('.main-nav__dropdown').slideUp(300);
    });

    $('.drawer-backdrop, .main-header__menu-close').on('click', function () {
        $('html').removeClass('show-main-nav');
        $('.main-nav__item').removeClass('main-nav__item--open');
        $('.main-nav__dropdown').slideUp(300);
    });

    // main header menu - level 2 open/close (mobile)
    if (document.documentElement.clientWidth <= 1290) {
        $('.main-nav__caret').on('click', function (e) {
            e.preventDefault();

            let mainNavItem = $(this).closest('.main-nav__item');
            mainNavItem.find('.main-nav__dropdown').slideToggle(300);
            mainNavItem.toggleClass('main-nav__item--open');
        });

        $('.main-nav__caret-level-2').on('click', function (e) {
            e.preventDefault();

            let mainNavItem = $(this).closest('.main-nav__item-level-2');
            mainNavItem.find('.main-nav__dropdown-level-3').slideToggle(300);
            mainNavItem.toggleClass('main-nav__item-level-2--open');
        });
    }

    // shop-menu index >> shop menu accordion (mobile)
    if (document.documentElement.clientWidth <= 1290) {
        $('.shop-menu--index').removeClass('shop-menu--index').addClass('shop-menu--accordion');
    }

    // shop-menu - level 2 open/close
    $('.shop-menu--accordion .shop-menu__caret').on('click', function () {
        let shopMenuItem = $(this).closest('.shop-menu__item');

        shopMenuItem.find('.shop-menu__level-2').slideToggle(300);
        shopMenuItem.toggleClass('shop-menu__item--open');
    });

    // offer-slider
    $('.offer-slider').slick({
        dots: true,
        arrows: false,
        infinite: true,
        fade: true,
        speed: 1000,
        slidesToShow: 1,
        slidesToScroll: 1,
        adaptiveHeight: true,
        autoplay: true,
        autoplaySpeed: 3500,
        pauseOnFocus: false,
        pauseOnHover: false
    });

    // stock-slider
    $('.stock-slider__box').slick({
        dots: false,
        speed: 1000,
        slidesToShow: 1,
        slidesToScroll: 1,
        pauseOnFocus: false,
        pauseOnHover: false,
        prevArrow: '<button class="stock-slider__arrow stock-slider__arrow_prev" type="button"><span class="visually-hidden">Назад</span></button>',
        nextArrow: '<button class="stock-slider__arrow stock-slider__arrow_next" type="button"><span class="visually-hidden">Вперед</span></button>',
        responsive: [
            {
                breakpoint: 1291,
                settings: {
                    slidesToShow: 2,
                }
            },
            {
                breakpoint: 992,
                settings: {
                    slidesToShow: 1,
                }
            }
        ]
    });

    // The enhanced product gallery already owns a working thumbnail rail.
    // Keep the linked Slick instance for color variants and every legacy layout.
    var sides = $('.gallery-side');
    var galleries = $('.gallery');
    var side = sides[0];
    var host = side && side.parentElement;
    var singleRail = false;
    if (sides.length === 1 && galleries.length === 1 && host && galleries[0].parentElement === host &&
        host.matches('#main-content [data-ks-product-gallery][data-ks-thumb-rail-ready]') &&
        side.getAttribute('aria-hidden') === 'true' &&
        !document.querySelector('.group__color, .prod_color, .button_color')) {
        var rail = host.querySelector('.ks-pdp-thumb-rail');
        var style = window.getComputedStyle(side);
        singleRail = !!(rail && rail.clientWidth && rail.querySelector('[data-ks-gallery-thumb][aria-current="true"]') &&
            rail.children.length === galleries[0].querySelectorAll('[data-ks-gallery-slide]').length &&
            (style.display === 'none' || style.visibility === 'hidden'));
    }
    if (!singleRail) sides.slick({
        dots: false,
        vertical: true,
        verticalSwiping: true,
        slidesToShow: 4,
        slidesToScroll: 1,
        asNavFor: '.gallery',
        pauseOnFocus: false,
        pauseOnHover: false,
        focusOnSelect: true,
        prevArrow: '<button class="gallery-side__arrow gallery-side__arrow_prev" type="button"><span class="visually-hidden">Назад</span></button>',
        nextArrow: '<button class="gallery-side__arrow gallery-side__arrow_next" type="button"><span class="visually-hidden">Вперед</span></button>',
        responsive: [
            {
                breakpoint: 768,
                settings: {

                }
            }
        ]
    });

    // gallery
    galleries.slick({
        dots: false,
        arrows: false,
        fade: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        asNavFor: singleRail ? null : '.gallery-side',
        pauseOnFocus: false,
        pauseOnHover: false,
        responsive: [
            {
                breakpoint: 769,
                settings: {
                    dots: true,
                }
            }
        ]
    });

    // additional-goods__slider
    $('.additional-goods__slider').slick({
        dots: false,
        slidesToShow: 4,
        slidesToScroll: 1,
        pauseOnFocus: false,
        pauseOnHover: false,
        prevArrow: '<button class="additional-goods__arrow additional-goods__arrow_prev" type="button"><span class="visually-hidden">Назад</span></button>',
        nextArrow: '<button class="additional-goods__arrow additional-goods__arrow_next" type="button"><span class="visually-hidden">Вперед</span></button>',
        responsive: [
            {
                breakpoint: 1291,
                settings: {
                    slidesToShow: 3
                }
            },
            {
                breakpoint: 993,
                settings: {
                    slidesToShow: 2
                }
            },
            {
                breakpoint: 769,
                settings: {
                    slidesToShow: 1
                }
            }
        ]
    });

    // nice number
    $('input[type="number"]').not('[data-ks-pdp-quantity] input').niceNumber({
        autoSize: false,
        buttonDecrement: '–',
        buttonIncrement: "+",
        buttonPosition: 'right'
    });

    // quick view
    $('.product-item__modal-link').on('click', function (e) {
        e.preventDefault();
        $(this).closest('.product-item').find('.quick-view').arcticmodal();
    });

    // product-tabs
    $('.product-tabs').tabs({
        active: 0
    });

    // product — color switching
    $('.group__color').on('click', function () {
        //let selectedColorUrl = $(this).attr('data-img');

        //$('.gallery .slick-active img').attr('src', selectedColorUrl);


let previd = '#oop' + $(this).attr('data-id');

var listItem = $('div.gallery div.gallery__item img'+previd);

//alert('Index: !!!' + listItem + '!!! ' + $('div.gallery div.gallery__item img').index(listItem));

$('.gallery-side').slick('slickGoTo',  $('div.gallery div.gallery__item img').index(listItem));


    });

    // masked input
    $('input[type="tel"]').mask('+7 (999) 999-99-99');

}); // end ready

;
;/* cadda460ccb4c3c01bb4.js */
// ==================================================
// fancyBox v3.5.7
//
// Licensed GPLv3 for open source use
// or fancyBox Commercial License for commercial use
//
// http://fancyapps.com/fancybox/
// Copyright 2019 fancyApps
//
// ==================================================
!function(t,e,n,o){"use strict";function i(t,e){var o,i,a,s=[],r=0;t&&t.isDefaultPrevented()||(t.preventDefault(),e=e||{},t&&t.data&&(e=h(t.data.options,e)),o=e.$target||n(t.currentTarget).trigger("blur"),(a=n.fancybox.getInstance())&&a.$trigger&&a.$trigger.is(o)||(e.selector?s=n(e.selector):(i=o.attr("data-fancybox")||"",i?(s=t.data?t.data.items:[],s=s.length?s.filter('[data-fancybox="'+i+'"]'):n('[data-fancybox="'+i+'"]')):s=[o]),r=n(s).index(o),r<0&&(r=0),a=n.fancybox.open(s,e,r),a.$trigger=o))}if(t.console=t.console||{info:function(t){}},n){if(n.fn.fancybox)return void console.info("fancyBox already initialized");var a={closeExisting:!1,loop:!1,gutter:50,keyboard:!0,preventCaptionOverlap:!0,arrows:!0,infobar:!0,smallBtn:"auto",toolbar:"auto",buttons:["zoom","slideShow","thumbs","close"],idleTime:3,protect:!1,modal:!1,image:{preload:!1},ajax:{settings:{data:{fancybox:!0}}},iframe:{tpl:'<iframe id="fancybox-frame{rnd}" name="fancybox-frame{rnd}" class="fancybox-iframe" allowfullscreen="allowfullscreen" allow="autoplay; fullscreen" src=""></iframe>',preload:!0,css:{},attr:{scrolling:"auto"}},video:{tpl:'<video class="fancybox-video" controls controlsList="nodownload" poster="{{poster}}"><source src="{{src}}" type="{{format}}" />Sorry, your browser doesn\'t support embedded videos, <a href="{{src}}">download</a> and watch with your favorite video player!</video>',format:"",autoStart:!0},defaultType:"image",animationEffect:"zoom",animationDuration:366,zoomOpacity:"auto",transitionEffect:"fade",transitionDuration:366,slideClass:"",baseClass:"",baseTpl:'<div class="fancybox-container" role="dialog" tabindex="-1"><div class="fancybox-bg"></div><div class="fancybox-inner"><div class="fancybox-infobar"><span data-fancybox-index></span>&nbsp;/&nbsp;<span data-fancybox-count></span></div><div class="fancybox-toolbar">{{buttons}}</div><div class="fancybox-navigation">{{arrows}}</div><div class="fancybox-stage"></div><div class="fancybox-caption"><div class="fancybox-caption__body"></div></div></div></div>',spinnerTpl:'<div class="fancybox-loading"></div>',errorTpl:'<div class="fancybox-error"><p>{{ERROR}}</p></div>',btnTpl:{download:'<a download data-fancybox-download class="fancybox-button fancybox-button--download" title="{{DOWNLOAD}}" href="javascript:;"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M18.62 17.09V19H5.38v-1.91zm-2.97-6.96L17 11.45l-5 4.87-5-4.87 1.36-1.32 2.68 2.64V5h1.92v7.77z"/></svg></a>',zoom:'<button data-fancybox-zoom class="fancybox-button fancybox-button--zoom" title="{{ZOOM}}"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M18.7 17.3l-3-3a5.9 5.9 0 0 0-.6-7.6 5.9 5.9 0 0 0-8.4 0 5.9 5.9 0 0 0 0 8.4 5.9 5.9 0 0 0 7.7.7l3 3a1 1 0 0 0 1.3 0c.4-.5.4-1 0-1.5zM8.1 13.8a4 4 0 0 1 0-5.7 4 4 0 0 1 5.7 0 4 4 0 0 1 0 5.7 4 4 0 0 1-5.7 0z"/></svg></button>',close:'<button data-fancybox-close class="fancybox-button fancybox-button--close" title="{{CLOSE}}"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 10.6L6.6 5.2 5.2 6.6l5.4 5.4-5.4 5.4 1.4 1.4 5.4-5.4 5.4 5.4 1.4-1.4-5.4-5.4 5.4-5.4-1.4-1.4-5.4 5.4z"/></svg></button>',arrowLeft:'<button data-fancybox-prev class="fancybox-button fancybox-button--arrow_left" title="{{PREV}}"><div><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M11.28 15.7l-1.34 1.37L5 12l4.94-5.07 1.34 1.38-2.68 2.72H19v1.94H8.6z"/></svg></div></button>',arrowRight:'<button data-fancybox-next class="fancybox-button fancybox-button--arrow_right" title="{{NEXT}}"><div><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M15.4 12.97l-2.68 2.72 1.34 1.38L19 12l-4.94-5.07-1.34 1.38 2.68 2.72H5v1.94z"/></svg></div></button>',smallBtn:'<button type="button" data-fancybox-close class="fancybox-button fancybox-close-small" title="{{CLOSE}}"><svg xmlns="http://www.w3.org/2000/svg" version="1" viewBox="0 0 24 24"><path d="M13 12l5-5-1-1-5 5-5-5-1 1 5 5-5 5 1 1 5-5 5 5 1-1z"/></svg></button>'},parentEl:"body",hideScrollbar:!0,autoFocus:!0,backFocus:!0,trapFocus:!0,fullScreen:{autoStart:!1},touch:{vertical:!0,momentum:!0},hash:null,media:{},slideShow:{autoStart:!1,speed:3e3},thumbs:{autoStart:!1,hideOnClose:!0,parentEl:".fancybox-container",axis:"y"},wheel:"auto",onInit:n.noop,beforeLoad:n.noop,afterLoad:n.noop,beforeShow:n.noop,afterShow:n.noop,beforeClose:n.noop,afterClose:n.noop,onActivate:n.noop,onDeactivate:n.noop,clickContent:function(t,e){return"image"===t.type&&"zoom"},clickSlide:"close",clickOutside:"close",dblclickContent:!1,dblclickSlide:!1,dblclickOutside:!1,mobile:{preventCaptionOverlap:!1,idleTime:!1,clickContent:function(t,e){return"image"===t.type&&"toggleControls"},clickSlide:function(t,e){return"image"===t.type?"toggleControls":"close"},dblclickContent:function(t,e){return"image"===t.type&&"zoom"},dblclickSlide:function(t,e){return"image"===t.type&&"zoom"}},lang:"en",i18n:{en:{CLOSE:"Close",NEXT:"Next",PREV:"Previous",ERROR:"The requested content cannot be loaded. <br/> Please try again later.",PLAY_START:"Start slideshow",PLAY_STOP:"Pause slideshow",FULL_SCREEN:"Full screen",THUMBS:"Thumbnails",DOWNLOAD:"Download",SHARE:"Share",ZOOM:"Zoom"},de:{CLOSE:"Schlie&szlig;en",NEXT:"Weiter",PREV:"Zur&uuml;ck",ERROR:"Die angeforderten Daten konnten nicht geladen werden. <br/> Bitte versuchen Sie es sp&auml;ter nochmal.",PLAY_START:"Diaschau starten",PLAY_STOP:"Diaschau beenden",FULL_SCREEN:"Vollbild",THUMBS:"Vorschaubilder",DOWNLOAD:"Herunterladen",SHARE:"Teilen",ZOOM:"Vergr&ouml;&szlig;ern"}}},s=n(t),r=n(e),c=0,l=function(t){return t&&t.hasOwnProperty&&t instanceof n},d=function(){return t.requestAnimationFrame||t.webkitRequestAnimationFrame||t.mozRequestAnimationFrame||t.oRequestAnimationFrame||function(e){return t.setTimeout(e,1e3/60)}}(),u=function(){return t.cancelAnimationFrame||t.webkitCancelAnimationFrame||t.mozCancelAnimationFrame||t.oCancelAnimationFrame||function(e){t.clearTimeout(e)}}(),f=function(){var t,n=e.createElement("fakeelement"),o={transition:"transitionend",OTransition:"oTransitionEnd",MozTransition:"transitionend",WebkitTransition:"webkitTransitionEnd"};for(t in o)if(void 0!==n.style[t])return o[t];return"transitionend"}(),p=function(t){return t&&t.length&&t[0].offsetHeight},h=function(t,e){var o=n.extend(!0,{},t,e);return n.each(e,function(t,e){n.isArray(e)&&(o[t]=e)}),o},g=function(t){var o,i;return!(!t||t.ownerDocument!==e)&&(n(".fancybox-container").css("pointer-events","none"),o={x:t.getBoundingClientRect().left+t.offsetWidth/2,y:t.getBoundingClientRect().top+t.offsetHeight/2},i=e.elementFromPoint(o.x,o.y)===t,n(".fancybox-container").css("pointer-events",""),i)},b=function(t,e,o){var i=this;i.opts=h({index:o},n.fancybox.defaults),n.isPlainObject(e)&&(i.opts=h(i.opts,e)),n.fancybox.isMobile&&(i.opts=h(i.opts,i.opts.mobile)),i.id=i.opts.id||++c,i.currIndex=parseInt(i.opts.index,10)||0,i.prevIndex=null,i.prevPos=null,i.currPos=0,i.firstRun=!0,i.group=[],i.slides={},i.addContent(t),i.group.length&&i.init()};n.extend(b.prototype,{init:function(){var o,i,a=this,s=a.group[a.currIndex],r=s.opts;r.closeExisting&&n.fancybox.close(!0),n("body").addClass("fancybox-active"),!n.fancybox.getInstance()&&!1!==r.hideScrollbar&&!n.fancybox.isMobile&&e.body.scrollHeight>t.innerHeight&&(n("head").append('<style id="fancybox-style-noscroll" type="text/css">.compensate-for-scrollbar{margin-right:'+(t.innerWidth-e.documentElement.clientWidth)+"px;}</style>"),n("body").addClass("compensate-for-scrollbar")),i="",n.each(r.buttons,function(t,e){i+=r.btnTpl[e]||""}),o=n(a.translate(a,r.baseTpl.replace("{{buttons}}",i).replace("{{arrows}}",r.btnTpl.arrowLeft+r.btnTpl.arrowRight))).attr("id","fancybox-container-"+a.id).addClass(r.baseClass).data("FancyBox",a).appendTo(r.parentEl),a.$refs={container:o},["bg","inner","infobar","toolbar","stage","caption","navigation"].forEach(function(t){a.$refs[t]=o.find(".fancybox-"+t)}),a.trigger("onInit"),a.activate(),a.jumpTo(a.currIndex)},translate:function(t,e){var n=t.opts.i18n[t.opts.lang]||t.opts.i18n.en;return e.replace(/\{\{(\w+)\}\}/g,function(t,e){return void 0===n[e]?t:n[e]})},addContent:function(t){var e,o=this,i=n.makeArray(t);n.each(i,function(t,e){var i,a,s,r,c,l={},d={};n.isPlainObject(e)?(l=e,d=e.opts||e):"object"===n.type(e)&&n(e).length?(i=n(e),d=i.data()||{},d=n.extend(!0,{},d,d.options),d.$orig=i,l.src=o.opts.src||d.src||i.attr("href"),l.type||l.src||(l.type="inline",l.src=e)):l={type:"html",src:e+""},l.opts=n.extend(!0,{},o.opts,d),n.isArray(d.buttons)&&(l.opts.buttons=d.buttons),n.fancybox.isMobile&&l.opts.mobile&&(l.opts=h(l.opts,l.opts.mobile)),a=l.type||l.opts.type,r=l.src||"",!a&&r&&((s=r.match(/\.(mp4|mov|ogv|webm)((\?|#).*)?$/i))?(a="video",l.opts.video.format||(l.opts.video.format="video/"+("ogv"===s[1]?"ogg":s[1]))):r.match(/(^data:image\/[a-z0-9+\/=]*,)|(\.(jp(e|g|eg)|gif|png|bmp|webp|svg|ico)((\?|#).*)?$)/i)?a="image":r.match(/\.(pdf)((\?|#).*)?$/i)?(a="iframe",l=n.extend(!0,l,{contentType:"pdf",opts:{iframe:{preload:!1}}})):"#"===r.charAt(0)&&(a="inline")),a?l.type=a:o.trigger("objectNeedsType",l),l.contentType||(l.contentType=n.inArray(l.type,["html","inline","ajax"])>-1?"html":l.type),l.index=o.group.length,"auto"==l.opts.smallBtn&&(l.opts.smallBtn=n.inArray(l.type,["html","inline","ajax"])>-1),"auto"===l.opts.toolbar&&(l.opts.toolbar=!l.opts.smallBtn),l.$thumb=l.opts.$thumb||null,l.opts.$trigger&&l.index===o.opts.index&&(l.$thumb=l.opts.$trigger.find("img:first"),l.$thumb.length&&(l.opts.$orig=l.opts.$trigger)),l.$thumb&&l.$thumb.length||!l.opts.$orig||(l.$thumb=l.opts.$orig.find("img:first")),l.$thumb&&!l.$thumb.length&&(l.$thumb=null),l.thumb=l.opts.thumb||(l.$thumb?l.$thumb[0].src:null),"function"===n.type(l.opts.caption)&&(l.opts.caption=l.opts.caption.apply(e,[o,l])),"function"===n.type(o.opts.caption)&&(l.opts.caption=o.opts.caption.apply(e,[o,l])),l.opts.caption instanceof n||(l.opts.caption=void 0===l.opts.caption?"":l.opts.caption+""),"ajax"===l.type&&(c=r.split(/\s+/,2),c.length>1&&(l.src=c.shift(),l.opts.filter=c.shift())),l.opts.modal&&(l.opts=n.extend(!0,l.opts,{trapFocus:!0,infobar:0,toolbar:0,smallBtn:0,keyboard:0,slideShow:0,fullScreen:0,thumbs:0,touch:0,clickContent:!1,clickSlide:!1,clickOutside:!1,dblclickContent:!1,dblclickSlide:!1,dblclickOutside:!1})),o.group.push(l)}),Object.keys(o.slides).length&&(o.updateControls(),(e=o.Thumbs)&&e.isActive&&(e.create(),e.focus()))},addEvents:function(){var e=this;e.removeEvents(),e.$refs.container.on("click.fb-close","[data-fancybox-close]",function(t){t.stopPropagation(),t.preventDefault(),e.close(t)}).on("touchstart.fb-prev click.fb-prev","[data-fancybox-prev]",function(t){t.stopPropagation(),t.preventDefault(),e.previous()}).on("touchstart.fb-next click.fb-next","[data-fancybox-next]",function(t){t.stopPropagation(),t.preventDefault(),e.next()}).on("click.fb","[data-fancybox-zoom]",function(t){e[e.isScaledDown()?"scaleToActual":"scaleToFit"]()}),s.on("orientationchange.fb resize.fb",function(t){t&&t.originalEvent&&"resize"===t.originalEvent.type?(e.requestId&&u(e.requestId),e.requestId=d(function(){e.update(t)})):(e.current&&"iframe"===e.current.type&&e.$refs.stage.hide(),setTimeout(function(){e.$refs.stage.show(),e.update(t)},n.fancybox.isMobile?600:250))}),r.on("keydown.fb",function(t){var o=n.fancybox?n.fancybox.getInstance():null,i=o.current,a=t.keyCode||t.which;if(9==a)return void(i.opts.trapFocus&&e.focus(t));if(!(!i.opts.keyboard||t.ctrlKey||t.altKey||t.shiftKey||n(t.target).is("input,textarea,video,audio,select")))return 8===a||27===a?(t.preventDefault(),void e.close(t)):37===a||38===a?(t.preventDefault(),void e.previous()):39===a||40===a?(t.preventDefault(),void e.next()):void e.trigger("afterKeydown",t,a)}),e.group[e.currIndex].opts.idleTime&&(e.idleSecondsCounter=0,r.on("mousemove.fb-idle mouseleave.fb-idle mousedown.fb-idle touchstart.fb-idle touchmove.fb-idle scroll.fb-idle keydown.fb-idle",function(t){e.idleSecondsCounter=0,e.isIdle&&e.showControls(),e.isIdle=!1}),e.idleInterval=t.setInterval(function(){++e.idleSecondsCounter>=e.group[e.currIndex].opts.idleTime&&!e.isDragging&&(e.isIdle=!0,e.idleSecondsCounter=0,e.hideControls())},1e3))},removeEvents:function(){var e=this;s.off("orientationchange.fb resize.fb"),r.off("keydown.fb .fb-idle"),this.$refs.container.off(".fb-close .fb-prev .fb-next"),e.idleInterval&&(t.clearInterval(e.idleInterval),e.idleInterval=null)},previous:function(t){return this.jumpTo(this.currPos-1,t)},next:function(t){return this.jumpTo(this.currPos+1,t)},jumpTo:function(t,e){var o,i,a,s,r,c,l,d,u,f=this,h=f.group.length;if(!(f.isDragging||f.isClosing||f.isAnimating&&f.firstRun)){if(t=parseInt(t,10),!(a=f.current?f.current.opts.loop:f.opts.loop)&&(t<0||t>=h))return!1;if(o=f.firstRun=!Object.keys(f.slides).length,r=f.current,f.prevIndex=f.currIndex,f.prevPos=f.currPos,s=f.createSlide(t),h>1&&((a||s.index<h-1)&&f.createSlide(t+1),(a||s.index>0)&&f.createSlide(t-1)),f.current=s,f.currIndex=s.index,f.currPos=s.pos,f.trigger("beforeShow",o),f.updateControls(),s.forcedDuration=void 0,n.isNumeric(e)?s.forcedDuration=e:e=s.opts[o?"animationDuration":"transitionDuration"],e=parseInt(e,10),i=f.isMoved(s),s.$slide.addClass("fancybox-slide--current"),o)return s.opts.animationEffect&&e&&f.$refs.container.css("transition-duration",e+"ms"),f.$refs.container.addClass("fancybox-is-open").trigger("focus"),f.loadSlide(s),void f.preload("image");c=n.fancybox.getTranslate(r.$slide),l=n.fancybox.getTranslate(f.$refs.stage),n.each(f.slides,function(t,e){n.fancybox.stop(e.$slide,!0)}),r.pos!==s.pos&&(r.isComplete=!1),r.$slide.removeClass("fancybox-slide--complete fancybox-slide--current"),i?(u=c.left-(r.pos*c.width+r.pos*r.opts.gutter),n.each(f.slides,function(t,o){o.$slide.removeClass("fancybox-animated").removeClass(function(t,e){return(e.match(/(^|\s)fancybox-fx-\S+/g)||[]).join(" ")});var i=o.pos*c.width+o.pos*o.opts.gutter;n.fancybox.setTranslate(o.$slide,{top:0,left:i-l.left+u}),o.pos!==s.pos&&o.$slide.addClass("fancybox-slide--"+(o.pos>s.pos?"next":"previous")),p(o.$slide),n.fancybox.animate(o.$slide,{top:0,left:(o.pos-s.pos)*c.width+(o.pos-s.pos)*o.opts.gutter},e,function(){o.$slide.css({transform:"",opacity:""}).removeClass("fancybox-slide--next fancybox-slide--previous"),o.pos===f.currPos&&f.complete()})})):e&&s.opts.transitionEffect&&(d="fancybox-animated fancybox-fx-"+s.opts.transitionEffect,r.$slide.addClass("fancybox-slide--"+(r.pos>s.pos?"next":"previous")),n.fancybox.animate(r.$slide,d,e,function(){r.$slide.removeClass(d).removeClass("fancybox-slide--next fancybox-slide--previous")},!1)),s.isLoaded?f.revealContent(s):f.loadSlide(s),f.preload("image")}},createSlide:function(t){var e,o,i=this;return o=t%i.group.length,o=o<0?i.group.length+o:o,!i.slides[t]&&i.group[o]&&(e=n('<div class="fancybox-slide"></div>').appendTo(i.$refs.stage),i.slides[t]=n.extend(!0,{},i.group[o],{pos:t,$slide:e,isLoaded:!1}),i.updateSlide(i.slides[t])),i.slides[t]},scaleToActual:function(t,e,o){var i,a,s,r,c,l=this,d=l.current,u=d.$content,f=n.fancybox.getTranslate(d.$slide).width,p=n.fancybox.getTranslate(d.$slide).height,h=d.width,g=d.height;l.isAnimating||l.isMoved()||!u||"image"!=d.type||!d.isLoaded||d.hasError||(l.isAnimating=!0,n.fancybox.stop(u),t=void 0===t?.5*f:t,e=void 0===e?.5*p:e,i=n.fancybox.getTranslate(u),i.top-=n.fancybox.getTranslate(d.$slide).top,i.left-=n.fancybox.getTranslate(d.$slide).left,r=h/i.width,c=g/i.height,a=.5*f-.5*h,s=.5*p-.5*g,h>f&&(a=i.left*r-(t*r-t),a>0&&(a=0),a<f-h&&(a=f-h)),g>p&&(s=i.top*c-(e*c-e),s>0&&(s=0),s<p-g&&(s=p-g)),l.updateCursor(h,g),n.fancybox.animate(u,{top:s,left:a,scaleX:r,scaleY:c},o||366,function(){l.isAnimating=!1}),l.SlideShow&&l.SlideShow.isActive&&l.SlideShow.stop())},scaleToFit:function(t){var e,o=this,i=o.current,a=i.$content;o.isAnimating||o.isMoved()||!a||"image"!=i.type||!i.isLoaded||i.hasError||(o.isAnimating=!0,n.fancybox.stop(a),e=o.getFitPos(i),o.updateCursor(e.width,e.height),n.fancybox.animate(a,{top:e.top,left:e.left,scaleX:e.width/a.width(),scaleY:e.height/a.height()},t||366,function(){o.isAnimating=!1}))},getFitPos:function(t){var e,o,i,a,s=this,r=t.$content,c=t.$slide,l=t.width||t.opts.width,d=t.height||t.opts.height,u={};return!!(t.isLoaded&&r&&r.length)&&(e=n.fancybox.getTranslate(s.$refs.stage).width,o=n.fancybox.getTranslate(s.$refs.stage).height,e-=parseFloat(c.css("paddingLeft"))+parseFloat(c.css("paddingRight"))+parseFloat(r.css("marginLeft"))+parseFloat(r.css("marginRight")),o-=parseFloat(c.css("paddingTop"))+parseFloat(c.css("paddingBottom"))+parseFloat(r.css("marginTop"))+parseFloat(r.css("marginBottom")),l&&d||(l=e,d=o),i=Math.min(1,e/l,o/d),l*=i,d*=i,l>e-.5&&(l=e),d>o-.5&&(d=o),"image"===t.type?(u.top=Math.floor(.5*(o-d))+parseFloat(c.css("paddingTop")),u.left=Math.floor(.5*(e-l))+parseFloat(c.css("paddingLeft"))):"video"===t.contentType&&(a=t.opts.width&&t.opts.height?l/d:t.opts.ratio||16/9,d>l/a?d=l/a:l>d*a&&(l=d*a)),u.width=l,u.height=d,u)},update:function(t){var e=this;n.each(e.slides,function(n,o){e.updateSlide(o,t)})},updateSlide:function(t,e){var o=this,i=t&&t.$content,a=t.width||t.opts.width,s=t.height||t.opts.height,r=t.$slide;o.adjustCaption(t),i&&(a||s||"video"===t.contentType)&&!t.hasError&&(n.fancybox.stop(i),n.fancybox.setTranslate(i,o.getFitPos(t)),t.pos===o.currPos&&(o.isAnimating=!1,o.updateCursor())),o.adjustLayout(t),r.length&&(r.trigger("refresh"),t.pos===o.currPos&&o.$refs.toolbar.add(o.$refs.navigation.find(".fancybox-button--arrow_right")).toggleClass("compensate-for-scrollbar",r.get(0).scrollHeight>r.get(0).clientHeight)),o.trigger("onUpdate",t,e)},centerSlide:function(t){var e=this,o=e.current,i=o.$slide;!e.isClosing&&o&&(i.siblings().css({transform:"",opacity:""}),i.parent().children().removeClass("fancybox-slide--previous fancybox-slide--next"),n.fancybox.animate(i,{top:0,left:0,opacity:1},void 0===t?0:t,function(){i.css({transform:"",opacity:""}),o.isComplete||e.complete()},!1))},isMoved:function(t){var e,o,i=t||this.current;return!!i&&(o=n.fancybox.getTranslate(this.$refs.stage),e=n.fancybox.getTranslate(i.$slide),!i.$slide.hasClass("fancybox-animated")&&(Math.abs(e.top-o.top)>.5||Math.abs(e.left-o.left)>.5))},updateCursor:function(t,e){var o,i,a=this,s=a.current,r=a.$refs.container;s&&!a.isClosing&&a.Guestures&&(r.removeClass("fancybox-is-zoomable fancybox-can-zoomIn fancybox-can-zoomOut fancybox-can-swipe fancybox-can-pan"),o=a.canPan(t,e),i=!!o||a.isZoomable(),r.toggleClass("fancybox-is-zoomable",i),n("[data-fancybox-zoom]").prop("disabled",!i),o?r.addClass("fancybox-can-pan"):i&&("zoom"===s.opts.clickContent||n.isFunction(s.opts.clickContent)&&"zoom"==s.opts.clickContent(s))?r.addClass("fancybox-can-zoomIn"):s.opts.touch&&(s.opts.touch.vertical||a.group.length>1)&&"video"!==s.contentType&&r.addClass("fancybox-can-swipe"))},isZoomable:function(){var t,e=this,n=e.current;if(n&&!e.isClosing&&"image"===n.type&&!n.hasError){if(!n.isLoaded)return!0;if((t=e.getFitPos(n))&&(n.width>t.width||n.height>t.height))return!0}return!1},isScaledDown:function(t,e){var o=this,i=!1,a=o.current,s=a.$content;return void 0!==t&&void 0!==e?i=t<a.width&&e<a.height:s&&(i=n.fancybox.getTranslate(s),i=i.width<a.width&&i.height<a.height),i},canPan:function(t,e){var o=this,i=o.current,a=null,s=!1;return"image"===i.type&&(i.isComplete||t&&e)&&!i.hasError&&(s=o.getFitPos(i),void 0!==t&&void 0!==e?a={width:t,height:e}:i.isComplete&&(a=n.fancybox.getTranslate(i.$content)),a&&s&&(s=Math.abs(a.width-s.width)>1.5||Math.abs(a.height-s.height)>1.5)),s},loadSlide:function(t){var e,o,i,a=this;if(!t.isLoading&&!t.isLoaded){if(t.isLoading=!0,!1===a.trigger("beforeLoad",t))return t.isLoading=!1,!1;switch(e=t.type,o=t.$slide,o.off("refresh").trigger("onReset").addClass(t.opts.slideClass),e){case"image":a.setImage(t);break;case"iframe":a.setIframe(t);break;case"html":a.setContent(t,t.src||t.content);break;case"video":a.setContent(t,t.opts.video.tpl.replace(/\{\{src\}\}/gi,t.src).replace("{{format}}",t.opts.videoFormat||t.opts.video.format||"").replace("{{poster}}",t.thumb||""));break;case"inline":n(t.src).length?a.setContent(t,n(t.src)):a.setError(t);break;case"ajax":a.showLoading(t),i=n.ajax(n.extend({},t.opts.ajax.settings,{url:t.src,success:function(e,n){"success"===n&&a.setContent(t,e)},error:function(e,n){e&&"abort"!==n&&a.setError(t)}})),o.one("onReset",function(){i.abort()});break;default:a.setError(t)}return!0}},setImage:function(t){var o,i=this;setTimeout(function(){var e=t.$image;i.isClosing||!t.isLoading||e&&e.length&&e[0].complete||t.hasError||i.showLoading(t)},50),i.checkSrcset(t),t.$content=n('<div class="fancybox-content"></div>').addClass("fancybox-is-hidden").appendTo(t.$slide.addClass("fancybox-slide--image")),!1!==t.opts.preload&&t.opts.width&&t.opts.height&&t.thumb&&(t.width=t.opts.width,t.height=t.opts.height,o=e.createElement("img"),o.onerror=function(){n(this).remove(),t.$ghost=null},o.onload=function(){i.afterLoad(t)},t.$ghost=n(o).addClass("fancybox-image").appendTo(t.$content).attr("src",t.thumb)),i.setBigImage(t)},checkSrcset:function(e){var n,o,i,a,s=e.opts.srcset||e.opts.image.srcset;if(s){i=t.devicePixelRatio||1,a=t.innerWidth*i,o=s.split(",").map(function(t){var e={};return t.trim().split(/\s+/).forEach(function(t,n){var o=parseInt(t.substring(0,t.length-1),10);if(0===n)return e.url=t;o&&(e.value=o,e.postfix=t[t.length-1])}),e}),o.sort(function(t,e){return t.value-e.value});for(var r=0;r<o.length;r++){var c=o[r];if("w"===c.postfix&&c.value>=a||"x"===c.postfix&&c.value>=i){n=c;break}}!n&&o.length&&(n=o[o.length-1]),n&&(e.src=n.url,e.width&&e.height&&"w"==n.postfix&&(e.height=e.width/e.height*n.value,e.width=n.value),e.opts.srcset=s)}},setBigImage:function(t){var o=this,i=e.createElement("img"),a=n(i);t.$image=a.one("error",function(){o.setError(t)}).one("load",function(){var e;t.$ghost||(o.resolveImageSlideSize(t,this.naturalWidth,this.naturalHeight),o.afterLoad(t)),o.isClosing||(t.opts.srcset&&(e=t.opts.sizes,e&&"auto"!==e||(e=(t.width/t.height>1&&s.width()/s.height()>1?"100":Math.round(t.width/t.height*100))+"vw"),a.attr("sizes",e).attr("srcset",t.opts.srcset)),t.$ghost&&setTimeout(function(){t.$ghost&&!o.isClosing&&t.$ghost.hide()},Math.min(300,Math.max(1e3,t.height/1600))),o.hideLoading(t))}).addClass("fancybox-image").attr("src",t.src).appendTo(t.$content),(i.complete||"complete"==i.readyState)&&a.naturalWidth&&a.naturalHeight?a.trigger("load"):i.error&&a.trigger("error")},resolveImageSlideSize:function(t,e,n){var o=parseInt(t.opts.width,10),i=parseInt(t.opts.height,10);t.width=e,t.height=n,o>0&&(t.width=o,t.height=Math.floor(o*n/e)),i>0&&(t.width=Math.floor(i*e/n),t.height=i)},setIframe:function(t){var e,o=this,i=t.opts.iframe,a=t.$slide;t.$content=n('<div class="fancybox-content'+(i.preload?" fancybox-is-hidden":"")+'"></div>').css(i.css).appendTo(a),a.addClass("fancybox-slide--"+t.contentType),t.$iframe=e=n(i.tpl.replace(/\{rnd\}/g,(new Date).getTime())).attr(i.attr).appendTo(t.$content),i.preload?(o.showLoading(t),e.on("load.fb error.fb",function(e){this.isReady=1,t.$slide.trigger("refresh"),o.afterLoad(t)}),a.on("refresh.fb",function(){var n,o,s=t.$content,r=i.css.width,c=i.css.height;if(1===e[0].isReady){try{n=e.contents(),o=n.find("body")}catch(t){}o&&o.length&&o.children().length&&(a.css("overflow","visible"),s.css({width:"100%","max-width":"100%",height:"9999px"}),void 0===r&&(r=Math.ceil(Math.max(o[0].clientWidth,o.outerWidth(!0)))),s.css("width",r||"").css("max-width",""),void 0===c&&(c=Math.ceil(Math.max(o[0].clientHeight,o.outerHeight(!0)))),s.css("height",c||""),a.css("overflow","auto")),s.removeClass("fancybox-is-hidden")}})):o.afterLoad(t),e.attr("src",t.src),a.one("onReset",function(){try{n(this).find("iframe").hide().unbind().attr("src","//about:blank")}catch(t){}n(this).off("refresh.fb").empty(),t.isLoaded=!1,t.isRevealed=!1})},setContent:function(t,e){var o=this;o.isClosing||(o.hideLoading(t),t.$content&&n.fancybox.stop(t.$content),t.$slide.empty(),l(e)&&e.parent().length?((e.hasClass("fancybox-content")||e.parent().hasClass("fancybox-content"))&&e.parents(".fancybox-slide").trigger("onReset"),t.$placeholder=n("<div>").hide().insertAfter(e),e.css("display","inline-block")):t.hasError||("string"===n.type(e)&&(e=n("<div>").append(n.trim(e)).contents()),t.opts.filter&&(e=n("<div>").html(e).find(t.opts.filter))),t.$slide.one("onReset",function(){n(this).find("video,audio").trigger("pause"),t.$placeholder&&(t.$placeholder.after(e.removeClass("fancybox-content").hide()).remove(),t.$placeholder=null),t.$smallBtn&&(t.$smallBtn.remove(),t.$smallBtn=null),t.hasError||(n(this).empty(),t.isLoaded=!1,t.isRevealed=!1)}),n(e).appendTo(t.$slide),n(e).is("video,audio")&&(n(e).addClass("fancybox-video"),n(e).wrap("<div></div>"),t.contentType="video",t.opts.width=t.opts.width||n(e).attr("width"),t.opts.height=t.opts.height||n(e).attr("height")),t.$content=t.$slide.children().filter("div,form,main,video,audio,article,.fancybox-content").first(),t.$content.siblings().hide(),t.$content.length||(t.$content=t.$slide.wrapInner("<div></div>").children().first()),t.$content.addClass("fancybox-content"),t.$slide.addClass("fancybox-slide--"+t.contentType),o.afterLoad(t))},setError:function(t){t.hasError=!0,t.$slide.trigger("onReset").removeClass("fancybox-slide--"+t.contentType).addClass("fancybox-slide--error"),t.contentType="html",this.setContent(t,this.translate(t,t.opts.errorTpl)),t.pos===this.currPos&&(this.isAnimating=!1)},showLoading:function(t){var e=this;(t=t||e.current)&&!t.$spinner&&(t.$spinner=n(e.translate(e,e.opts.spinnerTpl)).appendTo(t.$slide).hide().fadeIn("fast"))},hideLoading:function(t){var e=this;(t=t||e.current)&&t.$spinner&&(t.$spinner.stop().remove(),delete t.$spinner)},afterLoad:function(t){var e=this;e.isClosing||(t.isLoading=!1,t.isLoaded=!0,e.trigger("afterLoad",t),e.hideLoading(t),!t.opts.smallBtn||t.$smallBtn&&t.$smallBtn.length||(t.$smallBtn=n(e.translate(t,t.opts.btnTpl.smallBtn)).appendTo(t.$content)),t.opts.protect&&t.$content&&!t.hasError&&(t.$content.on("contextmenu.fb",function(t){return 2==t.button&&t.preventDefault(),!0}),"image"===t.type&&n('<div class="fancybox-spaceball"></div>').appendTo(t.$content)),e.adjustCaption(t),e.adjustLayout(t),t.pos===e.currPos&&e.updateCursor(),e.revealContent(t))},adjustCaption:function(t){var e,n=this,o=t||n.current,i=o.opts.caption,a=o.opts.preventCaptionOverlap,s=n.$refs.caption,r=!1;s.toggleClass("fancybox-caption--separate",a),a&&i&&i.length&&(o.pos!==n.currPos?(e=s.clone().appendTo(s.parent()),e.children().eq(0).empty().html(i),r=e.outerHeight(!0),e.empty().remove()):n.$caption&&(r=n.$caption.outerHeight(!0)),o.$slide.css("padding-bottom",r||""))},adjustLayout:function(t){var e,n,o,i,a=this,s=t||a.current;s.isLoaded&&!0!==s.opts.disableLayoutFix&&(s.$content.css("margin-bottom",""),s.$content.outerHeight()>s.$slide.height()+.5&&(o=s.$slide[0].style["padding-bottom"],i=s.$slide.css("padding-bottom"),parseFloat(i)>0&&(e=s.$slide[0].scrollHeight,s.$slide.css("padding-bottom",0),Math.abs(e-s.$slide[0].scrollHeight)<1&&(n=i),s.$slide.css("padding-bottom",o))),s.$content.css("margin-bottom",n))},revealContent:function(t){var e,o,i,a,s=this,r=t.$slide,c=!1,l=!1,d=s.isMoved(t),u=t.isRevealed;return t.isRevealed=!0,e=t.opts[s.firstRun?"animationEffect":"transitionEffect"],i=t.opts[s.firstRun?"animationDuration":"transitionDuration"],i=parseInt(void 0===t.forcedDuration?i:t.forcedDuration,10),!d&&t.pos===s.currPos&&i||(e=!1),"zoom"===e&&(t.pos===s.currPos&&i&&"image"===t.type&&!t.hasError&&(l=s.getThumbPos(t))?c=s.getFitPos(t):e="fade"),"zoom"===e?(s.isAnimating=!0,c.scaleX=c.width/l.width,c.scaleY=c.height/l.height,a=t.opts.zoomOpacity,"auto"==a&&(a=Math.abs(t.width/t.height-l.width/l.height)>.1),a&&(l.opacity=.1,c.opacity=1),n.fancybox.setTranslate(t.$content.removeClass("fancybox-is-hidden"),l),p(t.$content),void n.fancybox.animate(t.$content,c,i,function(){s.isAnimating=!1,s.complete()})):(s.updateSlide(t),e?(n.fancybox.stop(r),o="fancybox-slide--"+(t.pos>=s.prevPos?"next":"previous")+" fancybox-animated fancybox-fx-"+e,r.addClass(o).removeClass("fancybox-slide--current"),t.$content.removeClass("fancybox-is-hidden"),p(r),"image"!==t.type&&t.$content.hide().show(0),void n.fancybox.animate(r,"fancybox-slide--current",i,function(){r.removeClass(o).css({transform:"",opacity:""}),t.pos===s.currPos&&s.complete()},!0)):(t.$content.removeClass("fancybox-is-hidden"),u||!d||"image"!==t.type||t.hasError||t.$content.hide().fadeIn("fast"),void(t.pos===s.currPos&&s.complete())))},getThumbPos:function(t){var e,o,i,a,s,r=!1,c=t.$thumb;return!(!c||!g(c[0]))&&(e=n.fancybox.getTranslate(c),o=parseFloat(c.css("border-top-width")||0),i=parseFloat(c.css("border-right-width")||0),a=parseFloat(c.css("border-bottom-width")||0),s=parseFloat(c.css("border-left-width")||0),r={top:e.top+o,left:e.left+s,width:e.width-i-s,height:e.height-o-a,scaleX:1,scaleY:1},e.width>0&&e.height>0&&r)},complete:function(){var t,e=this,o=e.current,i={};!e.isMoved()&&o.isLoaded&&(o.isComplete||(o.isComplete=!0,o.$slide.siblings().trigger("onReset"),e.preload("inline"),p(o.$slide),o.$slide.addClass("fancybox-slide--complete"),n.each(e.slides,function(t,o){o.pos>=e.currPos-1&&o.pos<=e.currPos+1?i[o.pos]=o:o&&(n.fancybox.stop(o.$slide),o.$slide.off().remove())}),e.slides=i),e.isAnimating=!1,e.updateCursor(),e.trigger("afterShow"),o.opts.video.autoStart&&o.$slide.find("video,audio").filter(":visible:first").trigger("play").one("ended",function(){Document.exitFullscreen?Document.exitFullscreen():this.webkitExitFullscreen&&this.webkitExitFullscreen(),e.next()}),o.opts.autoFocus&&"html"===o.contentType&&(t=o.$content.find("input[autofocus]:enabled:visible:first"),t.length?t.trigger("focus"):e.focus(null,!0)),o.$slide.scrollTop(0).scrollLeft(0))},preload:function(t){var e,n,o=this;o.group.length<2||(n=o.slides[o.currPos+1],e=o.slides[o.currPos-1],e&&e.type===t&&o.loadSlide(e),n&&n.type===t&&o.loadSlide(n))},focus:function(t,o){var i,a,s=this,r=["a[href]","area[href]",'input:not([disabled]):not([type="hidden"]):not([aria-hidden])',"select:not([disabled]):not([aria-hidden])","textarea:not([disabled]):not([aria-hidden])","button:not([disabled]):not([aria-hidden])","iframe","object","embed","video","audio","[contenteditable]",'[tabindex]:not([tabindex^="-"])'].join(",");s.isClosing||(i=!t&&s.current&&s.current.isComplete?s.current.$slide.find("*:visible"+(o?":not(.fancybox-close-small)":"")):s.$refs.container.find("*:visible"),i=i.filter(r).filter(function(){return"hidden"!==n(this).css("visibility")&&!n(this).hasClass("disabled")}),i.length?(a=i.index(e.activeElement),t&&t.shiftKey?(a<0||0==a)&&(t.preventDefault(),i.eq(i.length-1).trigger("focus")):(a<0||a==i.length-1)&&(t&&t.preventDefault(),i.eq(0).trigger("focus"))):s.$refs.container.trigger("focus"))},activate:function(){var t=this;n(".fancybox-container").each(function(){var e=n(this).data("FancyBox");e&&e.id!==t.id&&!e.isClosing&&(e.trigger("onDeactivate"),e.removeEvents(),e.isVisible=!1)}),t.isVisible=!0,(t.current||t.isIdle)&&(t.update(),t.updateControls()),t.trigger("onActivate"),t.addEvents()},close:function(t,e){var o,i,a,s,r,c,l,u=this,f=u.current,h=function(){u.cleanUp(t)};return!u.isClosing&&(u.isClosing=!0,!1===u.trigger("beforeClose",t)?(u.isClosing=!1,d(function(){u.update()}),!1):(u.removeEvents(),a=f.$content,o=f.opts.animationEffect,i=n.isNumeric(e)?e:o?f.opts.animationDuration:0,f.$slide.removeClass("fancybox-slide--complete fancybox-slide--next fancybox-slide--previous fancybox-animated"),!0!==t?n.fancybox.stop(f.$slide):o=!1,f.$slide.siblings().trigger("onReset").remove(),i&&u.$refs.container.removeClass("fancybox-is-open").addClass("fancybox-is-closing").css("transition-duration",i+"ms"),u.hideLoading(f),u.hideControls(!0),u.updateCursor(),"zoom"!==o||a&&i&&"image"===f.type&&!u.isMoved()&&!f.hasError&&(l=u.getThumbPos(f))||(o="fade"),"zoom"===o?(n.fancybox.stop(a),s=n.fancybox.getTranslate(a),c={top:s.top,left:s.left,scaleX:s.width/l.width,scaleY:s.height/l.height,width:l.width,height:l.height},r=f.opts.zoomOpacity,
"auto"==r&&(r=Math.abs(f.width/f.height-l.width/l.height)>.1),r&&(l.opacity=0),n.fancybox.setTranslate(a,c),p(a),n.fancybox.animate(a,l,i,h),!0):(o&&i?n.fancybox.animate(f.$slide.addClass("fancybox-slide--previous").removeClass("fancybox-slide--current"),"fancybox-animated fancybox-fx-"+o,i,h):!0===t?setTimeout(h,i):h(),!0)))},cleanUp:function(e){var o,i,a,s=this,r=s.current.opts.$orig;s.current.$slide.trigger("onReset"),s.$refs.container.empty().remove(),s.trigger("afterClose",e),s.current.opts.backFocus&&(r&&r.length&&r.is(":visible")||(r=s.$trigger),r&&r.length&&(i=t.scrollX,a=t.scrollY,r.trigger("focus"),n("html, body").scrollTop(a).scrollLeft(i))),s.current=null,o=n.fancybox.getInstance(),o?o.activate():(n("body").removeClass("fancybox-active compensate-for-scrollbar"),n("#fancybox-style-noscroll").remove())},trigger:function(t,e){var o,i=Array.prototype.slice.call(arguments,1),a=this,s=e&&e.opts?e:a.current;if(s?i.unshift(s):s=a,i.unshift(a),n.isFunction(s.opts[t])&&(o=s.opts[t].apply(s,i)),!1===o)return o;"afterClose"!==t&&a.$refs?a.$refs.container.trigger(t+".fb",i):r.trigger(t+".fb",i)},updateControls:function(){var t=this,o=t.current,i=o.index,a=t.$refs.container,s=t.$refs.caption,r=o.opts.caption;o.$slide.trigger("refresh"),r&&r.length?(t.$caption=s,s.children().eq(0).html(r)):t.$caption=null,t.hasHiddenControls||t.isIdle||t.showControls(),a.find("[data-fancybox-count]").html(t.group.length),a.find("[data-fancybox-index]").html(i+1),a.find("[data-fancybox-prev]").prop("disabled",!o.opts.loop&&i<=0),a.find("[data-fancybox-next]").prop("disabled",!o.opts.loop&&i>=t.group.length-1),"image"===o.type?a.find("[data-fancybox-zoom]").show().end().find("[data-fancybox-download]").attr("href",o.opts.image.src||o.src).show():o.opts.toolbar&&a.find("[data-fancybox-download],[data-fancybox-zoom]").hide(),n(e.activeElement).is(":hidden,[disabled]")&&t.$refs.container.trigger("focus")},hideControls:function(t){var e=this,n=["infobar","toolbar","nav"];!t&&e.current.opts.preventCaptionOverlap||n.push("caption"),this.$refs.container.removeClass(n.map(function(t){return"fancybox-show-"+t}).join(" ")),this.hasHiddenControls=!0},showControls:function(){var t=this,e=t.current?t.current.opts:t.opts,n=t.$refs.container;t.hasHiddenControls=!1,t.idleSecondsCounter=0,n.toggleClass("fancybox-show-toolbar",!(!e.toolbar||!e.buttons)).toggleClass("fancybox-show-infobar",!!(e.infobar&&t.group.length>1)).toggleClass("fancybox-show-caption",!!t.$caption).toggleClass("fancybox-show-nav",!!(e.arrows&&t.group.length>1)).toggleClass("fancybox-is-modal",!!e.modal)},toggleControls:function(){this.hasHiddenControls?this.showControls():this.hideControls()}}),n.fancybox={version:"3.5.7",defaults:a,getInstance:function(t){var e=n('.fancybox-container:not(".fancybox-is-closing"):last').data("FancyBox"),o=Array.prototype.slice.call(arguments,1);return e instanceof b&&("string"===n.type(t)?e[t].apply(e,o):"function"===n.type(t)&&t.apply(e,o),e)},open:function(t,e,n){return new b(t,e,n)},close:function(t){var e=this.getInstance();e&&(e.close(),!0===t&&this.close(t))},destroy:function(){this.close(!0),r.add("body").off("click.fb-start","**")},isMobile:/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent),use3d:function(){var n=e.createElement("div");return t.getComputedStyle&&t.getComputedStyle(n)&&t.getComputedStyle(n).getPropertyValue("transform")&&!(e.documentMode&&e.documentMode<11)}(),getTranslate:function(t){var e;return!(!t||!t.length)&&(e=t[0].getBoundingClientRect(),{top:e.top||0,left:e.left||0,width:e.width,height:e.height,opacity:parseFloat(t.css("opacity"))})},setTranslate:function(t,e){var n="",o={};if(t&&e)return void 0===e.left&&void 0===e.top||(n=(void 0===e.left?t.position().left:e.left)+"px, "+(void 0===e.top?t.position().top:e.top)+"px",n=this.use3d?"translate3d("+n+", 0px)":"translate("+n+")"),void 0!==e.scaleX&&void 0!==e.scaleY?n+=" scale("+e.scaleX+", "+e.scaleY+")":void 0!==e.scaleX&&(n+=" scaleX("+e.scaleX+")"),n.length&&(o.transform=n),void 0!==e.opacity&&(o.opacity=e.opacity),void 0!==e.width&&(o.width=e.width),void 0!==e.height&&(o.height=e.height),t.css(o)},animate:function(t,e,o,i,a){var s,r=this;n.isFunction(o)&&(i=o,o=null),r.stop(t),s=r.getTranslate(t),t.on(f,function(c){(!c||!c.originalEvent||t.is(c.originalEvent.target)&&"z-index"!=c.originalEvent.propertyName)&&(r.stop(t),n.isNumeric(o)&&t.css("transition-duration",""),n.isPlainObject(e)?void 0!==e.scaleX&&void 0!==e.scaleY&&r.setTranslate(t,{top:e.top,left:e.left,width:s.width*e.scaleX,height:s.height*e.scaleY,scaleX:1,scaleY:1}):!0!==a&&t.removeClass(e),n.isFunction(i)&&i(c))}),n.isNumeric(o)&&t.css("transition-duration",o+"ms"),n.isPlainObject(e)?(void 0!==e.scaleX&&void 0!==e.scaleY&&(delete e.width,delete e.height,t.parent().hasClass("fancybox-slide--image")&&t.parent().addClass("fancybox-is-scaling")),n.fancybox.setTranslate(t,e)):t.addClass(e),t.data("timer",setTimeout(function(){t.trigger(f)},o+33))},stop:function(t,e){t&&t.length&&(clearTimeout(t.data("timer")),e&&t.trigger(f),t.off(f).css("transition-duration",""),t.parent().removeClass("fancybox-is-scaling"))}},n.fn.fancybox=function(t){var e;return t=t||{},e=t.selector||!1,e?n("body").off("click.fb-start",e).on("click.fb-start",e,{options:t},i):this.off("click.fb-start").on("click.fb-start",{items:this,options:t},i),this},r.on("click.fb-start","[data-fancybox]",i),r.on("click.fb-start","[data-fancybox-trigger]",function(t){n('[data-fancybox="'+n(this).attr("data-fancybox-trigger")+'"]').eq(n(this).attr("data-fancybox-index")||0).trigger("click.fb-start",{$trigger:n(this)})}),function(){var t=null;r.on("mousedown mouseup focus blur",".fancybox-button",function(e){switch(e.type){case"mousedown":t=n(this);break;case"mouseup":t=null;break;case"focusin":n(".fancybox-button").removeClass("fancybox-focus"),n(this).is(t)||n(this).is("[disabled]")||n(this).addClass("fancybox-focus");break;case"focusout":n(".fancybox-button").removeClass("fancybox-focus")}})}()}}(window,document,jQuery),function(t){"use strict";var e={youtube:{matcher:/(youtube\.com|youtu\.be|youtube\-nocookie\.com)\/(watch\?(.*&)?v=|v\/|u\/|embed\/?)?(videoseries\?list=(.*)|[\w-]{11}|\?listType=(.*)&list=(.*))(.*)/i,params:{autoplay:1,autohide:1,fs:1,rel:0,hd:1,wmode:"transparent",enablejsapi:1,html5:1},paramPlace:8,type:"iframe",url:"https://www.youtube-nocookie.com/embed/$4",thumb:"https://img.youtube.com/vi/$4/hqdefault.jpg"},vimeo:{matcher:/^.+vimeo.com\/(.*\/)?([\d]+)(.*)?/,params:{autoplay:1,hd:1,show_title:1,show_byline:1,show_portrait:0,fullscreen:1},paramPlace:3,type:"iframe",url:"//player.vimeo.com/video/$2"},instagram:{matcher:/(instagr\.am|instagram\.com)\/p\/([a-zA-Z0-9_\-]+)\/?/i,type:"image",url:"//$1/p/$2/media/?size=l"},gmap_place:{matcher:/(maps\.)?google\.([a-z]{2,3}(\.[a-z]{2})?)\/(((maps\/(place\/(.*)\/)?\@(.*),(\d+.?\d+?)z))|(\?ll=))(.*)?/i,type:"iframe",url:function(t){return"//maps.google."+t[2]+"/?ll="+(t[9]?t[9]+"&z="+Math.floor(t[10])+(t[12]?t[12].replace(/^\//,"&"):""):t[12]+"").replace(/\?/,"&")+"&output="+(t[12]&&t[12].indexOf("layer=c")>0?"svembed":"embed")}},gmap_search:{matcher:/(maps\.)?google\.([a-z]{2,3}(\.[a-z]{2})?)\/(maps\/search\/)(.*)/i,type:"iframe",url:function(t){return"//maps.google."+t[2]+"/maps?q="+t[5].replace("query=","q=").replace("api=1","")+"&output=embed"}}},n=function(e,n,o){if(e)return o=o||"","object"===t.type(o)&&(o=t.param(o,!0)),t.each(n,function(t,n){e=e.replace("$"+t,n||"")}),o.length&&(e+=(e.indexOf("?")>0?"&":"?")+o),e};t(document).on("objectNeedsType.fb",function(o,i,a){var s,r,c,l,d,u,f,p=a.src||"",h=!1;s=t.extend(!0,{},e,a.opts.media),t.each(s,function(e,o){if(c=p.match(o.matcher)){if(h=o.type,f=e,u={},o.paramPlace&&c[o.paramPlace]){d=c[o.paramPlace],"?"==d[0]&&(d=d.substring(1)),d=d.split("&");for(var i=0;i<d.length;++i){var s=d[i].split("=",2);2==s.length&&(u[s[0]]=decodeURIComponent(s[1].replace(/\+/g," ")))}}return l=t.extend(!0,{},o.params,a.opts[e],u),p="function"===t.type(o.url)?o.url.call(this,c,l,a):n(o.url,c,l),r="function"===t.type(o.thumb)?o.thumb.call(this,c,l,a):n(o.thumb,c),"youtube"===e?p=p.replace(/&t=((\d+)m)?(\d+)s/,function(t,e,n,o){return"&start="+((n?60*parseInt(n,10):0)+parseInt(o,10))}):"vimeo"===e&&(p=p.replace("&%23","#")),!1}}),h?(a.opts.thumb||a.opts.$thumb&&a.opts.$thumb.length||(a.opts.thumb=r),"iframe"===h&&(a.opts=t.extend(!0,a.opts,{iframe:{preload:!1,attr:{scrolling:"no"}}})),t.extend(a,{type:h,src:p,origSrc:a.src,contentSource:f,contentType:"image"===h?"image":"gmap_place"==f||"gmap_search"==f?"map":"video"})):p&&(a.type=a.opts.defaultType)});var o={youtube:{src:"https://www.youtube.com/iframe_api",class:"YT",loading:!1,loaded:!1},vimeo:{src:"https://player.vimeo.com/api/player.js",class:"Vimeo",loading:!1,loaded:!1},load:function(t){var e,n=this;if(this[t].loaded)return void setTimeout(function(){n.done(t)});this[t].loading||(this[t].loading=!0,e=document.createElement("script"),e.type="text/javascript",e.src=this[t].src,"youtube"===t?window.onYouTubeIframeAPIReady=function(){n[t].loaded=!0,n.done(t)}:e.onload=function(){n[t].loaded=!0,n.done(t)},document.body.appendChild(e))},done:function(e){var n,o,i;"youtube"===e&&delete window.onYouTubeIframeAPIReady,(n=t.fancybox.getInstance())&&(o=n.current.$content.find("iframe"),"youtube"===e&&void 0!==YT&&YT?i=new YT.Player(o.attr("id"),{events:{onStateChange:function(t){0==t.data&&n.next()}}}):"vimeo"===e&&void 0!==Vimeo&&Vimeo&&(i=new Vimeo.Player(o),i.on("ended",function(){n.next()})))}};t(document).on({"afterShow.fb":function(t,e,n){e.group.length>1&&("youtube"===n.contentSource||"vimeo"===n.contentSource)&&o.load(n.contentSource)}})}(jQuery),function(t,e,n){"use strict";var o=function(){return t.requestAnimationFrame||t.webkitRequestAnimationFrame||t.mozRequestAnimationFrame||t.oRequestAnimationFrame||function(e){return t.setTimeout(e,1e3/60)}}(),i=function(){return t.cancelAnimationFrame||t.webkitCancelAnimationFrame||t.mozCancelAnimationFrame||t.oCancelAnimationFrame||function(e){t.clearTimeout(e)}}(),a=function(e){var n=[];e=e.originalEvent||e||t.e,e=e.touches&&e.touches.length?e.touches:e.changedTouches&&e.changedTouches.length?e.changedTouches:[e];for(var o in e)e[o].pageX?n.push({x:e[o].pageX,y:e[o].pageY}):e[o].clientX&&n.push({x:e[o].clientX,y:e[o].clientY});return n},s=function(t,e,n){return e&&t?"x"===n?t.x-e.x:"y"===n?t.y-e.y:Math.sqrt(Math.pow(t.x-e.x,2)+Math.pow(t.y-e.y,2)):0},r=function(t){if(t.is('a,area,button,[role="button"],input,label,select,summary,textarea,video,audio,iframe')||n.isFunction(t.get(0).onclick)||t.data("selectable"))return!0;for(var e=0,o=t[0].attributes,i=o.length;e<i;e++)if("data-fancybox-"===o[e].nodeName.substr(0,14))return!0;return!1},c=function(e){var n=t.getComputedStyle(e)["overflow-y"],o=t.getComputedStyle(e)["overflow-x"],i=("scroll"===n||"auto"===n)&&e.scrollHeight>e.clientHeight,a=("scroll"===o||"auto"===o)&&e.scrollWidth>e.clientWidth;return i||a},l=function(t){for(var e=!1;;){if(e=c(t.get(0)))break;if(t=t.parent(),!t.length||t.hasClass("fancybox-stage")||t.is("body"))break}return e},d=function(t){var e=this;e.instance=t,e.$bg=t.$refs.bg,e.$stage=t.$refs.stage,e.$container=t.$refs.container,e.destroy(),e.$container.on("touchstart.fb.touch mousedown.fb.touch",n.proxy(e,"ontouchstart"))};d.prototype.destroy=function(){var t=this;t.$container.off(".fb.touch"),n(e).off(".fb.touch"),t.requestId&&(i(t.requestId),t.requestId=null),t.tapped&&(clearTimeout(t.tapped),t.tapped=null)},d.prototype.ontouchstart=function(o){var i=this,c=n(o.target),d=i.instance,u=d.current,f=u.$slide,p=u.$content,h="touchstart"==o.type;if(h&&i.$container.off("mousedown.fb.touch"),(!o.originalEvent||2!=o.originalEvent.button)&&f.length&&c.length&&!r(c)&&!r(c.parent())&&(c.is("img")||!(o.originalEvent.clientX>c[0].clientWidth+c.offset().left))){if(!u||d.isAnimating||u.$slide.hasClass("fancybox-animated"))return o.stopPropagation(),void o.preventDefault();i.realPoints=i.startPoints=a(o),i.startPoints.length&&(u.touch&&o.stopPropagation(),i.startEvent=o,i.canTap=!0,i.$target=c,i.$content=p,i.opts=u.opts.touch,i.isPanning=!1,i.isSwiping=!1,i.isZooming=!1,i.isScrolling=!1,i.canPan=d.canPan(),i.startTime=(new Date).getTime(),i.distanceX=i.distanceY=i.distance=0,i.canvasWidth=Math.round(f[0].clientWidth),i.canvasHeight=Math.round(f[0].clientHeight),i.contentLastPos=null,i.contentStartPos=n.fancybox.getTranslate(i.$content)||{top:0,left:0},i.sliderStartPos=n.fancybox.getTranslate(f),i.stagePos=n.fancybox.getTranslate(d.$refs.stage),i.sliderStartPos.top-=i.stagePos.top,i.sliderStartPos.left-=i.stagePos.left,i.contentStartPos.top-=i.stagePos.top,i.contentStartPos.left-=i.stagePos.left,n(e).off(".fb.touch").on(h?"touchend.fb.touch touchcancel.fb.touch":"mouseup.fb.touch mouseleave.fb.touch",n.proxy(i,"ontouchend")).on(h?"touchmove.fb.touch":"mousemove.fb.touch",n.proxy(i,"ontouchmove")),n.fancybox.isMobile&&e.addEventListener("scroll",i.onscroll,!0),((i.opts||i.canPan)&&(c.is(i.$stage)||i.$stage.find(c).length)||(c.is(".fancybox-image")&&o.preventDefault(),n.fancybox.isMobile&&c.parents(".fancybox-caption").length))&&(i.isScrollable=l(c)||l(c.parent()),n.fancybox.isMobile&&i.isScrollable||o.preventDefault(),(1===i.startPoints.length||u.hasError)&&(i.canPan?(n.fancybox.stop(i.$content),i.isPanning=!0):i.isSwiping=!0,i.$container.addClass("fancybox-is-grabbing")),2===i.startPoints.length&&"image"===u.type&&(u.isLoaded||u.$ghost)&&(i.canTap=!1,i.isSwiping=!1,i.isPanning=!1,i.isZooming=!0,n.fancybox.stop(i.$content),i.centerPointStartX=.5*(i.startPoints[0].x+i.startPoints[1].x)-n(t).scrollLeft(),i.centerPointStartY=.5*(i.startPoints[0].y+i.startPoints[1].y)-n(t).scrollTop(),i.percentageOfImageAtPinchPointX=(i.centerPointStartX-i.contentStartPos.left)/i.contentStartPos.width,i.percentageOfImageAtPinchPointY=(i.centerPointStartY-i.contentStartPos.top)/i.contentStartPos.height,i.startDistanceBetweenFingers=s(i.startPoints[0],i.startPoints[1]))))}},d.prototype.onscroll=function(t){var n=this;n.isScrolling=!0,e.removeEventListener("scroll",n.onscroll,!0)},d.prototype.ontouchmove=function(t){var e=this;return void 0!==t.originalEvent.buttons&&0===t.originalEvent.buttons?void e.ontouchend(t):e.isScrolling?void(e.canTap=!1):(e.newPoints=a(t),void((e.opts||e.canPan)&&e.newPoints.length&&e.newPoints.length&&(e.isSwiping&&!0===e.isSwiping||t.preventDefault(),e.distanceX=s(e.newPoints[0],e.startPoints[0],"x"),e.distanceY=s(e.newPoints[0],e.startPoints[0],"y"),e.distance=s(e.newPoints[0],e.startPoints[0]),e.distance>0&&(e.isSwiping?e.onSwipe(t):e.isPanning?e.onPan():e.isZooming&&e.onZoom()))))},d.prototype.onSwipe=function(e){var a,s=this,r=s.instance,c=s.isSwiping,l=s.sliderStartPos.left||0;if(!0!==c)"x"==c&&(s.distanceX>0&&(s.instance.group.length<2||0===s.instance.current.index&&!s.instance.current.opts.loop)?l+=Math.pow(s.distanceX,.8):s.distanceX<0&&(s.instance.group.length<2||s.instance.current.index===s.instance.group.length-1&&!s.instance.current.opts.loop)?l-=Math.pow(-s.distanceX,.8):l+=s.distanceX),s.sliderLastPos={top:"x"==c?0:s.sliderStartPos.top+s.distanceY,left:l},s.requestId&&(i(s.requestId),s.requestId=null),s.requestId=o(function(){s.sliderLastPos&&(n.each(s.instance.slides,function(t,e){var o=e.pos-s.instance.currPos;n.fancybox.setTranslate(e.$slide,{top:s.sliderLastPos.top,left:s.sliderLastPos.left+o*s.canvasWidth+o*e.opts.gutter})}),s.$container.addClass("fancybox-is-sliding"))});else if(Math.abs(s.distance)>10){if(s.canTap=!1,r.group.length<2&&s.opts.vertical?s.isSwiping="y":r.isDragging||!1===s.opts.vertical||"auto"===s.opts.vertical&&n(t).width()>800?s.isSwiping="x":(a=Math.abs(180*Math.atan2(s.distanceY,s.distanceX)/Math.PI),s.isSwiping=a>45&&a<135?"y":"x"),"y"===s.isSwiping&&n.fancybox.isMobile&&s.isScrollable)return void(s.isScrolling=!0);r.isDragging=s.isSwiping,s.startPoints=s.newPoints,n.each(r.slides,function(t,e){var o,i;n.fancybox.stop(e.$slide),o=n.fancybox.getTranslate(e.$slide),i=n.fancybox.getTranslate(r.$refs.stage),e.$slide.css({transform:"",opacity:"","transition-duration":""}).removeClass("fancybox-animated").removeClass(function(t,e){return(e.match(/(^|\s)fancybox-fx-\S+/g)||[]).join(" ")}),e.pos===r.current.pos&&(s.sliderStartPos.top=o.top-i.top,s.sliderStartPos.left=o.left-i.left),n.fancybox.setTranslate(e.$slide,{top:o.top-i.top,left:o.left-i.left})}),r.SlideShow&&r.SlideShow.isActive&&r.SlideShow.stop()}},d.prototype.onPan=function(){var t=this;if(s(t.newPoints[0],t.realPoints[0])<(n.fancybox.isMobile?10:5))return void(t.startPoints=t.newPoints);t.canTap=!1,t.contentLastPos=t.limitMovement(),t.requestId&&i(t.requestId),t.requestId=o(function(){n.fancybox.setTranslate(t.$content,t.contentLastPos)})},d.prototype.limitMovement=function(){var t,e,n,o,i,a,s=this,r=s.canvasWidth,c=s.canvasHeight,l=s.distanceX,d=s.distanceY,u=s.contentStartPos,f=u.left,p=u.top,h=u.width,g=u.height;return i=h>r?f+l:f,a=p+d,t=Math.max(0,.5*r-.5*h),e=Math.max(0,.5*c-.5*g),n=Math.min(r-h,.5*r-.5*h),o=Math.min(c-g,.5*c-.5*g),l>0&&i>t&&(i=t-1+Math.pow(-t+f+l,.8)||0),l<0&&i<n&&(i=n+1-Math.pow(n-f-l,.8)||0),d>0&&a>e&&(a=e-1+Math.pow(-e+p+d,.8)||0),d<0&&a<o&&(a=o+1-Math.pow(o-p-d,.8)||0),{top:a,left:i}},d.prototype.limitPosition=function(t,e,n,o){var i=this,a=i.canvasWidth,s=i.canvasHeight;return n>a?(t=t>0?0:t,t=t<a-n?a-n:t):t=Math.max(0,a/2-n/2),o>s?(e=e>0?0:e,e=e<s-o?s-o:e):e=Math.max(0,s/2-o/2),{top:e,left:t}},d.prototype.onZoom=function(){var e=this,a=e.contentStartPos,r=a.width,c=a.height,l=a.left,d=a.top,u=s(e.newPoints[0],e.newPoints[1]),f=u/e.startDistanceBetweenFingers,p=Math.floor(r*f),h=Math.floor(c*f),g=(r-p)*e.percentageOfImageAtPinchPointX,b=(c-h)*e.percentageOfImageAtPinchPointY,m=(e.newPoints[0].x+e.newPoints[1].x)/2-n(t).scrollLeft(),v=(e.newPoints[0].y+e.newPoints[1].y)/2-n(t).scrollTop(),y=m-e.centerPointStartX,x=v-e.centerPointStartY,w=l+(g+y),$=d+(b+x),S={top:$,left:w,scaleX:f,scaleY:f};e.canTap=!1,e.newWidth=p,e.newHeight=h,e.contentLastPos=S,e.requestId&&i(e.requestId),e.requestId=o(function(){n.fancybox.setTranslate(e.$content,e.contentLastPos)})},d.prototype.ontouchend=function(t){var o=this,s=o.isSwiping,r=o.isPanning,c=o.isZooming,l=o.isScrolling;if(o.endPoints=a(t),o.dMs=Math.max((new Date).getTime()-o.startTime,1),o.$container.removeClass("fancybox-is-grabbing"),n(e).off(".fb.touch"),e.removeEventListener("scroll",o.onscroll,!0),o.requestId&&(i(o.requestId),o.requestId=null),o.isSwiping=!1,o.isPanning=!1,o.isZooming=!1,o.isScrolling=!1,o.instance.isDragging=!1,o.canTap)return o.onTap(t);o.speed=100,o.velocityX=o.distanceX/o.dMs*.5,o.velocityY=o.distanceY/o.dMs*.5,r?o.endPanning():c?o.endZooming():o.endSwiping(s,l)},d.prototype.endSwiping=function(t,e){var o=this,i=!1,a=o.instance.group.length,s=Math.abs(o.distanceX),r="x"==t&&a>1&&(o.dMs>130&&s>10||s>50);o.sliderLastPos=null,"y"==t&&!e&&Math.abs(o.distanceY)>50?(n.fancybox.animate(o.instance.current.$slide,{top:o.sliderStartPos.top+o.distanceY+150*o.velocityY,opacity:0},200),i=o.instance.close(!0,250)):r&&o.distanceX>0?i=o.instance.previous(300):r&&o.distanceX<0&&(i=o.instance.next(300)),!1!==i||"x"!=t&&"y"!=t||o.instance.centerSlide(200),o.$container.removeClass("fancybox-is-sliding")},d.prototype.endPanning=function(){var t,e,o,i=this;i.contentLastPos&&(!1===i.opts.momentum||i.dMs>350?(t=i.contentLastPos.left,e=i.contentLastPos.top):(t=i.contentLastPos.left+500*i.velocityX,e=i.contentLastPos.top+500*i.velocityY),o=i.limitPosition(t,e,i.contentStartPos.width,i.contentStartPos.height),o.width=i.contentStartPos.width,o.height=i.contentStartPos.height,n.fancybox.animate(i.$content,o,366))},d.prototype.endZooming=function(){var t,e,o,i,a=this,s=a.instance.current,r=a.newWidth,c=a.newHeight;a.contentLastPos&&(t=a.contentLastPos.left,e=a.contentLastPos.top,i={top:e,left:t,width:r,height:c,scaleX:1,scaleY:1},n.fancybox.setTranslate(a.$content,i),r<a.canvasWidth&&c<a.canvasHeight?a.instance.scaleToFit(150):r>s.width||c>s.height?a.instance.scaleToActual(a.centerPointStartX,a.centerPointStartY,150):(o=a.limitPosition(t,e,r,c),n.fancybox.animate(a.$content,o,150)))},d.prototype.onTap=function(e){var o,i=this,s=n(e.target),r=i.instance,c=r.current,l=e&&a(e)||i.startPoints,d=l[0]?l[0].x-n(t).scrollLeft()-i.stagePos.left:0,u=l[0]?l[0].y-n(t).scrollTop()-i.stagePos.top:0,f=function(t){var o=c.opts[t];if(n.isFunction(o)&&(o=o.apply(r,[c,e])),o)switch(o){case"close":r.close(i.startEvent);break;case"toggleControls":r.toggleControls();break;case"next":r.next();break;case"nextOrClose":r.group.length>1?r.next():r.close(i.startEvent);break;case"zoom":"image"==c.type&&(c.isLoaded||c.$ghost)&&(r.canPan()?r.scaleToFit():r.isScaledDown()?r.scaleToActual(d,u):r.group.length<2&&r.close(i.startEvent))}};if((!e.originalEvent||2!=e.originalEvent.button)&&(s.is("img")||!(d>s[0].clientWidth+s.offset().left))){if(s.is(".fancybox-bg,.fancybox-inner,.fancybox-outer,.fancybox-container"))o="Outside";else if(s.is(".fancybox-slide"))o="Slide";else{if(!r.current.$content||!r.current.$content.find(s).addBack().filter(s).length)return;o="Content"}if(i.tapped){if(clearTimeout(i.tapped),i.tapped=null,Math.abs(d-i.tapX)>50||Math.abs(u-i.tapY)>50)return this;f("dblclick"+o)}else i.tapX=d,i.tapY=u,c.opts["dblclick"+o]&&c.opts["dblclick"+o]!==c.opts["click"+o]?i.tapped=setTimeout(function(){i.tapped=null,r.isAnimating||f("click"+o)},500):f("click"+o);return this}},n(e).on("onActivate.fb",function(t,e){e&&!e.Guestures&&(e.Guestures=new d(e))}).on("beforeClose.fb",function(t,e){e&&e.Guestures&&e.Guestures.destroy()})}(window,document,jQuery),function(t,e){"use strict";e.extend(!0,e.fancybox.defaults,{btnTpl:{slideShow:'<button data-fancybox-play class="fancybox-button fancybox-button--play" title="{{PLAY_START}}"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M6.5 5.4v13.2l11-6.6z"/></svg><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M8.33 5.75h2.2v12.5h-2.2V5.75zm5.15 0h2.2v12.5h-2.2V5.75z"/></svg></button>'},slideShow:{autoStart:!1,speed:3e3,progress:!0}});var n=function(t){this.instance=t,this.init()};e.extend(n.prototype,{timer:null,isActive:!1,$button:null,init:function(){var t=this,n=t.instance,o=n.group[n.currIndex].opts.slideShow;t.$button=n.$refs.toolbar.find("[data-fancybox-play]").on("click",function(){t.toggle()}),n.group.length<2||!o?t.$button.hide():o.progress&&(t.$progress=e('<div class="fancybox-progress"></div>').appendTo(n.$refs.inner))},set:function(t){var n=this,o=n.instance,i=o.current;i&&(!0===t||i.opts.loop||o.currIndex<o.group.length-1)?n.isActive&&"video"!==i.contentType&&(n.$progress&&e.fancybox.animate(n.$progress.show(),{scaleX:1},i.opts.slideShow.speed),n.timer=setTimeout(function(){o.current.opts.loop||o.current.index!=o.group.length-1?o.next():o.jumpTo(0)},i.opts.slideShow.speed)):(n.stop(),o.idleSecondsCounter=0,o.showControls())},clear:function(){var t=this;clearTimeout(t.timer),t.timer=null,t.$progress&&t.$progress.removeAttr("style").hide()},start:function(){var t=this,e=t.instance.current;e&&(t.$button.attr("title",(e.opts.i18n[e.opts.lang]||e.opts.i18n.en).PLAY_STOP).removeClass("fancybox-button--play").addClass("fancybox-button--pause"),t.isActive=!0,e.isComplete&&t.set(!0),t.instance.trigger("onSlideShowChange",!0))},stop:function(){var t=this,e=t.instance.current;t.clear(),t.$button.attr("title",(e.opts.i18n[e.opts.lang]||e.opts.i18n.en).PLAY_START).removeClass("fancybox-button--pause").addClass("fancybox-button--play"),t.isActive=!1,t.instance.trigger("onSlideShowChange",!1),t.$progress&&t.$progress.removeAttr("style").hide()},toggle:function(){var t=this;t.isActive?t.stop():t.start()}}),e(t).on({"onInit.fb":function(t,e){e&&!e.SlideShow&&(e.SlideShow=new n(e))},"beforeShow.fb":function(t,e,n,o){var i=e&&e.SlideShow;o?i&&n.opts.slideShow.autoStart&&i.start():i&&i.isActive&&i.clear()},"afterShow.fb":function(t,e,n){var o=e&&e.SlideShow;o&&o.isActive&&o.set()},"afterKeydown.fb":function(n,o,i,a,s){var r=o&&o.SlideShow;!r||!i.opts.slideShow||80!==s&&32!==s||e(t.activeElement).is("button,a,input")||(a.preventDefault(),r.toggle())},"beforeClose.fb onDeactivate.fb":function(t,e){var n=e&&e.SlideShow;n&&n.stop()}}),e(t).on("visibilitychange",function(){var n=e.fancybox.getInstance(),o=n&&n.SlideShow;o&&o.isActive&&(t.hidden?o.clear():o.set())})}(document,jQuery),function(t,e){"use strict";var n=function(){for(var e=[["requestFullscreen","exitFullscreen","fullscreenElement","fullscreenEnabled","fullscreenchange","fullscreenerror"],["webkitRequestFullscreen","webkitExitFullscreen","webkitFullscreenElement","webkitFullscreenEnabled","webkitfullscreenchange","webkitfullscreenerror"],["webkitRequestFullScreen","webkitCancelFullScreen","webkitCurrentFullScreenElement","webkitCancelFullScreen","webkitfullscreenchange","webkitfullscreenerror"],["mozRequestFullScreen","mozCancelFullScreen","mozFullScreenElement","mozFullScreenEnabled","mozfullscreenchange","mozfullscreenerror"],["msRequestFullscreen","msExitFullscreen","msFullscreenElement","msFullscreenEnabled","MSFullscreenChange","MSFullscreenError"]],n={},o=0;o<e.length;o++){var i=e[o];if(i&&i[1]in t){for(var a=0;a<i.length;a++)n[e[0][a]]=i[a];return n}}return!1}();if(n){var o={request:function(e){e=e||t.documentElement,e[n.requestFullscreen](e.ALLOW_KEYBOARD_INPUT)},exit:function(){t[n.exitFullscreen]()},toggle:function(e){e=e||t.documentElement,this.isFullscreen()?this.exit():this.request(e)},isFullscreen:function(){return Boolean(t[n.fullscreenElement])},enabled:function(){return Boolean(t[n.fullscreenEnabled])}};e.extend(!0,e.fancybox.defaults,{btnTpl:{fullScreen:'<button data-fancybox-fullscreen class="fancybox-button fancybox-button--fsenter" title="{{FULL_SCREEN}}"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/></svg><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M5 16h3v3h2v-5H5zm3-8H5v2h5V5H8zm6 11h2v-3h3v-2h-5zm2-11V5h-2v5h5V8z"/></svg></button>'},fullScreen:{autoStart:!1}}),e(t).on(n.fullscreenchange,function(){var t=o.isFullscreen(),n=e.fancybox.getInstance();n&&(n.current&&"image"===n.current.type&&n.isAnimating&&(n.isAnimating=!1,n.update(!0,!0,0),n.isComplete||n.complete()),n.trigger("onFullscreenChange",t),n.$refs.container.toggleClass("fancybox-is-fullscreen",t),n.$refs.toolbar.find("[data-fancybox-fullscreen]").toggleClass("fancybox-button--fsenter",!t).toggleClass("fancybox-button--fsexit",t))})}e(t).on({"onInit.fb":function(t,e){var i;if(!n)return void e.$refs.toolbar.find("[data-fancybox-fullscreen]").remove();e&&e.group[e.currIndex].opts.fullScreen?(i=e.$refs.container,i.on("click.fb-fullscreen","[data-fancybox-fullscreen]",function(t){t.stopPropagation(),t.preventDefault(),o.toggle()}),e.opts.fullScreen&&!0===e.opts.fullScreen.autoStart&&o.request(),e.FullScreen=o):e&&e.$refs.toolbar.find("[data-fancybox-fullscreen]").hide()},"afterKeydown.fb":function(t,e,n,o,i){e&&e.FullScreen&&70===i&&(o.preventDefault(),e.FullScreen.toggle())},"beforeClose.fb":function(t,e){e&&e.FullScreen&&e.$refs.container.hasClass("fancybox-is-fullscreen")&&o.exit()}})}(document,jQuery),function(t,e){"use strict";var n="fancybox-thumbs";e.fancybox.defaults=e.extend(!0,{btnTpl:{thumbs:'<button data-fancybox-thumbs class="fancybox-button fancybox-button--thumbs" title="{{THUMBS}}"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M14.59 14.59h3.76v3.76h-3.76v-3.76zm-4.47 0h3.76v3.76h-3.76v-3.76zm-4.47 0h3.76v3.76H5.65v-3.76zm8.94-4.47h3.76v3.76h-3.76v-3.76zm-4.47 0h3.76v3.76h-3.76v-3.76zm-4.47 0h3.76v3.76H5.65v-3.76zm8.94-4.47h3.76v3.76h-3.76V5.65zm-4.47 0h3.76v3.76h-3.76V5.65zm-4.47 0h3.76v3.76H5.65V5.65z"/></svg></button>'},thumbs:{autoStart:!1,hideOnClose:!0,parentEl:".fancybox-container",axis:"y"}},e.fancybox.defaults);var o=function(t){this.init(t)};e.extend(o.prototype,{$button:null,$grid:null,$list:null,isVisible:!1,isActive:!1,init:function(t){var e=this,n=t.group,o=0;e.instance=t,e.opts=n[t.currIndex].opts.thumbs,t.Thumbs=e,e.$button=t.$refs.toolbar.find("[data-fancybox-thumbs]");for(var i=0,a=n.length;i<a&&(n[i].thumb&&o++,!(o>1));i++);o>1&&e.opts?(e.$button.removeAttr("style").on("click",function(){e.toggle()}),e.isActive=!0):e.$button.hide()},create:function(){var t,o=this,i=o.instance,a=o.opts.parentEl,s=[];o.$grid||(o.$grid=e('<div class="'+n+" "+n+"-"+o.opts.axis+'"></div>').appendTo(i.$refs.container.find(a).addBack().filter(a)),o.$grid.on("click","a",function(){i.jumpTo(e(this).attr("data-index"))})),o.$list||(o.$list=e('<div class="'+n+'__list">').appendTo(o.$grid)),e.each(i.group,function(e,n){t=n.thumb,t||"image"!==n.type||(t=n.src),s.push('<a href="javascript:;" tabindex="0" data-index="'+e+'"'+(t&&t.length?' style="background-image:url('+t+')"':'class="fancybox-thumbs-missing"')+"></a>")}),o.$list[0].innerHTML=s.join(""),"x"===o.opts.axis&&o.$list.width(parseInt(o.$grid.css("padding-right"),10)+i.group.length*o.$list.children().eq(0).outerWidth(!0))},focus:function(t){var e,n,o=this,i=o.$list,a=o.$grid;o.instance.current&&(e=i.children().removeClass("fancybox-thumbs-active").filter('[data-index="'+o.instance.current.index+'"]').addClass("fancybox-thumbs-active"),n=e.position(),"y"===o.opts.axis&&(n.top<0||n.top>i.height()-e.outerHeight())?i.stop().animate({scrollTop:i.scrollTop()+n.top},t):"x"===o.opts.axis&&(n.left<a.scrollLeft()||n.left>a.scrollLeft()+(a.width()-e.outerWidth()))&&i.parent().stop().animate({scrollLeft:n.left},t))},update:function(){var t=this;t.instance.$refs.container.toggleClass("fancybox-show-thumbs",this.isVisible),t.isVisible?(t.$grid||t.create(),t.instance.trigger("onThumbsShow"),t.focus(0)):t.$grid&&t.instance.trigger("onThumbsHide"),t.instance.update()},hide:function(){this.isVisible=!1,this.update()},show:function(){this.isVisible=!0,this.update()},toggle:function(){this.isVisible=!this.isVisible,this.update()}}),e(t).on({"onInit.fb":function(t,e){var n;e&&!e.Thumbs&&(n=new o(e),n.isActive&&!0===n.opts.autoStart&&n.show())},"beforeShow.fb":function(t,e,n,o){var i=e&&e.Thumbs;i&&i.isVisible&&i.focus(o?0:250)},"afterKeydown.fb":function(t,e,n,o,i){var a=e&&e.Thumbs;a&&a.isActive&&71===i&&(o.preventDefault(),a.toggle())},"beforeClose.fb":function(t,e){var n=e&&e.Thumbs;n&&n.isVisible&&!1!==n.opts.hideOnClose&&n.$grid.hide()}})}(document,jQuery),function(t,e){"use strict";function n(t){var e={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;","/":"&#x2F;","`":"&#x60;","=":"&#x3D;"};return String(t).replace(/[&<>"'`=\/]/g,function(t){return e[t]})}e.extend(!0,e.fancybox.defaults,{btnTpl:{share:'<button data-fancybox-share class="fancybox-button fancybox-button--share" title="{{SHARE}}"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M2.55 19c1.4-8.4 9.1-9.8 11.9-9.8V5l7 7-7 6.3v-3.5c-2.8 0-10.5 2.1-11.9 4.2z"/></svg></button>'},share:{url:function(t,e){return!t.currentHash&&"inline"!==e.type&&"html"!==e.type&&(e.origSrc||e.src)||window.location},
tpl:'<div class="fancybox-share"><h1>{{SHARE}}</h1><p><a class="fancybox-share__button fancybox-share__button--fb" href="https://www.facebook.com/sharer/sharer.php?u={{url}}"><svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="m287 456v-299c0-21 6-35 35-35h38v-63c-7-1-29-3-55-3-54 0-91 33-91 94v306m143-254h-205v72h196" /></svg><span>Facebook</span></a><a class="fancybox-share__button fancybox-share__button--tw" href="https://twitter.com/intent/tweet?url={{url}}&text={{descr}}"><svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="m456 133c-14 7-31 11-47 13 17-10 30-27 37-46-15 10-34 16-52 20-61-62-157-7-141 75-68-3-129-35-169-85-22 37-11 86 26 109-13 0-26-4-37-9 0 39 28 72 65 80-12 3-25 4-37 2 10 33 41 57 77 57-42 30-77 38-122 34 170 111 378-32 359-208 16-11 30-25 41-42z" /></svg><span>Twitter</span></a><a class="fancybox-share__button fancybox-share__button--pt" href="https://www.pinterest.com/pin/create/button/?url={{url}}&description={{descr}}&media={{media}}"><svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="m265 56c-109 0-164 78-164 144 0 39 15 74 47 87 5 2 10 0 12-5l4-19c2-6 1-8-3-13-9-11-15-25-15-45 0-58 43-110 113-110 62 0 96 38 96 88 0 67-30 122-73 122-24 0-42-19-36-44 6-29 20-60 20-81 0-19-10-35-31-35-25 0-44 26-44 60 0 21 7 36 7 36l-30 125c-8 37-1 83 0 87 0 3 4 4 5 2 2-3 32-39 42-75l16-64c8 16 31 29 56 29 74 0 124-67 124-157 0-69-58-132-146-132z" fill="#fff"/></svg><span>Pinterest</span></a></p><p><input class="fancybox-share__input" type="text" value="{{url_raw}}" onclick="select()" /></p></div>'}}),e(t).on("click","[data-fancybox-share]",function(){var t,o,i=e.fancybox.getInstance(),a=i.current||null;a&&("function"===e.type(a.opts.share.url)&&(t=a.opts.share.url.apply(a,[i,a])),o=a.opts.share.tpl.replace(/\{\{media\}\}/g,"image"===a.type?encodeURIComponent(a.src):"").replace(/\{\{url\}\}/g,encodeURIComponent(t)).replace(/\{\{url_raw\}\}/g,n(t)).replace(/\{\{descr\}\}/g,i.$caption?encodeURIComponent(i.$caption.text()):""),e.fancybox.open({src:i.translate(i,o),type:"html",opts:{touch:!1,animationEffect:!1,afterLoad:function(t,e){i.$refs.container.one("beforeClose.fb",function(){t.close(null,0)}),e.$content.find(".fancybox-share__button").click(function(){return window.open(this.href,"Share","width=550, height=450"),!1})},mobile:{autoFocus:!1}}}))})}(document,jQuery),function(t,e,n){"use strict";function o(){var e=t.location.hash.substr(1),n=e.split("-"),o=n.length>1&&/^\+?\d+$/.test(n[n.length-1])?parseInt(n.pop(-1),10)||1:1,i=n.join("-");return{hash:e,index:o<1?1:o,gallery:i}}function i(t){""!==t.gallery&&n("[data-fancybox='"+n.escapeSelector(t.gallery)+"']").eq(t.index-1).focus().trigger("click.fb-start")}function a(t){var e,n;return!!t&&(e=t.current?t.current.opts:t.opts,""!==(n=e.hash||(e.$orig?e.$orig.data("fancybox")||e.$orig.data("fancybox-trigger"):""))&&n)}n.escapeSelector||(n.escapeSelector=function(t){return(t+"").replace(/([\0-\x1f\x7f]|^-?\d)|^-$|[^\x80-\uFFFF\w-]/g,function(t,e){return e?"\0"===t?"�":t.slice(0,-1)+"\\"+t.charCodeAt(t.length-1).toString(16)+" ":"\\"+t})}),n(function(){!1!==n.fancybox.defaults.hash&&(n(e).on({"onInit.fb":function(t,e){var n,i;!1!==e.group[e.currIndex].opts.hash&&(n=o(),(i=a(e))&&n.gallery&&i==n.gallery&&(e.currIndex=n.index-1))},"beforeShow.fb":function(n,o,i,s){var r;i&&!1!==i.opts.hash&&(r=a(o))&&(o.currentHash=r+(o.group.length>1?"-"+(i.index+1):""),t.location.hash!=="#"+o.currentHash&&(s&&!o.origHash&&(o.origHash=t.location.hash),o.hashTimer&&clearTimeout(o.hashTimer),o.hashTimer=setTimeout(function(){"replaceState"in t.history?(t.history[s?"pushState":"replaceState"]({},e.title,t.location.pathname+t.location.search+"#"+o.currentHash),s&&(o.hasCreatedHistory=!0)):t.location.hash=o.currentHash,o.hashTimer=null},300)))},"beforeClose.fb":function(n,o,i){i&&!1!==i.opts.hash&&(clearTimeout(o.hashTimer),o.currentHash&&o.hasCreatedHistory?t.history.back():o.currentHash&&("replaceState"in t.history?t.history.replaceState({},e.title,t.location.pathname+t.location.search+(o.origHash||"")):t.location.hash=o.origHash),o.currentHash=null)}}),n(t).on("hashchange.fb",function(){var t=o(),e=null;n.each(n(".fancybox-container").get().reverse(),function(t,o){var i=n(o).data("FancyBox");if(i&&i.currentHash)return e=i,!1}),e?e.currentHash===t.gallery+"-"+t.index||1===t.index&&e.currentHash==t.gallery||(e.currentHash=null,e.close()):""!==t.gallery&&i(t)}),setTimeout(function(){n.fancybox.getInstance()||i(o())},50))})}(window,document,jQuery),function(t,e){"use strict";var n=(new Date).getTime();e(t).on({"onInit.fb":function(t,e,o){e.$refs.stage.on("mousewheel DOMMouseScroll wheel MozMousePixelScroll",function(t){var o=e.current,i=(new Date).getTime();e.group.length<2||!1===o.opts.wheel||"auto"===o.opts.wheel&&"image"!==o.type||(t.preventDefault(),t.stopPropagation(),o.$slide.hasClass("fancybox-animated")||(t=t.originalEvent||t,i-n<250||(n=i,e[(-t.deltaY||-t.deltaX||t.wheelDelta||-t.detail)<0?"next":"previous"]())))})}})}(document,jQuery);
;
;/* 5f1cff8ce12ca4577175.js */
$(document).ready(function(){

// Выделяем первый цвет на всех товарах
if ( $('.prod_color_act').length === 0) {
$('.button_color:first').addClass('prod_color_act');
}
// Выделяем первый размер
$('.prod_size:first input.group__field').attr("checked", "checked");

// Меняем цену (берем цену цвета) 
if ( $('.button_color').length > 0 ) {
$('.product-card__price').html('<ins><strong>' + $('.button_color:first').attr('data-price') + '</strong> руб.</ins><del>' + $('.button_color:first').attr('data-price-discount') + '</del>');
}

// Если изменили цвет
$('.prod_color').click(function(){
$('.prod_color').removeClass('prod_color_act');
$(this).addClass('prod_color_act');
// Меняем цену (берем цену цвета)
$('.product-card__price').html('<ins><strong>' + $(this).attr('data-price') + '</strong> руб.</ins><del>' + $(this).attr('data-price-discount') + '</del>');
});

// Если у первого отмеченного цвета есть картинка - делаем замену для главной картинки
if ( $('.prod_color_act').find('img').attr('data-img') ) {
let previd = '#oop' + $('.prod_color_act').find('img').attr('data-id');
var listItem = $('div.gallery div.gallery__item img'+previd);
// Выделяем нужную превью в каруселе
$('.gallery-side').slick('slickGoTo',  $('div.gallery div.gallery__item img').index(listItem));
}


///////////////////////////////////
// Если у товара есть размеры
//////////////////////////////////

if ( $('.prod_size').length > 0 ) {

// выставляем id первого в скрытое поле input и выделяем рамкой
$('.cartitemid').val( $('.prod_size:first>.input_id').val() );
$('.prod_size:first').addClass('prod_size_act');

// Меняем цену (берем цену размера если есть)
$('.product-card__price').html('<ins><strong>' + $('.prod_size:first').attr('data-price') + '</strong> руб.</ins><del>' + $('.prod_size:first').attr('data-price-discount') + '</del>');


// если изменили размер
$('.prod_size').click(function(){

// выставляем id выбранного размера в скрытое поле input и выделяем рамкой
$('.prod_size').removeClass('prod_size_act');
$('.cartitemid').val(  $(this).find('.input_id').val() );
$(this).addClass('prod_size_act');

// Меняем цену (берем цену размера если есть)
$('.product-card__price').html('<ins><strong>' + $(this).attr('data-price') + '</strong> руб.</ins><del>' + $(this).attr('data-price-discount') + '</del>');

});

} else if ( $('.prod_color').length > 0 ) {  
// если размеры не указаны
// Устанавливаем в input id товара  с цветом по умолчанию
$('.cartitemid').val( $('.prod_color_act').find('.input_id').val());
}
});
;
;/* 263ee3dd2aff70b22c88.js */
/* Native gallery enhancement. No new Slick initialization, unslick, AJAX or purchase handlers. */
(function () {
  'use strict';
  var galleryStates = new WeakMap();
  var initializedSpecs = new WeakSet();
  var sequence = 0;
  var icons = {
    prev:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6"/></svg>',
    next:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m10 6 6 6-6 6"/></svg>',
    close:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>',
    zoom:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5M7.5 10.5h6M10.5 7.5v6"/></svg>'
  };
  function reducedMotion() { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; }
  function createButton(className, label, icon) {
    var button = document.createElement('button');
    button.type = 'button'; button.className = className;
    button.setAttribute('aria-label', label); button.title = label;
    if (icon) button.innerHTML = icons[icon];
    return button;
  }
  function nativeSlick(state) {
    var jq = window.jQuery;
    if (!jq || !jq.fn || !jq.fn.slick || !state.gallery.classList.contains('slick-initialized')) return null;
    try { return jq(state.gallery).slick('getSlick'); } catch (ignored) { return null; }
  }
  function originalNodes(container, selector) {
    return Array.prototype.filter.call(container.querySelectorAll(selector), function (node) {
      return !node.closest('.slick-cloned');
    });
  }
  function slidePhoto(slide) {
    return slide.getAttribute('data-ks-slide-kind') === 'info' ? null : slide.querySelector('img');
  }
  function photoSource(image) {
    if (!image) return null;
    var link = image.closest('a[href]');
    var source = image.getAttribute('src');
    var sourceBefore = image.getAttribute('data-ks-photo-source');
    var full = !sourceBefore || sourceBefore === source ? image.getAttribute('data-ks-photo-full') : '';
    var raw = full || image.getAttribute('data-zoom-src') ||
      (link ? link.getAttribute('href') : '') || image.currentSrc || source;
    if (!raw) return null;
    try {
      var url = new URL(raw, document.baseURI);
      return /^(https?:|blob:)$/.test(url.protocol) ? url.href : null;
    } catch (ignored) { return null; }
  }
  function attachHoverZoom(state) {
    if (!window.matchMedia) return;
    var canHover = window.matchMedia('(any-hover: hover) and (any-pointer: fine)');
    var overlay = null;
    var frame = 0;
    var point = null;
    var activeImage = null;
    var activeSource = '';
    var detail = null;

    function reset() {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      point = null;
      activeImage = null;
      activeSource = '';
      detail = null;
      if (overlay) overlay.remove();
      overlay = null;
    }

    function paint() {
      frame = 0;
      var image = point.image;
      var slide = image.closest('[data-ks-gallery-slide]');
      if (!slide || !state.gallery.contains(slide) || slidePhoto(slide) !== image || !image.naturalWidth || !image.naturalHeight) {
        reset();
        return;
      }
      var bounds = image.getBoundingClientRect();
      var windowBounds = slide.getBoundingClientRect();
      var fit = Math.min(bounds.width / image.naturalWidth, bounds.height / image.naturalHeight);
      if (fit <= 0) return;
      var width = image.naturalWidth * fit;
      var height = image.naturalHeight * fit;
      var x = bounds.left + (bounds.width - width) / 2;
      var y = bounds.top + (bounds.height - height) / 2;
      var cursorX = Math.min(width, Math.max(0, point.x - x));
      var cursorY = Math.min(height, Math.max(0, point.y - y));
      var preview = image.currentSrc || image.src;
      var fullSource = photoSource(image) || preview;
      if (!fullSource) return;
      if (activeImage !== image || activeSource !== fullSource) {
        if (overlay) overlay.remove();
        overlay = null;
        activeImage = image;
        activeSource = fullSource;
        var original = new Image();
        detail = original;
        original.onload = function () {
          if (detail === original && point && !frame) frame = requestAnimationFrame(paint);
        };
        original.onerror = function () {
          if (detail === original && preview && original.src !== preview) original.src = preview;
        };
        original.src = fullSource;
      }
      if (!detail || !detail.naturalWidth || !detail.naturalHeight) return;

      // Keep small photos usable with a modest zoom and use the original when larger.
      var scale = Math.max(1.4, Math.min(2.15, detail.naturalWidth / width, detail.naturalHeight / height));
      if (!overlay) {
        overlay = document.createElement('div');
        overlay.className = 'ks-pdp-inplace-zoom';
        overlay.setAttribute('aria-hidden', 'true');
        overlay.style.backgroundImage = 'url(' + JSON.stringify(detail.currentSrc || detail.src) + ')';
        slide.appendChild(overlay);
      }
      overlay.setAttribute('data-ks-zoom-scale', scale.toFixed(3));
      overlay.style.backgroundSize = (width * scale) + 'px ' + (height * scale) + 'px';
      overlay.style.backgroundPosition = (x - windowBounds.left + cursorX * (1 - scale)) +
        'px ' + (y - windowBounds.top + cursorY * (1 - scale)) + 'px';
    }

    state.resetHoverZoom = reset;
    state.gallery.addEventListener('pointermove', function (event) {
      if (!canHover.matches || event.pointerType !== 'mouse' || event.buttons || event.target.tagName !== 'IMG') {
        reset();
        return;
      }
      point = {image:event.target, x:event.clientX, y:event.clientY};
      if (!frame) frame = requestAnimationFrame(paint);
    }, {passive:true});
    state.gallery.addEventListener('pointerleave', reset, {passive:true});
    state.gallery.addEventListener('pointercancel', reset, {passive:true});
    state.gallery.addEventListener('pointerdown', reset, {passive:true});
    if (canHover.addEventListener) canHover.addEventListener('change', reset);
  }
  function galleryKeyboardPhoto(state) {
    if (!state.mobileKeyboard || !state.mobileKeyboard.matches) return null;
    var slide = state.slides[state.index];
    return slide && photoSource(slidePhoto(slide)) ? slide : null;
  }
  function setIfChanged(node, name, value) {
    if (node.getAttribute(name) !== value) node.setAttribute(name, value);
  }
  function syncGalleryKeyboard(state) {
    if (galleryKeyboardPhoto(state)) {
      setIfChanged(state.gallery, 'aria-keyshortcuts', 'Enter Space');
      setIfChanged(state.gallery, 'aria-description', 'Откройте фотографию клавишей Enter или пробелом');
    } else {
      state.gallery.removeAttribute('aria-keyshortcuts');
      state.gallery.removeAttribute('aria-description');
    }
  }
  function openGalleryFromKeyboard(state, event) {
    if (event.target !== state.gallery || event.repeat || event.shiftKey ||
        (event.key !== 'Enter' && event.key !== ' ')) return false;
    var slide = galleryKeyboardPhoto(state);
    if (!slide) return false;
    event.preventDefault();
    event.stopPropagation();
    openPhoto(state, slide, state.gallery, event.isTrusted);
    return true;
  }
  function updateGallery(state) {
    var slick = nativeSlick(state);
    if (slick) {
      state.mode = 'slick';
      state.index = ((slick.currentSlide || 0) % state.slides.length + state.slides.length) % state.slides.length;
    }
    // Slick ignores navigation while animating. Commit the last requested slide
    // once the transition ends, without stealing focus if the user moved on.
    if (state.pendingSlide != null && (!slick || !slick.animating)) {
      var pending = state.pendingSlide;
      state.pendingSlide = null;
      if (pending !== state.index) { goTo(state, pending, false); return; }
    }
    setIfChanged(state.root, 'data-ks-gallery-mode', state.mode);
    var changedSlide = state.renderedIndex !== state.index;
    if (changedSlide && state.resetHoverZoom) state.resetHoverZoom();
    state.renderedIndex = state.index;
    state.slides.forEach(function (slide, index) {
      var active = index === state.index;
      slide.classList.toggle('ks-pdp-slide-active', active);
      setIfChanged(slide, 'role', 'group');
      setIfChanged(slide, 'aria-roledescription', 'слайд');
      setIfChanged(slide, 'aria-label', (index + 1) + ' из ' + state.slides.length);
      // Slick owns its outer slide's visibility. Never set hidden on native slides.
      if (state.mode === 'fallback') setIfChanged(slide, 'aria-hidden', String(!active));
      else slide.removeAttribute('aria-hidden');
      var zoom = slide.querySelector('[data-ks-photo-zoom]');
      if (zoom) setIfChanged(zoom, 'tabindex', active ? '0' : '-1');
    });
    var nav = state.railThumbs[0] && state.railThumbs[0].parentElement;
    var useRail = !!(nav && nav.clientWidth && getComputedStyle(nav).visibility === 'visible');
    var originalRail = state.root.querySelector('.gallery-side');
    if (originalRail && nav) {
      if (useRail) setIfChanged(originalRail, 'aria-hidden', 'true');
      else originalRail.removeAttribute('aria-hidden');
    }
    state.root.querySelectorAll('[data-ks-gallery-thumb]').forEach(function (thumb) {
      var index = Number(thumb.getAttribute('data-ks-gallery-thumb'));
      var active = index === state.index;
      setIfChanged(thumb, 'aria-pressed', String(active));
      var current = active && !thumb.closest('.slick-cloned') && (useRail ? nav.contains(thumb) : !nav || !nav.contains(thumb));
      if (current) setIfChanged(thumb, 'aria-current', 'true');
      else thumb.removeAttribute('aria-current');
      setIfChanged(thumb, 'tabindex', current ? '0' : '-1');
    });
    // Focusing a thumbnail can scroll Slick's clipped viewport as well as its track.
    var thumbViewport = state.root.querySelector('.gallery-side .slick-list');
    if (thumbViewport && thumbViewport.scrollTop) thumbViewport.scrollTop = 0;
    var selectedThumb = state.railThumbs[state.index];
    if (changedSlide && selectedThumb && selectedThumb.parentElement.clientWidth) {
      var rail = selectedThumb.parentElement;
      var railBounds = rail.getBoundingClientRect();
      var thumbBounds = selectedThumb.getBoundingClientRect();
      if (thumbBounds.left < railBounds.left) rail.scrollLeft += thumbBounds.left - railBounds.left;
      else if (thumbBounds.right > railBounds.right) rail.scrollLeft += thumbBounds.right - railBounds.right;
      if (thumbBounds.top < railBounds.top) rail.scrollTop += thumbBounds.top - railBounds.top;
      else if (thumbBounds.bottom > railBounds.bottom) rail.scrollTop += thumbBounds.bottom - railBounds.bottom;
    }
    var position = (state.index + 1) + ' / ' + state.slides.length;
    if (state.count.textContent !== position) state.count.textContent = position;
    var disabled = state.slides.length < 2;
    if (state.previous.disabled !== disabled) state.previous.disabled = disabled;
    if (state.next.disabled !== disabled) state.next.disabled = disabled;
    syncGalleryKeyboard(state);
  }
  function scheduleGallery(state) {
    if (state.scheduled) return;
    state.scheduled = true;
    requestAnimationFrame(function () {
      state.scheduled = false;
      updateGallery(state);
    });
  }
  function goTo(state, nextIndex, focusThumb) {
    var count = state.slides.length;
    if (!count) return;
    var index = (nextIndex % count + count) % count;
    var slick = nativeSlick(state);
    if (slick) {
      state.mode = 'slick';
      if (slick.animating) {
        state.pendingSlide = index;
      } else {
        state.pendingSlide = null;
        if (slick.currentSlide !== index) window.jQuery(state.gallery).slick('slickGoTo', index, reducedMotion());
      }
      state.index = slick.currentSlide;
    } else {
      state.mode = 'fallback'; state.index = index;
    }
    // Roving thumbnail state is updated after Slick's own initADA completes.
    scheduleGallery(state);
    if (focusThumb) {
      var buttons = state.railThumbs.length ? state.railThumbs : state.thumbs;
      if (buttons[index]) { buttons[index].tabIndex = 0;buttons[index].focus({preventScroll:true}); }
    }
  }
  // Own exactly one same-URL history entry for the phone photo dialog.
  function makePhotoHistory(browser, restore) {
    var h = browser.history;
    var marker = '__klimatPdpPhoto_20261124';
    var session = Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
    var sequence = 0;
    var record = null, pending = false;
    function isOwned(snapshot) {
      return !!record && browser.location.href === record.url && !!snapshot && snapshot[marker] === record.token;
    }
    function entered(state, trusted) {
      if (!trusted || pending || !browser.matchMedia || !browser.matchMedia('(max-width: 760px)').matches) return;
      if (isOwned(h.state)) return;
      var base = h.state;
      // A different owner, or opaque application state, is never commandeered.
      if (base !== null && (Object.prototype.toString.call(base) !== '[object Object]' ||
          Object.prototype.hasOwnProperty.call(base, marker))) return;
      var current = {token:session + '-' + (++sequence), url:browser.location.href, state:state};
      var next = Object.assign({}, base);
      next[marker] = current.token;
      try {
        h.pushState(next, '', current.url);
        record = current;
      } catch (ignored) { /* Keep the regular dialog when history is unavailable. */ }
    }
    function closed(state) {
      if (!record || record.state !== state || pending || !isOwned(h.state)) return;
      pending = true;
      try { h.back(); } catch (ignored) { pending = false; }
    }
    browser.addEventListener('popstate', function (event) {
      if (!record) return;
      pending = false;
      var state = record.state;
      if (isOwned(event.state)) {
        if (browser.matchMedia('(max-width: 760px)').matches &&
            state.root.isConnected && state.dialog.isConnected && !state.dialog.open) {
          restore(state);
        }
      } else if (state.dialog.open) {
        state.dialog.close();
      }
    });
    return {entered:entered, closed:closed};
  }
  var photoHistory = makePhotoHistory(window, function (state) {
    showPhoto(state, state.photoIndex);
    state.dialog.showModal();
    document.documentElement.classList.add('ks-pdp-modal-open');
  });
  function makeLightbox(state) {
    if (state.dialog) return state.dialog;
    var dialog = document.createElement('dialog');
    dialog.className = 'ks-pdp-lightbox';
    dialog.id = state.id + '-zoom';
    dialog.setAttribute('aria-label', 'Фотографии товара');
    var head = document.createElement('div'); head.className = 'ks-pdp-lightbox__head';
    var title = document.createElement('p'); title.textContent = 'Фотографии товара';
    var close = createButton('', 'Закрыть просмотр фотографии', 'close');
    head.appendChild(title); head.appendChild(close);
    var figure = document.createElement('figure');
    var image = document.createElement('img'); image.decoding = 'async'; image.alt = '';
    var caption = document.createElement('figcaption');
    figure.appendChild(image); figure.appendChild(caption);
    var controls = document.createElement('div'); controls.className = 'ks-pdp-lightbox__controls';
    var previous = createButton('', 'Предыдущая фотография', 'prev');
    var next = createButton('', 'Следующая фотография', 'next');
    var count = document.createElement('p'); count.setAttribute('aria-live', 'polite'); count.setAttribute('aria-atomic', 'true');
    controls.appendChild(previous); controls.appendChild(count); controls.appendChild(next);
    dialog.appendChild(head); dialog.appendChild(figure); dialog.appendChild(controls);
    document.body.appendChild(dialog);
    state.dialog = dialog; state.dialogImage = image; state.dialogCaption = caption;
    state.dialogCount = count; state.dialogPrevious = previous; state.dialogNext = next;
    function move(offset) { showPhoto(state, state.photoIndex + offset); }
    close.addEventListener('click', function () { dialog.close(); });
    previous.addEventListener('click', function () { move(-1); });
    next.addEventListener('click', function () { move(1); });
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) {
        var rect = dialog.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
      }
    });
    dialog.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight' || event.key === 'Home' || event.key === 'End') {
        event.preventDefault(); event.stopPropagation();
        if (event.key === 'Home') showPhoto(state, 0);
        else if (event.key === 'End') showPhoto(state, state.photos.length - 1);
        else move(event.key === 'ArrowLeft' ? -1 : 1);
      }
    });
    dialog.addEventListener('close', function () {
      if (dialog.open) return; // A trusted user action can reopen before a queued close event.
      photoHistory.closed(state);
      if (!document.querySelector('.ks-pdp-lightbox[open]')) document.documentElement.classList.remove('ks-pdp-modal-open');
      if (state.photoTrigger && state.photoTrigger.isConnected) state.photoTrigger.focus({preventScroll:true});
    });
    return dialog;
  }
  function showPhoto(state, index) {
    var length = state.photos.length;
    if (!length) return;
    state.photoIndex = (index % length + length) % length;
    var photo = state.photos[state.photoIndex];
    var image = slidePhoto(photo.slide);
    var source = photoSource(image);
    if (!source) return;
    var alt = image.alt || 'Фотография товара ' + (state.photoIndex + 1);
    state.dialogImage.src = source;
    state.dialogImage.alt = alt;
    state.dialogCaption.textContent = alt;
    state.dialogCount.textContent = (state.photoIndex + 1) + ' / ' + length;
    state.dialogPrevious.disabled = state.dialogNext.disabled = length < 2;
  }
  function openPhoto(state, slide, trigger, trusted) {
    var index = state.photos.findIndex(function (photo) { return photo.slide === slide; });
    if (index < 0) return;
    var source = photoSource(slidePhoto(slide));
    if (!source) return;
    if (state.resetHoverZoom) state.resetHoverZoom();
    var dialog = makeLightbox(state);
    if (typeof dialog.showModal !== 'function') {
      window.open(source, '_blank', 'noopener');
      return;
    }
    state.photoTrigger = window.matchMedia("(max-width: 760px)").matches && (!trigger || !trigger.getClientRects().length) ? state.gallery : trigger;
    showPhoto(state, index);
    if (!dialog.open) {
      dialog.showModal();
      photoHistory.entered(state, trusted);
    }
    document.documentElement.classList.add('ks-pdp-modal-open');
  }
  function enhanceGallery(root) {
    if (galleryStates.has(root)) return;
    var gallery = root.querySelector('.gallery');
    if (!gallery) return;
    var slides = originalNodes(gallery, '[data-ks-gallery-slide]');
    if (!slides.length) return;
    var id = gallery.id || ('ks-pdp-gallery-' + (root.getAttribute('data-ks-product-gallery') || ++sequence));
    gallery.id = id; gallery.tabIndex = 0;
    gallery.setAttribute('role', 'region'); gallery.setAttribute('aria-roledescription', 'галерея');
    gallery.setAttribute('aria-label', 'Фотографии и особенности модели');
    var state = {root:root,gallery:gallery,slides:slides,id:id,index:0,mode:'pending',thumbs:[],railThumbs:[],photos:[],scheduled:false};
    galleryStates.set(root, state);
    state.mobileKeyboard = window.matchMedia && window.matchMedia('(max-width: 760px)');
    if (state.mobileKeyboard && state.mobileKeyboard.addEventListener) {
      state.mobileKeyboard.addEventListener('change', function () { syncGalleryKeyboard(state); });
    }
    slides.forEach(function (slide, index) {
      var image = slidePhoto(slide);
      if (!image) return;
      var src = photoSource(image);
      if (!src) return;
      state.photos.push({slide:slide});
      if (!slide.querySelector('[data-ks-photo-zoom]')) {
        var zoom = createButton('ks-pdp-photo-zoom', 'Увеличить фотографию ' + (index + 1), 'zoom');
        zoom.setAttribute('data-ks-photo-zoom', '');
        var label = document.createElement('span'); label.textContent = 'Увеличить'; zoom.appendChild(label);
        slide.appendChild(zoom);
      }
    });
    var side = root.querySelector('.gallery-side');
    if (side) originalNodes(side, '.gallery-side__item').forEach(function (item, index) {
      var button = item.querySelector('button[data-ks-gallery-thumb]');
      if (!button) {
        button = createButton('ks-pdp-thumb', (slides[index] && slidePhoto(slides[index]) ? 'Фотография ' : 'Особенности модели, слайд ') + (index + 1));
        button.setAttribute('data-ks-gallery-thumb', String(index));
        while (item.firstChild) button.appendChild(item.firstChild);
        item.appendChild(button);
      }
      button.setAttribute('aria-controls', id);
      state.thumbs.push(button);
      button.addEventListener('click', function () {
        // In native mode focusOnSelect on gallery-side performs this navigation.
        // Calling slickGoTo here as well would repeat the native click handler.
        if (!nativeSlick(state)) goTo(state, index, false);
      });
    });
    if (state.thumbs.length) {
      var rail = document.createElement('div');
      rail.className = 'ks-pdp-mobile-thumbs ks-pdp-thumb-rail';
      rail.setAttribute('role', 'group');
      rail.setAttribute('aria-label', 'Выбор слайда галереи');
      state.thumbs.forEach(function (original,index) {
        var button = original.cloneNode(true);
        button.removeAttribute('id');
        button.querySelectorAll('[id]').forEach(function (node) {node.removeAttribute('id');});
        button.addEventListener('click',function () {goTo(state,index,false);});
        state.railThumbs.push(button); rail.appendChild(button);
      });
      root.appendChild(rail);
      root.setAttribute('data-ks-thumb-rail-ready', '');
    }
    var controls = root.querySelector('.ks-pdp-gallery-controls');
    if (!controls) {
      controls = document.createElement('div'); controls.className = 'ks-pdp-gallery-controls';
      var previous = createButton('', 'Предыдущий слайд', 'prev');
      previous.setAttribute('data-ks-gallery-prev', '');
      var next = createButton('', 'Следующий слайд', 'next'); next.setAttribute('data-ks-gallery-next', '');
      var count = document.createElement('p'); count.className = 'ks-pdp-gallery-count';
      count.setAttribute('data-ks-gallery-count', ''); count.setAttribute('aria-live', 'polite'); count.setAttribute('aria-atomic', 'true');
      controls.appendChild(previous); controls.appendChild(count); controls.appendChild(next); root.appendChild(controls);
    }
    state.previous = controls.querySelector('[data-ks-gallery-prev]');
    state.next = controls.querySelector('[data-ks-gallery-next]'); state.count = controls.querySelector('[data-ks-gallery-count]');
    if (!state.previous || !state.next || !state.count) return;
    function navigationIndex() { return state.pendingSlide == null ? state.index : state.pendingSlide; }
    state.previous.addEventListener('click', function () { goTo(state, navigationIndex() - 1, false); });
    state.next.addEventListener('click', function () { goTo(state, navigationIndex() + 1, false); });
    gallery.addEventListener('click', function (event) {
      var slide = event.target.closest('[data-ks-gallery-slide]');
      if (!slide || !gallery.contains(slide) || !slidePhoto(slide)) return;
      var trigger = event.target.closest('[data-ks-photo-zoom]');
      if (trigger || event.target.tagName === 'IMG') {
        event.preventDefault(); event.stopPropagation();
        openPhoto(state, slide, trigger || slide.querySelector('[data-ks-photo-zoom]') || gallery, event.isTrusted);
      }
    });
    root.addEventListener('keydown', function (event) {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.target.closest('input,textarea,select,[contenteditable="true"]')) return;
      if (!event.target.closest('.gallery,.gallery-side,.ks-pdp-mobile-thumbs,.ks-pdp-gallery-controls')) return;
      if (openGalleryFromKeyboard(state, event)) return;
      var thumb = event.target.closest('[data-ks-gallery-thumb]');
      var key = event.key;
      if (!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(key)) return;
      if (!thumb && (key === 'ArrowUp' || key === 'ArrowDown')) return;
      event.preventDefault(); event.stopPropagation();
      var index = thumb ? Number(thumb.getAttribute('data-ks-gallery-thumb')) : navigationIndex();
      if (key === 'Home') index = 0;
      else if (key === 'End') index = state.slides.length - 1;
      else index += (key === 'ArrowLeft' || key === 'ArrowUp') ? -1 : 1;
      goTo(state, index, Boolean(thumb));
    }, true);
    var pointer = null;
    gallery.addEventListener('pointerdown', function (event) {
      if (state.mode !== 'fallback' || event.pointerType === 'mouse' || !event.isPrimary) return;
      pointer = {x:event.clientX,y:event.clientY};
    }, {passive:true});
    gallery.addEventListener('pointerup', function (event) {
      if (!pointer || state.mode !== 'fallback') return;
      var dx = event.clientX-pointer.x, dy = event.clientY-pointer.y; pointer = null;
      if (Math.abs(dx)>50 && Math.abs(dx)>Math.abs(dy)*1.5) goTo(state,state.index+(dx<0?1:-1),false);
    }, {passive:true});
    gallery.addEventListener('pointercancel', function () { pointer = null; }, {passive:true});
    attachHoverZoom(state);
    if (window.jQuery && window.jQuery.fn && window.jQuery.fn.slick) {
      window.jQuery(gallery).on('init.ksPdp reInit.ksPdp afterChange.ksPdp setPosition.ksPdp', function () { scheduleGallery(state); });
      if (side) window.jQuery(side).on('init.ksPdp reInit.ksPdp afterChange.ksPdp', function () { scheduleGallery(state); });
    }
    function settle() {
      // Coalesce the post-init refresh with any queued Slick layout events.
      if (state.mode === 'pending') state.mode = nativeSlick(state) ? 'slick' : 'fallback';
      scheduleGallery(state);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(settle,0); }, {once:true});
    else setTimeout(settle,0);
    updateGallery(state);
  }
  function normalize(value) { return String(value).toLocaleLowerCase('ru').replace(/ё/g,'е').replace(/\s+/g,' ').trim(); }
  function enhanceSpecs(panel) {
    if (initializedSpecs.has(panel)) return;
    var search = panel.querySelector('[data-ks-spec-search]');
    var rows = Array.prototype.slice.call(panel.querySelectorAll('[data-ks-spec-row]'));
    if (!search || !rows.length) return;
    initializedSpecs.add(panel);
    var groups = Array.prototype.slice.call(panel.querySelectorAll('[data-ks-spec-group]'));
    var count = panel.querySelector('[data-ks-spec-count]');
    var empty = panel.querySelector('[data-ks-spec-empty]');
    var limit = Math.max(1,Number(panel.getAttribute('data-ks-spec-limit')) || 12);
    var expanded = false;
    var toggle = panel.querySelector('[data-ks-spec-toggle]');
    if (!toggle && rows.length>limit) {
      toggle = createButton('', 'Показать все характеристики');
      toggle.removeAttribute('title'); toggle.setAttribute('data-ks-spec-toggle',''); panel.appendChild(toggle);
    }
    if (count) { count.setAttribute('aria-live','polite');count.setAttribute('aria-atomic','true'); }
    // Defer reading and normalizing the spec table until there is text to find.
    var text;
    function indexRow(row) {
      var explicit = row.getAttribute('data-ks-spec-text');
      if (explicit) return normalize(explicit);
      var cells = Array.prototype.map.call(row.querySelectorAll('dt,dd'), function (cell) { return cell.textContent; }).join(' ');
      return normalize(cells || row.textContent);
    }
    function render() {
      var query = normalize(search.value);
      var terms = query ? query.split(' ') : [];
      if (query && !text) text = rows.map(indexRow);
      var matching = 0;
      rows.forEach(function (row,index) {
        var match = !query || terms.every(function (term) {return text[index].includes(term);});
        var visible = match && (query || expanded || matching<limit);
        if (match) matching++;
        if (row.hidden !== !visible) row.hidden = !visible;
      });
      groups.forEach(function (group) {
        var hide = !group.querySelector('[data-ks-spec-row]:not([hidden])');
        if (group.hidden !== hide) group.hidden = hide;
      });
      if (count) count.textContent = query ? 'Найдено: ' + matching + ' из ' + rows.length : 'Всего характеристик: ' + rows.length;
      if (empty) empty.hidden = matching !== 0;
      if (toggle) {
        toggle.hidden = Boolean(query) || rows.length<=limit;
        toggle.setAttribute('aria-expanded',String(expanded));
        if (panel.id) toggle.setAttribute('aria-controls',panel.id);
        var label = expanded ? 'Свернуть характеристики' : 'Показать все характеристики (' + rows.length + ')';
        toggle.textContent = label; toggle.setAttribute('aria-label',label);
      }
    }
    search.addEventListener('input',render);
    search.addEventListener('search',render);
    if (toggle) toggle.addEventListener('click',function () { expanded=!expanded;render(); });
    // Full product tables arrive expanded. Keep restored searches and collapsed groups in sync.
    if (search.value || toggle || count || empty || rows.length > limit ||
        groups.length !== 1 || !groups[0].querySelector('[data-ks-spec-row]') ||
        panel.querySelector('[data-ks-spec-row][hidden], [data-ks-spec-group][hidden]')) render();
  }
  function openTab(link) {
    var id = link.getAttribute('data-ks-open-tab');
    if (!id || !/^[A-Za-z][\w:-]*$/.test(id)) return false;
    var target = document.getElementById(id);
    var panel = target && target.closest('.product-tabs__content');
    var tabs = panel && panel.closest('.product-tabs');
    if (!tabs) return false;
    var anchors = Array.prototype.slice.call(tabs.querySelectorAll('.product-tabs__head a[href^="#"]'));
    var index = anchors.findIndex(function (anchor) { return anchor.getAttribute('href') === '#'+panel.id; });
    if (index<0) return false;
    if (window.jQuery && window.jQuery.fn && window.jQuery.fn.tabs && tabs.classList.contains('ui-tabs')) {
      window.jQuery(tabs).tabs('option','active',index);
    } else {
      anchors[index].click();
      Array.prototype.forEach.call(tabs.querySelectorAll('.product-tabs__content'),function (item) {
        item.style.display=item===panel?'block':'none';
      });
    }
    requestAnimationFrame(function () {
      target.scrollIntoView({block:'start',behavior:reducedMotion()?'auto':'smooth'});
    });
    return true;
  }
  function analogPhotoExtent(hits, minimum) {
    var first = 0;
    var end = hits.length;
    while (first < end && hits[first] < minimum) first++;
    while (end > first && hits[end - 1] < minimum) end--;
    return [first, end];
  }
  function alignAnalogPhotos() {
    var images = document.querySelectorAll('#tabs-ks-analogs .ks-pdp-analog-photo > img');
    if (!images.length) return;
    var sample = document.createElement('canvas');
    var context = sample.getContext('2d');
    if (!context) return;

    function align(image) {
      if (!image.naturalWidth || !image.naturalHeight) return;
      var src = new URL(image.currentSrc || image.src, document.baseURI);
      if (src.origin !== window.location.origin || /\/noimage\./i.test(src.pathname)) return;
      var shrink = Math.min(1, 144 / Math.max(image.naturalWidth, image.naturalHeight));
      var width = Math.max(1, Math.round(image.naturalWidth * shrink));
      var height = Math.max(1, Math.round(image.naturalHeight * shrink));
      sample.width = width;
      sample.height = height;
      var pixels;
      try {
        context.drawImage(image, 0, 0, width, height);
        pixels = context.getImageData(0, 0, width, height).data;
      } catch (error) { return; }

      var columns = new Uint16Array(width);
      var rows = new Uint16Array(height);
      var border = Math.max(1, Math.round(Math.min(width, height) * .04));
      var edgePixels = 0;
      var lightEdges = 0;
      for (var y = 0; y < height; y++) for (var x = 0; x < width; x++) {
        var i = (y * width + x) * 4;
        var tone = Math.min(pixels[i], pixels[i + 1], pixels[i + 2]);
        if (x < border || x >= width - border || y < border || y >= height - border) {
          edgePixels++;
          if (pixels[i + 3] < 32 || tone >= 240) lightEdges++;
        }
        if (pixels[i + 3] >= 32 && tone < 246) {
          columns[x]++;
          rows[y]++;
        }
      }
      // Preserve the framing of photos without a white or transparent background.
      if (lightEdges < edgePixels * .7) return;
      var horizontal = analogPhotoExtent(columns, Math.max(2, Math.ceil(height * .04)));
      var vertical = analogPhotoExtent(rows, Math.max(2, Math.ceil(width * .06)));
      var subjectWidth = horizontal[1] - horizontal[0];
      var subjectHeight = vertical[1] - vertical[0];
      if (subjectWidth < width * .25 || subjectHeight < height * .12) return;

      // Percent offsets work before the tab is opened and remain valid on resize.
      var ratio = getComputedStyle(image.parentElement).aspectRatio.split('/').map(Number);
      var frameWidth = ratio[0] > 0 && ratio[1] > 0 ? ratio[0] / ratio[1] : 4 / 3;
      var fit = Math.min(frameWidth / width, 1 / height);
      var scale = Math.min(fit * 1.65, .9 * frameWidth / subjectWidth, .78 / subjectHeight);
      var offsetX = (width - horizontal[0] - horizontal[1]) * scale / (2 * frameWidth) * 100;
      var offsetY = (height - vertical[0] - vertical[1]) * scale / 2 * 100;
      image.style.transform = 'translate(' + offsetX.toFixed(2) + '%,' + offsetY.toFixed(2)
        + '%) scale(' + (scale / fit).toFixed(4) + ')';
    }

    images.forEach(function (image) {
      if (image.complete) align(image);
      else image.addEventListener('load', function () { align(image); }, {once:true});
    });
  }
  function start() {
    document.querySelectorAll('[data-ks-product-gallery]').forEach(enhanceGallery);
    alignAnalogPhotos();
    document.querySelectorAll('[data-ks-spec-search]').forEach(function (input) {
      var panel = input.closest('#tabs-2, .product-tabs__content');
      if (panel) enhanceSpecs(panel);
    });
    if (window.jQuery && window.jQuery.fn.tabs) {
      var productTabs = window.jQuery('.ks-pdp-tabs');
      var labelTabs = function () {
        this.querySelectorAll('[role="tab"] > a.ui-tabs-anchor[role="presentation"]').forEach(function (anchor) {
          var tab = anchor.parentElement;
          if (tab.getAttribute('aria-labelledby') !== anchor.id || !anchor.id) return;
          // The tab itself owns keyboard focus. Keep the inner anchor for
          // native pointer handling, with its text labelling the parent tab.
          anchor.setAttribute('aria-hidden', 'true');
          anchor.removeAttribute('role');
        });
      };
      productTabs.on('tabscreate.ksPdp tabsactivate.ksPdp', labelTabs).each(labelTabs);
    }
    if (window.location.hash === '#tabs-2') {
      var specsTarget = document.querySelector('#tabs-1 #tabs-2');
      if (specsTarget) requestAnimationFrame(function () { specsTarget.scrollIntoView({block:'start'}); });
    }
  }
  document.addEventListener('click',function (event) {
    var link=event.target.closest('[data-ks-open-tab]');
    if (link && openTab(link)) event.preventDefault();
  });
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',start,{once:true});
  else start();
}());

;
;/* e6d4553c14782b9ff513.js */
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

;
;/* c6c4c897e5bde8895e7b.js */
(function () {
    'use strict';

    var mouseAvailable = window.matchMedia('(any-hover: hover) and (any-pointer: fine)');
    var dotCount = 5;
  var cardSelector = 'main a.product-image, .additional-goods--watched .product-item__img-box > a, #tabs-ks-analogs .ks-pdp-analog-photo';
  var enhanced = new WeakSet(), sharedGalleries = new Map(), sharedPhotos = new Map();
  var warmQueue = [], warming = 0, tasks = new WeakMap();
  function drain() {
    while (warming < 3 && warmQueue.length) {
      warming++;
      Promise.resolve().then(warmQueue.shift()).catch(function () {}).finally(function () { warming--; drain(); });
    }
  }
  var observer = typeof IntersectionObserver === 'function' ? new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        observer.unobserve(entry.target);
        var task = tasks.get(entry.target);
        if (task) { warmQueue.push(task); drain(); }
      }
    });
  }, {rootMargin:'850px 0px'}) : null;
  // Resolve missing gallery metadata only when a listing card is actually visible.
  // Complete embedded galleries need no background network work at all.
  var metadataObserver = typeof IntersectionObserver === 'function' ? new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      metadataObserver.unobserve(entry.target);
      var task = tasks.get(entry.target);
      if (task) { warmQueue.push(task); drain(); }
    });
  }, {rootMargin:'0px'}) : null;

    function safePhoto(url, itemId) {
    if (typeof url !== 'string') return '';
    if (/^(?:https:\/\/klimat5ervis\.ru|\/klimat5ervis)?\/assets\/catalog-images-20261117\/[a-f0-9]{64}\.webp$/i.test(url)) return url;
    var curated = /^(?:https:\/\/klimat5ervis\.ru|\/klimat5ervis)?\/assets\/product-cards-20261117\/images\/(\d+)\/[\w-]+\.(?:avif|webp|jpe?g|png)$/i.exec(url);
    return curated && curated[1] === itemId ? url : safeNativePhoto(url, itemId, false);
  }

  function photoKey(url) {
    return typeof url === 'string' ? url.replace(/\/small_([^/]+)$/, '/$1').replace(/\.(?:avif|webp|jpe?g|png)$/i, '') : '';
  }

  // The finalized product gallery is authoritative for the cover and all additional photos.
  function safeNativePhoto(url, itemId, fullOnly) {
    if (typeof url !== 'string') return '';
    var m = /^(?:https:\/\/klimat5ervis\.ru|\/klimat5ervis)?\/upload\/shop_1\/(?:[\w-]+\/)*item_(\d+)\/([a-z0-9_-]+)\.(?:avif|webp|jpe?g|png)$/i.exec(url);
    if (!m || m[1] !== itemId || (fullOnly && /^small_/i.test(m[2]))) return '';
    var name = m[2].replace(/^small_/i, '');
    var explicit = /^(?:item_image(\d+)|item_(\d+)(?:_|$)|shop_property_file_(\d+)_)/i.exec(name);
    if (explicit && (explicit[1] || explicit[2] || explicit[3]) !== itemId) return '';
    return url;
  }

  function nativePairSource(url, full, itemId) {
    var source = safeNativePhoto(url, itemId, false);
    var target = safeNativePhoto(full, itemId, false);
    return source && target && photoKey(source) === photoKey(target) ? source : '';
  }

  function photosFromPage(html, itemId, catalogCover, coverFull) {
    var parsed = document.createElement('template');
    parsed.innerHTML = html;
    var wrapper = parsed.content.querySelector('[data-ks-product-gallery="' + itemId + '"]');
    // Never treat a missing or unverified gallery as a one-photo product.
    if (!wrapper) return window.klimatPreviewPhotos?.(parsed.content, itemId, catalogCover, dotCount) || null;
    var claimed = wrapper.getAttribute('data-ks-native-gallery-item');
    if (claimed && claimed !== itemId) return null;
    var gallery = wrapper.querySelector('.gallery') || wrapper;
    var galleryId = gallery.getAttribute('data-ks-native-gallery-item');
    if (galleryId && galleryId !== itemId) return null;
    var photos = gallery.querySelectorAll('[data-ks-gallery-slide][data-ks-slide-kind="photo"] img');
    if (!photos.length) return null;
    var thumbs = wrapper.querySelectorAll('.gallery-side img');
    var candidates = [], known = new Set(), unusable = 0;
    for (var i = 0; i < photos.length; i++) {
      var photo = photos[i];
      if (/черт[её]ж|\bdiagram\b/i.test(photo.getAttribute('alt') || '')) continue;
      var src = safePhoto(photo.getAttribute('src'), itemId);
      var full = safePhoto(photo.getAttribute('data-ks-photo-full'), itemId);
      // Some galleries use a thumbnail for both src and data-ks-photo-full.
      // A valid actual src is sufficient; do not reject selected-v1 for that.
      if (!src && full) src = full;
      if (!src) { unusable++; continue; }
      var key = photoKey(src);
      if (full && photoKey(full) !== key) full = '';
      var thumb = thumbs.length === photos.length && safePhoto(thumbs[i].getAttribute('src'), itemId);
      // Matching stems are reliable for native previews; paired curated hashes
      // are safe only inside the authoritative, equally sized gallery.
      if (thumb && photoKey(thumb) !== key && (safeNativePhoto(src,itemId,false) || safeNativePhoto(thumb,itemId,false))) thumb = '';
      var keys = [key, photoKey(full), photoKey(thumb)].filter(Boolean);
      if (keys.some(function(k){ return known.has(k); })) continue;
      keys.forEach(function(k){ known.add(k); });
      candidates.push({
        src:thumb || src, keys:keys,
        width:parseInt(photo.getAttribute('width') || '',10) || 0,
        height:parseInt(photo.getAttribute('height') || '',10) || 0
      });
    }
    if (!candidates.length) return null;
    if (candidates.length === 1 && unusable > 0) return null;
    var frames = [''];
    var first = candidates[0];
    var coverKeys = new Set([photoKey(catalogCover), photoKey(coverFull)].filter(Boolean));
    // Server-side verified maps provide the correct first paint. For unmapped
    // items, the existing PDP fallback request also corrects a stale cover.
    if (!first.keys.some(function(k){return coverKeys.has(k);})) {
      frames.coverSrc = first.src;
      frames.coverWidth = first.width;
      frames.coverHeight = first.height;
    }
    var seen = new Set(first.keys);
    for (var j = 1; j < candidates.length && frames.length < dotCount; j++) {
      var c = candidates[j];
      if (c.keys.some(function(k){return seen.has(k);})) continue;
      frames.push(c.src);
      c.keys.forEach(function(k){seen.add(k);});
    }
    return frames;
  }

    function catalogItemId(link, url, image) {
    if (url.origin !== window.location.origin || url.search || url.hash || !/^\/klimat5ervis\/category\/(?:[\w-]+\/){2,}$/.test(url.pathname)) return '';
    var ids = [];
    function add(value) { if (typeof value === 'string' && /^\d+$/.test(value)) ids.push(value); }
    var numeric = /\/(\d+)\/$/.exec(url.pathname);
    if (numeric) add(numeric[1]);
    ['data-ks-catalog-item-id', 'data-ks-native-gallery-item', 'data-ks-native-cover', 'data-ks-curated-cover', 'data-ks-analog-id'].forEach(function (attr) { add(link.getAttribute(attr)); });
    [image.getAttribute('src'), link.getAttribute('data-ks-native-cover-full')].forEach(function (source) {
      var own = /^(?:https:\/\/klimat5ervis\.ru|\/klimat5ervis)?\/upload\/shop_1\/(?:[\w-]+\/)*item_(\d+)\//.exec(source || '');
      if (own) add(own[1]);
    });
    add(image.getAttribute('data-ks-native-analog-item'));
    var curated = /^(?:https:\/\/klimat5ervis\.ru|\/klimat5ervis)?\/assets\/product-cards-20261117\/images\/(\d+)\//.exec(image.getAttribute('src') || '');
    if (curated) add(curated[1]);
    var card = link.closest('article.product, .additional-goods__card.product-item, .ks-pdp-analog-card');
    var cart = card && card.querySelector('a[href^="/klimat5ervis/category/cart/?add="]');
    if (cart) {
      var cartURL = new URL(cart.href);
      if (cartURL.origin === url.origin && cartURL.pathname === '/klimat5ervis/category/cart/') add(cartURL.searchParams.get('add'));
    }
    return ids.length && ids.every(function (value) { return value === ids[0]; }) ? ids[0] : '';
  }

  // A v8 preview is only a smaller representation of an already verified
  // HostCMS photo. Missing files must never disable the native frame.
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  const previewURL=/^(?:https:\/\/klimat5ervis\.ru|\/klimat5ervis)?\/assets\/ks-store-r8\/media\/ks8\/[a-z0-9_-]+\.webp$/i;
  let activeStop=null;
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&activeStop)activeStop()});
  window.addEventListener('pagehide',()=>{if(activeStop)activeStop()});
  function loadPhoto(src){
    if(!sharedPhotos.has(src)){
      const flight=new Promise(resolve=>{
        const img=new Image();
        img.onload=async()=>{
          if(img.decode)try{await img.decode()}catch{if(!img.naturalWidth){resolve(false);return}}
          resolve(true);
        };
        img.onerror=()=>resolve(false);
        img.src=src;
      });
      // Only in-flight decodes are shared. Successfully displayed photos use
      // the browser's HTTP/image cache and can be evicted during long visits.
      sharedPhotos.set(src,flight);
      flight.then(()=>sharedPhotos.delete(src));
    }
    return sharedPhotos.get(src);
  }

  function enhance(link){
    if(enhanced.has(link))return;
    const image=link.querySelector(':scope > img[src]');
    const card=link.closest('article.product, .additional-goods__card.product-item, .ks-pdp-analog-card')||link;
    const analog=link.matches('.ks-pdp-analog-photo');
    const watched=link.closest('.additional-goods--watched');
    const extra=analog||!!watched||window.location.pathname==='/klimat5ervis/';
    const placement=watched?link.closest('.product-item__img-box'):link;
    const productLink=analog?card.querySelector('a.ks-pdp-analog-name[href]'):link;
    if(!image||!placement||!productLink?.href)return;
    // Slick clones the markup of an active slide, but not its event listeners.
    if(link.hasAttribute('data-ks-hover-cover-src')){
      if(link.hasAttribute('data-ks-hover-cover-srcset'))image.setAttribute('srcset',link.getAttribute('data-ks-hover-cover-srcset'));
      else image.removeAttribute('srcset');
      image.setAttribute('src',link.getAttribute('data-ks-hover-cover-src'));
    }
    let url;
    try{url=new URL(productLink.href)}catch{return}
    const itemId=catalogItemId(link,url,image);
    if(!itemId)return;
    enhanced.add(link);
    link.setAttribute('data-ks-catalog-hover-ready','1');
    let coverSrc=image.getAttribute('src'),coverSrcset=image.getAttribute('srcset');
    link.setAttribute('data-ks-hover-cover-src',coverSrc);
    if(coverSrcset!==null)link.setAttribute('data-ks-hover-cover-srcset',coverSrcset);
    if(placement.nextElementSibling?.classList.contains('ks-catalog-photo-dots'))placement.nextElementSibling.remove();
    const nativeCover=link.getAttribute('data-ks-native-gallery')==='selected-v1'
      &&link.getAttribute('data-ks-native-gallery-item')===itemId
      &&nativePairSource(coverSrc,link.getAttribute('data-ks-native-cover-full'),itemId)
      ?link.getAttribute('data-ks-native-cover-full'):'';
    let galleryRequest,frames,previews=[];
    let requested=0,shown=0,clickSequence=0;
    let hover=null;
    const dots=document.createElement('div'),buttons=[];
    dots.className='ks-catalog-photo-dots'+(extra?' ks-extra-photo-dots':'');
    if(extra){dots.style.visibility='hidden';dots.setAttribute('aria-hidden','true')}
    dots.setAttribute('role','group');
    dots.setAttribute('aria-label','Фотографии товара');
    for(let i=0;i<dotCount;i++){
      const button=document.createElement('button');
      button.type='button';
      if(extra)button.disabled=true;
      button.setAttribute('aria-label','Фото '+(i+1));
      button.setAttribute('aria-pressed',String(i===0));
      dots.appendChild(button);
      buttons.push(button);
    }
    placement.after(dots);
    function applyFrames(available){
      frames=available;
      buttons.forEach((button,index)=>{
        button.disabled=index>=frames.length;
        button.style.display=button.disabled?'none':'';
      });
      dots.style.visibility=frames.length>1?'':'hidden';
      dots.setAttribute('aria-hidden',String(frames.length<2));
    }
    try{
      const supplied=JSON.parse(link.getAttribute('data-ks-hover-frames')||'null');
      if(link.getAttribute('data-ks-gallery-sync')==='verified-20261209'
        &&link.getAttribute('data-ks-gallery-cleanup')==='reviewed-v1'
        &&Array.isArray(supplied)&&supplied.length>=1&&supplied.length<=dotCount
        &&supplied[0]===''&&supplied.slice(1).every(src=>safePhoto(src,itemId))){
        applyFrames(supplied);
        const compact=JSON.parse(link.getAttribute('data-ks8-frames')||'null');
        if(Array.isArray(compact)&&compact.length===frames.length){
          previews=compact.map(src=>typeof src==='string'&&previewURL.test(src)?src:'');
        }
      }
    }catch{/* Old or incomplete metadata keeps the product-page fallback. */}

    function discardCoverPreview(){
      coverSrcset=null;
      image.removeAttribute('srcset');
      image.removeAttribute('data-srcset');
      link.removeAttribute('data-ks-hover-cover-srcset');
    }
    function restore(){
      if(coverSrcset!==null)image.setAttribute('srcset',coverSrcset);
      else image.removeAttribute('srcset');
      image.setAttribute('src',coverSrc);
      setActive(0);
    }
    function fallback(){
      if(shown===0){
        if(!coverSrcset)return;
        discardCoverPreview();
        image.setAttribute('src',coverSrc);
      }else if(image.getAttribute('src')===previews[shown]){
        previews[shown]='';
        image.setAttribute('src',frames[shown]);
      }else{
        requested=0;restore();
      }
    }
    image.addEventListener('error',fallback);
    if(image.complete&&!image.naturalWidth&&coverSrcset)fallback();
    function loadGallery(){
      if(frames)return Promise.resolve(frames);
      if(galleryRequest)return galleryRequest;
      const key=itemId+'|'+url.href+'|'+coverSrc+'|'+nativeCover;
      if(!sharedGalleries.has(key)){
        const request=fetch(url.href,{credentials:'omit',redirect:'error'})
          .then(response=>response.ok?response.text():null)
          .then(html=>html?photosFromPage(html,itemId,coverSrc,nativeCover):null)
          .catch(()=>null);
        sharedGalleries.set(key,request);
        request.then(result=>{if(!result)sharedGalleries.delete(key)});
      }
      galleryRequest=sharedGalleries.get(key).then(available=>{
        if(!available){galleryRequest=null;return null}
        if(available.coverSrc&&safePhoto(available.coverSrc,itemId)&&available.coverSrc!==coverSrc){
          coverSrc=available.coverSrc;
          discardCoverPreview();
          link.setAttribute('data-ks-hover-cover-src',coverSrc);
          if(shown===0){
            image.setAttribute('src',coverSrc);
            if(image.hasAttribute('data-src'))image.setAttribute('data-src',coverSrc);
            if(available.coverWidth>0&&available.coverHeight>0){
              image.setAttribute('width',String(available.coverWidth));
              image.setAttribute('height',String(available.coverHeight));
            }
          }
        }
        applyFrames(available);
        return frames;
      }).catch(()=>{galleryRequest=null;return null});
      return galleryRequest;
    }

    function setActive(index){
      buttons[shown].setAttribute('aria-pressed','false');
      buttons[index].setAttribute('aria-pressed','true');
      shown=index;
    }
    function prepare(index){
      const session=hover;
      if(session?.staged[index])return session.staged[index];
      const frame={src:null};
      if(session)session.staged[index]=frame;
      frame.done=(async()=>{
        const preferred=previews[index];
        if(preferred){
          if(await loadPhoto(preferred))return preferred;
          previews[index]='';
          if(session&&session!==hover)return '';
        }
        // Never request a full image for a failed preview on a detached card.
        return link.isConnected&&await loadPhoto(frames[index])?frames[index]:'';
      })().then(src=>frame.src=src,()=>frame.src='');
      return frame;
    }
    function show(index){
      if(requested===index)return;
      requested=index;
      if(shown===index)return;
      if(index===0){restore();return}
      const token=++paintSequence;
      prepare(index).done.then(src=>{
        if(token!==paintSequence||requested!==index||!link.isConnected)return;
        if(!src){requested=shown;return}
        // While srcset is active, src is the fallback. Replace it first so
        // clearing srcset never fetches a full-size cover during a transition.
        image.setAttribute('src',src);
        image.removeAttribute('srcset');
        setActive(index);
        if(!reduced.matches&&image.animate)image.animate(
          [{translate:'5% 0',opacity:.83},{translate:'0 0',opacity:1}],
          {duration:125,easing:'ease-out'});
      });
    }
    let paintSequence=0;
    function stop(){
      if(hover){
        clearTimeout(hover.warm);
        clearTimeout(hover.timer);
        hover=null;
      }
      if(activeStop===stop)activeStop=null;
      clickSequence++;
      paintSequence++;
      show(0);
    }
    function schedule(session,delay){
      clearTimeout(session.timer);
      if(session.paused||reduced.matches||!mouseAvailable.matches)return;
      session.timer=setTimeout(()=>{
        if(session!==hover)return;
        session.timer=null;
        if(!link.isConnected||document.hidden){stop();return}
        if(!frames||frames.length<2)return;
        for(let off=1;off<frames.length;off++){
          const index=(session.index+off)%frames.length;
          // Respect the feed order while previous frames decode. All frames share one
          // waiting budget, so a stalled image cannot block the rest of the gallery.
          if(index && session.staged[index]?.src===null && performance.now()<session.readyBy){
            schedule(session,80);
            return;
          }
          if(index&&!session.staged[index]?.src)continue;
          session.index=index;
          show(index);
          schedule(session,570);
          return;
        }
      },delay);
    }
    function begin(x){
      if(activeStop&&activeStop!==stop)activeStop();
      activeStop=stop;
      const session=hover={x,index:shown,staged:[]};
      // A quick pass while scrolling never starts a batch of image requests.
      if(!reduced.matches)session.warm=setTimeout(async()=>{
        const available=await loadGallery();
        if(hover!==session||!available||!link.isConnected||available.length<2)return;
        session.readyBy=performance.now()+1200;
        for(let n=1;n<available.length;n++)prepare(n).done.then(src=>{
          // If every frame missed the deadline, wake up only after a successful load.
          if(src&&hover===session&&!session.timer)schedule(session,65);
        });
        if(!session.timer)schedule(session,65);
      },110);
      return session;
    }
    function choose(index){
      const seq=++clickSequence;
      loadGallery().then(available=>{
        if(!available||seq!==clickSequence||index>=available.length)return;
        if(hover)hover.index=index;
        show(index);
      });
    }
    function move(event){
      if(!mouseAvailable.matches||event.pointerType!=='mouse')return;
      if(dots.contains(event.target)){
        const session=hover||begin(event.clientX);
        session.paused=true;clearTimeout(session.timer);
        const index=buttons.indexOf(event.target);
        if(index>=0&&index!==session.index)choose(index);
        return;
      }
      const bounds=link.getBoundingClientRect();
      if(!bounds.width||event.clientX<bounds.left||event.clientX>bounds.right
        ||event.clientY<bounds.top||event.clientY>bounds.bottom){
        if(hover)stop();
        return;
      }
      const session=hover||begin(event.clientX);
      if(session.paused){session.paused=false;schedule(session,750)}
      if(event.type!=='pointermove'||Math.abs(event.clientX-session.x)<2)return;
      session.x=event.clientX;
      const seq=++clickSequence;
      loadGallery().then(available=>{
        if(!available||available.length<2||hover!==session||seq!==clickSequence)return;
        // Keep the short horizontal sweep of the existing HostCMS catalog.
        const sweep=Math.min(bounds.width,Math.max(40,available.length*16));
        const start=bounds.left+(bounds.width-sweep)/2;
        const index=Math.floor((session.x-start)/sweep*available.length);
        session.index=Math.max(0,Math.min(available.length-1,index));
        show(session.index);
        schedule(session,900);
      });
    }

    if(!frames&&metadataObserver&&!analog&&!watched){
      tasks.set(card,()=>{
        if(!card.isConnected||frames)return;
        const bounds=card.getBoundingClientRect();
        if(bounds.bottom<=0||bounds.top>=window.innerHeight){metadataObserver.observe(card);return}
        return loadGallery();
      });
      metadataObserver.observe(card);
    }else if(!frames&&observer&&(analog||watched)){
      tasks.set(card,()=>{if(card.isConnected&&!frames)return loadGallery()});
      observer.observe(card);
    }
    if(!frames)card.addEventListener('focusin',()=>{if(!frames)loadGallery()});
    if(analog&&!frames){
      const preload=()=>{if(link.isConnected&&!frames&&!galleryRequest){warmQueue.push(loadGallery);drain()}};
      if(window.requestIdleCallback)window.requestIdleCallback(preload,{timeout:1500});
      else setTimeout(preload,700);
    }
    dots.addEventListener('click',event=>{
      const index=buttons.indexOf(event.target);
      if(index<0)return;
      event.preventDefault();event.stopPropagation();
      if(hover){hover.paused=true;clearTimeout(hover.timer)}
      choose(index);
    });
    var swipeStart = null, swipeClickUntil = 0;
    card.addEventListener('pointerdown', function(event) {
      swipeClickUntil = 0; swipeStart = null;
      if (!event.isPrimary || (event.pointerType !== 'touch' && event.pointerType !== 'pen')) return;
      if (event.target.closest('button,input,select,textarea,.ks-catalog-photo-dots')) return;
      var r = link.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) return;
      if(hover)stop();
      swipeStart = {id:event.pointerId,x:event.clientX,y:event.clientY};
    }, true);
    card.addEventListener('pointercancel', function(event) { if (swipeStart && swipeStart.id === event.pointerId) swipeStart = null; }, true);
    card.addEventListener('pointerup', function(event) {
      if (!swipeStart || swipeStart.id !== event.pointerId) return;
      var dx=event.clientX-swipeStart.x, dy=event.clientY-swipeStart.y; swipeStart=null;
      if (Math.abs(dx)<35 || Math.abs(dx)<1.25*Math.abs(dy)) return;
      swipeClickUntil=Date.now()+650; if(event.cancelable) event.preventDefault();
      var sequence=++clickSequence;
      loadGallery().then(function(available) {
        if (!available || sequence !== clickSequence || available.length<2) return;
        var index=buttons.findIndex(function(button){return button.getAttribute('aria-pressed')==='true';});
        if(index<0) index=0;
        show(Math.max(0,Math.min(available.length-1,index+(dx<0?1:-1))));
      });
    }, true);
    card.addEventListener('click',function(event){
      if (swipeClickUntil && Date.now()<swipeClickUntil && event.detail!==0 && !event.target.closest('.ks-catalog-photo-dots')) {
        swipeClickUntil=0;event.preventDefault();event.stopImmediatePropagation();
      }
    },true);

    card.addEventListener('pointerenter',move);
    card.addEventListener('pointermove',move,{passive:true});
    card.addEventListener('pointerleave',event=>{
      if(event.pointerType==='mouse')stop();
    });
  }

  function initialize(root){
    if(!root||typeof root.querySelectorAll!=='function')return;
    if(root.matches?.(cardSelector))enhance(root);
    root.querySelectorAll(cardSelector).forEach(enhance);
  }
  for(const name of ['ks:catalog:append','ks:catalog:replace']){
    document.addEventListener(name,event=>initialize(event.detail?.root));
  }
  initialize(document);
  if(typeof MutationObserver==='function'&&document.body){
    new MutationObserver(records=>{
      for(const record of records)for(const node of record.addedNodes)if(node.nodeType===1)initialize(node);
    }).observe(document.body,{childList:true,subtree:true});
  }
}());

;
;/* 6fe7df0b5aaeb446a135.js */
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

;
;/* d9cfe8782bc1fd604fc5.js */
(function ($) {
  'use strict';
  if (!$ || !$.fn.slick) return;

  $(function () {
    $('.additional-goods--watched .additional-goods__slider').each(function () {
      var $slider = $(this);
      if (!$slider.hasClass('slick-initialized')) return;
      var root = this;
      var prior = new WeakMap();
      function syncFocus() {
        root.querySelectorAll('.slick-slide').forEach(function (slide) {
          var hidden = slide.getAttribute('aria-hidden') === 'true';
          if (hidden && !slide.hasAttribute('inert')) slide.setAttribute('inert', '');
          if (!hidden && slide.hasAttribute('inert')) slide.removeAttribute('inert');
          slide.querySelectorAll('a[href],button,input,select,textarea,[tabindex]').forEach(function (el) {
            if (hidden && el.tabIndex >= 0) {
              if (!prior.has(el)) prior.set(el, el.getAttribute('tabindex'));
              el.setAttribute('tabindex', '-1');
            } else if (!hidden && prior.has(el)) {
              var value = prior.get(el); prior.delete(el);
              if (el.getAttribute('tabindex') === '-1') {
                if (value === null) el.removeAttribute('tabindex');
                else el.setAttribute('tabindex', value);
              }
            }
          });
        });
      }
      $slider.on('init.ksAudit reInit.ksAudit afterChange.ksAudit breakpoint.ksAudit setPosition.ksAudit', syncFocus);
      if (window.MutationObserver) new MutationObserver(syncFocus).observe(root, {subtree:true,childList:true,attributes:true,attributeFilter:['aria-hidden','tabindex']});
      syncFocus();
      if ($slider.closest('.ks-recently-viewed').length) {
        var mq = window.matchMedia('(max-width: 768px)');
        var settings = $.extend({}, $slider.slick('getSlick').originalSettings, {slidesToShow: 6, responsive: [
          {breakpoint: 1200, settings: {slidesToShow: 4}},
          {breakpoint: 993, settings: {slidesToShow: 3}}
        ]});
        var mobileMode = null;
        function switchLayout() {
          var mobile = mq.matches;
          if (mobileMode === mobile) return;
          mobileMode = mobile;
          if (mobile) {
            if ($slider.hasClass('slick-initialized')) {
              var slider = $slider.slick('getSlick');
              window.clearTimeout(slider.windowDelay);
              $slider.slick('unslick');
            }
            root.classList.add('ks-viewed-mobile-grid');
            root.querySelectorAll('.additional-goods__item').forEach(function(item) {
              item.removeAttribute('inert'); item.removeAttribute('aria-hidden');
              item.querySelectorAll('a[href],button,input,select,textarea').forEach(function(el) {
                if (prior.has(el)) { prior.delete(el); }
                if (el.getAttribute('tabindex') === '-1') el.removeAttribute('tabindex');
              });
            });
          } else {
            root.classList.remove('ks-viewed-mobile-grid');
            if ($slider.hasClass('slick-initialized')) $slider.slick('slickSetOption', settings, true);
            else $slider.slick(settings);
            syncFocus();
          }
        }
        switchLayout();
        if (mq.addEventListener) mq.addEventListener('change', switchLayout);
        else if (mq.addListener) mq.addListener(switchLayout);
        return;
      }
      $slider.slick('slickSetOption', {
        slidesToShow: 5,
        responsive: [
          { breakpoint: 1440, settings: { slidesToShow: 4 } },
          { breakpoint: 1291, settings: { slidesToShow: 3 } },
          { breakpoint: 993, settings: { slidesToShow: 2 } },
          { breakpoint: 769, settings: { slidesToShow: 2 } },
          { breakpoint: 360, settings: { slidesToShow: 1 } }
        ]
      }, true);
    });
  });
})(window.jQuery);

;
;/* e34a81b3994e65e0c8dc.js */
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

;
