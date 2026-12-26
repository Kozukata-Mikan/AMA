import {gazeCompatibility,gazeFrameRate,qualityTier,tiers,receiverStrength,intensity,mountPreferences} from './visual-settings.js?v=5930r3s';
import {deckCounts} from './gaze-layout.js?v=5930r32';
import {weatherScene} from './weather-map.js?v=5918';
import {unprojectDisplayPoint,getVerticalExaggeration} from './relief-display.js';
import {makeTerrainRenderGrid,terrainRenderWindow} from './terrain-render-grid.js?v=595';
import {spatialSymbol,gazeForm} from './unit-icon-renderer.js?v=5930r32';
import {receiverCamera,frameReceiver} from './receiver-camera.js';

// The receiver takes an observed snapshot. Its lens never calls the map's
// selection, order, drag, projection or persistence handlers.
export function mountTacticalView({svg,view,observedScene,weatherEnabled,scene,unitHeight,show}){
 const by=id=>document.getElementById(id);
 const host=by('tacticalSurface'),toggle=by('viewMode'),panel=by('gazeReceiver');
 const exit=by('gazeExit'),lens=by('gazeLens'),scan=by('signalTransition');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const abort=new AbortController(),opts={signal:abort.signal};
 const blocked=new Set(),terrainCache=new Map(),pointers=new Map();
 let chart,frame=0,optics,previous,key,closed=false,dirty=true,items=[],reveal=1,serial=0;
 let lastSize=0;
 let snapshot,weather,animate=false,leaving=false,opening=false;
 mountPreferences(queue);
 const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
 function initial(){
  const {terrain}=scene(),r=svg.getBoundingClientRect(),m=svg.getScreenCTM();
  const fit=view.fullExtent;
  if(fit&&fit.x===view.x&&fit.y===view.y&&fit.scale===view.scale)
   return frameReceiver(items,innerWidth,innerHeight,terrain,getVerticalExaggeration());
  const p=new DOMPoint(r.left+r.width/2,r.top+r.height/2).matrixTransform(m.inverse());
  const center=unprojectDisplayPoint({x:(p.x-view.x)/view.scale,y:(p.y-view.y)/view.scale});
  const scale=view.scale*m.a;
  // Lower the camera into a full-map view. Preserve a close tactical framing.
  const wide=r.width/Math.max(terrain.width,terrain.height);
  return receiverCamera(center,Math.min(scale*3.2,Math.max(scale,wide*1.5)),terrain);
 }
 function collect(){
  snapshot=scene();
  const decks=deckCounts(observedScene().instances),models=by('gazeForms').checked;
  const {terrain,environment}=snapshot;
  weather={...weatherScene(environment,terrain,true),day:environment.day,time:environment.time,showEffects:weatherEnabled()};
  items=[];lastSize=0;
  for(const u of snapshot.instances){
   if(!Number.isFinite(u.x)||!Number.isFinite(u.y)||Math.abs(u.x)>terrain.width/2||Math.abs(u.y)>terrain.height/2)continue;
   const known=u.observationLevel==='identified';
   if(!known&&!['classified','shadow'].includes(u.observationLevel))continue;
   const z=known?unitHeight(u,terrain):0;
   if(!Number.isFinite(z))continue;
   const fx=known&&(u.shipState?.effects??u.observedEffects);
   items.push({id:u.instanceId,x:u.x,y:u.y,z,heading:known?u.heading:0,
    name:u.observationLevel==='shadow'?'未識別':u.name,
    observationLevel:u.observationLevel,side:known?u.side:'unknown',
    form:known&&models?gazeForm(u,decks.get(u.instanceId)):null,
    symbol:known?spatialSymbol(u):{shadow:true},
    air:known&&u.branch==='air',
    heavy:known&&(u.shipState?.status==='heavy'||u.aircraftState?.status==='heavy')&&!u.underwater,
    fire:!!fx?.fire,flood:!!fx?.flooding,wreck:known&&u.shipState?.status==='sunk'});
  }
 }
 function render(){
  frame=0;if(!chart||closed||!panel.open)return;
  try{
   if(dirty||snapshot!==scene()){collect();dirty=false}
   const {terrain}=snapshot,{camera}=optics;
   const {zoom,pitch}=camera,width=host.clientWidth,height=host.clientHeight;
   if(!width||!height||!zoom)return;
   const vertical=getVerticalExaggeration(),basis=optics.basis(pitch+(Math.max(65,pitch)-pitch)*(1-reveal));
   const center={x:camera.x,y:camera.y},quality=qualityTier();
   const win=terrainRenderWindow(terrain,{x:0,y:0,scale:1},{x:-width/2,y:-height/2,width,height},tiers[quality].cells,16,
      (p,z)=>optics.ground(p.x,p.y,z*vertical,basis));
   const next=quality+':'+win.key;
   let grid=null;
   if(previous!==terrain)terrainCache.clear();
   if(previous!==terrain||key!==next){
    grid=terrainCache.get(next)??makeTerrainRenderGrid(terrain,win);
    terrainCache.delete(next);terrainCache.set(next,grid);
    if(terrainCache.size>3)terrainCache.delete(terrainCache.keys().next().value);
   }
   previous=terrain;key=next;
   const size=Math.max(1.24,Math.min(6,4/zoom));
   if(size!==lastSize){
    lastSize=size;
    for(const u of items)u.size=size;
   }
   chart.update({reveal,quality,frameRate:gazeFrameRate(),terrainSource:terrain,terrainKey:next,weather,crt:receiverStrength()*reveal,
    items,grid,center,width,height,zoom,basis,vertical,colored:true,opacity:1,
    submerged:items.some(u=>u.z<0&&u.observationLevel==='identified'&&
     Math.hypot(u.x-center.x,u.y-center.y)*zoom<Math.min(width,height)*.21),
    motion:!reduced.matches&&!document.hidden});
   Object.assign(by('gazeHud').dataset,{center:[camera.x,camera.y].join(','),pitch,yaw:camera.yaw,zoom});
  }catch(error){fail(error)}
 }
 function queue(rebuild=false){
  dirty||=!!rebuild;
  if(!chart||frame||closed)return;
  chart.suspend?.();
  frame=requestAnimationFrame(render);
 }
 function finish(){
  ++serial;pointers.clear();cancelAnimationFrame(frame);frame=0;
  const old=chart;chart=null;
  scan.classList.remove('signal-on');panel.classList.remove('switching','into-gaze','into-focus');
  document.body.classList.remove('gaze-only');
  for(const el of blocked)el.inert=false;
  blocked.clear();
  toggle.disabled=false;toggle.setAttribute('aria-pressed','false');
  opening=leaving=false;exit.disabled=false;
  if(panel.open)panel.close();
  old?.dispose();host.replaceChildren();
  terrainCache.clear();previous=key=snapshot=weather=null;items=[];dirty=true;
 }
 function fail(error){console.warn(error);finish();show('遥望を開けませんでした。集中に戻りました。',true)}
 function transition(enter){
  panel.classList.remove('switching','into-gaze','into-focus');scan.classList.remove('signal-on');
  animate=by('signalEnabled').checked&&!reduced.matches&&intensity()>0&&!document.hidden;
  if(!animate)return;
  panel.style.setProperty('--signal-power',intensity());
  panel.classList.add('switching',enter?'into-gaze':'into-focus');
  scan.classList.add('signal-on');
 }
 async function leave(){
  if(!panel.open||leaving)return;
  const id=++serial;leaving=true;
  transition(false);
  if(animate)await wait(220);
  if(id===serial)finish();
 }
 function start(engine,cpu=false){
  chart=engine.chart(host,cpu);
  if(cpu)return;
  const canvas=host.querySelector('canvas[data-backend]');
  canvas.addEventListener('webglcontextlost',()=>{
   if(!chart||!host.contains(canvas)||!panel.open||leaving)return;
   try{const old=chart;chart=null;old.dispose();start(engine,true);previous=null;dirty=true;queue()}
   catch(error){fail(error)}
  },{once:true});
 }
 toggle.onclick=async()=>{
  if(toggle.disabled||panel.open||closed||document.querySelector('dialog[open]'))return;
  const id=++serial;
  try{
   opening=true;collect();optics=initial();toggle.disabled=true;toggle.setAttribute('aria-pressed','true');
   document.body.classList.add('gaze-only');
   panel.showModal();
   for(const el of document.body.children)if(el!==panel&&!el.inert){blocked.add(el);el.inert=true}
   transition(true);
   const engine=await import('./tactical-gl.js?v=5930r35');
   if(closed||serial!==id)return;
   start(engine,gazeCompatibility());dirty=false;
   const begin=performance.now();
   while(animate&&id===serial&&!document.hidden){
    const t=Math.min(1,(performance.now()-begin)/490);
    reveal=t*t*(3-2*t);queue();
    if(t>=1)break;
    await wait(16);
   }
   if(serial!==id)return;
   reveal=1;opening=false;queue();
   scan.classList.remove('signal-on');panel.classList.remove('switching','into-gaze');
  }catch(error){if(serial===id)fail(error)}
 };
 exit.onclick=leave;
 panel.addEventListener('cancel',e=>{e.preventDefault();leave()},opts);
 panel.addEventListener('close',()=>{if(!panel.open&&chart)finish()},opts);
 function keyDown(e){
  if(!panel.open)return;
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  e.stopImmediatePropagation();
  if(e.key==='Tab'){e.preventDefault();exit.focus();return}
  if(e.key==='Escape'){e.preventDefault();leave();return}
  if(e.key==='Enter'&&e.target===exit)return;
  e.preventDefault();
  if(opening||leaving)return;
  if(e.code==='Space')optics.reset();
  if(e.key==='ArrowUp'||e.key==='ArrowDown')optics.orbit(0,e.key==='ArrowUp'?-12:12);
  if(e.key==='ArrowLeft'||e.key==='ArrowRight')optics.orbit(e.key==='ArrowLeft'?-15:15,0);
  queue();
 }
 window.addEventListener('keydown',keyDown,{...opts,capture:true});
 lens.addEventListener('pointerdown',e=>{
  if(leaving||e.button===1)return;
  if(e.isTrusted)lens.setPointerCapture(e.pointerId);
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,rotate:e.button===2});
 },opts);
 lens.addEventListener('pointermove',e=>{
  const p=pointers.get(e.pointerId);
  if(!p||!panel.open||leaving)return;
  const dx=e.clientX-p.x,dy=e.clientY-p.y;
  if(pointers.size===2){
   const q=Array.from(pointers.values()).find(v=>v!==p);
   const span=Math.hypot(p.x-q.x,p.y-q.y);
   if(span>10)optics.magnify((p.x+q.x-lens.clientWidth)/2,(p.y+q.y-lens.clientHeight)/2,
     Math.hypot(e.clientX-q.x,e.clientY-q.y)/span);
   optics.orbit(dx/2,dy/2);
  }else if(p.rotate)optics.orbit(dx,dy);
  else optics.pan(dx,dy);
  p.x=e.clientX;p.y=e.clientY;queue();
 },opts);
 for(const type of ['pointerup','pointercancel','lostpointercapture'])
  lens.addEventListener(type,e=>pointers.delete(e.pointerId),opts);
 lens.addEventListener('wheel',e=>{
  e.preventDefault();
  optics.magnify(e.clientX-lens.clientWidth/2,e.clientY-lens.clientHeight/2,Math.exp(-Math.min(160,Math.max(-160,e.deltaY*(e.deltaMode?16:1)))*.0017));
  queue();
 },{...opts,passive:false});
 lens.addEventListener('dblclick',()=>{optics.reset();queue()},opts);
 panel.addEventListener('contextmenu',e=>e.preventDefault(),opts);
 for(const event of ['pointerdown','click','wheel','contextmenu','dblclick','pointermove','pointerup'])
  panel.addEventListener(event,e=>e.stopPropagation(),opts);
 document.addEventListener('visibilitychange',()=>queue(),opts);
 const resize=new ResizeObserver(()=>queue());resize.observe(host);
 return {queue,dispose(){closed=true;abort.abort();resize.disconnect();finish();toggle.onclick=exit.onclick=null}};
}
