// The surface lookup and the replay layer share the same tilted coordinate
// frame. Longitude is in radians and increases eastward at this rate.
export const orbitTilt=.27,spinRate=1.78;
export const viewLongitude=(t,push=0)=>1.48+spinRate*t-.28*push;

// Only a real ready signal releases the camera. Slow machines extend the
// circular orbit, never the zoom, and never change simulation time.
const clamp=n=>Math.max(0,Math.min(1,n));
const ease=n=>n*n*(3-2*n);
export function orbitFrame(ms,readyAt,short=false){
 const out=short?220:1370,hold=short?320:2350,advance=short?360:1060;
 const since=ms-Math.max(readyAt,hold);
 const pull=1-(1-clamp(ms/out))**3;
 const push=ease(clamp(since/advance))**2;
 const after=since-advance;
 const phase=after>=170?'done':after>=0?'exit':since>=0?'approach':ms>=out?'hold':'pull';
 const flash=Math.max(clamp(1-ms/190),clamp(1-Math.abs(after)/172));
 return {t:ms*.001,pull,push,phase,flash};
}
