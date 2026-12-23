document.documentElement.classList.add('js');
const io=new IntersectionObserver((es)=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.14});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const root=document.documentElement;
let raf=null;
function onScroll(){
  const y=window.scrollY, h=document.body.scrollHeight-window.innerHeight;
  root.style.setProperty('--p',(h>0?y/h:0).toFixed(4));
  root.style.setProperty('--y',y.toFixed(1)+'px');
  raf=null;
}
addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(onScroll)},{passive:true});
onScroll();

setTimeout(()=>{document.querySelectorAll('.reveal:not(.in)').forEach(el=>{const r=el.getBoundingClientRect();if(r.top<innerHeight*1.2)el.classList.add('in')})},900);
setTimeout(()=>{document.querySelectorAll('.reveal:not(.in)').forEach(el=>el.classList.add('in'))},2500);
