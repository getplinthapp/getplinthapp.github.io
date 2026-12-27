const tour=document.querySelector('.tour'), scenes=tour.querySelectorAll('.scene');
const steps=tour.querySelectorAll('.choices button'),play=document.querySelector('#play');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let current=0,auto=!reduced.matches,visible=false,timer;
function render(){
  clearTimeout(timer);
  const running=auto&&visible&&!document.hidden;
  steps.forEach((button,i)=>{
    button.setAttribute('aria-pressed',String(i===current));
    scenes[i].hidden=i!==current;
  });
  tour.classList.toggle('running',running);
  play.textContent=auto?'Pause tour':'Play tour';
  document.querySelector('#step').textContent=(current+1)+' / '+steps.length;
  if(running)timer=setTimeout(()=>{current=(current+1)%steps.length;render()},5200);
}
steps.forEach((button,i)=>button.onclick=()=>{current=i;auto=false;render()});
play.onclick=()=>{auto=!auto;render()};
reduced.onchange=()=>{if(reduced.matches){auto=false;render()}};
document.addEventListener('visibilitychange',render);
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;render()},{threshold:.3}).observe(document.querySelector('.player'));
render();
