/* Standar menu layout 3D: satu tombol "Menu" di kanan atas. Bilah tombol di atas layar (banyak tombol) dilipat menjadi daftar
   yang terbuka lewat tombol itu, supaya layar HP tidak tertutup. Isi bilah tidak diubah, hanya cara menampilkannya. */
(function(){
  if(window.__menuRamping)return;window.__menuRamping=true;
  var st=document.createElement('style');st.textContent=
   '.std-menu-hide{display:none!important}'+
   '.std-menu-open{display:flex!important;flex-direction:column!important;align-items:stretch!important;position:fixed!important;top:58px!important;right:12px!important;left:auto!important;bottom:auto!important;transform:none!important;width:min(250px,calc(100vw - 24px))!important;max-width:none!important;max-height:calc(100vh - 80px)!important;overflow:auto!important;border-radius:16px!important;padding:8px!important;gap:4px!important;z-index:60!important}'+
   '.std-menu-open>*{width:100%!important;margin:0!important}.std-menu-open button{text-align:left!important;width:100%!important}'+
   '.std-menu-open .seg,.std-menu-open [role=group]{display:grid!important;grid-template-columns:1fr 1fr!important}.std-menu-open .seg button,.std-menu-open [role=group] button{text-align:center!important}'+
'.std-menu-open button{display:flex!important;align-items:center!important;gap:8px!important;justify-content:flex-start!important}.std-menu-open button span,.std-menu-open button b{display:inline!important}.std-menu-open button svg{width:18px!important;height:18px!important;flex:none!important}'+
   '#stdMenuBtn{position:fixed;top:14px;right:14px;z-index:61;border:1px solid rgba(255,255,255,.7);border-radius:14px;padding:9px 16px;font:600 14px/1 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#16202a;background:rgba(249,250,252,.9);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:0 10px 30px rgba(22,32,42,.16),0 1px 2px rgba(22,32,42,.08);cursor:pointer}'+
   '#stdMenuBtn[aria-expanded=true]{background:#16202a;color:#fff}'+
   '#compass,.compass{top:62px!important;right:14px!important;left:auto!important}';
  document.head.appendChild(st);
  var tries=0,iv=setInterval(function(){
    var best=null,bn=0;
    [].slice.call(document.querySelectorAll('body *')).forEach(function(el){
      if(el.id==='stdMenuBtn'||el.tagName==='CANVAS'||el.tagName==='BUTTON')return;
      var cs=getComputedStyle(el);if(cs.position!=='fixed'&&cs.position!=='absolute')return;
      var r=el.getBoundingClientRect();if(r.top>90||r.height>230||r.width<180||r.bottom<10)return;
      var n=el.querySelectorAll('button').length;if(n>bn){bn=n;best=el;}
    });
    if(best&&bn>=4){clearInterval(iv);pasang(best);}else if(++tries>60)clearInterval(iv);
  },150);
  function pasang(bar){
    var b=document.createElement('button');b.id='stdMenuBtn';b.type='button';b.textContent='Menu';b.setAttribute('aria-expanded','false');document.body.appendChild(b);
    bar.classList.add('std-menu-hide');
    function set(o){b.setAttribute('aria-expanded',o);bar.classList.toggle('std-menu-open',o);bar.classList.toggle('std-menu-hide',!o);}
    b.addEventListener('click',function(e){e.stopPropagation();set(b.getAttribute('aria-expanded')!=='true');});
    document.addEventListener('pointerdown',function(e){if(b.getAttribute('aria-expanded')==='true'&&!bar.contains(e.target)&&e.target!==b)set(false);},true);
    bar.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('button'))set(false);});
  }
})();
