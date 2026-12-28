(() => {
  'use strict';
  const gallery = document.querySelector('.ac-main .gallery');
  if (!gallery) return;
  const stage = gallery.querySelector('.ac-stage');
  const cover = stage.querySelector('img');
  const local = cover.src;
  const sources = JSON.parse(gallery.dataset.images || '[]')
    .filter(url => typeof url === 'string' && /^https:\/\/cdn2\.mircli\.ru\/_next\/img\/media\/\d+\/[^/?]+(?:\?|$)/.test(url)
      && !/media[-_]?library|certif|sertif|dealer|diler|mircli|promo|banner/i.test(url.split('/').pop()));
  const strip = document.createElement('div');
  strip.className = 'ac-strip';
  strip.setAttribute('role', 'group');
  strip.setAttribute('aria-label', 'Фотографии товара');
  function choose(index) {
    cover.src = index ? sources[index] : local;
    stage.href = sources[index] || local;
    Array.from(strip.children).forEach((btn, n) => btn.setAttribute('aria-pressed', String(n === index)));
  }
  cover.addEventListener('error', () => { if (cover.src !== local) choose(0); });
  if (sources.length > 1) {
    sources.forEach((url, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('aria-label', 'Фото ' + (index + 1) + ' из ' + sources.length);
      button.addEventListener('click', () => choose(index));
      const image = document.createElement('img');
      image.alt = '';
      image.decoding = 'async';
      image.loading = 'lazy';
      image.addEventListener('error', () => {
        button.hidden = true;
        if (strip.querySelectorAll('button:not([hidden])').length < 2) strip.hidden = true;
      });
      image.src = index ? url.replace('w=520&h=520', 'w=112&h=92').replace('&dpr=2', '') : local;
      button.append(image);
      strip.append(button);
    });
    gallery.append(strip);
  }
  choose(0);
  stage.addEventListener('click', event => {
    event.preventDefault();
    const dialog = document.createElement('dialog');
    dialog.className = 'ac-zoom';
    dialog.setAttribute('aria-label', cover.alt);
    const photo = document.createElement('img');
    photo.alt = cover.alt;
    photo.addEventListener('error', () => { if (photo.src !== local) photo.src = local; });
    photo.src = stage.href;
    const close = document.createElement('button');
    close.type = 'button';
    close.setAttribute('aria-label', 'Закрыть фото');
    close.textContent = '×';
    dialog.append(photo,close);
    dialog.addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => dialog.remove(), {once:true});
    document.body.append(dialog);
    dialog.showModal();
  });
})();
