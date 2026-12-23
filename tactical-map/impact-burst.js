// Same seeded, three-dimensional burst for the tactical projection and the
// perspective camera. Each sample is a function of impact age, never frame rate.
const clamp=v=>Math.min(1,Math.max(0,v));
const ice=[0x3fdcff,0xbaffff,0x3081ff,0x7ff2ff];
const gold=[0xff8220,0xffdc74,0xff5014,0xffb221];
export const coldBurst=(kind,wet)=>wet||kind==='ray'||kind==='computer';
export const burstFront=age=>1-Math.exp(-Math.max(0,age+.009)*17);

export function radiantBurst(seed,age,cold,wet,limit,emit){
 if(age<0||age>.99||limit<1)return;
 const palette=cold?ice:gold;
 const leading=burstFront(age);
 for(let i=0;i<limit;i++){
  const k=i+seed*31;
  const a=k*2.399963+.22*Math.sin(k*13.2);
  const f=.5+.5*Math.sin(k*4.33+1),v=.5+.5*Math.cos(k*3.11+1);
  const pole=wet?.94*Math.sin(k*8.17+.27):.74*Math.sin(k*8.17+.27)+.22;
  const radial=Math.sqrt(1-pole*pole);
  const x=Math.cos(a)*radial,z=Math.sin(a)*radial;
  const length=i%5===0?12.5+3*f:5.5+7.0*f;
  const t=clamp(age/(.46+v*.51));
  if(t>=1)continue;
  // Leading spikes burst out rapidly and split into slender flying fragments.
  const tip=length*(.76*leading+.28*t);
  const root=tip*(.018+.954*(1-(1-t)**1.94));
  const breadth=(i%5===0?.88:i%3===1?.24:.43+.24*v)*(1-.8*t);
  const fall=wet?-1.5*t*t:1.95*t*t;
  emit(x*root,pole*root-fall,z*root,x*tip,pole*tip-fall,z*tip,
    breadth,palette[i%4],(1-t*t)*(.83+.41*v));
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
