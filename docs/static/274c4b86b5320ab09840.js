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