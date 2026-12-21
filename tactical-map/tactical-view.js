import {weatherScene} from './weather-map.js';
import {tacticalCamera,setTacticalCamera,projectDisplayPoint,unprojectDisplayPoint,getVerticalExaggeration} from './relief-display.js';
import {makeTerrainRenderGrid,terrainRenderWindow} from './terrain-render-grid.js';
import {spatialSymbol} from './unit-icon-renderer.js?v=230';

export function mountTacticalView({svg,view,weatherEnabled,scene,draw,update,show,colored}){
 const host=document.querySelector('#tacticalSurface'),toggle=document.querySelector('#viewMode');
 const tools=document.querySelector('#cameraTools'),preset=tools.querySelector('select');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const scan=document.querySelector('#signalTransition');
 const pref=document.querySelector('#signalEnabled');
 pref.checked=localStorage.getItem('ama.signal')!=='off'&&!reduced.matches;
 pref.onchange=()=>localStorage.setItem('ama.signal',pref.checked?'on':'off');
 let chart,frame,angle=45,pitch=45,previous,key,drag,suppress=false,closed=false,dirty=true;
 function anchor(){
  const r=svg.getBoundingClientRect();
  return new DOMPoint(r.left+r.width/2,r.top+r.height/2).matrixTransform(svg.getScreenCTM().inverse());
 }
 function change(active){
  const a=anchor(),point=unprojectDisplayPoint({x:(a.x-view.x)/view.scale,y:(a.y-view.y)/view.scale});
  setTacticalCamera(active?angle:null,pitch);
  const p=projectDisplayPoint(point.x,point.y);
  view.x=a.x-p.x*view.scale;view.y=a.y-p.y*view.scale;
  tools.hidden=!active;host.hidden=!active;
  svg.parentElement.classList.toggle('spatial-chart',active);
  toggle.textContent=active?'2D 戦術図':'3D 戦術図';
  toggle.setAttribute('aria-pressed',String(active));
  tools.querySelector('output').textContent=Math.round((angle%360+360)%360)+'° / '+Math.round(pitch)+'°';
  draw();update();svg.dispatchEvent(new Event('projectionchange'));
  queue(true);
 }
 function stop(){
  drag=null;suppress=false;
  cancelAnimationFrame(frame);frame=0;chart?.dispose();chart=null;previous=null;key=null;
  change(false);
 }
 function fail(error){
  console.warn(error);stop();show('3D 表示を利用できません。2D 戦術図に戻りました。',true);
 }
 function render(){
  frame=0;if(!chart||closed)return;
  try{
   const m=svg.getScreenCTM(),a=anchor(),terrain=scene().terrain;
   const center=unprojectDisplayPoint({x:(a.x-view.x)/view.scale,y:(a.y-view.y)/view.scale});
   const width=host.clientWidth,height=host.clientHeight,zoom=view.scale*m.a;
   if(!width||!height||!zoom)return;
   const box={width:width/m.a,height:height/m.a};
   box.x=a.x-box.width/2;box.y=a.y-box.height/2;
   const win=terrainRenderWindow(terrain,view,box,190,16),next=win.key+':'+colored();
   const grid=previous!==terrain||key!==next?makeTerrainRenderGrid(terrain,win):null;
   previous=terrain;key=next;
   let items;
   if(dirty){
    dirty=false;items=[];
    for(const node of svg.querySelectorAll('#unitLayer .unit')){
     const u=node.chartUnit;
     const visible=u&&node.style.display!=='none'&&!node.style.opacity&&!node.classList.contains('ml-off');
     const model=visible&&u.observationLevel==='identified'&&!u.clusterMembers&&u.branch!=='building';
     node.toggleAttribute('data-model',!!model);
     if(!model)continue;
     const fx=u.shipState?.effects??u.observedEffects;
     const size=Math.max(1.2,Math.min(6,4/zoom));
     items.push({x:u.x,y:u.y,z:node.chartHeight,heading:u.heading,side:u.side,symbol:spatialSymbol(u),size,
      heavy:u.shipState?.status==='heavy'&&!u.underwater,fire:!!fx?.fire,flood:!!fx?.flooding,wreck:u.shipState?.status==='sunk'});
    }
   }
   chart.update({weather:weatherEnabled()?weatherScene(scene().environment,terrain):null,items,grid,center,width,height,zoom,basis:tacticalCamera(),vertical:getVerticalExaggeration(),
    colored:colored(),opacity:Number(document.querySelector('#terrainLayer').style.opacity||1),
    submerged:preset.value==='deep',motion:!reduced.matches&&!document.hidden&&!document.querySelector('.battle-replay[open]')});
  }catch(error){fail(error)}
 }
 function queue(rebuild=false){
  if(!chart||closed)return;
  dirty||=rebuild;
  if(!frame)frame=requestAnimationFrame(render);
 }
 toggle.onclick=async()=>{
  if(toggle.disabled)return;
  toggle.disabled=true;
  try{
   const entering=!chart;
   if(entering){
    const module=await import('./tactical-gl.js?v=420');
    if(closed)return;
    chart=module.chart(host);
    host.querySelector('canvas').addEventListener('webglcontextlost',event=>{if(chart&&!closed&&host.contains(event.target))fail(Error('WebGL context lost'))},{once:true});
   }
   const animate=pref.checked&&!reduced.matches;
   if(animate){
    scan.classList.add('signal-on');
    await new Promise(r=>setTimeout(r,255));
   }
   if(closed)return;
   if(entering)change(true);else stop();
   if(animate)await new Promise(r=>setTimeout(r,345));
  }catch(error){fail(error)}
  finally{scan.classList.remove('signal-on');toggle.disabled=false}
 };
 function reset(){angle=45;pitch=45;preset.value='45';change(true)}
 tools.querySelector('button').onclick=reset;
 preset.onchange=()=>{pitch=preset.value==='deep'?32:Number(preset.value);change(true)};
 function down(e){
  if(!chart||e.button!==2)return;
  suppress=false;drag={id:e.pointerId,x:e.clientX,y:e.clientY,angle,pitch};
  if(!e.target.closest('[role=button]'))svg.setPointerCapture(e.pointerId);
 }
 function move(e){
  if(!drag||drag.id!==e.pointerId||!(e.buttons&2))return;
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(!suppress&&Math.hypot(dx,dy)<5)return;
  suppress=true;svg.setPointerCapture(e.pointerId);
  angle=drag.angle+dx*.38;pitch=Math.min(89,Math.max(10,drag.pitch-dy*.32));
  if(preset.value!=='deep')preset.value='';
  change(true);
 }
 // Chromium on Linux may emit contextmenu on press, Windows on release.
 function up(e){
  if(!drag||drag.id!==e.pointerId)return;
  const pending=drag.pending;
  drag=null;
  if(pending&&!suppress&&e.type==='pointerup'){
   pending.target.dispatchEvent(new MouseEvent('contextmenu',{bubbles:true,cancelable:true,
    clientX:pending.clientX,clientY:pending.clientY,button:2}));
  }
 }
 function context(e){
  if(!chart||(!drag&&!suppress))return;
  e.preventDefault();e.stopImmediatePropagation();
  if(drag)drag.pending=e;else suppress=false;
 }
 function keyboard(e){
  if(chart&&e.code==='Space'&&!e.repeat&&(e.target===toggle||!e.target.closest('input,textarea,select,button,[contenteditable]'))&&!document.querySelector('dialog[open]')){
   e.preventDefault();reset();
  }
 }
 const abort=new AbortController(),opts={capture:true,signal:abort.signal};
 for(const [name,fn] of Object.entries({pointerdown:down,pointermove:move,pointerup:up,pointercancel:up,contextmenu:context}))svg.addEventListener(name,fn,opts);
 document.addEventListener('keydown',keyboard,opts);
 document.addEventListener('visibilitychange',()=>queue(),opts);
 svg.addEventListener('layerspainted',()=>queue(true),opts);
 const resize=new ResizeObserver(()=>queue(true));resize.observe(svg);
 const dialogs=new MutationObserver(()=>queue());dialogs.observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});
 return {queue,dispose(){closed=true;abort.abort();resize.disconnect();dialogs.disconnect();cancelAnimationFrame(frame);chart?.dispose();setTacticalCamera(null)}};
}
