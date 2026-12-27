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