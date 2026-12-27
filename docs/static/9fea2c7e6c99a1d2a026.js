/* Обложки видео покупателя. Читаем только изображения, плеер создаёт галерея по клику. */
(() => {
  'use strict';
  const posters = {"vplvh4mfx5umypmurxgy":"https://avatars.mds.yandex.net/get-vh/19680489/2a0000019ef888fef17c08fd0d18f4916548/1920x1080.webp","vplv5ief2n5jofmu4nci":"https://avatars.mds.yandex.net/get-vh/16162088/2a0000019d42c3d7c0940e8e0d825081ecff/1920x1080.webp","vplv5su7qcpbpyvu77xk":"https://avatars.mds.yandex.net/get-vh/20320691/2a0000019e2720680a305fd63cc5eb8ca468/1920x1080.webp","vplvw4xhf5ow3yi5z6hg":"https://avatars.mds.yandex.net/get-vh/14711823/2a0000019cae4c46720635f2bf88f8575776/1920x1080.webp","vplvpuwlub7eiija7lch":"https://avatars.mds.yandex.net/get-vh/18193029/2a0000019e2990961bfa193b1d6067aa5dbf/1920x1080.webp","vplv5tuibkhqub24m2ku":"https://avatars.mds.yandex.net/get-cloud-video/12549733/vpltw6po5hnq6fwfl3hu/1920x1080.webp","vplvumr6m7qcxajabe2x":"https://avatars.mds.yandex.net/get-vh/18193029/2a000001a039fd6ea68da183c2472bf6fa6e/1920x1080.webp","vplv3tygvumm7gfksws5":"https://avatars.mds.yandex.net/get-vh/20032009/2a000001a25c965cb23ba3837769da110911/1920x1080.webp","vplv7jx4zlerj37rcpgp":"https://avatars.mds.yandex.net/get-vh/13590591/2a0000019d0b5c4c90d8e424972908dada4a/1920x1080.webp","vplveld3xnb4eoomp6ek":"https://avatars.mds.yandex.net/get-vh/15688477/2a0000019d2ac5937983767f7c7e0f455570/1920x1080.webp","vplvv53dqn6czlkvnt3a":"https://avatars.mds.yandex.net/get-cloud-video/12549733/vplt274vzjqgueoqarkf/1920x1080.webp","vplvduizfnjlcztxcvdj":"https://avatars.mds.yandex.net/get-cloud-video/12289045/vplt54ztdk77lbdi4hfd/1920x1080.webp","vplvn2graitsgtpgtovs":"https://avatars.mds.yandex.net/get-vh/20320691/2a0000019dce6f21efb93ae4fb3b06ef7f7a/1920x1080.webp","vplvitnmy6wqbtbeutwz":"https://avatars.mds.yandex.net/get-vh/15630674/2a0000019ead5d913dc88bf2222db645b954/1920x1080.webp","vplv5xofev2etvcm5tkm":"https://avatars.mds.yandex.net/get-vh/15327179/2a0000019c1411dd931c5c9d41d137fd17c9/1920x1080.webp","vplvvqspjxe66xpmainh":"https://avatars.mds.yandex.net/get-vh/20200426/2a0000019dce6f390ea58785df24ee23b329/1920x1080.webp","vplvyq6kr5j5i4askv3x":"https://avatars.mds.yandex.net/get-cloud-video/12161037/vpltvm3v5lxlvpu3dvtz/1920x1080.webp","vplv26vwurmcgx3nbyqa":"https://avatars.mds.yandex.net/get-vh/20301495/2a000001a20f9ce0425186dc5145f3a05157/1920x1080.webp","vplv4wrq4p3zfxdto564":"https://avatars.mds.yandex.net/get-cloud-video/12364935/vplt6lfvlqu5tbx4kbgv/1920x1080.webp","vplvh3ktqygdcro4yncb":"https://avatars.mds.yandex.net/get-cloud-video/12289369/vpltnkmylryelp4nczr6/1920x1080.webp","vplvmvqliw62hqdl4ew5":"https://avatars.mds.yandex.net/get-vh/18144329/2a0000019d2ad090af91dd0c1ae96896eb49/1920x1080.webp","vplvv73muau3t5kxxcyu":"https://avatars.mds.yandex.net/get-vh/18150112/2a0000019db23cf480219d8b1da0b11ff5f6/1920x1080.webp","vplvdpmpxplo3tlx2e4i":"https://avatars.mds.yandex.net/get-vh/18144329/2a0000019cd8f9ed13c04298b38a0b3f9af9/1920x1080.webp","vplvycf36pgtwlfbntaq":"https://avatars.mds.yandex.net/get-vh/14884604/2a0000019b6460f3c851c4278fee838680ae/1920x1080.webp","vplvlpor3zaqk7beix2g":"https://avatars.mds.yandex.net/get-vh/16401190/2a0000019e2a308114f35316a164c7045828/1920x1080.webp","vplvobvbp7q3xgrlrhoa":"https://avatars.mds.yandex.net/get-vh/19089249/2a0000019fe0a66ddd83a89e4f265b0a3730/1920x1080.webp","vplvwpnmek5apgjuclxd":"https://avatars.mds.yandex.net/get-cloud-video/12554518/vplt5wsasxjibmdgtiob/1920x1080.webp","vplvbujo77amoepq4eki":"https://avatars.mds.yandex.net/get-vh/20438980/2a0000019ec6297b102665b9a1569daa9003/1920x1080.webp","vplv5psgcvb35kgdr5jd":"https://avatars.mds.yandex.net/get-vh/19089249/2a0000019e271e12029b54a6e4126f620b01/1920x1080.webp","vplvbkm2dimyvoe35soy":"https://avatars.mds.yandex.net/get-cloud-video/12364935/vpltjqdqguju4mmj5mhf/1920x1080.webp","vplvg4gfq4wllplxw5h3":"https://avatars.mds.yandex.net/get-vh/20447630/2a0000019e2a305911379d52bd05ca5a938f/1920x1080.webp","vplvb4gdxftp36i6prqk":"https://avatars.mds.yandex.net/get-vh/19788229/2a0000019e73480c5d6d92d60d5b9cc02a0c/1920x1080.webp","vplvzq4d3khkow3dmhq4":"https://avatars.mds.yandex.net/get-vh/20344828/2a0000019f7038e5cbb36b014c7d0b9c97a8/1920x1080.webp","vplvu4dbinvm4sfgrlf6":"https://avatars.mds.yandex.net/get-vh/17669733/2a0000019d68a4cf2bf0d5cdea4f82b894a1/1920x1080.webp","vplvls2dczyoc3vyqbw5":"https://avatars.mds.yandex.net/get-vh/16020331/2a0000019aef86503b6ad254b9f260ab7b17/1920x1080.webp","vplvhjv75z3xpiucd7ok":"https://avatars.mds.yandex.net/get-vh/16049274/2a0000019d86499557dcd4227fe1fd571804/1920x1080.webp","vplvacymtimikv2nnrpr":"https://avatars.mds.yandex.net/get-cloud-video/12549733/vpltq7qm75zsjxl5kxvh/1920x1080.webp","vplv5wvohw2amvh5fnch":"https://avatars.mds.yandex.net/get-vh/14919272/2a0000019c372578eeecbc622996839a82fa/1920x1080.webp"};
  const ballu = 'vplvh4mfx5umypmurxgy';
  const selector = 'a.ks-review-media-tile--video,a[data-er-video-link]';
  const css = document.createElement('style');
  css.textContent = `
#tabs-ks-reviews a.ks-film-preview, .ks-review-media-strip a.ks-film-preview {
  position:relative!important; isolation:isolate; display:inline-grid!important;
  place-items:center!important; box-sizing:border-box; overflow:hidden!important;
  padding:0!important; gap:0!important; border:0!important; background:#e5edf5!important;
  border-radius:8px; cursor:pointer; vertical-align:top; text-decoration:none;
}
#tabs-ks-reviews a.ks-film-preview>img,.ks-review-media-strip a.ks-film-preview>img {
  position:absolute!important; inset:0!important; width:100%!important; height:100%!important;
  max-width:none!important; max-height:none!important; object-fit:cover!important; z-index:0;
  object-position:var(--ks-pos,50% 40%)!important; border-radius:inherit; transition:transform .22s ease;
}
a.ks-film-preview::after {
  content:""; position:absolute; inset:0; z-index:1; pointer-events:none; background:rgba(15,26,38,.14);
}
#tabs-ks-reviews .ks-film-preview .ks-film-button, .ks-review-media-strip .ks-film-preview .ks-film-button {
  position:absolute!important; left:50%!important; top:50%!important; transform:translate(-50%,-50%);
  display:grid!important; place-items:center; box-sizing:border-box; width:36px; height:36px;
  padding:0; border-radius:50%; background:rgba(13,23,37,.67); color:#fff; z-index:2;
  box-shadow:0 2px 6px rgba(0,0,0,.2),inset 0 0 0 1px rgba(255,255,255,.52);
  -webkit-backdrop-filter:blur(4px); backdrop-filter:blur(4px);
  transition:background .18s ease,box-shadow .18s ease; pointer-events:none;
}
.ks-film-button svg { width:18px; height:18px; color:#fff; fill:currentColor; margin-left:2px }
#tabs-ks-reviews a.ks-film-preview:is(:focus-visible,:hover) .ks-film-button { background:rgba(16,111,244,.95); box-shadow:0 2px 8px #11213555 }
#tabs-ks-reviews a.ks-film-preview:focus-visible {outline:3px solid #096bfe;outline-offset:-3px}
.ks-review-gallery-dialog .ks-review-gallery-thumb:has(.ks-review-gallery-thumb-play) {position:relative;overflow:hidden}
.ks-review-gallery-dialog .ks-review-gallery-thumb .ks-review-gallery-thumb-play {
  position:absolute; inset:50% auto auto 50%; transform:translate(-50%,-50%); display:grid;
  place-items:center; height:26px; width:26px; box-sizing:border-box; padding:0 0 0 2px;
  border-radius:50%; background:rgba(13,23,37,.7); color:#fff; font:12px/1 sans-serif;
  box-shadow:inset 0 0 0 1px #ffffff94; pointer-events:none;
}
.ks-review-gallery-dialog .ks-review-gallery-thumb img[src*="2a0000019ef888fef17c08fd0d18f4916548"]{object-position:center top}
@media (hover:hover) and (prefers-reduced-motion:no-preference) {
  #tabs-ks-reviews a.ks-film-preview:hover>img {transform:scale(1.055)}
}
@media (max-width:575px) {
  #tabs-ks-reviews .ks-film-preview .ks-film-button {width:31px;height:31px}
}
/* Неподвижный кадр из ролика BSOI-08HN8. Кнопка в свободном углу. */
#tabs-ks-reviews a.ks-film-preview.ks-bsoi-frame::after,
.ks-review-media-strip a.ks-film-preview.ks-bsoi-frame::after {
  background:linear-gradient(145deg,transparent 58%,rgba(16,26,38,.16));
}
#tabs-ks-reviews a.ks-film-preview.ks-bsoi-frame .ks-film-button,
.ks-review-media-strip a.ks-film-preview.ks-bsoi-frame .ks-film-button {
  left:auto!important;top:auto!important;right:7px;bottom:7px;transform:none;
  width:29px;height:29px;background:#fff;color:#152637;
  -webkit-backdrop-filter:none;backdrop-filter:none;
  box-shadow:0 1px 5px #0e233638,0 0 0 1px #0e233610;
}
.ks-bsoi-frame .ks-film-button svg {width:15px;height:15px;color:inherit;margin-left:2px}
#tabs-ks-reviews a.ks-bsoi-frame:is(:hover,:focus-visible) .ks-film-button,
.ks-review-media-strip a.ks-bsoi-frame:is(:hover,:focus-visible) .ks-film-button {
  color:#fff;background:#096bfe;
}
#tabs-ks-reviews a.ks-bsoi-frame:is(:hover,:focus-visible)>img {transform:none}
.ks-review-gallery-dialog .ks-review-gallery-thumb:has(img[src*="ballu-bsoi-08hn8-review-b63a73a52309.jpg"]) .ks-review-gallery-thumb-play {
  inset:auto 4px 4px auto;transform:none;background:white;color:#152637;
  box-shadow:0 1px 4px #0e233639;width:22px;height:22px;font-size:10px;
}
@media (max-width:575px){
  #tabs-ks-reviews a.ks-film-preview.ks-bsoi-frame .ks-film-button {width:25px;height:25px;right:5px;bottom:5px}
}
`;
  function init(root) {
    if (!root || !root.querySelector(selector)) return;
    if (!css.isConnected) document.head.append(css);
    const panel = root.closest('#tabs-ks-reviews') || root;
    const matches = new Map();
    panel.querySelectorAll('a[data-ks-media-type="image"]').forEach(a => {
      const key = a.dataset.ksMediaKey, src = a.querySelector('img')?.src;
      if (key && src && !matches.has(key)) matches.set(key,src);
    });
    const main = document.querySelector('[data-ks-product-card] link[itemprop=image]')?.href
      || document.querySelector('[data-ks-product-card] meta[itemprop=image]')?.content
      || document.querySelector('[data-ks-gallery-slide][data-ks-slide-kind=photo] img, [data-ks-gallery-thumb="0"] img')?.src;
    root.querySelectorAll(selector).forEach(a => {
      if (a.classList.contains('ks-film-preview')) return;
      const key = a.dataset.ksMediaKey || a.closest('[data-review-sort-id]')?.dataset.reviewSortId;
      const id = a.href.match(/^https:\/\/runtime\.strm\.yandex\.ru\/player\/video\/([A-Za-z0-9_-]+)(?:$|[?#])/)?.[1];
      const attached = a.closest('article')?.querySelector('a[data-er-image] img')?.src;
      const still=id===ballu?'/klimat5ervis/static/b63a73a52309461607e1.jpg':'';
      const urls = [...new Set([still,posters[id],a.querySelector('img')?.src,matches.get(key),attached,main].filter(u=>u && /^(?:https:\/\/|\/[^/])/.test(u)))];
      if (!urls.length) return;
      const cover = document.createElement('img');
      cover.alt=''; cover.width=96; cover.height=86; cover.decoding='async'; cover.loading='lazy'; cover.fetchPriority='low'; cover.referrerPolicy='no-referrer';
      const next = () => {
        if (!urls.length) {cover.remove();return}
        const url = urls.shift();
        a.classList.toggle('ks-bsoi-frame',!!still && url===still);
        a.style.setProperty('--ks-pos',url===still?'50% 50%':url===posters[ballu]?'50% 0%':'50% 40%');
        cover.src=url;
      };
      cover.addEventListener('error',next);
      const icon = document.createElement('span');
      icon.className='ks-film-button'; icon.setAttribute('aria-hidden','true');
      icon.innerHTML='<svg viewBox="0 0 24 24" fill="currentColor" focusable="false"><path d="M6 4.8a1.5 1.5 0 0 1 2.26-1.3l12 7.2a1.5 1.5 0 0 1 0 2.6l-12 7.2A1.5 1.5 0 0 1 6 19.2Z"/></svg>';
      if (!a.hasAttribute('aria-label')) a.setAttribute('aria-label','Воспроизвести видео из отзыва');
      a.classList.add('ks-film-preview'); a.replaceChildren(cover,icon); next();
    });
  }
  const start = () => {
    const panel = document.getElementById('tabs-ks-reviews'); if (!panel) return;
    init(panel);
    new MutationObserver(list=>{
      if (list.some(m=>Array.from(m.addedNodes).some(n=>n.nodeType===1 && (n.matches(selector)||n.querySelector(selector))))) init(panel);
    }).observe(panel,{childList:true,subtree:true});
  };
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',start,{once:true}); else start();
  document.addEventListener('ks-review-scope-mounted',e=>init(e.detail?.panel));
})();