(function(){
  function ready(){
    const grid=document.getElementById('ks-catalog-products');
    if(!grid||!grid.classList.contains('ks-picks-grid'))return;
    grid.querySelectorAll('.ks-pick').forEach(function(card){
      const link=card.querySelector('.product-image'),img=link.querySelector('img');
      if(!card.querySelector('.ks-catalog-favorite')&&window.jQuery&&typeof jQuery.addFavorite==='function'){
        const heart=document.createElement('button');heart.type='button';heart.className='ks-catalog-favorite';
        const added='product-card__wish-list-link--added';
        heart.classList.toggle(added,card.dataset.guideFavorite==='1');
        function syncWish(){const on=heart.classList.contains(added);heart.title=on?'Убрать из избранного':'Добавить в избранное';heart.setAttribute('aria-pressed',String(on));heart.setAttribute('aria-label',heart.title+': '+img.alt)}
        syncWish();new MutationObserver(syncWish).observe(heart,{attributes:true,attributeFilter:['class']});
        heart.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/></svg>';
        heart.addEventListener('click',function(){jQuery.addFavorite('/klimat5ervis/category/favorite/',Number(card.dataset.guideProduct),heart)});
        card.prepend(heart);
      }
      if(card.querySelector('.ks-catalog-photo-dots')||link.hasAttribute('data-ks-catalog-hover-ready'))return;
      const photos=JSON.parse(link.dataset.ks8Frames||'[]');if(photos.length<2)return;
      const dots=document.createElement('div');dots.className='ks-catalog-photo-dots';dots.setAttribute('role','group');dots.setAttribute('aria-label','Фотографии '+img.alt);
      function show(i){if(!photos[i])return;img.src=photos[i];Array.from(dots.children).forEach(function(b,j){b.setAttribute('aria-pressed',String(j===i))})}
      photos.forEach(function(src,i){const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Фото '+(i+1));b.setAttribute('aria-pressed',String(!i));b.addEventListener('click',function(){show(i)});dots.appendChild(b)});
      link.after(dots);link.addEventListener('pointermove',function(e){if(e.pointerType!=='mouse')return;const r=link.getBoundingClientRect();const i=Math.floor((e.clientX-r.left)*photos.length/r.width);if(dots.children[i]&&dots.children[i].getAttribute('aria-pressed')!=='true')show(i)});
      card.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse')show(0)});
      img.addEventListener('error',function(){if(img.getAttribute('src')!==photos[0])show(0)});
    });
  }
  if(document.readyState==='complete')ready();else window.addEventListener('load',ready,{once:true});
})();