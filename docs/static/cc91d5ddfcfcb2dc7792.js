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
