// Ground bearing of the camera's motion. A chart drag moves the world under
// the camera, so the camera travels in the opposite direction to the pointer.
import {groundDelta} from './relief-display.js';

export const wrapDegrees = value => (value % 360 + 360) % 360;
export function bearingOf(dx,dy){
 const {x,y}=groundDelta(dx,dy);
 return wrapDegrees(Math.atan2(x,-y)*180/Math.PI);
}
export function panCompass(){
 let heading=bearingOf(0,-1),goal=heading;
 let x=0,y=0,ux=0,uy=0;
 return {
  get heading(){return heading},
  get moving(){return goal!==heading},
  start(cx,cy){x=cx;y=cy;ux=0;uy=0},
  drag(cx,cy){
   const dx=x-cx,dy=y-cy;
   const length=Math.hypot(dx,dy);
   if(length<4)return false;
   x=cx;y=cy;
   // Filter by travelled distance so a 120 Hz pointer is as steady as a
   // 60 Hz pointer. Reversal passes through a dead zone, not a random angle.
   const k=ux===0&&uy===0?1:-Math.expm1(-length/14);
   ux+=(dx/length-ux)*k;uy+=(dy/length-uy)*k;
   if(ux*ux+uy*uy<.06)return false;
   goal=bearingOf(ux,uy);
   return true;
  },
  advance(ms,animate=true){
   if(!animate||ms>=900){heading=goal;return}
   const delta=wrapDegrees(goal-heading+180)-180;
   // Follow the shorter arc at a bounded speed, then ease into the mark.
   const step=Math.min(Math.abs(delta)*-Math.expm1(-Math.max(0,ms)/68),Math.max(0,ms)*.5);
   heading=Math.abs(delta)-step<.035?goal:wrapDegrees(heading+Math.sign(delta)*step);
  }
 };
}
