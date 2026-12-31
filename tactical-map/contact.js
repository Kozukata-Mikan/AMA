import {chartInput} from './chart-surface.js?v=5930r46';

// Hover reads only the current chart's own rendered symbols. It never
// selects, targets or queries an unobserved unit, even for a crowded label.
export function mountContact(){
 const map=document.getElementById('map'),root=document.documentElement,body=document.body;
 if(!map)return ()=>{};
 const plane=map.parentElement;
 const editing=body.matches('.ui-custom');
 const tray=editing?document.querySelector('.wb-tray'):null;
 const calm=matchMedia('(prefers-reduced-motion: reduce)');
 const beam=document.createElementNS('http://www.w3.org/2000/svg','path');
 for(const [k,v] of Object.entries({class:'contact-glint',pathLength:100,fill:'none',stroke:'currentColor','stroke-linecap':'round','stroke-width':1.7,'stroke-dasharray':'23 125','aria-hidden':'true','pointer-events':'none'}))beam.setAttribute(k,v);
 let unit=null,label=null,run=null,frame=0,last;
 function blocked(){
  return root.dataset.motion!=='on'||body.matches('.gaze-only,.engagement-busy,.engagement-sequence,.switching')||
    map.matches('.dragging,.camera-moving,.terrain-editing,.unit-deploying')||tray?.hidden===false||plane.classList.contains('in-flight');
 }
 function clear(){
  if(frame){cancelAnimationFrame(frame);frame=0;last=null}
  if(!unit)return;
  map.contactTip?.(null);
  run?.cancel();run=null;beam.remove();
  unit.removeAttribute('data-flyby');label?.removeAttribute('data-flyby');
  unit=label=null;
 }
 // SVG displacement moves paint, not the DOM hit tree. Use the same
 // inverse as chart clicks. At most one hit per active pointer frame,
 // never a marker scan or a requestAnimationFrame loop at rest.
 function over(e){
  if(e.pointerType==='touch'||e.buttons||!e.isPrimary||root.dataset.motion!=='on'){clear();return}
  last=e;
  if(!frame)frame=requestAnimationFrame(pick);
 }
 function pick(){
  frame=0;
  const e=last;last=null;
  if(blocked()){clear();return}
  const {x,y}=chartInput(map,e);
  let target=e.target;
  if(x!==e.clientX||y!==e.clientY){
   target=document.elementFromPoint(x,y);
   if(!map.contains(target))target=document.elementsFromPoint(x,y).find(n=>map.contains(n));
  }
  const hit=target?.closest('.unit[data-instance-id],.ml-pile,.ml-caption');
  const u=hit?.contactSymbol||hit;
  if(u===unit)return;
  clear();
  if(!u||!u.isConnected||u.classList.contains('ml-locked')||u.style.display==='none')return;
  const mode=calm.matches?'quiet':'lit';
  unit=u;unit.setAttribute('data-flyby',mode);map.contactTip?.(u);
  const box=map.contactCaption?.(u);
  if(!box?.isConnected)return;
  label=box;label.setAttribute('data-flyby',mode);
  if(mode==='quiet')return;
  const lead=box.parentElement.firstElementChild;
  if(lead?.localName!=='path'||lead.getAttribute('stroke')!=='currentColor')return;
  beam.setAttribute('d',lead.getAttribute('d'));lead.after(beam);
  const animation=run=beam.animate([{strokeDashoffset:'23',opacity:.3},{strokeDashoffset:'-24',opacity:1,offset:.32},{strokeDashoffset:'-101',opacity:.14}],{duration:182,easing:'cubic-bezier(.19,.41,.53,1)'});
  animation.onfinish=()=>{if(run===animation){beam.remove();run=null}};
 }
 const ac=new AbortController(),opt={signal:ac.signal,capture:true,passive:true};
 map.addEventListener('pointerover',over,opt);
 map.addEventListener('pointermove',over,opt);
 map.addEventListener('layerspainted',()=>{
  if(!unit)return;
  if(!unit.isConnected||unit.style.display==='none'||unit.classList.contains('ml-locked'))return clear();
  if(label&&!label.isConnected){
   // The editor's first card preview can load a font and remeasure names.
   // Keep the highlight on the same live marker without replaying its pulse.
   const next=editing&&map.contactCaption?.(unit);
   if(!next?.isConnected||next.contactSymbol!==unit)return clear();
   label=next;label.setAttribute('data-flyby',calm.matches?'quiet':'lit');
  }
 },opt);
 for(const name of ['wheel','pointerdown','pointercancel','pointerleave','chartunitsupdated'])map.addEventListener(name,clear,opt);
 // Editor drag handlers take capture and can consume pointerdown on the map.
 if(editing)window.addEventListener('pointerdown',clear,opt);
 window.addEventListener('blur',clear,opt);
 document.addEventListener('visibilitychange',clear,opt);
 calm.addEventListener('change',clear,opt);
 const gate=new MutationObserver(()=>{if(unit&&blocked())clear()});
 gate.observe(root,{attributes:true,attributeFilter:['data-motion']});
 if(tray)gate.observe(tray,{attributes:true,attributeFilter:['hidden']});
 for(const el of [body,map,plane])gate.observe(el,{attributes:true,attributeFilter:['class']});
 return ()=>{clear();ac.abort();gate.disconnect()};
}
