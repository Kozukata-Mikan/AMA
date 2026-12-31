import {intensity,qualityTier} from './visual-settings.js?v=5930r49';

// The URL carries presentation intent only. Bookmarking, refresh, and going
// back to an existing tab must not start the sequence again.
export function consumeArrival(){
 const requested=location.hash==='#arrival';
 if(requested){
  try{history.replaceState(history.state,'',location.pathname+location.search)}catch{}
 }
 if(window.amaArrivalKind!=null&&window.amaArrivalKind!=='arrival')return null;
 if(!requested&&!window.trialId)return null;
 if(!window.trialId&&['reload','back_forward'].includes(performance.getEntriesByType('navigation')[0]?.type))return null;
 return entryMotion();
}
export function entryMotion(){
 let mode=window.amaEntryMotion;
 try{mode??=localStorage.getItem('ama.arrival')}catch{}
 if(mode==='off'||document.hidden||matchMedia('(prefers-reduced-motion: reduce)').matches||intensity()===0)return null;
 return mode==='short'?'short':'full';
}

export function showArrival(mode,label='推演開始'){
 if(!mode||document.getElementById('arrival'))return;
 const root=document.createElement('dialog');
 root.id='arrival';root.setAttribute('aria-label',label);
 root.innerHTML='<div class="passage" aria-hidden="true"><canvas width="1600" height="900"></canvas><div class="beacon"></div><div class="scan"></div><div class="sweep"></div><div class="tuning"></div></div><button id="skipArrival" type="button">スキップ　›</button>';
 const film=root.firstElementChild,plate=film.querySelector('canvas');
 const beacon=film.querySelector('.beacon'),grid=film.querySelector('.sweep'),band=film.querySelector('.tuning');
 let scene,frame,watchdog,done=false,started=0,previous=0,slow=0,reduced=false;
 const stop=new AbortController(),opts={capture:true,signal:stop.signal};
 const quality=qualityTier(),clamp=t=>Math.max(0,Math.min(1,t));
 let noise=intensity();
 try{if(localStorage.getItem('ama.signal')==='off')noise=0}catch{}
 function close(){
   if(done)return;
   done=true;stop.abort();clearTimeout(watchdog);cancelAnimationFrame(frame);
   document.documentElement.classList.remove('in-flight','dissolving');
   root.close();root.remove();
   scene?.dispose();scene=null;plate.width=plate.height=0;
 }
 function skip(e){
   e.preventDefault();e.stopImmediatePropagation();close();
 }
 function keys(e){
   if(['Escape','Enter',' '].includes(e.key))skip(e);
   else if(e.key!=='Tab'){e.preventDefault();e.stopImmediatePropagation()}
 }
 document.body.append(root);
 root.addEventListener('click',skip,opts);
 root.addEventListener('cancel',skip,opts);
 root.addEventListener('close',close,opts);
 window.addEventListener('keydown',keys,opts);
 window.addEventListener('pagehide',close,opts);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)close()},opts);
 grid.style.opacity=beacon.style.opacity=plate.style.opacity=0;
 try{root.showModal()}catch{close();return}
 if(mode==='full')document.documentElement.classList.add('in-flight');
 // Preparatory work must not consume the film clock. Both have independent limits.
 watchdog=setTimeout(close,4900);
 const draw=(t)=>{
  if(done)return;
  try{
   if(!started){
     started=t;clearTimeout(watchdog);
     watchdog=setTimeout(close,scene?6700:1500);
   }
   const elapsed=t-started;
   const p=elapsed/(scene?4400:680);
   if(p>=1){close();return}
   if(scene&&p>.57&&document.documentElement.classList.contains('in-flight')){
     document.documentElement.classList.replace('in-flight','dissolving');
   }
   const transfer=scene?clamp((p-.68)/.32):p;
   const fade=clamp((transfer-.28)/.69);
   film.style.opacity=1-fade*fade*(3-2*fade);
   grid.style.opacity=Math.sin(transfer*Math.PI)*.88;
   grid.style.transform='scale('+(1.18-.18*transfer)+')';
   const scan=clamp(1-Math.abs(transfer-.34)*6.2);
   band.style.opacity=scan*noise;
   band.style.transform='translateY('+((transfer-.34)*260)+'%)';
   film.style.transform='translateX('+Math.floor(scan*noise*Math.sin(24*transfer)*7)+'px)';
   if(transfer>0)film.style.filter='grayscale('+Math.min(.95,transfer*1.8)+')';
   if(scene && (!previous||t-previous>=(quality==='low'||scene.software?40:28))){
     if(previous&&t-previous>80&&++slow>=3&&!reduced){
       scene.resize(704);reduced=true;
     }
     previous=t;
     const b=scene.draw(clamp(p/.91),elapsed/1000);
     if(!b){frame=requestAnimationFrame(draw);return}
     beacon.style.left=b.x*100+'%';beacon.style.top=b.y*100+'%';
     beacon.style.width=4+9*p+'%';beacon.style.opacity=.57+.34*Math.cos(13*p)+scan;
   }
   frame=requestAnimationFrame(draw);
  }catch{close()}
 };
 async function start(){
  if(mode==='full'){
   try{
    const [{drawHorizon},engine]=await Promise.all([
      import('../js/polar-title.js?v=5930r45'),import('./tactical-gl.js?v=5930r412')]);
    if(done)return;
    const ctx=plate.getContext('2d',{willReadFrequently:true});
    let snapshot;
    if(window.amaHorizon){
      try{snapshot=await createImageBitmap(window.amaHorizon)}catch{}
    }
    if(snapshot){
      try{if(!done)ctx.drawImage(snapshot,0,0)}finally{snapshot.close()}
    }else if(!done)await drawHorizon(ctx,true,stop.signal);
    if(done)return;
    plate.style.opacity=1;
    scene=engine.makePassage(quality);
    scene.resize(Math.min(innerWidth*devicePixelRatio,quality==='high'?1640:1240));
    scene.canvas.addEventListener('webglcontextlost',close,opts);
    film.insertBefore(scene.canvas,beacon);
    root.dataset.backend=scene.canvas.dataset.backend;
   }catch{
    if(done)return;
    scene?.dispose();scene=null;
   }
  }
  if(!scene){
   plate.style.opacity=0;
   film.style.background='#101827';
   document.documentElement.classList.remove('in-flight');
  }
  root.dataset.motion=scene?'full':'short';
  frame=requestAnimationFrame(draw);
 }
 start().catch(close);
}
