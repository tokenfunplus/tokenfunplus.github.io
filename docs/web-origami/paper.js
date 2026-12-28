const art=document.querySelector('.art');
const choices=document.querySelectorAll('.styles [role=button]');
for(const choice of choices){
  choice.addEventListener('click',()=>{
    art.dataset.form=choice.dataset.form;
    art.setAttribute('aria-label','Five watercolor prints · '+choice.textContent);
    for(const item of choices)item.setAttribute('aria-pressed',String(item===choice));
  });
  choice.addEventListener('keydown',event=>{
    if(event.key==='Enter'||event.key===' '){
      event.preventDefault();
      choice.click();
    }
  });
}

const motions=[
  ['translateY(0)','translateY(-16%) rotate(-7deg)','translateY(5%) rotate(3deg)','translateY(-2%)','translateY(0)'],
  ['rotate(0)','translate(24%,-10%) rotate(35deg)','translate(-22%,6%) rotate(-22deg)','rotate(8deg)','rotate(0)'],
  ['rotateY(0)','rotateY(67deg)','rotateY(-55deg)','rotateY(13deg)','rotateY(0)']
];
document.querySelectorAll('.scenes [role=button]').forEach((el,i)=>{
  const item=el.querySelector('i');
  function play(){
    item.getAnimations().forEach(a=>a.cancel());
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    item.animate(reduced?{opacity:[1,.65,1]}:{transform:motions[i]},{duration:reduced?220:1350,easing:'ease-in-out'});
  }
  el.addEventListener('click',play);
  el.addEventListener('keydown',e=>{
    if(e.key==='Enter'||e.key===' '){e.preventDefault();play()}
  });
});
