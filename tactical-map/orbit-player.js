import {orbitFrame} from './orbit-clock.js?v=5913';
import {makeOrbitWorld} from './orbit-world.js?v=5913';

// The same player runs in a dedicated worker or in the UI as a fallback.
export function playOrbit({canvas,tier,viewport,short,signal,elapsed},report){
 const paint=makeOrbitWorld(canvas,tier,viewport);
 const interval=1000/(tier==='low'?24:tier==='high'?50:36);
 let ready=Infinity,start,frame,phase,stopped=false;
 const stop=()=>{stopped=true;clearTimeout(frame)};
 function tick(){
  if(stopped)return;
  const before=performance.now();
  start??=before-elapsed;
  const shot=orbitFrame(before-start,ready,short);
  if(shot.phase==='done'){report('done');return}
  shot.flash*=signal;
  paint(shot);
  if(phase!==shot.phase){phase=shot.phase;report(phase)}
  frame=setTimeout(tick,Math.max(0,interval-(performance.now()-before)));
 }
 tick();
 return {stop,ready(){if(ready===Infinity)ready=performance.now()-start}};
}
