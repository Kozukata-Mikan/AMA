// Same seeded, three-dimensional burst for the tactical projection and the
// perspective camera. Each sample is a function of impact age, never frame rate.
const clamp=v=>Math.min(1,Math.max(0,v));
const ice=[0x3fdcff,0xbaffff,0x3081ff,0x7ff2ff];
const gold=[0xff8220,0xffdc74,0xff5014,0xffb221];
export const coldBurst=(kind,wet)=>wet||kind==='ray'||kind==='computer';
export const burstFront=age=>1-Math.exp(-Math.max(0,age+.009)*17);

// The flash burns out before its debris. Lances never become a falling curtain.
// The same absolute age drives the 3D stream, the chart and the orbital view.
export function radiantBurst(seed,age,cold,wet,limit,emit){
 if(age<0||age>.96||limit<1)return;
 const palette=cold?ice:gold;
 for(let i=0;i<limit;i++){
  // Nearby rays travel in small sheaves. Rare long-lived motes keep moving
  // outward after the wide white lances have burned away.
  const k=i+seed*31,group=(i/3|0)+seed*17;
  const f=.5+.5*Math.sin(k*4.33+1),v=.5+.5*Math.cos(k*3.11+1);
  const spear=i%3===0,ember=i%6===1;
  const life=ember?.84+.116*v:spear?.26+.14*f:.37+.25*v;
  const t=age/life;
  if(t>=1)continue;
  const a=group*2.399963+.27*Math.sin(group*8.25)+(spear?0:.41*(v-.5));
  const pole=wet?.94*Math.sin(k*8.17+.27):
    Math.min(.985,.23+.64*Math.sin(group*8.17+.27)+(spear?0:(f-.5)*.29));
  const radial=Math.sqrt(1-pole*pole),x=Math.cos(a)*radial,z=Math.sin(a)*radial;
  const length=spear?6.3+9.3*f:ember?8.4+10*v:4.1+9.9*f;
  // High initial speed plus a non-zero terminal velocity. Separate the base
  // of each stroke from the centre and shorten it before it can slow down.
  const tip=length*(ember?.4*(1-Math.exp(-age*10))+.6*t:
      .63*(1-Math.exp(-age*13))+.37*t);
  const root=tip*(1-(ember?.085+.33*Math.exp(-age*13):(spear?.94:.42)*(1-t*t)*(1-.78*t)));
  const breadth=(spear?.85+.42*v:ember?.27:.24+.22*f)*(1-.68*t);
  const glow=(ember?.93:spear?1.34:1.08)*(1-t*t)*(1-.45*t);
  emit(x*root,pole*root,z*root,x*tip,pole*tip,z*tip,breadth,palette[i%4],glow);
 }
}

// Draw a tapered shaft with a white filament and independent coloured fringe.
export function paintShaft(ctx,x,y,X,Y,r,tint,power){
 const dx=X-x,dy=Y-y,L=Math.hypot(dx,dy);
 if(L<.4||power<.004)return;
 const nx=-dy/L,ny=dx/L;
 function layer(half,alpha,color){
  const u=dx*.16,v=dy*.16,px=nx*half,py=ny*half;
  ctx.globalAlpha=clamp(alpha);ctx.fillStyle=color;ctx.beginPath();
  ctx.moveTo(x,y);ctx.lineTo(x+u+px,y+v+py);
  ctx.lineTo(X,Y);ctx.lineTo(x+u-px,y+v-py);
  ctx.fill();
 }
 layer(r,.14*power,tint);
 layer(Math.max(.66,r*.39),power*.78,tint);
 layer(Math.max(.37,r*.13),power,'#ffffff');
}
