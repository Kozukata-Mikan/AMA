// The same observed exercise, input handlers and renderers as the game. Measure
// rAF cadence (not monitor scanout). Keep transitions outside each sample.
import {qualityTier, gazeFrameRate, gazeCompatibility} from './visual-settings.js?v=5930r49';

export function frameStats(intervals) {
  if (!intervals.length || intervals.some(t=>!Number.isFinite(t)||t<=0))
    throw new Error('Invalid frame intervals');
  const sorted = intervals.slice().sort((a,b)=>a-b);
  const durationMs = intervals.reduce((sum,t)=>sum+t,0);
  const percentile = p=>sorted[Math.ceil(sorted.length*p)-1];
  return {
    frames:intervals.length, durationMs, fps:1000*intervals.length/durationMs,
    p95Ms:percentile(.95), p99Ms:percentile(.99), maxMs:sorted.at(-1),
    over50:intervals.filter(t=>t>50).length, over100:intervals.filter(t=>t>100).length
  };
}

const nextFrame = ()=>new Promise(resolve=>requestAnimationFrame(resolve));
async function warmup(ms) {
  const start=await nextFrame();
  while ((await nextFrame())-start<ms) { /* wait for paint */ }
}

function pointer(target,type,x,y,button=0) {
  target.dispatchEvent(new PointerEvent(type,{
    pointerType:'mouse', pointerId:35, isPrimary:true, bubbles:true, cancelable:true,
    button:type==='pointermove'?-1:button, buttons:type==='pointerup'?0:button===2?2:1,
    clientX:x,clientY:y
  }));
}

export async function runFrameTest(svg,notify) {
  const width=innerWidth,height=innerHeight,dpr=devicePixelRatio;
  const report={
    version:'5.9.30 Beta R4.10',test:'strait-1',clock:'requestAnimationFrame',
    startedAt:new Date().toISOString(),quality:qualityTier(),viewport:{width,height,dpr},
    gazeFrameRate:gazeFrameRate(),gazeCompatibility:gazeCompatibility(),
    reducedMotion:matchMedia('(prefers-reduced-motion: reduce)').matches,phases:[]
  };
  const rect=svg.getBoundingClientRect(),cx=rect.x+rect.width*.5,cy=rect.y+rect.height*.5;
  if(!rect.width || !rect.height)throw new Error('Missing chart');
  let samples=[];
  const record=({detail})=>samples.push(detail);
  document.documentElement.dataset.amaCameraRecording='1';
  document.addEventListener('ama-camera-sample',record);
  async function measure(name,drive,verify) {
    samples=[];
    const index=report.phases.length, intervals=[];
    const publish=(elapsed,fps)=>notify({type:'progress',name,index,fps,progress:(index+Math.min(1,elapsed/4500))/3});
    publish(0,null);
    let last=await nextFrame(),start=last,windowStart=start,n=0;
    drive(0);
    for(;;){
      const now=await nextFrame(),elapsed=now-start;
      if(document.hidden||innerWidth!==width||innerHeight!==height||dpr!==devicePixelRatio)
        throw new Error('Viewport changed');
      if(now<=last)continue;
      intervals.push(now-last);last=now;n++;
      if(now-windowStart>=350){
        publish(elapsed,1000*n/(now-windowStart));
        windowStart=now;n=0;
      }
      if(elapsed>=4500)break;
      drive(elapsed);
    }
    if(!verify())throw new Error('Camera did not respond: '+name);
    const camera={};
    for(const {phase,ms} of samples){
      const row=camera[phase]??={count:0,maxMs:0};
      row.count++;row.maxMs=Math.max(row.maxMs,ms);
    }
    report.phases.push({name,...frameStats(intervals),camera,intervalsMs:intervals.map(t=>+t.toFixed(3))});
  }
  try {
    await warmup(850);
    let ticks=0;
    await measure('zoom',ms=>{
      // Five half sweeps. Finish zoomed in for the drag/release test.
      const count=Math.min(45,Math.floor(ms/90)+1);
      while(ticks<count){
        const inward=Math.floor(ticks++/9)%2===0;
        svg.dispatchEvent(new WheelEvent('wheel',{clientX:cx,clientY:cy,deltaY:inward?-120:120,bubbles:true,cancelable:true}));
      }
    },()=>samples.some(s=>s.phase==='wheelFrame'||s.phase==='viewport'));
    const span=Math.min(240,rect.width*.22);
    let active=false,stroke=-1;
    function drag(ms) {
      const i=Math.floor(ms/1000),t=Math.min(1,(ms%1000)/820);
      const direction=i%2?-1:1;
      if(i!==stroke && active) {pointer(svg,'pointerup',cx,cy);active=false}
      if(i>=4)return;
      if(i!==stroke){pointer(svg,'pointerdown',cx,cy);stroke=i;active=true}
      if(!active)return;
      const x=cx+span*direction*(1-Math.cos(t*Math.PI))*.5,y=cy+span*.24*Math.sin(t*Math.PI);
      pointer(svg,'pointermove',x,y);
      if(t===1){pointer(svg,'pointerup',x,y);active=false}
    }
    await measure('pan',drag,()=>samples.some(s=>s.phase==='panFrame'||s.phase==='viewport'));
    if(active)pointer(svg,'pointerup',cx,cy);
    notify({type:'switch'});
    await document.getElementById('viewMode').onclick();
    await warmup(750);
    const canvas=document.querySelector('#gazeReceiver[open] #tacticalSurface canvas[data-backend]');
    const hud=document.getElementById('gazeHud'),lens=document.getElementById('gazeLens');
    if(!canvas||!hud.dataset.yaw)throw new Error('Receiver did not start');
    report.gaze={backend:canvas.dataset.backend,width:canvas.width,height:canvas.height};
    let yaw=hud.dataset.yaw,changes=0;
    await measure('orbit',ms=>{
      if(!canvas.isConnected||!document.getElementById('gazeReceiver').open)throw new Error('Renderer changed');
      if(yaw!==hud.dataset.yaw){changes++;yaw=hud.dataset.yaw}
      if(ms===0)pointer(lens,'pointerdown',cx,cy,2);
      const angle=ms*2*Math.PI/4400;
      pointer(lens,'pointermove',cx+Math.sin(angle)*span*1.4,cy+Math.sin(angle*2)*40,2);
    },()=>changes>0);
    pointer(lens,'pointerup',cx,cy,2);
    report.gaze.cameraUpdates=changes;
    notify({type:'result',report});
  } finally {
    document.removeEventListener('ama-camera-sample',record);
    delete document.documentElement.dataset.amaCameraRecording;
  }
}
