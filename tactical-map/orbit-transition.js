import {entryMotion} from './arrival.js?v=5930r49';
import {mountOrbitCaptions,orbitCaption} from './orbit-captions.js';
import {qualityTier,intensity,receiverStrength} from './visual-settings.js?v=5930r49';

let current,localRequest=false;
function animate(mode,elapsed,caption){
 const root=document.createElement('dialog');
 root.id='orbitTransit';root.setAttribute('aria-label','作戦空域へ移行中');
 root.innerHTML='<canvas aria-hidden="true"></canvas><div class="orb-clock" role="img"></div><div class="orb-title" role="img"></div><div class="orb-signal" aria-hidden="true"></div><button type="button">スキップ　›</button>';
 root.dataset.phase='flash';
 let signal=intensity();
 try{if(localStorage.getItem('ama.signal')==='off')signal=0}catch{}
 root.style.setProperty('--signal',signal);
 root.style.setProperty('--orb-crt',receiverStrength());
 if(mode==='short')root.classList.add('short');
 root.style.setProperty('--before-return',mode==='short'?'.2s':'.9s');
 if(!signal)root.classList.add('no-signal');
 const stop=new AbortController(),opts={capture:true,signal:stop.signal};
 let worker,local,released=false,closed=false,fallback=false,watchdog,releaseTimer;
 function close(){
  if(closed)return;
  closed=true;stop.abort();clearTimeout(watchdog);clearTimeout(releaseTimer);
  worker?.terminate();local?.stop();
  root.close();root.remove();current=null;
 }
 function skip(event){
  event.preventDefault();event.stopImmediatePropagation();close();
 }
 root.addEventListener('click',skip,opts);
 root.addEventListener('cancel',skip,opts);
 root.addEventListener('close',close,opts);
 window.addEventListener('keydown',event=>{
  if(['Escape','Enter',' '].includes(event.key))skip(event);
  else if(event.key!=='Tab'){event.preventDefault();event.stopImmediatePropagation()}
 },opts);
 window.addEventListener('pagehide',close,opts);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)close()},opts);
 const viewport={width:innerWidth,height:innerHeight,dpr:devicePixelRatio||1};
 function fit(){
  const scale=Math.max(innerWidth/viewport.width,innerHeight/viewport.height);
  canvas.style.width=viewport.width*scale+'px';
  canvas.style.height=viewport.height*scale+'px';
 }
 document.body.append(root);
 let canvas=root.querySelector('canvas');
 fit();
 try{root.showModal()}catch{root.remove();stop.abort();return null}
 const captions=mountOrbitCaptions(root,caption);
 window.addEventListener('resize',()=>{fit();captions.resize()},opts);
 const settings={tier:qualityTier(),viewport,short:mode==='short',signal,elapsed};
 function report(phase){
  if(closed)return;
  if(phase==='done'){close();return}
  root.dataset.phase=phase;
  if(phase==='approach'&&signal)root.classList.add('returning');
 }
 // The watchdog only protects post-ready wind-down. An unfinished scene
 // can stay in the holding orbit indefinitely.
 async function useLocal(){
  if(closed||fallback)return;
  fallback=true;worker?.terminate();worker=null;
  const replacement=document.createElement('canvas');
  canvas.replaceWith(replacement);canvas=replacement;fit();
  try{
   const {playOrbit}=await import('./orbit-player.js?v=5920');
   if(closed)return;
   local=playOrbit({...settings,canvas},report);
   if(released)local.ready();
  }catch{close()}
 }
 function release(){
  released=true;
  worker?.postMessage({ready:true});local?.ready();
  watchdog=setTimeout(close,8500);
 }
 const controller={close,caption:captions.update,started:Date.now()-elapsed,ready(){
  if(released||closed||releaseTimer)return;
  const wait=captions.wait();
  if(wait>0)releaseTimer=setTimeout(release,wait);
  else release();
 }};
 try{
  if(!canvas.transferControlToOffscreen)throw Error();
  worker=new Worker(new URL('./orbit-worker.js?v=5920',import.meta.url),{type:'module'});
  worker.onmessage=e=>report(e.data);
  worker.onerror=e=>{e.preventDefault();useLocal()};
  const surface=canvas.transferControlToOffscreen();
  worker.postMessage({...settings,canvas:surface},[surface]);
 }catch{useLocal()}
 return controller;
}

// In the normal application the outer menu document remains alive across
// iframe navigation. The single-file reviewer uses its existing private port.
export function hostOrbit(action,elapsed=0,caption){
 if(action==='begin'){
  if(current)return;
  const mode=entryMotion();
  if(mode)current=animate(mode,elapsed,caption);
 }else if(action==='caption')current?.caption(caption);
 else if(action==='ready')current?.ready();
 else if(action==='cancel')current?.close();
}
function route(action,caption){
 if(window.amaOrbitEvent){window.amaOrbitEvent(action,caption);return true}
 try{
  if(parent!==window&&parent.amaMapOrbit?.(window,action,caption))return true;
 }catch{/* An unrelated cross-origin host has no role in this transition. */}
 hostOrbit(action,0,caption);return false;
}
export function describeDeployment(scene){route('caption',orbitCaption(scene))}
export function beginDeployment(scene){
 localRequest=!route('begin',orbitCaption(scene));
 if(document.hidden)return Promise.resolve();
 return new Promise(resolve=>{
  // Hidden frames can stop producing animation frames mid-navigation.
  const guard=setTimeout(resolve,110);
  requestAnimationFrame(()=>requestAnimationFrame(()=>{clearTimeout(guard);resolve()}));
 });
}
export function abortDeployment(){route('cancel')}
export function deploymentIntent(){
 // The independent editor navigates its own document. Carry the start time
 // in the transient fragment so a long save never requires a second pullback.
 if(localRequest&&!current)return ''; // skipped before the save completed
 return current?'orbit-'+current.started:'orbit';
}
export function receiveDeployment(){
 const kind=window.amaArrivalKind??location.hash.slice(1);
 if(!/^orbit(?:-\d+)?$/.test(kind))return null;
 if(location.hash.startsWith('#orbit')){
  try{history.replaceState(history.state,'',location.pathname+location.search)}catch{}
  if(['back_forward','reload'].includes(performance.getEntriesByType('navigation')[0]?.type)){
   route('cancel');return null;
  }
 }
 const since=Number(kind.split('-')[1]);
 // Only a top-level editor needs its own renderer after navigating. Reusing
 // the frame host avoids restarting an animation which was already skipped.
 if(!window.amaOrbitEvent){
  let hosted=false;
  try{hosted=parent!==window&&!!parent.amaMapOrbit}catch{}
  if(!hosted)hostOrbit('begin',since?Math.min(30000,Math.max(0,Date.now()-since)):0);
 }
 let settled=false;
 return ok=>{
  if(settled)return;
  settled=true;
  if(ok)requestAnimationFrame(()=>requestAnimationFrame(()=>route('ready')));
  else route('cancel');
 };
}
