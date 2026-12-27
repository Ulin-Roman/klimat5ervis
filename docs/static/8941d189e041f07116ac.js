/* 23–31 Dec 2026 in Moscow. No cart, order or advertising handlers. */
(function(){
  'use strict';
  const launch=()=>{
    const script=document.getElementById('ksg-season');
    if(!script)return;
    const until=Number(script.dataset.until);
    if(!Number.isFinite(until))return;
    const root=document.querySelector('[data-ks-home-install-slider]');
    const giftPage='/klimat5ervis/offers/8C31A854-9280-0314-E2FA-66993C6ACBA0/';
    const badgeSelector='.ks-catalog-sale-badge,.ks-home-sale-badge,.ks-pdp-analog-sale,.ks-watched-sale-badge';
    function makeChip(big){
      const chip=document.createElement(big?'a':'span');
      chip.className=big?'ksg-feature':'ksg-chip';
      if(big)chip.href=giftPage;
      chip.setAttribute('data-nosnippet','');
      chip.title='Бесплатный монтаж без доплат в Москве и области. Оформите заказ до 31 декабря 2026 года включительно. Установка возможна позже.';
      chip.textContent='МОНТАЖ 0 ₽';
      if(!big)chip.setAttribute('aria-label',chip.title);
      return chip;
    }
    function add(mark){
      if(!mark.isConnected||!mark.textContent.toLowerCase().includes('распродажа'))return;
      const feature=mark.closest('.mh-feature');
      if(feature){
        if(mark.textContent!=='РАСПРОДАЖА')mark.textContent='РАСПРОДАЖА';
        if(!feature.querySelector('.ksg-feature'))mark.after(makeChip(true));
        return;
      }
      const card=mark.closest('article.product,article.ks-pdp-analog-card,.additional-goods__card');
      if(!card||mark.querySelector('.ksg-chip'))return;
      const chip=makeChip(false);
      // Product tiles open their own detail page. The price panel there stays plain text.
      const photo=card.querySelector('a.product-image[href]');
      if(mark.matches('.ks-catalog-sale-badge,.ks-home-sale-badge')&&!mark.closest('a,button')&&
        photo&&photo.origin===location.origin&&photo.pathname.startsWith('/klimat5ervis/category/')&&
        !photo.search&&!photo.hash&&!photo.pathname.match(/^\/klimat5ervis\/category\/(cart|favorite|compare)\//)){
        const link=document.createElement('a');
        link.className=mark.className+' ksg-open-model';
        link.href=photo.href;
        link.textContent=mark.textContent;
        link.title=chip.title;
        const name=photo.querySelector('img')?.alt||photo.getAttribute('aria-label')||'';
        link.setAttribute('aria-label','Распродажа. Монтаж 0 ₽. Открыть карточку'+(name?' — '+name:''));
        link.append(chip);
        mark.replaceWith(link);
      }else mark.append(chip);
      card.classList.add('ksg-sale');
    }
    function scan(part){
      if(part.matches?.(badgeSelector))add(part);
      part.querySelectorAll(badgeSelector).forEach(add);
    }
    let finishSlider;
    function expire(){
      if(Date.now()<until)return false;
      finishSlider?.();
      document.documentElement.classList.add('ksg-over');
      const terms=document.getElementById('ksg-terms');
      const pick=document.querySelector('.kss-install~.ks-picks .ks-picks-title');
      if(pick)pick.textContent='Настенные сплит-системы';
      const termsFaq=document.querySelector('.kss-install #ks-topic-2');
      if(termsFaq)termsFaq.hidden=true;
      if(terms)terms.textContent='Приём заказов по акции завершён 31 декабря 2026 года. По заказам, оформленным в срок, монтаж можно провести позже.';
      document.querySelectorAll('.ksg-install,.ksg-chip,.ksg-feature,.ks-mount-note[data-nosnippet]').forEach(n=>n.remove());
      document.querySelectorAll('a.ksg-open-model').forEach(n=>{n.removeAttribute('aria-label');n.removeAttribute('title')});
      return true;
    }
    function slider(){
      if(!root?.querySelector('.ksg-banner'))return;
      const slides=[...root.querySelectorAll('[data-ks-install-slide]')];
      const dots=[...root.querySelectorAll('[data-ks-install-dot]')];
      if(slides.length!==2||dots.length!==2)return;
      const feature=root.querySelector('.ks-hero-ballu-slide .mh-feature-info');
      const product=feature?.querySelector('.mh-feature-name[href]');
      if(product&&!feature.querySelector('.ks-home-hero-meta')){
        const source=[...document.querySelectorAll('main.mh .product > a.product-image[href]')].find(a=>a.origin===product.origin&&a.pathname===product.pathname)?.closest('.product')?.querySelector(':scope > .ks-catalog-meta');
        if(source){
          const meta=source.cloneNode(true);
          meta.classList.add('ks-home-hero-meta');
          const sku=meta.querySelector('button[data-ks-copy-sku]');
          if(sku){sku.removeAttribute('data-ks-copy-state');sku.prepend(document.createTextNode('Артикул: '));}
          feature.append(meta);
        }
      }
      const interval=3000;
      let at=0,timer=0;
      const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
      function show(i){
        at=i;
        slides.forEach((s,j)=>{
          s.classList.toggle('is-active',j===i);
          s.toggleAttribute('inert',j!==i);
          s.setAttribute('aria-hidden',String(j!==i));
          dots[j].setAttribute('aria-pressed',String(j===i));
        });
      }
      finishSlider=()=>{
        clearTimeout(timer);
        show(0);
        for(const control of dots)control.hidden=true;
      };
      function tick(){
        clearTimeout(timer);
        if(Date.now()>=until){finishSlider();return;}
        if(!reduced.matches&&!document.hidden){
          timer=window.setTimeout(()=>{show(Date.now()>=until?0:1-at);tick();},interval);
        }
      }
      dots.forEach((dot,i)=>dot.addEventListener('click',()=>{show(i);tick();}));
      document.addEventListener('visibilitychange',tick);
      reduced.addEventListener?.('change',tick);
      root.classList.add('is-ready');show(0);tick();
    }
    slider();
    if(expire())return;
    scan(document);
    const watch=new MutationObserver(changes=>{
      if(Date.now()>=until)return;
      for(const change of changes){
        for(const n of change.addedNodes)if(n.nodeType===1&&!n.matches('.ksg-chip,.ksg-feature'))scan(n);
        if(change.target.nodeType===1&&change.target.matches(badgeSelector))add(change.target);
      }
    });
    watch.observe(document.body,{subtree:true,childList:true});
    const close=()=>{if(expire())watch.disconnect();};
    window.setTimeout(close,Math.min(until-Date.now()+200,2147483640));
    window.addEventListener('pageshow',close);
    document.addEventListener('visibilitychange',close);
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',launch,{once:true});
  else launch();
}());

