import {firstPaint,animating,changePage} from './station-air.js';
// Project live controls, not a bitmap. The browser handles focus, hit testing,
// selection and scrolling in the same coordinate system as the painted panel.
import {panelTint} from './panel-tint.js?v=5928';
const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));

export function panelProjection({left,top,width:w,height:h},vw,vh,curve){
 if(!curve||!w||!h||w*h*2>=vw*vh)return null;
 const u=clamp((2*left+w)/vw-1,-1,1),v=clamp((2*top+h)/vh-1,-1,1);
 const k=clamp(curve,0,1.35);
 // The outer rim is nearer the viewer. Reduce the taper for wide, shallow
 // menus and bound foreshortening to keep the smallest type legible.
 const px=-clamp(u*.49*w/vw*k,-.105,.105)/(w/2);
 // The central reading surface leans back slightly. Fade this pitch out
 // near the side rails, where corresponding panels should be mirror images.
 const pitch=.04*Math.max(0,1-4*u*u);
 const py=clamp((pitch-v*.22)*h/vh*k,-.058,.058)/(h/2);
 const roll=u*v*.15*k;
 const a=-roll*.45, b=roll*Math.min(1,1.15*h/w);
 // Normalize the four projected corners inside the original layout box.
 // Neither a resize grip nor a menu against the viewport edge can drift out.
 const xs=[],ys=[];
 for(const x of [-w/2,w/2])for(const y of [-h/2,h/2]){
  const z=1+px*x+py*y;
  xs.push((x+a*y)/z);ys.push((b*x+y)/z);
 }
 function fit(values,size){
  const min=Math.min(...values),max=Math.max(...values),scale=size/(max-min);
  return [scale,-(min+max)*scale/2];
 }
 const [sx,tx]=fit(xs,w),[sy,ty]=fit(ys,h);
 const matrix=[
  sx+tx*px,b*sy+ty*px,0,px,
  a*sx+tx*py,sy+ty*py,0,py,
  0,0,1,0,tx,ty,0,1
 ];
 const bow=Math.min(15,3+17*(h/vh)**2)*k;
 return {matrix,side:u<-.1?'left':u>.1?'right':'center',bow};
}

