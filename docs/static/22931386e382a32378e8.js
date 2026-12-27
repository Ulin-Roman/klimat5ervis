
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
      addGroup('Подборка товаров',products.slice(0,3).map(p=>[p.url,p.title,[p.brand,p.sku?'Арт. '+p.sku:'',p.price>0?new Intl.NumberFormat('ru-RU',{maximumFractionDigits:0}).format(p.price)+' ₽':'Цена по запросу'].filter(Boolean).join(' · '),p.thumb]));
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
      addGroup('Товары',products.map(p=>[p.url,p.title,[p.brand,p.sku?'Арт. '+p.sku:'',p.price>0?new Intl.NumberFormat('ru-RU',{maximumFractionDigits:0}).format(p.price)+' ₽':'Цена по запросу'].filter(Boolean).join(' · '),p.thumb]));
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
