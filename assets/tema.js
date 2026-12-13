/* Tema claro/escuro do site Jimay: padrão claro, escolha guardada neste navegador */
(function(){
  var K='jimay-tema',d=document.documentElement,t='light';
  try{t=localStorage.getItem(K)||'light'}catch(e){}
  d.setAttribute('data-theme',t==='dark'?'dark':'light');
  function marca(b){var esc=d.getAttribute('data-theme')==='dark';
    b.querySelector('[data-v=light]').setAttribute('aria-pressed',String(!esc));
    b.querySelector('[data-v=dark]').setAttribute('aria-pressed',String(esc));}
  function monta(){
    if(document.querySelector('.tema-sel'))return;
    var b=document.createElement('div');b.className='tema-sel';b.setAttribute('role','group');b.setAttribute('aria-label','Tema');
    b.innerHTML='<button type="button" data-v="light">Claro</button><button type="button" data-v="dark">Escuro</button>';
    b.addEventListener('click',function(ev){var v=ev.target.getAttribute&&ev.target.getAttribute('data-v');if(!v)return;
      d.setAttribute('data-theme',v);try{localStorage.setItem(K,v)}catch(e){}marca(b);});
    var slot=document.querySelector('[data-tema-slot]');
    if(slot)slot.appendChild(b);else{b.classList.add('solto');document.body.appendChild(b);}
    marca(b);
    var s=document.createElement('style');
    s.textContent='.tema-sel{display:inline-flex;border:1px solid var(--tema-borda,rgba(128,128,128,.35));border-radius:999px;padding:3px;gap:2px;background:var(--tema-fundo,transparent);vertical-align:middle;margin-left:18px}'+
      '.tema-sel button{font:600 13px/1 inherit;font-family:inherit;border:0;background:none;color:inherit;padding:7px 12px;border-radius:999px;cursor:pointer;min-height:32px}'+
      '.tema-sel button[aria-pressed=true]{background:var(--tema-ativo,#8A1D3A);color:var(--tema-ativo-txt,#fff)}'+
      '.tema-sel.solto{position:fixed;top:12px;right:12px;z-index:50;margin:0;background:var(--tema-fundo,Canvas)}'+
      '@media print{.tema-sel{display:none!important}}';
    document.head.appendChild(s);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',monta);else monta();
})();
