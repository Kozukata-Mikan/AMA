// Four still exposures from AMA's title renderer. The camera and materials
// are presentation only: the inputs never include units, orders or damage.
import {drawHorizon,exposeTitle,drawAir} from '../js/polar-title.js?v=5926c';
import {getTimePeriod} from './environment-data.js?v=5918';
import {qualityTier} from './visual-settings.js?v=5930r49';

const presets={dawn:'awakening',day:'day',dusk:'silence',night:'title'};
const lamps=new WeakMap();
let last;

export async function resultHorizon(time,{view,signal}={}){
 const period=getTimePeriod(time).id,key=view??presets[period];
 const tier=qualityTier();
 const canvas=document.createElement('canvas');
 canvas.width=1600;canvas.height=900;canvas.className='cr-sky';
 canvas.dataset.period=period;canvas.dataset.view=key;
 const ctx=canvas.getContext('2d',{willReadFrequently:true});
 if(last?.key===key&&last.tier===tier){
  ctx.drawImage(last.frame,0,0);
  canvas.dataset.backend=last.backend;
  lamps.set(canvas,last.light);
  return canvas;
 }
 let light;
 if(key==='title'||key==='day'){
  light=await exposeTitle(ctx,{key,progress:key==='day' ? .62 : 0,signal});
 }else{
  await drawHorizon(ctx,false,signal,key);
  canvas.dataset.backend='canvas';
 }
 signal?.throwIfAborted();
 // One detached plate. Never keep a closed dialog, its listeners, or a GPU context alive.
 const frame=document.createElement('canvas');
 frame.width=1600;frame.height=900;
 frame.getContext('2d').drawImage(canvas,0,0);
 last={key,tier,frame,light,backend:canvas.dataset.backend};
 lamps.set(canvas,light);
 return canvas;
}

// The background stays static when motion is disabled. Retain the same
// particles, reflected light and film grain in that case.
export function paintAir(context,sky,sec=1.355){
 drawAir(context,sky.dataset.view,sec,lamps.get(sky));
}

export function projectHorizon(host,sky,animated){
 const air=document.createElement('canvas');
 air.width=1600;air.height=900;air.className='cr-air';
 const c=air.getContext('2d');
 host.replaceChildren(sky,air);
 let timer;
 function tick(){paintAir(c,sky,performance.now()/1000)}
 function update(){
  clearInterval(timer);
  if(document.hidden||!host.isConnected)return;
  if(animated){tick();timer=setInterval(tick,80)}
  else paintAir(c,sky);
 }
 document.addEventListener('visibilitychange',update);
 update();
 return ()=>{
  clearInterval(timer);
  document.removeEventListener('visibilitychange',update);
  air.width=air.height=0;
 };
}
