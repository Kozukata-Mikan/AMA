// A moving index on the empty side of the command rail. Never introduce a
// ninth rail child: the application measures and repositions each child.
const shapes={
 progress:['M3 6h18','M3 12h12','M3 18h7','M17 15l4 3-4 3z'],
 movement:['M3 11 21 3l-8 18-2-8z','M1 16l-4 4M8 22l-4 4'],
 attack:['M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0','M12 2v6m0 8v6M2 12h6m8 0h6'],
 units:['M12 3 3 8l9 5 9-5z','M3 12l9 5 9-5','M3 16l9 5 9-5'],
 formations:['M9 3h6v5H9z','M12 8v4M6 16v-4h12v4','M3 16h6v5H3zM15 16h6v5h-6z'],
 aviation:['M12 2l2 7 8 5v2l-9-2v5l3 2-4-1-4 1 3-2v-5l-9 2v-2l8-5z','M5 16v9m14-9v9'],
 support:['M9 9V3h6v6','M15 9h6v6h-6','M15 15v6H9v-6','M9 15H3V9h6'],
 reference:['M4 3h16v18H4z','M8 8h8M8 12h8M8 16h4']
};
export function mountCommands(){
 const $=s=>document.querySelector(s), rail=$('.cd-rail'),steps=$('.cd-steps'),rim=$('.glass-horizon');
 if(!rail||!steps||!rim||rail.hasAttribute('data-needle'))return;
 const keys=Array.from(rail.querySelectorAll('button[data-command]')),ctrl=$('#effectStrength'),curve=$('#glassCurve');
 const abort=new AbortController(), on=(el,event,fn,opts)=>el?.addEventListener(event,fn,{...opts,signal:abort.signal});
 const ns='http://www.w3.org/2000/svg',elements=[];
 for(const key of keys){
   const svg=key.querySelector('svg'),ds=shapes[key.dataset.command];
   if(!svg||!ds)continue;
   const group=document.createElementNS(ns,'g');group.classList.add('rail-signal');
   for(const d of ds){const p=document.createElementNS(ns,'path');p.setAttribute('d',d);group.append(p)}
   svg.append(group);elements.push(group);
 }
 const sync=()=>{
   const live=ctrl?.value!=='0';
   document.documentElement.dataset.motion=live?'on':'off';
   document.body.toggleAttribute('data-rail-live',live);
 };
 sync();
 const glints=Array.from(steps.querySelectorAll('button'),step=>{
   const glint=document.createElement('i');
   glint.setAttribute('aria-hidden','true');glint.className='fx-watch';step.append(glint);return glint;
 });
 on(ctrl,'input',sync);
 const compact=matchMedia('(max-width:959px), (max-height:589px)');
 let ticket=0;
 // Trace the existing lens poses only when the deck is resized or reprojected.
 // CSS interpolates the tiny pointer along that path, including mid-flight retargets.
 function shape(){
   ticket=0;
   if(compact.matches||!rail.hasAttribute('data-rim-fit')||!document.body.classList.contains('cd-fold')||!rail.offsetWidth){
     rail.removeAttribute('data-needle');return;
   }
   let path='',last,dist=0;
   const positions=keys.map(key=>{
     const dx=parseFloat(key.style.getPropertyValue('--rim-pose').split('(')[1])||0;
     const x=key.offsetLeft+dx+1,y=key.offsetTop+key.offsetHeight/2;
     if(last)dist+=Math.hypot(x-last.x,y-last.y);
     path+=(last?'L':'M')+x.toFixed(2)+' '+y.toFixed(2);last={x,y};return dist
   });
   if(!dist)return;
   rail.style.setProperty('--rail-arc','path("'+path+'")');
   rail.setAttribute('data-needle','');
   positions.forEach((d,i)=>keys[i].dataset.stop=(d*100/dist).toFixed(3)+'%');
   const cur=rail.querySelector(':is(:hover,:focus-visible)[data-command]');
   if(cur)aim(cur);
 }
 function schedule(){if(!ticket)ticket=requestAnimationFrame(shape)}
 const observer=new ResizeObserver(schedule);observer.observe(rail);
 const poses=new MutationObserver(schedule);poses.observe(rail,{attributes:true,attributeFilter:['data-rim-fit']});
 for(const key of keys)poses.observe(key,{attributes:true,attributeFilter:['style']});
 on(window,'resize',schedule);on(curve,'input',schedule);schedule();
 let exit;
 function aim(key){
   if(!key.dataset.stop)return;
   clearTimeout(exit);
   rail.style.setProperty('--rail-stop',key.dataset.stop);
   rail.toggleAttribute('data-point',true);
 }
 function leave(){
   clearTimeout(exit);
   exit=setTimeout(()=>rail.removeAttribute('data-point'),85);
 }
 for(const key of keys){
   on(key,'pointerenter',()=>aim(key));on(key,'pointerleave',leave);
   on(key,'focus',()=>{if(key.matches(':focus-visible'))aim(key)});on(key,'blur',leave);
 }
 // A short glint passes the fixed compass notch only after a real horizontal
 // drag. No pointermove listener, refresh loop or selection effect.
 const glass=document.createElement('i');glass.className='rail-bearing';rim.append(glass);
 let start,glint;
 on($('#map'),'pointerdown',e=>{if(e.isPrimary&&e.button===0)start={id:e.pointerId,x:e.clientX}}, {capture:true});
 on(window,'pointercancel',()=>{start=null},{capture:true});
 on(window,'pointerup',e=>{
   if(!start||e.pointerId!==start.id)return;
   const dx=e.clientX-start.x;start=null;
   if(Math.abs(dx)<35||compact.matches||document.documentElement.dataset.motion==='off'||ctrl?.value==='0'||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
   const x=Math.sign(dx)*36;
   glint?.cancel();
   glint=glass.animate([{transform:'translateX('+(-x)+'px)',opacity:0},{opacity:.72,offset:.38},{transform:'translateX('+x+'px)',opacity:0}],{duration:380,easing:'ease-out'});
 },{capture:true});
 return ()=>{
  abort.abort();observer.disconnect();poses.disconnect();clearTimeout(exit);cancelAnimationFrame(ticket);
  glint?.cancel();glints.forEach(el=>el.remove());delete document.documentElement.dataset.motion;
  glass.remove();elements.forEach(el=>el.remove());rail.removeAttribute('data-needle');rail.removeAttribute('data-point');
  document.body.removeAttribute('data-rail-live');
 };
}
