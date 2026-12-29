// This demonstration rearranges the same five prints. It never activates the extension.
const stage=document.querySelector('#example'),art=stage.querySelector('.art');
const run=document.querySelector('.run'),live=stage.querySelector('.live');
const phases=stage.querySelectorAll('[data-phase]'),choices=stage.querySelectorAll('.styles [role=button]');
let timer,playing=false;
function stop(){
  clearTimeout(timer);
  playing=false;
  run.removeAttribute('data-playing');
  run.querySelector('span').textContent='Replay example';
}
function show(step){
  // Preserve visual continuity when a list item becomes a print again.
  const prints=Array.from(art.querySelectorAll('figure'));
  const change=(step===3)!==(stage.dataset.step==='3')&&!reduced.matches;
  const prior=change&&prints.map(el=>el.getBoundingClientRect());
  stage.dataset.step=step;
  if(change){
    const positions=prints.map(el=>{
      const old=el.style.transition;
      el.style.transition='none';
      el.getAnimations().forEach(animation=>animation.cancel());
      const rect=el.getBoundingClientRect();
      const transform=getComputedStyle(el).transform;
      el.style.transition=old;
      return {rect,transform};
    });
    prints.forEach((el,i)=>{
      const {rect,transform}=positions[i],from=prior[i];
      const x=(from.left+from.right-rect.left-rect.right)/2;
      const y=(from.top+from.bottom-rect.top-rect.bottom)/2;
      const ratio=from.width/rect.width;
      el.animate([{transform:'translate('+x+'px,'+y+'px) scale('+Math.min(ratio,1.15)+')',opacity:.25},
        {transform,opacity:1}],{duration:520,delay:i*40,fill:'backwards',easing:'cubic-bezier(.19,.82,.2,1)'});
    });
  }
  live.textContent=['Original list','Banner found','Banner hidden','Layout applied'][step];
  art.setAttribute('aria-label','Five watercolor prints · '+(step<3?'List':art.dataset.form));
  for(const phase of phases){
    phase.toggleAttribute('data-done',phase.dataset.phase<step);
    phase.setAttribute('aria-pressed',String(phase.dataset.phase==step));
  }
}
function play(step){
  show(step);
  if(step===3){stop();return}
  timer=setTimeout(()=>play(step+1),[1100,1650,1200][step]);
}
run.addEventListener('click',()=>{
  if(playing){
    stop();run.querySelector('span').textContent='Resume example';run.dataset.paused='';return;
  }
  playing=true;run.dataset.playing='';
  run.querySelector('span').textContent='Pause example';
  play(run.hasAttribute('data-paused')?Number(stage.dataset.step)+1:0);
  run.removeAttribute('data-paused');
});
for(const phase of phases)phase.addEventListener('click',()=>{
  stop();run.removeAttribute('data-paused');show(Number(phase.dataset.phase));
});
for(const choice of choices)choice.addEventListener('click',()=>{
  stop();run.removeAttribute('data-paused');art.dataset.form=choice.dataset.form;
  for(const other of choices)other.setAttribute('aria-pressed',String(other===choice));
  show(3);
});
for(const item of document.querySelectorAll('[data-screen]'))item.addEventListener('click',()=>{
  for(const el of item.parentElement.children)el.setAttribute('aria-pressed',String(el===item));
  for(const shot of document.querySelectorAll('[data-view]'))shot.hidden=shot.dataset.view!==item.dataset.screen;
});
for(const item of document.querySelectorAll('[role=button]:not(.scenes div)')){
  item.addEventListener('keydown',e=>{
    if(e.key==='Enter'||e.key===' '){
      e.preventDefault();if(!e.repeat)item.click();
    }
  });
}

const film=document.querySelector('.film');
if(film){
  const video=film.querySelector('video'),toggle=film.querySelector('.film-toggle');
  const overlay=film.querySelector('.screen-toggle'),track=film.querySelector('.track');
  const clock=film.querySelector('time');
  const transcript=film.querySelector('#transcript'),reader=film.querySelector('.read-film[aria-controls]');
  const sound=film.querySelector('.audio-toggle');
  sound.addEventListener('click',()=>{
    video.muted=!video.muted;
    sound.textContent=video.muted?'Unmute':'Mute';
  });
  const cues=Array.from(transcript.children);
  reader.addEventListener('click',()=>{
    transcript.hidden=!transcript.hidden;
    reader.setAttribute('aria-expanded',String(!transcript.hidden));
  });
  for(const cue of cues)cue.addEventListener('click',()=>{
    const time=Number(cue.dataset.seek);
    if(video.readyState>=1)video.currentTime=time;
    else video.addEventListener('loadedmetadata',()=>{video.currentTime=time},{once:true});
    video.play().catch(()=>{toggle.textContent='Retry film'});
    video.scrollIntoView({block:'center',behavior:reduced.matches?'instant':'smooth'});
  });
  const stamp=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
  const update=()=>{
    const duration=video.duration||0;
    const ratio=duration?video.currentTime/duration:0;
    const active=cues.findLast(c=>Number(c.dataset.seek)<=video.currentTime);
    for(const cue of cues)cue.classList.toggle('current',cue===active);
    clock.textContent=stamp(video.currentTime);
    track.setAttribute('aria-valuenow',Math.round(ratio*100));
    track.setAttribute('aria-valuetext',stamp(video.currentTime)+' of '+stamp(duration));
    track.firstElementChild.style.width=ratio*100+'%';
  };
  const playback=()=>{
    if(video.paused){
      if(document.activeElement===overlay)toggle.focus({preventScroll:true});
      video.play().catch(()=>{toggle.textContent='Retry film'});
    }else video.pause();
  };
  const state=()=>{
    film.toggleAttribute('data-playing',!video.paused);
    overlay.hidden=!video.paused;
    toggle.textContent=video.paused?'Play film':'Pause film';
  };
  for(const el of [toggle,overlay,video])el.addEventListener('click',playback);
  for(const event of ['playing','pause','ended'])video.addEventListener(event,state);
  for(const event of ['timeupdate','loadedmetadata','seeked'])video.addEventListener(event,update);
  // Handle user-initiated seeks even before the first play.
  function seek(fraction){
    if(video.readyState<1){
      video.addEventListener('loadedmetadata',()=>seek(fraction),{once:true});
      video.load();return;
    }
    video.currentTime=Math.max(0,Math.min(1,fraction))*video.duration;
  }
  track.addEventListener('click',e=>seek((e.clientX-track.getBoundingClientRect().left)/track.clientWidth));
  track.addEventListener('keydown',e=>{
    const delta={ArrowLeft:-5,ArrowDown:-5,ArrowRight:5,ArrowUp:5}[e.key];
    if(!delta && !['Home','End'].includes(e.key))return;
    e.preventDefault();
    seek(delta?(video.currentTime+delta)/(video.duration||60):Number(e.key==='End'));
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
