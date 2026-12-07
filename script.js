// Product category filtering
document.querySelectorAll('.shop-filter').forEach(btn=>btn.addEventListener('click',()=>{
 document.querySelectorAll('.shop-filter').forEach(b=>b.classList.remove('active'));btn.classList.add('active');
 const filter=btn.dataset.filter;
 document.querySelectorAll('.product').forEach(card=>card.classList.toggle('d-none',filter!=='all'&&card.dataset.type!==filter));
}));

// Demo add-to-bag interactions
let count=0;const countEl=document.getElementById('bagCount');const feedback=document.getElementById('bagFeedback');
document.querySelectorAll('.add-cart').forEach(btn=>btn.addEventListener('click',()=>{
 count++;countEl.textContent=count;const name=btn.closest('.product-card').querySelector('h3').textContent;
 feedback.textContent=`${name} added to your demo bag — ${count} happy pick${count===1?'':'s'} so far!`;
 btn.innerHTML='<i class="bi bi-check2"></i>';setTimeout(()=>btn.innerHTML='<i class="bi bi-plus-lg"></i>',800);
}));

// Click-to-expand photo gallery
const lightbox=document.getElementById('lightbox');
document.querySelectorAll('.photo-card').forEach(card=>card.addEventListener('click',()=>{
 document.getElementById('lightboxImg').src=card.dataset.src;
 document.getElementById('lightboxCaption').textContent=card.dataset.caption;
 lightbox.classList.add('open');lightbox.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
}));
function closeLightbox(){lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true');document.body.style.overflow='';}
document.getElementById('lightboxClose').addEventListener('click',closeLightbox);
lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLightbox();});

// Mystery paw mini-game
document.querySelectorAll('.mystery-paws button').forEach(btn=>btn.addEventListener('click',()=>{
 const answer=document.getElementById('gameAnswer');answer.textContent=btn.dataset.reveal;
 answer.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{duration:350});
}));

// Newsletter demo only
document.getElementById('newsletterForm').addEventListener('submit',e=>{
 e.preventDefault();const email=document.getElementById('email');
 document.getElementById('newsletterStatus').textContent=`Thanks for joining the pack, ${email.value}! Demo only — no email was sent.`;email.value='';
});

// Scroll reveal animation
const revealTargets=document.querySelectorAll('.benefit,.product-card,.photo-card,.video-card,.game-box');
if('IntersectionObserver'in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12});
 revealTargets.forEach(el=>{el.classList.add('reveal');observer.observe(el);});
}else{revealTargets.forEach(el=>el.classList.add('visible'));}

// Back-to-top + mobile menu close
const topBtn=document.getElementById('toTop');
window.addEventListener('scroll',()=>topBtn.classList.toggle('show',window.scrollY>450));
topBtn.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
document.querySelectorAll('.navbar .nav-link').forEach(link=>link.addEventListener('click',()=>{
 const nav=document.getElementById('mainNav');if(nav.classList.contains('show'))bootstrap.Collapse.getOrCreateInstance(nav).hide();
}));
