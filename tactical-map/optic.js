import {word} from './focus-words.js';
// A card observes the same authorised scene, meshes, lighting and local terrain as
// the full receiver. It never sets map selection or edits an order.
import {receiverCamera} from './receiver-camera.js';
import {gazeCompatibility,receiverStrength,intensity} from './visual-settings.js?v=5930r3s';
import {weatherScene} from './weather-map.js?v=5918';
import {deckCounts} from './gaze-layout.js?v=5930r32';
import {observedModel} from './gaze-observation.js';
import {makeTerrainRenderGrid,terrainRenderWindow} from './terrain-render-grid.js?v=5930r44';
import {getVerticalExaggeration} from './relief-display.js';

const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
const neighbourCap=24;
const sceneCache=new WeakMap();
function decks(scene){
 if(!sceneCache.has(scene))sceneCache.set(scene,deckCounts(scene.instances));
 return sceneCache.get(scene);
}
function knownUnit(u){
 return u?.observationLevel==='identified'&&!u.aviationStored&&Number.isFinite(u.x)&&Number.isFinite(u.y);
}
function model(u,z,parked,selected){
 return {...observedModel(u,z,parked),name:'',size:1.24,selected};
}
// Retain at most a local handful of meshes, never a second full-world layer.
function capture(scene,id,height){
 const {terrain,environment}=scene;
 const unit=scene.instances.find(u=>u.instanceId===id);
 if(!knownUnit(unit))return null;
 const inBounds=u=>Math.abs(u.x)<=terrain.width/2&&Math.abs(u.y)<=terrain.height/2;
 const z=height(unit);if(!inBounds(unit)||!Number.isFinite(z))return null;
 const holds=decks(scene),subject=model(unit,z,holds,true);
 const radius=clamp((subject.form?.length??1)*32,38,96),near=[];
 for(const u of scene.instances){
  if(u===unit||!knownUnit(u)||!inBounds(u))continue;
  const d=(unit.x-u.x)**2+(unit.y-u.y)**2;
  if(d>radius*radius||near.length===neighbourCap&&d>=near.at(-1).d)continue;
  const altitude=height(u);if(!Number.isFinite(altitude)||Math.abs(altitude-z)>radius)continue;
  let i=near.length;while(i&&d<near[i-1].d)i--;
  near.splice(i,0,{d,u,z:altitude});
  if(near.length>neighbourCap)near.pop();
 }
 const weather={...weatherScene(environment,terrain,true),day:environment.day,time:environment.time};
 return {terrain,weather,subject,items:[subject,...near.map(n=>model(n.u,n.z,holds,false))]};
}
function footprint(s){
 let unit=s.form?.ship?2.86:s.form?.kind==='wing'?3.9:3.7;
 return s.size*unit*(s.form?.length??1);
}
// The UI permits one live lens at a time. Switching cards in quick succession
// may reuse one suspended receiver, only within the same observed snapshot.
// A new camera is painted before the pooled canvas is allowed to become visible.
let parkedLens=null;
function takeLens(){
 const old=parkedLens;
 if(old){
  parkedLens=null;clearTimeout(old.timeout);
  old.canvas.removeEventListener('webglcontextlost',discardLens);
  window.removeEventListener('pagehide',discardLens);
  document.removeEventListener('visibilitychange',discardLens);
 }
 return old;
}
function discardLens(){
 takeLens()?.controller.dispose();
}
function parkLens(controller,canvas,snapshot,forceCPU){
 discardLens();
 controller.suspend();canvas.style.visibility='hidden';canvas.remove();
 parkedLens={controller,canvas,snapshot,forceCPU,timeout:setTimeout(discardLens,4500)};
 canvas.addEventListener('webglcontextlost',discardLens,{once:true});
 window.addEventListener('pagehide',discardLens,{once:true});
 document.addEventListener('visibilitychange',discardLens,{once:true});
}
export function watchUnit(element,{store,id,height}){
 const abort=new AbortController(),listen=(target,name,fn,more={})=>target?.addEventListener(name,fn,{...more,signal:abort.signal});
 const screen=document.createElement('div');
 screen.style.cssText='position:absolute;inset:0;overflow:hidden;cursor:grab;touch-action:none;isolation:isolate;user-select:none;-webkit-user-select:none';
 screen.tabIndex=0;
 screen.className='optic-lens';
 const text=t=>globalThis.amaTranslate?.(t)??t;
 screen.setAttribute('aria-label',text(word('拖动旋转，滚轮缩放，双击复位')));
 const surface=document.createElement('div');
 surface.style.cssText='position:absolute;inset:0;pointer-events:none';
 screen.append(surface);
 element.prepend(screen);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let stopped=false,frame=0,active=true,loading=false,forceCPU=gazeCompatibility(),controller,engine,canvas,snapshot,scene;
 let lastTerrain,lastKey,zoom=1,pitch=null,turn=0,drag,clearDrag,low=false;
 const host=element.closest('.uc-card');
 const notFolded=()=>!document.body.classList.contains('gaze-only')&&
  (!host||!document.body.matches('.aid-active,.sight-active,.sight-draft')||host.dataset.lensPanel==='right');
 const visible=()=>notFolded()&&!stopped&&!document.hidden&&active&&surface.isConnected&&surface.clientWidth>0&&surface.clientHeight>0&&!document.querySelector('dialog[open]');
 let lastWidth=0,lastHeight=0;
 const live=()=>!reduced.matches&&intensity()>0;
 function unload(reuse=false){
  const old=controller,node=canvas;controller=canvas=lastTerrain=lastKey=null;
  if(node)node.removeEventListener('webglcontextlost',onLoss);
  if(old&&reuse&&node&&snapshot&&!document.hidden)parkLens(old,node,snapshot,forceCPU);
  else old?.dispose();
  surface.replaceChildren();
 }
 function onLoss(e){if(e.target===canvas&&!stopped){forceCPU=true;unload();queue()}}
 function mount(){
  // The mini view has its own controls and framing. Do not attach the main
  // receiver's full-size time/caption overlay or duplicate its #gazeHud id.
  const old=takeLens();
  if(old&&old.snapshot===snapshot&&old.forceCPU===forceCPU){
   controller=old.controller;canvas=old.canvas;
  }else{
   old?.controller.dispose();
   const detached=document.createElement('div');
   controller=engine.chart(detached,forceCPU,true);
   canvas=detached.querySelector('canvas[data-backend]');
  }
  surface.replaceChildren(canvas);
  canvas.addEventListener('webglcontextlost',onLoss,{once:true});
 }
 function unavailable(){
  unload();scene=snapshot=null;
  const msg=document.createElement('span');
  msg.style.cssText='position:absolute;inset:0;display:grid;place-items:center;color:#b5c6d3;font-size:14px';
  msg.textContent=text('観測不可');surface.replaceChildren(msg);element.dataset.signal='lost';
 }
 function queue(){
  if(stopped||frame)return;
  controller?.suspend();
  frame=requestAnimationFrame(paint);
 }
 function paint(){
  frame=0;
  if(!visible())return;
  if(!engine){
   if(!loading){loading=true;import('./tactical-gl.js?v=5930r47b').then(m=>{if(stopped)return;engine=m;queue()},()=>{if(!stopped)unavailable()})}
   return;
  }
  try{
   const next=store.getSceneSnapshot();
   if(next!==snapshot){scene=capture(next,id,height);snapshot=next}
   if(!scene){unavailable();return}
   if(!controller)mount();
   const {subject:s,terrain,items,weather}=scene,software=canvas.dataset.backend!=='webgl2';
   const w=lastWidth=surface.clientWidth,h=lastHeight=surface.clientHeight;
   const factor=software?(low?.9:clamp(564/w,1,1.5)):1;
   const width=Math.round(w*factor),heightPx=Math.round(h*factor);
   const optics=receiverCamera(s,1,terrain),cam=optics.camera;
   // A front rank and a command vehicle occupy only the forward half of
   // the land formation. Centre the lens on them without moving the marker.
   const land=s.form?.layout?.plan?.branch==='army';
   const sections=land?s.form.layout.plan.sections:null;
   const vanguard=sections?.[0]&&!sections.some((x,i)=>x&&i!==0&&i!==4);
   pitch??=land?33:24;
   cam.pitch=pitch;cam.yaw=turn-s.heading+(s.form?.ship?-118:-133);
   const basis=optics.basis(),vertical=getVerticalExaggeration();
   const extent=footprint(s)*(vanguard?.83:1);
   const k=Math.min(width*.73,heightPx*1.43)*zoom/(extent*basis.k);
   // Keep the selected hull on the same sight-line during orbit, including
   // terrain altitude / exaggeration. Only this private camera is translated.
   const base=s.z*vertical;
   const offset=(heightPx*(s.form?.ship?.059:.045)/(basis.k*k)+base*basis.up)/basis.down;
   const fore=vanguard?s.size*s.form.length*(sections[4]?.45:.82):0;
   const angle=s.heading*Math.PI/180;
   const center={x:s.x-basis.s*offset+fore*Math.sin(angle),y:s.y-basis.c*offset-fore*Math.cos(angle)};
   Object.assign(cam,center,{zoom:k});
   const win=terrainRenderWindow(terrain,{x:0,y:0,scale:1},{x:-width/2,y:-heightPx/2,width,height:heightPx},64,8,(p,z)=>optics.ground(p.x,p.y,z*vertical,basis));
   const grid=lastTerrain!==terrain||lastKey!==win.key?()=>makeTerrainRenderGrid(terrain,win):null;
   controller.update({basis,center,items,width,height:heightPx,zoom:k,vertical,grid,colored:true,
    weather:{...weather,showEffects:document.getElementById('wxEffects')?.checked!==false},
    opacity:1,submerged:s.z<0,terrainKey:win.key,terrainSource:terrain,
    quality:'standard',crt:receiverStrength(),motion:!low&&!reduced.matches,frameRate:30});
   lastTerrain=terrain;lastKey=win.key;
   if(canvas.style.visibility)canvas.style.visibility='';
   if(element.dataset.signal!=='ready'){
    element.dataset.signal='ready';element.dispatchEvent(new Event('optic-ready'));
    if(live())surface.animate([{transform:'scale(1.11)',opacity:.2},{transform:'scale(1)',opacity:1}],{duration:330,easing:'cubic-bezier(.12,.65,.22,1)'});
   }
  }catch(error){
   console.warn('AMA optical receiver',error);
   if(!forceCPU){forceCPU=true;unload();queue()}else unavailable()
  }
 }
 function interactive(){
  low=true;clearTimeout(clearDrag);queue();
  clearDrag=setTimeout(()=>{low=false;queue()},125);
 }
 function reset(){zoom=1;pitch=null;turn=0;low=false;queue()}
 function orbit(dx,dy){turn=(turn+dx*.44)%360;pitch=clamp((pitch??24)-dy*.33,10,82);interactive()}
 function magnify(ratio){zoom=clamp(zoom*ratio,.16,2.35);interactive()}
 listen(screen,'pointerdown',e=>{
  if(drag||e.button===1)return;
  e.preventDefault();e.stopPropagation();screen.focus({preventScroll:true});screen.setPointerCapture(e.pointerId);screen.style.cursor='grabbing';
  drag={id:e.pointerId,x:e.clientX,y:e.clientY};
 });
 listen(screen,'pointermove',e=>{
  if(!drag||drag.id!==e.pointerId)return;
  e.stopPropagation();orbit(e.clientX-drag.x,e.clientY-drag.y);drag.x=e.clientX;drag.y=e.clientY;
 });
 for(const evt of ['pointerup','pointercancel','lostpointercapture'])listen(screen,evt,e=>{if(drag?.id===e.pointerId){drag=null;screen.style.cursor='grab'}});
 listen(screen,'wheel',e=>{e.preventDefault();e.stopPropagation();magnify(Math.exp(-clamp(e.deltaY*(e.deltaMode?16:1),-170,170)*.002))},{passive:false});
 listen(screen,'dblclick',e=>{e.preventDefault();e.stopPropagation();reset()});
 listen(screen,'contextmenu',e=>e.preventDefault());
 listen(screen,'keydown',e=>{
  if(!['Home','ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','-','='].includes(e.key))return;
  e.preventDefault();e.stopPropagation();
  if(e.key==='Home')reset();
  else if(e.key==='+'||e.key==='='||e.key==='-')magnify(e.key==='-'?.9:1.11);
  else orbit(e.key==='ArrowLeft'?-18:e.key==='ArrowRight'?18:0,e.key==='ArrowDown'?16:e.key==='ArrowUp'?-16:0);
 });
 const refresh=()=>{controller?.suspend();if(visible())queue()};
 listen(document,'visibilitychange',refresh);listen(reduced,'change',refresh);
 listen(document.getElementById('wxEffects'),'change',refresh);
 listen(document.getElementById('renderSettings'),'change',()=>{
  if(forceCPU!==gazeCompatibility()){forceCPU=gazeCompatibility();unload()}refresh()
 });
 // Opening unrelated details or changing map drag classes must not restart
 // the scene. Coalesce only actual obstruction/size changes into the next frame.
 const resize=new ResizeObserver(()=>{
  if(surface.clientWidth!==lastWidth||surface.clientHeight!==lastHeight)refresh();
 });resize.observe(screen);
 const intersection=new IntersectionObserver(entries=>{
  const next=entries.at(-1).isIntersecting;
  if(active!==next){active=next;refresh()}
 });
 intersection.observe(screen);
 const modal=new MutationObserver(records=>{
  if(records.some(m=>m.target.localName==='dialog'))refresh();
 });modal.observe(document.body,{attributes:true,subtree:true,attributeFilter:['open']});
 let exposed=notFolded();
 const visibility=new MutationObserver(()=>{
  const next=notFolded();
  if(next!==exposed){exposed=next;refresh()}
 });
 visibility.observe(document.body,{attributes:true,attributeFilter:['class']});
 if(host)visibility.observe(host,{attributes:true,attributeFilter:['data-lens-panel']});
 // Drop old observations immediately, including a switch of observer while the
 // lens is obscured. Do not display the previous side's last frame on resume.
 const unsubscribe=store.subscribe(()=>{
  if(stopped)return;
  const observed=store.getSceneSnapshot();
  if(observed===snapshot)return;
  const seen=observed.instances.find(u=>u.instanceId===id);
  if(!knownUnit(seen)){unavailable();return}
  if(snapshot&&snapshot.controls?.observationSide!==observed.controls?.observationSide)unload();
  snapshot=scene=null;
  refresh();
 });
 element.dataset.signal='pending';queue();
 return function dispose(){
  if(stopped)return;
  stopped=true;clearTimeout(clearDrag);unsubscribe();resize.disconnect();intersection.disconnect();modal.disconnect();visibility.disconnect();abort.abort();
  cancelAnimationFrame(frame);unload(true);screen.remove();
  scene=snapshot=engine=null;delete element.dataset.signal;
 };
}