const panels=[
 '.workspace>aside.tool-sidebar','.uc-card','.ml-card','.ml-panel','.ml-menu',
 '.cd-menu','.cd-more>div','.cd-options>div','#wxForecast',
 'dialog:is(.wb-dialog,.formation-board,.formation-dialog,.fleet-status-dialog,.simulation-save-dialog,.sim-rulebook,.ama-goals,#battleReportDialog,.aviation-board,.support-board)'
].join(',');
export function mountLensPanels(){
 const root=document.body,curve=document.getElementById('glassCurve');
 if(!curve)return;
 const tracked=new Set(),moving=new WeakMap(),poses=new WeakMap();
 // A native resizer reprojects every mouse delta when the perspective
 // changes mid-drag. Track the grip in viewport pixels until pointerup,
 // including if the pane crosses the half-screen threshold.
 const abort=new AbortController(),opts={signal:abort.signal,capture:true};
 let grip;
 function beginResize(e){
  const el=e.target;
  if(e.button||!e.isPrimary||!el.matches('.tool-sidebar,.uc-card,.ml-card')||!+curve.value)return;
  const w=el.offsetWidth,h=el.offsetHeight;
  if(e.offsetX<w-16||e.offsetY<h-16)return;
  const resize=getComputedStyle(el).resize;
  if(resize!=='horizontal'&&resize!=='both')return;
  e.preventDefault();
  grip={el,id:e.pointerId,w,h,x:e.clientX,y:e.clientY,both:resize==='both'};
  if(el.matches('.ml-card')&&!el.style.left)el.style.left=el.offsetLeft+'px';
  el.setPointerCapture(e.pointerId);
 }
 function drag(e){
  if(grip?.id!==e.pointerId)return;
  const {el,w,h,x,y,both}=grip;
  el.style.width=Math.max(1,w+e.clientX-x)+'px';
  if(both)el.style.height=Math.max(1,h+e.clientY-y)+'px';
 }
 function endResize(e){if(grip?.id===e.pointerId)grip=null}
 root.addEventListener('pointerdown',beginResize,opts);
 root.addEventListener('pointermove',drag,opts);
 root.addEventListener('lostpointercapture',endResize,opts);
 root.addEventListener('toggle',e=>{
  // Closed <details> may keep a cached content box and skip resize on reopen.
  if(e.target.matches('.cd-options,.cd-more,dialog'))schedule();
  if(e.target.open&&e.target.matches('.tool-sidebar details,.uc-body details')){
   const first=e.target.querySelector(':scope>summary + *');
   if(first&&first.getBoundingClientRect().height>0)changePage(first);
  }
 },opts);
 let ticket=0;
 function schedule(){if(!ticket)ticket=requestAnimationFrame(layout)}
 function clear(el){
  if(!el.hasAttribute('data-lens-panel'))return;
  poses.delete(el);
  el.removeAttribute('data-lens-panel');
  el.style.removeProperty('--panel-pose');el.style.removeProperty('--panel-bow');
 }
 function layout(){
  ticket=0;
  project(tracked);
 }
 function project(elements){
  const k=+curve.value/100;
  const plans=[];
  for(const el of elements){
   // Projection preserves the bounding box. Classify using the untransformed
   // area even while a user resizes the panel across the half-screen mark.
   const width=el.offsetWidth,height=el.offsetHeight;
   // Preserve the last pose while display:none. The observer will
   // recheck the size and position before the next visible frame.
   if((!width||!height)&&k)continue;
   if(!k||width*height*2>=innerWidth*innerHeight){
    if(poses.has(el))plans.push([el,null]);
    continue;
   }
   if(animating(el))continue;
   const rect=el.getBoundingClientRect();
   const left=Math.round(rect.left),top=Math.round(rect.top);
   const key=[width,height,left,top,innerWidth,innerHeight,k].join(',');
   if(poses.get(el)===key)continue;
   poses.set(el,key);
   plans.push([el,panelProjection({width,height,left,top},innerWidth,innerHeight,k)]);
  }
  for(const [el,p] of plans){
   if(!p){clear(el);continue}
   el.dataset.lensPanel=p.side;
   el.style.setProperty('--panel-bow',p.bow.toFixed(2)+'px');
   el.style.setProperty('--panel-pose','matrix3d('+p.matrix.join(',')+')');
  }
 }
 // Apply curvature before the first paint of the opened panel. Transforms
 // and corner radii don't resize its observed layout box.
 // The glass deck derives its colour in CSS. Skip the legacy blue texture
 // and all of its resize writes when the deck is mounted.
 const tint=root.classList.contains('glass-deck')?null:panelTint();
 const sizes=new ResizeObserver(entries=>{
  const visible=entries.filter(entry=>tracked.has(entry.target));
  project(visible.map(entry=>entry.target));
  for(const entry of visible){
   tint?.(entry);
   firstPaint(entry.target,entry.contentRect.width>0&&entry.contentRect.height>0,schedule);
  }
 });
 // Follow the position of draggable cards and context menus only. Do not
 // observe map mutations or rerun layout on the simulation's animation clock.
 const moves=new MutationObserver(records=>{
  for(const {target:el} of records){
   const at=el.style.left+','+el.style.top;
   if(moving.get(el)!==at){moving.set(el,at);schedule()}
  }
 });
 function watch(el){
  if(tracked.has(el))return;
  tracked.add(el);sizes.observe(el);
  if(el.matches('.uc-card,.ml-card,.ml-menu,.cd-menu')){
   moves.observe(el,{attributes:true,attributeFilter:['style']});
  }
 }
 root.querySelectorAll(panels).forEach(watch);
 const additions=new MutationObserver(records=>{
  for(const record of records){
   for(const el of record.removedNodes)if(tracked.delete(el)){
    firstPaint(el,false);sizes.unobserve(el);moving.delete(el);clear(el);
   }
   for(const el of record.addedNodes)if(el.matches?.(panels))watch(el);
  }
 });
 additions.observe(root,{childList:true});
 window.addEventListener('resize',schedule);curve.addEventListener('input',schedule);
 schedule();
 return ()=>{
  abort.abort();cancelAnimationFrame(ticket);sizes.disconnect();moves.disconnect();additions.disconnect();
  window.removeEventListener('resize',schedule);curve.removeEventListener('input',schedule);
  tint?.dispose?.();
  tracked.forEach(el=>{clear(el);el.style.removeProperty('--tint-size')});
 };
}
