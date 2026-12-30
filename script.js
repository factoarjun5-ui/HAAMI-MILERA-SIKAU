const langBtn=document.getElementById('langBtn');
let lang='ne';
langBtn.addEventListener('click',()=>{
  lang=lang==='ne'?'en':'ne';
  document.documentElement.lang=lang;
  document.querySelectorAll('[data-ne]').forEach(el=>{
    const value=el.getAttribute(`data-${lang}`);
    if(value) el.innerHTML=value.replace(/\\n/g,'<br>');
  });
  langBtn.textContent=lang==='ne'?'EN':'नेपाली';
});
document.getElementById('menuBtn').addEventListener('click',()=>{
  document.getElementById('nav').classList.toggle('open');
});
document.querySelectorAll('#nav a').forEach(a=>a.addEventListener('click',()=>{
  document.getElementById('nav').classList.remove('open');
}));
