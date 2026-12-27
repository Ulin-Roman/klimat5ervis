/* Content stays server-rendered. Title lookup is local to this tab, including matching and ordering. */
(function(){
'use strict';
const page=document.getElementById('ks-journal');
if(!page)return;
const box=page.querySelector('.kj-search'),topics=page.querySelector('.kj-topics');
const input=box.querySelector('input'),clear=box.querySelector('.kr-reset'),results=box.querySelector('#kj-results');
const notice=results.querySelector('.kr-status'),list=results.querySelector('ol'),next=results.querySelector('.kr-more');
let load=null,found=[],shown=0,edition=0,timer=0;
const max=8;
function closeTopics(e){
if(topics.open&&!topics.contains(e.target))topics.open=false;
}
document.addEventListener('click',closeTopics);
document.addEventListener('focusin',closeTopics);
page.addEventListener('keydown',e=>{
if(e.key==='Escape'&&topics.open&&!e.isComposing){topics.open=false;topics.querySelector('summary').focus();e.preventDefault();}
});
if(!window.fetch)return;
box.hidden=false;
const clean=s=>s.toLowerCase().replace(/ё/g,'е').replace(/²/g,'2')
.replace(/wi[\s-]*fi|вай[\s-]*фай/g,'wifi').replace(/cadr|кадр/g,'cadr')
.replace(/мульти[\s-]*сплит/g,'мульти сплит').replace(/сплит[\s-]*систем/g,'сплит систем')
.replace(/(\d+)\s*(м2|кв[.]?\s*м|метр[а-я]*|квадрат[а-я]*)(?=[^а-я0-9]|$)/g,'$1 м2 ')
.replace(/[^a-zа-я0-9]+/g,' ').trim();
const stems=t=>t.length<=4?t:t.replace(/(?:иями|ами|ями|ому|ему|ого|его|ими|ыми|ая|яя|ой|ый|ое|ие|ий|ых|их|ам|ом|ям|ах|ях|ов|ев|ет|ут|ют|ят|ит|ую|юю|ть|а|я|е|ы|и|о|у|ю|ь)$/,'');
const families=[
['установ','монтаж','поставить'],['цен','стоимост','стоит','расценк'],
['мощност','подбор мощности'],['чист','почист','очистить'],['ночь','ночью','ночной','ночная'],['кондер','кондиц','кондей'],
['бризер','проветривател'],['поломк','неисправност'],['охлажден','охладить'],['потек','капает','течет'],
['температур','градус'],['пульт','ду'],['увлажнит','увлажнен'],['трещит','шумит','шум'],
['cadr','кадр'],['включ','запуст'],['квт','киловатт'],['выбрать','подобр','выбор'],
['замерз','мерзн','холодно'],['электрич','электроэнерг'],['управлен','управлят']
];
const exclude=new Set('на по как из для где со во ли что чем это или мне при чтобы какую какой какие если до от за под можно м м2 кв к в с у о и'.split(' '));
const extraTerms=new Map([
['ustanovka-kondiczionera','монтаж кондиционера стоимость монтажа цена установки кондиционера сколько стоит установка кондиционера монтаж в москве рассчитать монтаж расценки прайс монтаж трасса установка сплит системы'],
['gid-moshchnost-kondicionera-po-ploshchadi','подбор кондиционера по площади расчет мощности кондиционера метры'],
['gid-kak-chasto-obsluzhivat-konditsioner','уход за кондиционером чистка обслуживание кондиционера'],
['gid-temperatura-kondicionera-nochyu','кондиционер ночью комфортная температура для сна ночной режим замерзнуть выставить спать не замерзнуть ночью сколько градусов ночью sleep'],
['gid-pri-obogreve-ot-konditsionera-veet-holodom','дует холодный воздух при обогреве холодно'],
['gid-perevesti-pult-kondicionera-v-gradusy-celsiya','пульт gree пульт midea градусы фаренгейта фаренгейт цельсий температура f c'],
['gid-kak-razblokirovat-pult-kondicionera','пульт gree пульт midea значок заблокирован пульт замок на пульте блокировка кнопки разблокировать пульт'],
['gid-konditsioner-semerka-ili-devyatka-na-dvadtsat-metrov','комната 20 м2 кондиционер сравнение 07 или 09 семерка девятка 7 9 выбор 20 м2'],
['dostavka','доставка по москве в область стоимость доставки цкад подъем этаж']
]);
function synonyms(t){
if(t.length<3)return [];
return families.find(set=>set.some(k=>k===t||t.startsWith(k)&&k.length>=4||t.length>=4&&k.startsWith(t)))||[];
}
function rank(data,q){
const phrase=clean(q);
if(!phrase)return [];
const words=[...new Set(phrase.split(' ').filter(t=>!exclude.has(t)))].slice(0,12);
if(!words.length)return [];
const tests=words.map(w=>[w,stems(w),synonyms(w)]);
const area=phrase.match(/(?:^| )(\d+) м2(?: |$)/);
const scored=[];
for(const row of data){
if(area&&!(' '+row.text+' '+row.extra+' ').includes(' '+area[1]+' м2 '))continue;
const direct=row.text.includes(phrase);
if(!direct&&words.length===1&&words[0].length===1)continue;
let score=direct?60:0,match=0;
if(row.extra&&(' '+row.extra+' ').includes(' '+phrase+' '))score+=95;
for(const [w,s,extra] of tests){
if(row.words.includes(w)){score+=14;match++;continue;}
if(/^\d+$/.test(w)){
if(row.words.some(x=>x===w.replace(/^0/,'')||x==='0'+w)){score+=7;match++;}
continue;
}
if(s.length>=3&&row.words.some(t=>t.startsWith(s))){score+=9;match++;continue;}
if(extra.some(k=>row.words.some(t=>t===k||k.length>=3&&t.startsWith(k)))){score+=5;match++;}
}
if(match===words.length&&(direct||score>0)){
if(row.text.startsWith(phrase))score+=28;
if(row.text===phrase)score+=250;
scored.push({row,score});
}
}
return scored.sort((a,b)=>b.score-a.score).map(v=>v.row);
}
function prepare(data){
if(!Array.isArray(data)||!data.length)throw Error('Titles unavailable');
return data.filter(r=>Array.isArray(r)&&r.length===2&&typeof r[1]==='string'&&typeof r[0]==='string'&&
/^\/blog\/(?:[a-zA-Z0-9_-]+\/){1,2}$/.test(r[0])).map(([url,name])=>{
const text=clean(name);
const extra=clean(extraTerms.get(url.split('/').slice(-2)[0])||'');
return {url,name,text,extra,words:(text+' '+extra).trim().split(' ')};
});
}
function index(){
if(load)return load;
load=fetch('/klimat5ervis/klimat-guides.json',{credentials:'omit',mode:'same-origin',referrerPolicy:'no-referrer'})
.then(r=>{if(!r.ok||!r.headers.get('content-type')?.includes('application/json'))throw Error('List unavailable');return r.json();})
.then(prepare).catch(e=>{load=null;throw e;});
return load;
}
function more(refocus){
let top=null;
const batch=document.createDocumentFragment();
for(let i=0;i<max&&shown<found.length;i++){
const article=found[shown++],item=document.createElement('li'),link=document.createElement('a');
link.textContent=article.name;link.href="/klimat5ervis"+article.url;
if(!top)top=link;
item.append(link);batch.append(item);
}
list.append(batch);
if(refocus&&top)top.focus();
next.hidden=shown>=found.length;
}
function hide(){
window.clearTimeout(timer);edition++;
results.hidden=true;
list.textContent='';notice.textContent='';next.hidden=true;
found=[];shown=0;
}
function search(){
hide();
clear.hidden=!input.value;
const text=input.value.trim();
if(text.length<2)return;
const version=edition;
timer=window.setTimeout(async()=>{
if(version!==edition||!box.contains(document.activeElement))return;
notice.textContent='Ищем статьи…';results.hidden=false;results.scrollTop=0;
try{
const data=await index();
if(version!==edition)return;
found=rank(data,text);
notice.textContent=found.length?'Найдено статей: '+found.length:'Статей не нашлось. Попробуйте другое слово или название модели.';
more(false);
}catch(_){
if(version!==edition)return;
notice.textContent='Не удалось загрузить список. Попробуйте ещё раз или откройте «Все темы».';
}
},130);
}
input.addEventListener('input',e=>{if(!e.isComposing)search();});
input.addEventListener('compositionend',search);
input.addEventListener('focus',()=>{if(results.hidden)search();});
input.addEventListener('click',()=>{if(results.hidden)search();});
clear.addEventListener('click',()=>{input.value='';input.focus();search();});
next.addEventListener('click',()=>more(true));
box.addEventListener('keydown',e=>{
if(e.isComposing||e.ctrlKey||e.altKey||e.metaKey||e.shiftKey)return;
if(e.key==='Escape'){
e.preventDefault();hide();
if(box.contains(document.activeElement))document.activeElement.blur();
return;
}
if(!['ArrowDown','ArrowUp','Enter'].includes(e.key))return;
if(results.hidden||!list.childElementCount)return;
const onField=e.target===input;
if(e.key==='Enter'){
if(onField){e.preventDefault();list.querySelector('a').focus();}
return;
}
const items=[...list.querySelectorAll('a')];
if(!next.hidden)items.push(next);
if(!onField&&!items.includes(e.target))return;
if(onField&&e.key==='ArrowUp')return;
const destination=items.indexOf(e.target)+(e.key==='ArrowDown'?1:-1);
e.preventDefault();
if(destination<0){input.focus();return;}
(items[destination]||items[items.length-1]).focus();
});
box.addEventListener('focusout',e=>{if(!box.contains(e.relatedTarget))hide();});
document.addEventListener('pointerdown',e=>{if(!box.contains(e.target)&&!e.target.classList.contains('ksf-search-shade'))hide();});
window.addEventListener('pageshow',()=>{hide();clear.hidden=!input.value;});
window.addEventListener('pagehide',hide);
}());