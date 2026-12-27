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