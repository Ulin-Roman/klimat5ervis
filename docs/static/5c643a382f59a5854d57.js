(function(){
 var root=document.currentScript.previousElementSibling, inputs=root.querySelectorAll('input'),out=root.querySelector('output');
 var fmt=function(n){return n.toLocaleString('ru-RU',{maximumFractionDigits:2});};
 function update(){
 var x=Array.from(inputs,function(i){var s=i.value.trim().replace(',','.');return /^\d+(?:\.\d+)?$/.test(s)?Number(s):NaN;});
 if(!x.every(function(n){return n>0&&n<=100000;})){out.textContent='Заполните все поля положительными числами до 100 000.';return;}
 var a=x[0],b=x[1],c=x[2];
 if(root.dataset.calc==='water'){
 var need=b*c/1000,duration=a*1000/b;
 out.textContent='На '+fmt(c)+' ч нужно '+fmt(need)+' л. Полного бака хватит примерно на '+fmt(duration)+' ч.'+(need>a?' Потребуется долив.':'');
 }else{out.textContent='Объём комнаты '+fmt(a*b)+' м³. Расчётный CADR — '+fmt(a*b*c)+' м³/ч.';}
 }
 root.addEventListener('input',update);update();
})();