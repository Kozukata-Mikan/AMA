// Shared by focus, WebGL and compatibility 3D. Reconstruct from the disclosed
// event and its local age only, so pausing or seeking cannot create more smoke.
const clamp=x=>Math.max(0,Math.min(1,x));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
const duration={smoke:3.02,spray:1.62,bubbles:1.75,dust:1.94,deflect:.82};
export function residueKind(shot,altitude,underwater=shot.underwater){
 if(shot.pendingImpact)return;
 if(underwater||altitude<0)return 'bubbles';
 if(shot.cue==='equipment'||shot.cue==='shatter')return 'deflect';
 if(shot.hits>0||shot.blast)return 'smoke';
 return Math.abs(altitude)<.01?'spray':'dust';
}

export function residueTail(shots,heights){
 let longest=0;
 for(const shot of shots){
  const kind=residueKind(shot,shot.blast?.center?.z??heights.get(shot.targetId)??0);
  if(kind)longest=Math.max(longest,duration[kind]);
 }
 // 1.034 s is the shortest interval from impact to the end of the main clip.
 return Math.max(0,Math.ceil((longest-1.034)*10)*100);
}

// Distances are expressed in presentation units. Staggered birth and buoyancy
// let the cap billow upwards while the lower, denser rolls disperse first.
export function residue(kind,age,seed,budget,emit){
 if(!kind||age<=0||age>=duration[kind]||budget<1)return;
 const bubble=kind==='bubbles',spray=kind==='spray',smoke=kind==='smoke';
 const count=Math.min(budget,smoke?18:bubble?13:spray?10:7);
 const light=smoke?0xb2bfd0:spray?0xd1f1ff:0xcebbaa;
 const dark=smoke?0x232b39:spray?0x94bcd2:0x9e8973;
 for(let j=0;j<count;j++){
  const phase=j*2.399963+seed*.92;
  const roll=.5+.5*Math.sin(phase*6.2),q=.5+.5*Math.cos(phase*2.86);
  const delay=.025+(j%3)*.076+roll*.06;
  const t=age-delay;
  if(t<=0)continue;
  const life=duration[kind]*(j%3===1?.75:.87+.13*q)-delay;
  const envelope=smooth(t/.24)*(1-smooth((t/life-.28)/.72));
  if(envelope<.004)continue;
  const speed=1-Math.exp(-t*1.56);
  const arc=phase+t*(j%2?-.56:.66);
  const radius=(.32+speed*(.98+1.56*roll)+t*.54);
  const dx=radius*Math.cos(arc),dz=radius*Math.sin(arc);
  if(bubble){
   emit(dx,.4+t*(4+3*q),dz,.32+.37*roll,0x83ddff,.58*envelope,phase);
   continue;
  }
  const cap=j%3!==1;
  const up=smoke?1.8+speed*(cap?3+3*q:1.5)+t*(cap?1.6:.92):spray?1.1+speed*(2+q*3)-t*.66:.9+t*(1.25+q);
  const drift=t*(smoke?2.92:1.9)*(.77+.41*q);
  const size=(.64+speed*(1.15+1.39*roll)+t*.64)*(smoke?1.19:1);
  const rim=j%4===2;
  const tint=rim?light:smoke?(j%4===3?0x536071:dark):dark;
  const alpha=(rim?.32:smoke?.68:.43)*envelope;
  emit(dx+drift,up+Math.sin(arc)*speed*.63,dz+drift*.27,size,tint,alpha,phase+t*.31);
 }
}

// The non-WebGL paths use the same limited palette of procedural sprites.
// Retain one small, shaded turbulence field per tint instead of allocating a
// new gradient or running noise over every screen pixel on each replay frame.
const wisps=new Map(),edge=64;
let turbulence;
// The seeded shape does not depend on the shot or the tint. Compute it
// once; keep full precision until the final write into the clamped pixels.
function wispField(){
 const field=new Float64Array(edge*edge*3);
 const hash=(x,y)=>{
  let v=Math.imul(x+71,374761393)+Math.imul(y+13,668265263);
  v=Math.imul(v^(v>>>13),1274126177);
  return ((v^(v>>>16))>>>0)/4294967296;
 };
 const mix=(a,b,t)=>a+(b-a)*t;
 const haze=(x,y)=>{
  const i=Math.floor(x),k=Math.floor(y),a=smooth(x-i),b=smooth(y-k);
  return mix(mix(hash(i,k),hash(i+1,k),a),mix(hash(i,k+1),hash(i+1,k+1),a),b);
 };
 for(let j=0;j<edge;j++)for(let i=0;i<edge;i++){
  const u=(i+.5)/edge*2-1,v=(j+.5)/edge*2-1,r=Math.hypot(u,v);
  const f=.54*haze(u*3,v*3)+.28*haze(u*6,v*6)+.18*haze(u*13,v*13);
  const alpha=(1-smooth((r-.15+.78*(f-.5))/.7))*(1-smooth((r-.85)/.15));
  const shade=.7+.54*f,light=47*smooth((.12-v)*1.44)*smooth(r*2.1)*f*1.8;
  const at=(j*edge+i)*3;
  field[at]=shade;field[at+1]=light;field[at+2]=255*alpha*(.57+f*.52);
 }
 return field;
}
function makeWisp(tint){
 const canvas=document.createElement('canvas');
 canvas.width=canvas.height=edge;
 const ctx=canvas.getContext('2d');
 const image=ctx.createImageData(edge,edge),rgba=image.data;
 const field=turbulence??=wispField();
 for(let at=0,i=0;at<rgba.length;at+=4,i+=3){
  const shade=field[i],light=field[i+1];
  rgba[at]=(tint>>16)*shade+light;
  rgba[at+1]=(tint>>8&255)*shade+light;
  rgba[at+2]=(tint&255)*shade+light;
  rgba[at+3]=field[i+2];
 }
 ctx.putImageData(image,0,0);
 return canvas;
}
export function paintWisp(ctx,x,y,r,tint,alpha,phase){
 if(r<.25||alpha<.004)return;
 let stamp=wisps.get(tint);
 if(!stamp){
  // Share the full smoke and wreck palette across salvos (64 × 64 × 64 RGBA, 1 MiB).
  if(wisps.size>=64)wisps.delete(wisps.keys().next().value);
  wisps.set(tint,stamp=makeWisp(tint));
 }
 ctx.save();
 ctx.globalAlpha=clamp(alpha);ctx.translate(x,y);ctx.rotate(.65*Math.sin(phase));
 ctx.drawImage(stamp,-r,-r,2*r,2*r);
 ctx.restore();
}
