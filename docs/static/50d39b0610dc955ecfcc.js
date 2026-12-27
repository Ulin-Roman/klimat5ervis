(function(){var box=document.querySelector('.news_page .ks-work');if(!box)return;
var mode=box.getAttribute('data-work'), inputs=Array.from(box.querySelectorAll('input')), result=box.querySelector('output');
function recalc(){var values=inputs.map(function(input,i){var s=input.value.trim().replace(/(\d)[\u00a0\u202f ](?=\d{3}(?:[.,]|$))/g,'$1').replace(',','.');var v=/^\d+(?:\.\d+)?$/.test(s)?Number(s):NaN;var valid=v>0||(i===1&&(mode==='302'||mode==='308')&&v===0);input.setAttribute('aria-invalid',valid?'false':'true');return valid?v:NaN;});
if(values.some(function(n){return !Number.isFinite(n);})){result.textContent='Проверьте значения в полях расчёта';return;}
function show(x){return x>0&&x<0.01?'меньше 0,01':x.toLocaleString('ru-RU',{maximumFractionDigits:2});}
if(mode==='302'){if(values[0]<values[1]){inputs[1].setAttribute('aria-invalid','true');result.textContent='Бытовой расход не может быть больше общего';return;} result.textContent='На отопление за сутки '+show(values[0]-values[1])+' кВт·ч. Средняя мощность '+show((values[0]-values[1])/24)+' кВт';return;}
if(mode==='307'){result.textContent='С кондиционером '+show(values[0]/values[1])+' ₽, с конвектором '+show(values[0])+' ₽ за 1 кВт·ч тепла';return;}
if(mode==='308'){result.textContent=values[1]===0?'При нулевой экономии вложения не окупаются':'Примерный срок окупаемости '+show(values[0]/values[1])+' '+({one:'год',few:'года',many:'лет',other:'года'})[new Intl.PluralRules('ru').select(values[0]/values[1])];return;}
var num=mode==='122'?values[0]*0.00029307107:values[0]*values[1]/(mode==='185'?1000:1);
var digits=mode==='185'?3:2;var shown=num<Math.pow(10,-digits)?'меньше '+Math.pow(10,-digits).toLocaleString('ru-RU'):num.toLocaleString('ru-RU',{maximumFractionDigits:digits});
result.textContent=(mode==='122'?'Мощность охлаждения ':mode==='185'?'Расход воды ':'Расчётный CADR ')+shown+(mode==='122'?' кВт':mode==='185'?' л':' м³/ч');}
box.addEventListener('input',recalc);recalc();box.hidden=false;})();