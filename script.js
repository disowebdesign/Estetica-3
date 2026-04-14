(function(){
'use strict';
const dot=document.getElementById('cur-dot'),ring=document.getElementById('cur-ring');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;dot.style.left=mx+'px';dot.style.top=my+'px'});
(function ar(){rx+=(mx-rx)*.09;ry+=(my-ry)*.09;ring.style.left=rx+'px';ring.style.top=ry+'px';requestAnimationFrame(ar)})();
document.querySelectorAll('a,button,.tl-item,.gl-img-wrap').forEach(el=>{el.addEventListener('mouseenter',()=>document.body.classList.add('hov'));el.addEventListener('mouseleave',()=>document.body.classList.remove('hov'))});

// Navbar
window.addEventListener('scroll',()=>{
  document.getElementById('navbar').classList.toggle('scrolled',window.scrollY>60);
  const w=document.getElementById('waBtn');if(w)w.classList.toggle('show',window.scrollY>200);
},{passive:true});

// Burger
const burger=document.getElementById('burger'),mob=document.getElementById('mobMenu');let open=false;
if(burger){burger.addEventListener('click',()=>{open=!open;mob.classList.toggle('open',open);const s=burger.querySelectorAll('span');s[0].style.transform=open?'rotate(45deg) translate(4px,4px)':'';s[1].style.transform=open?'rotate(-45deg) translate(4px,-4px)':''});document.querySelectorAll('.mml').forEach(l=>l.addEventListener('click',()=>{open=false;mob.classList.remove('open');burger.querySelectorAll('span').forEach(s=>s.style.transform='')}))}

// Reveal — slow, cinematic
const obs=new IntersectionObserver((entries)=>{entries.forEach((e,i)=>{if(e.isIntersecting){setTimeout(()=>e.target.classList.add('in'),i%4*120);obs.unobserve(e.target)}})},{threshold:.06,rootMargin:'0px 0px -60px 0px'});
document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));

// Marquee
const track=document.getElementById('mt');if(track){let x=0;const half=track.scrollWidth/2;(function am(){x-=0.38;if(Math.abs(x)>=half)x=0;track.style.transform=`translateX(${x}px)`;requestAnimationFrame(am)})()}

// Hero parallax
const heroImg=document.querySelector('.hero-img');
window.addEventListener('scroll',()=>{
  if(heroImg&&window.innerWidth>900)heroImg.style.transform=`scale(1.03) translateY(${window.scrollY*.12}px)`;
},{passive:true});

// Tratamientos hover image
const hoverWrap=document.getElementById('tratHoverImg');
const hoverImgEl=document.getElementById('tratHoverImgEl');
let hoverActive=false;

document.querySelectorAll('.tl-item[data-img]').forEach(item=>{
  const src=item.getAttribute('data-img');
  const preload=new Image();preload.src=src;

  item.addEventListener('mouseenter',()=>{
    hoverImgEl.src=src;
    hoverWrap.classList.add('show');
    hoverActive=true;
  });
  item.addEventListener('mouseleave',()=>{
    hoverWrap.classList.remove('show');
    hoverActive=false;
  });
});

document.addEventListener('mousemove',e=>{
  if(!hoverActive)return;
  const x=e.clientX+32;
  const y=e.clientY-160;
  hoverWrap.style.left=Math.min(x,window.innerWidth-260)+'px';
  hoverWrap.style.top=Math.max(y,20)+'px';
});

// Form
document.querySelectorAll('.fg input,.fg select').forEach(inp=>{
  const label=inp.closest('.fg')?.querySelector('label');
  inp.addEventListener('focus',()=>label&&label.classList.add('focused'));
  inp.addEventListener('blur',()=>label&&label.classList.remove('focused'));
});
const form=document.getElementById('resForm');
if(form){form.addEventListener('submit',e=>{e.preventDefault();const b=form.querySelector('.btn-submit-ch');const o=b.querySelector('span')||b;const txt=b;txt.style.color='#7a9e7e';txt.style.borderColor='#7a9e7e';const span=document.createElement('span');span.textContent='Cita confirmada ✓';txt.prepend(span);setTimeout(()=>{txt.style.color='';txt.style.borderColor='';span.remove();form.reset()},3500)})}

// Smooth anchors
document.querySelectorAll('a[href^="#"]').forEach(a=>{a.addEventListener('click',e=>{const t=document.querySelector(a.getAttribute('href'));if(t){e.preventDefault();window.scrollTo({top:t.getBoundingClientRect().top+window.scrollY-80,behavior:'smooth'})}})});
})();
