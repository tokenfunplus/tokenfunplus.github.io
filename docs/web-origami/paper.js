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

// Small motion studies. No data leaves the page.
const motions={
  glaze:['translateY(0)','translateY(-7%) rotate(-5deg)','translateY(2%) rotate(2deg)','translateY(0)'],
  tide:['translateY(0)','translateY(-8%) rotate(-4deg)','translateY(4%) rotate(3deg)','translateY(-2%)','translateY(0)'],
  leaf:['rotate(0)','translate(11%,-12%) rotate(24deg)','translate(-14%,6%) rotate(-15deg)','rotate(6deg)','rotate(0)'],
  stone:['translateX(0)','translateX(-20%) rotate(-9deg)','translateX(15%) rotate(7deg)','translateX(0)'],
  wish:['rotate(0)','rotate(13deg)','rotate(-8deg)','rotate(5deg)','rotate(-2deg)','rotate(0)'],
  screen:['scale(1)','scale(.96)','scale(1)']
};
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('.scenes [role=button]').forEach(el=>{
  const item=el.querySelector('i'),frames=motions[el.classList[0]];
  let active;
  function play(){
    active?.cancel();
    el.classList.remove('playing');
    if(!reduced.matches){
      // Flush only this print so repeated taps retrigger its stroke or ripple.
      void item.offsetWidth;
      el.classList.add('playing');
    }
    active=item.animate(reduced.matches?{opacity:[1,.65,1]}:{transform:frames},{duration:reduced.matches?200:1900,easing:'ease-in-out'});
    active.onfinish=()=>el.classList.remove('playing');
  }
  el.addEventListener('click',play);
  el.addEventListener('keydown',e=>{
    if(!e.repeat&&(e.key==='Enter'||e.key===' ')){e.preventDefault();play()}
  });
});
