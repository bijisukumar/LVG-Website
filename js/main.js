// Nav scroll effect
(function(){
  const nav = document.getElementById('mainNav');
  if(!nav) return;
  function upd(){ nav.classList.toggle('solid', window.scrollY > 55); }
  window.addEventListener('scroll', upd, {passive:true});
  upd();
})();

// Mobile menu
(function(){
  const ham  = document.querySelector('.hamburger');
  const menu = document.getElementById('mobMenu');
  const cls  = document.getElementById('mobClose');
  if(!ham||!menu) return;
  ham.addEventListener('click', ()=>menu.classList.add('open'));
  if(cls) cls.addEventListener('click', ()=>menu.classList.remove('open'));
  menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menu.classList.remove('open')));
})();

// Active nav link
(function(){
  const page = window.location.pathname.split('/').pop()||'index.html';
  document.querySelectorAll('.nav-links a, #mobMenu a').forEach(a=>{
    const h = a.getAttribute('href')||'';
    if(h===page||(page===''&&h==='index.html')) a.classList.add('active');
  });
})();

// Fade-in on scroll
(function(){
  const els = document.querySelectorAll('.fade-in');
  if(!els.length) return;
  const obs = new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(e.isIntersecting){ e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  },{threshold:.08});
  els.forEach(el=>obs.observe(el));
})();

