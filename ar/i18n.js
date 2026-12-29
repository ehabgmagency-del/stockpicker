(function(){
  var KEY='ehabgm-lang';
  function apply(lang){
    var ar = lang==='ar';
    document.documentElement.lang = ar?'ar':'en';
    document.documentElement.dir = ar?'rtl':'ltr';
    document.querySelectorAll('[data-en]').forEach(function(el){
      var v = el.getAttribute(ar?'data-ar':'data-en');
      if(v!==null) el.innerHTML = v;
    });
    document.querySelectorAll('[data-en-ph]').forEach(function(el){
      el.placeholder = el.getAttribute(ar?'data-ar-ph':'data-en-ph')||'';
    });
    var t = document.querySelector('meta[name="title-en"]');
    if(t){ document.title = ar ? t.getAttribute('data-title-ar') : t.getAttribute('data-title-en'); }
    var btn=document.getElementById('langBtn');
    if(btn) btn.textContent = ar?'English':'العربية';
    try{localStorage.setItem(KEY,lang);}catch(e){}
    document.dispatchEvent(new CustomEvent('langchange',{detail:{lang:lang}}));
  }
  window.setLang=apply;
  document.addEventListener('DOMContentLoaded',function(){
    var saved=null; try{saved=localStorage.getItem(KEY);}catch(e){}
    var q=new URLSearchParams(location.search).get('lang');
    apply(q||document.documentElement.getAttribute('data-lang')||saved||'en');
    var btn=document.getElementById('langBtn');
    if(btn) btn.addEventListener('click',function(){
      apply(document.documentElement.lang==='ar'?'en':'ar');
    });
  });
})();
