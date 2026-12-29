// Shared WebGL / software spray atlas. Three vertical sheets and one horizontal
// foam patch. Masks describe the fine edges only; motion is evaluated in world
// coordinates from elapsed time so a replay can be scrubbed in either direction.
const N=96,size=N*2;
let pixels,sheet;
const sat=t=>Math.max(0,Math.min(1,t));
const smooth=x=>{x=sat(x);return x*x*(3-2*x)};
const mix=(a,b,t)=>a+(b-a)*t;
function hash(x,y){
 let k=Math.imul(x+187,374761393) + Math.imul(y-357,668265263);
 k=Math.imul(k^(k>>>13),1274126177);
 return ((k^(k>>>16))>>>0)/4294967296;
}
function noise(x,y){
 const i=Math.floor(x),j=Math.floor(y),u=smooth(x-i),v=smooth(y-j);
 return mix(mix(hash(i,j),hash(i+1,j),u),mix(hash(i,j+1),hash(i+1,j+1),u),v);
}
function bakeRow(data,k,j){
 for(let i=0;i<N;i++){
  const x=(i+.5)/N*2-1,t=(j+.5)/N,y=t*2-1;
  const seed=37*k;
  const n=noise(x*5+seed,y*4),f=noise(x*11+seed,y*9),m=noise(x*23+seed,y*16);
  const fleck=hash(i+seed,j),edge=m*.30+n*.37+fleck*.12+f*.21;
  let alpha,lit;
  if(k===3){
   // Broken rim, irregular scalloping and churned surface inside it.
   const r=Math.sqrt(x*x+y*y)+(edge-.5)*.16;
   alpha=(.75*(1-smooth(r/.49))+.35*(1-smooth(Math.abs(r-.69)/.18))+
     .41*(1-smooth(Math.abs(r-.79)/.043))+.25*(1-smooth(Math.abs(r-.50)/.09)))*
     (.3+.85*smooth((edge-.23)/.52));
   lit=.42+.52*edge;
  }else{
   // Thin aerated edges around a denser, cool shadowed core. The individual
   // lobes narrow at varying rates and break up *along* the launch axis.
   const jet=noise(x*13+seed,t*4)*.39+noise(x*27+seed,t*8)*.23+edge*.38;
   const u=Math.abs(x+.14*t*Math.sin(6*t+seed)+.07*(n-.5));
   const width=(k===2?.84-.24*t:.72-.45*t)+.34*(jet-.5);
   const side=1-smooth((u-width*.38)/(.67*width+.13));
   const top=1-smooth((t-.61-(jet-.52)*.63-(n-.5)*.13+u*.12)/.32);
   const mist=(1-smooth(u/.99))*(1-smooth((t-.53)/.46))*smooth((edge-.5)/.25);
   alpha=(side*top*(.67+.26*jet+.18*edge)+.45*mist)*smooth(t/.065);
   lit=.3+.33*jet+.3*edge+.15*t+.092*x;
  }
  let at=4*((j+(k>>1)*N)*size+i+(k&1)*N);
  data[at]=135+138*lit;data[at+1]=169+99*lit;data[at+2]=191+78*lit;
  data[at+3]=255*alpha*smooth((1-Math.abs(x))/.08)*smooth((1-Math.abs(y))/.08);
 }
}
// Bake in small pieces during idle time. A first replay may be requested
// immediately, so it can finish the remaining rows synchronously and the
// pending idle job then exits. A single atlas serves every later replay.
let partial,row=0;
function bake(deadline){
 if(pixels)return;
 partial??=new Uint8ClampedArray(size*size*4);
 while(row<4*N){
  if(deadline&&row%4===0&&deadline.timeRemaining()<2){
   requestIdleCallback(bake);
   return;
  }
  bakeRow(partial,Math.floor(row/N),row%N);row++;
 }
 pixels=new Uint8Array(partial.buffer);partial=null;
}
if(typeof globalThis.requestIdleCallback==='function')requestIdleCallback(bake);
export function sprayPixels(){
 if(!pixels)bake();
 return pixels;
}
export function sprayCanvas(){
 if(!sheet){
  sheet=document.createElement('canvas');sheet.width=sheet.height=size;
  const g=sheet.getContext('2d'),im=g.createImageData(size,size);
  im.data.set(sprayPixels());g.putImageData(im,0,0);
 }
 return sheet;
}
export const sprayTile=N;
export function makeSplash(emit,p,q,up,profile,available){
 return function splash(b,seconds,s,i,deep=false,detail=1){
  if(seconds>=1.7)return;
  // A short kick, a crest with a slower fall and an outward run of foam.
  const age=seconds/(deep?1.13:1),rand=.5+.5*Math.sin(61.93*i+.72);
  const unit=s*(deep?1.42:.79+.33*rand);
  const rise=1-Math.exp(-8.7*age),fall=1-smooth((age-.34)/.79);
  const width=unit*(.46+.65*rise+age*.42);
  const high=unit*(.33+4.61*rise)*fall;
  const k=1-smooth((seconds-.44)/1.26);
  const wave=unit*(.96+3.88*(1-Math.exp(-1.66*seconds))+.93*seconds);
  emit(12,b,up,wave,0xffffff,k*.61,3);
  if(age<1.07)emit(12,b,up,unit*(.68+1.01*rise+age*.52),0xffffff,.82*fall,3);
  if(deep&&seconds<.31)emit(1,b,null,s*(4.3+3*rise),0xb0ddf1,.82*(1-seconds/.31));
  if(high>.04*unit&&available()){
   const tilt=unit*(rand-.5)*rise*1.02;
   q.set(b.x+tilt,b.y+high,b.z+tilt*.63);
   emit(11,b,q,width,0xffffff,fall*.9,i%2);
   // Shorter tilted fans never separate from the waterline. Their edges
   // wash back first, leaving only the rising and then falling core.
   const count=detail<.5?2:4;
   for(let j=0;j<count&&available();j++){
    const a=i*1.74+j*2.4,d=.5+.5*Math.sin(j*1.8+3.24*i+.4);
    const t=age-.018*(j+1),life=.64+.31*d,v=t/life;
    if(v<0||v>=1)continue;
    const lift=(1-Math.exp(-8*v))*(1-smooth((v-.23)/.77));
    const spread=unit*(.29+(1-d)*2.7+1.09*rise)*(1-Math.exp(-4*v));
    const x=Math.cos(a),z=Math.sin(a);
    p.set(b.x+spread*x*.23,b.y,b.z+spread*z*.23);
    q.set(b.x+spread*x+tilt*.38,b.y+unit*(1.88+2.42*d)*lift,b.z+spread*z);
    emit(11,p,q,width*(j===2?.98:.69),0xffffff,.74*(1-v*v),j%3);
   }
   if(available()){
    q.set(b.x+tilt*.8,b.y+high*.56,b.z);
    emit(11,b,q,unit*(1.28+1.04*rise+age),0xffffff,fall*.5,2);
   }
  }
  // An irregular succession of tiny falling droplets. No luminous lines,
  // no hot flashes or radial spray below the sea.
  if(detail<.45||age<.07||age>1.26)return;
  const count=Math.ceil(profile.density*detail*21);
  for(let j=0;j<count&&available();j++){
   const a=2.39996*j+1.52*i,h=.5+.5*Math.sin(i*2.93+j*77.6);
   const r=.5+.5*Math.sin(a*6.275+.2),u=(age-.042*(j%5))/(.53+.55*h);
   if(u<0||u>=1)continue;
   const dist=unit*(.37+(.8+3.89*r)*(1.23-.58*h)*u);
   p.set(b.x+dist*Math.cos(a),b.y+unit*(.76+4.18*h)*4*u*(1-u),b.z+dist*Math.sin(a));
   emit(13,p,null,unit*(.019+.047*r),0xf2f9ff,.78*(1-u*u)*smooth(u*4),0);
  }
 };
}
