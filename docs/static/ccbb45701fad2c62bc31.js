(function () {
  'use strict';
  // Normalize *equipment* size, not the dimensions of the source's white canvas.
  var selector = 'main article.product > a.product-image > img';
  var cache = new Map(), seen = new WeakSet(), pending = new Set(), frame = 0;
  var canvas = document.createElement('canvas'), ctx = canvas.getContext('2d', {willReadFrequently:true});
  var maxSample = 224;
  function median(a) { a.sort(function(x,y){return x-y;}); return a[Math.floor(a.length/2)] || 255; }
  function allowed(src) { try { var u = new URL(src,location.href); return u.origin === location.origin && /^\/klimat5ervis\/(?:upload|assets|static)\//.test(u.pathname) && !/placeholder|no[-_]?image/i.test(u.pathname); } catch(e){return false;} }
  function bounds(img) {
    var nw=img.naturalWidth, nh=img.naturalHeight, src=img.currentSrc || img.src;
    if(!ctx || !nw || !nh || !allowed(src)) return null;
    var id=src+'|'+nw+'x'+nh;
    if(cache.has(id)) return cache.get(id);
    var result=null;
    try {
      var f=Math.min(1,maxSample/Math.max(nw,nh)), w=Math.max(1,Math.round(nw*f)), h=Math.max(1,Math.round(nh*f));
      if(w<8 || h<8) throw new Error('tiny');
      canvas.width=w; canvas.height=h;
      ctx.fillStyle='#fff';ctx.fillRect(0,0,w,h);ctx.drawImage(img,0,0,w,h);
      var a=ctx.getImageData(0,0,w,h).data, light=[], borderCount=0;
      function border(x,y){var i=(y*w+x)*4,r=a[i],g=a[i+1],b=a[i+2];borderCount++;if(Math.min(r,g,b)>=231 && Math.max(r,g,b)-Math.min(r,g,b)<=22)light.push([r,g,b]);}
      for(var x=0;x<w;x++){border(x,0);border(x,h-1);}
      for(var y=1;y<h-1;y++){border(0,y);border(w-1,y);}
      // Leave surroundings and non-uniform backgrounds alone; only remove empty light margins visually.
      if(light.length/borderCount>=0.60){
        var bg=[median(light.map(function(p){return p[0];})),median(light.map(function(p){return p[1];})),median(light.map(function(p){return p[2];}))];
        var edge=light.map(function(p){return Math.max(Math.abs(p[0]-bg[0]),Math.abs(p[1]-bg[1]),Math.abs(p[2]-bg[2]));}).sort(function(x,y){return x-y;});
        var threshold=Math.max(7,(edge[Math.floor(edge.length*.90)]||0)+4);
        if(threshold<=23){
          var rows=new Uint32Array(h),cols=new Uint32Array(w),strong=0;
          for(var yy=0;yy<h;yy++)for(var xx=0;xx<w;xx++){
            var i=(yy*w+xx)*4,d=Math.max(Math.abs(a[i]-bg[0]),Math.abs(a[i+1]-bg[1]),Math.abs(a[i+2]-bg[2]));
            if(d>=threshold){rows[yy]++;cols[xx]++;if(d>=Math.max(18,threshold+6))strong++;}
          }
          var mx=Math.max(2,Math.ceil(h*.008)),my=Math.max(2,Math.ceil(w*.008)),l=0,r=w-1,t=0,b=h-1;
          while(l<w&&cols[l]<mx)l++;while(r>=0&&cols[r]<mx)r--;while(t<h&&rows[t]<my)t++;while(b>=0&&rows[b]<my)b--;
          if(r>=l&&b>=t&&strong>=Math.max(15,Math.floor(w*h*.0008))){
            var pw=r-l+1,ph=b-t+1;
            if(pw/w>=.07&&ph/h>=.05&&(pw*ph)/(w*h)>=.008){
              // Keep a conservative border so light-colored edges, shadows and minor details are never clipped.
              var px=Math.max(1,Math.ceil(pw*.012)),py=Math.max(2,Math.ceil(ph*.035));
              result=[Math.max(0,l-px)/w,Math.max(0,t-py)/h,Math.min(w,r+1+px)/w,Math.min(h,b+1+py)/h];
            }
          }
        }
      }
    } catch(e) { result=null; }
    cache.set(id,result);if(cache.size>500)cache.delete(cache.keys().next().value);
    return result;
  }
  function reset(img){img.classList.remove('ks-preview-normalized');img.style.removeProperty('--ks-preview-zoom');img.style.removeProperty('--ks-preview-x');img.style.removeProperty('--ks-preview-y');}
  function apply(img){
    if(!img.isConnected || !img.complete || !img.naturalWidth){reset(img);return;}
    var anchor=img.parentElement;if(!anchor || !anchor.classList.contains('product-image')){reset(img);return;}
    var f= bounds(img); if(!f){reset(img);return;}
    var w=img.clientWidth,h=img.clientHeight;if(!w||!h||!anchor.clientWidth||!anchor.clientHeight)return;
    var cs=getComputedStyle(anchor), aw=Math.max(1,anchor.clientWidth-(parseFloat(cs.paddingLeft)||0)-(parseFloat(cs.paddingRight)||0)),ah=Math.max(1,anchor.clientHeight-(parseFloat(cs.paddingTop)||0)-(parseFloat(cs.paddingBottom)||0));
    var fit=Math.min(w/img.naturalWidth,h/img.naturalHeight),rw=img.naturalWidth*fit,rh=img.naturalHeight*fit;
    var fw=(f[2]-f[0])*rw,fh=(f[3]-f[1])*rh;if(fw<=0||fh<=0){reset(img);return;}
    var zoom=Math.min(aw*.98/fw,ah*.88/fh,3.5);
    // Do not shrink already well-filled photos; only enlarge photos that need it.
    if(!isFinite(zoom)||zoom<1.055){reset(img);return;}
    var dx=-( (f[0]+f[2])/2-.5 )*rw*zoom,dy=-( (f[1]+f[3])/2-.5 )*rh*zoom;
    img.style.setProperty('--ks-preview-zoom',zoom.toFixed(4));img.style.setProperty('--ks-preview-x',dx.toFixed(2)+'px');img.style.setProperty('--ks-preview-y',dy.toFixed(2)+'px');img.classList.add('ks-preview-normalized');
  }
  function schedule(img){pending.add(img);if(!frame)frame=requestAnimationFrame(function(){frame=0;var imgs=Array.from(pending);pending.clear();imgs.forEach(apply);});}
  var ro=typeof ResizeObserver==='function'?new ResizeObserver(function(entries){entries.forEach(function(e){schedule(e.target);});}):null;
  var mo=typeof MutationObserver==='function'?new MutationObserver(function(entries){entries.forEach(function(e){schedule(e.target);});}):null;
  function add(img){if(seen.has(img))return;seen.add(img);img.addEventListener('load',function(){schedule(img);});img.addEventListener('error',function(){reset(img);});if(ro)ro.observe(img);if(mo)mo.observe(img,{attributes:true,attributeFilter:['src','srcset']});if(img.complete)schedule(img);}
  function init(root){if(!root||typeof root.querySelectorAll!=='function')return;if(root.matches&&root.matches(selector))add(root);root.querySelectorAll(selector).forEach(add);}
  document.addEventListener('ks:catalog:append',function(e){init(e.detail&&e.detail.root);});
  if(!ro)window.addEventListener('resize',function(){document.querySelectorAll(selector).forEach(schedule);});
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){init(document);},{once:true});else init(document);
})();
