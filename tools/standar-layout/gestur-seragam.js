/* Standar kontrol layout 3D (berlaku untuk semua layout):
   sentuh: 1 jari putar, 2 jari geser, cubit zoom. Mouse: kiri putar, Shift atau klik kanan geser, roda zoom.
   Lapisan ini menerjemahkan gestur 2 jari menjadi "geser" (pointer + Shift) dan "zoom" (roda) untuk kode kontrol bawaan tiap layout,
   jadi semua layout berperilaku sama tanpa mengubah kode orbit masing-masing. */
(function(){
  if(window.__gesturSeragam)return;window.__gesturSeragam=true;
  var css=document.createElement('style');css.textContent='#tPan{display:none!important}';document.head.appendChild(css);
  var tries=0,iv=setInterval(function(){
    var cs=[].slice.call(document.querySelectorAll('canvas')).filter(function(c){return c.width*c.height>100000;}).sort(function(a,b){return b.width*b.height-a.width*a.height;});
    if(cs.length){clearInterval(iv);pasang(cs[0]);}else if(++tries>100)clearInterval(iv);
  },100);
  function pasang(cv){
    var syn=new WeakSet(),touches=new Map(),first=null,multi=false,lastD=0,acc=0,STEP=0.1;
    function mk(type,id,x,y){var e=new PointerEvent(type,{pointerId:id,pointerType:'touch',isPrimary:true,button:0,buttons:type==='pointerup'||type==='pointercancel'?0:1,shiftKey:true,clientX:x,clientY:y,bubbles:true,cancelable:true});syn.add(e);return e;}
    function pusat(){var sx=0,sy=0,n=0;touches.forEach(function(p){sx+=p.x;sy+=p.y;n++;});return [sx/n,sy/n];}
    function jarak(){var a=[];touches.forEach(function(p){a.push(p);});return Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y);}
    cv.addEventListener('pointerdown',function(e){
      if(syn.has(e)||e.pointerType!=='touch')return;
      touches.set(e.pointerId,{x:e.clientX,y:e.clientY});
      if(touches.size===1){first=e.pointerId;multi=false;return;}
      e.stopImmediatePropagation();e.preventDefault();
      if(!multi){multi=true;var c0=touches.get(first)||{x:e.clientX,y:e.clientY};
        cv.dispatchEvent(mk('pointercancel',first,c0.x,c0.y));   // hentikan putar dari jari pertama
        var c=pusat();cv.dispatchEvent(mk('pointerdown',first,c[0],c[1]));   // mulai geser
        lastD=jarak();acc=0;}
    },true);
    cv.addEventListener('pointermove',function(e){
      if(syn.has(e)||e.pointerType!=='touch')return;
      if(touches.has(e.pointerId))touches.set(e.pointerId,{x:e.clientX,y:e.clientY});
      if(!multi)return;
      e.stopImmediatePropagation();e.preventDefault();
      if(touches.size<2)return;
      var c=pusat();cv.dispatchEvent(mk('pointermove',first,c[0],c[1]));
      var d=jarak();acc+=Math.log(d/lastD);lastD=d;
      while(Math.abs(acc)>STEP){var dir=acc>0?-1:1;acc-=(acc>0?1:-1)*STEP;
        cv.dispatchEvent(new WheelEvent('wheel',{deltaY:dir*100,deltaMode:0,clientX:c[0],clientY:c[1],bubbles:true,cancelable:true}));}
    },true);
    function akhir(e){
      if(syn.has(e)||e.pointerType!=='touch')return;
      var had=touches.has(e.pointerId);touches.delete(e.pointerId);
      if(!multi)return;
      e.stopImmediatePropagation();e.preventDefault();
      if(touches.size===0){var c=[e.clientX,e.clientY];cv.dispatchEvent(mk('pointercancel',first,c[0],c[1]));multi=false;first=null;}
    }
    cv.addEventListener('pointerup',akhir,true);cv.addEventListener('pointercancel',akhir,true);
  }
})();
