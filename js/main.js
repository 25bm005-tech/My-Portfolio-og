const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const root=document.documentElement;
try{const t=localStorage.getItem('theme');if(t)root.dataset.theme=t}catch(e){}
$('#theme').onclick=()=>{const dark=root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;const n=dark?'light':'dark';root.dataset.theme=n;try{localStorage.setItem('theme',n)}catch(e){}};
$('#menu').onclick=e=>{const o=$('#links').classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',o)};
$$('#links a').forEach(a=>a.onclick=()=>$('#links').classList.remove('open'));
const io=new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting)return;const el=x.target;el.classList.add('in');
el.querySelectorAll('[data-w]').forEach(b=>b.style.width=b.dataset.w+'%');
const b=el.querySelector('[data-n]');if(b){const end=+b.dataset.n,s=b.dataset.s||'';let v=0;const t=setInterval(()=>{v+=Math.ceil(end/30);if(v>=end){v=end;clearInterval(t)}b.textContent=v+s},35)}
io.unobserve(el)}),{threshold:.15});
$$('.rv').forEach(e=>io.observe(e));
const links=$$('#links a'),secs=links.map(a=>$(a.getAttribute('href')));
const spy=()=>{$('#top').classList.toggle('show',scrollY>500);let c=-1;secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<140)c=i});links.forEach((a,i)=>a.classList.toggle('on',i===c))};
addEventListener('scroll',spy,{passive:true});spy();
$('#top').onclick=()=>scrollTo({top:0,behavior:'smooth'});
$('#form').onsubmit=e=>{e.preventDefault();const b=`Hi Ashwini,\n\n${$('#m').value}\n\nFrom: ${$('#n').value} (${$('#e').value})`;location.href='mailto:ashwinivd13@gmail.com?subject='+encodeURIComponent('Portfolio enquiry from '+$('#n').value)+'&body='+encodeURIComponent(b)};
$('#yr').textContent=new Date().getFullYear();
