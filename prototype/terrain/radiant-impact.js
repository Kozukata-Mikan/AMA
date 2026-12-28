// AMA hit study 02. Evaluate once per visible contact at its replay age.
// Factory arguments are the attack batch writer, two scratch points, both
// ring normals, the quality profile, a capacity guard and the burst rule.
// Keep particle frames deterministic under pauses and reverse seeks.
const clamp=x=>Math.min(1,Math.max(0,x));
// Latest emission plus longest lifetime. Skip both sets of trigonometric
// loops in the smoke-only tail, including seeks directly into that tail.
const streakEnd=.058+.096+.359+.227;
const emberEnd=.071+5*.038+.38+.32;

export function usesRadiantImpact(shot,wet,reduced){
 const warm=shot.kind==='direct'||shot.kind==='lobbed'||shot.kind==='radar';
 return warm&&!wet&&!reduced&&shot.hits>0&&!shot.underwater&&!shot.ram&&
   !shot.blast&&!shot.large&&!shot.pendingImpact&&shot.cue!=='shatter'&&shot.cue!=='equipment';
}

export function makeRadiantImpact(emit,p,q,up,slope,profile,hasRoom,shortBurst){
 return function radiantImpact(c,seconds,scale) {
  const {i:seed,b:point,shot}=c;
  const shell=shot.kind==='lobbed',heavy=shell||shot.kind==='radar',mini=shortBurst(shot);
  const end=mini?1.55:heavy?2.55:2.06;
  if(seconds<0||seconds>=end)return;
  const unit=scale*(mini?.41:heavy?.79:.635);
  const k=seconds/(mini?.68:heavy?1.07:1);
  const spread=1-Math.exp(-16*k),rise=1-Math.exp(-9*k);
  const clear=clamp((end-seconds)/(end*.78))**1.78;
  const flash=clamp(1-k/.14);
  const charge=clamp(1-k/(shell?.42:heavy?.63:.52));
  const floor=clamp(1-seconds/(mini?.59:1.08));
  const crest=(.28+2*spread+1.19*rise+1.56*k)*(shell?1.19:1);
  const phase=seed*2.41+(shell?.9:heavy?.42:0);
  const drift=(seed%2?-1:1)*(.9*k+.51*k*k);
  // Initial pinpoint and the short overexposure lobe, retained in low budgets.
  if(k<.26){
   emit(1,point,null,unit*(7.45+spread*6.17),0xffb251,2.3*flash*flash+.91*clamp(1-k/.26));
  }
  if(charge>0){
   p.set(point.x,point.y+.39*unit*crest,point.z);
   emit(2,p,null,unit*(2.86+4.21*spread),0xff5d1a,.93*charge**1.94,1.3+seed+.63*k);
  }
  if(k<.45){
   // A transparent pressure front skims the sea, with one warm tilted arc.
   emit(3,point,up,unit*(.45+8.28*spread+6.2*k),0xffc776,.54*clamp(1-k/.45)**1.92,phase);
   emit(3,point,slope,unit*(.3+6.84*spread+5.2*k),0xffead2,.5*clamp(1-k/.345)**1.72,phase+.31);
  }
  if(!hasRoom())return;
  // Airy silhouette, no dark photorealistic stamping. The lower vapour
  // sheet disperses as the last three upper lobes separate.
  const smokeIn=clamp((k-.032)*6.2),cool=clamp((k-.155)*2.75);
  const floorFade=.46*floor**1.57,plumeFade=(.12+.57*cool)*clear;
  const nPuffs=Math.ceil((mini?8:14)*Math.min(1,profile.density+.3));
  for(let j=0;smokeIn>0&&j<nPuffs&&hasRoom();j++){
   const base=j%3===0,fade=base?floorFade:plumeFade;
   if(!fade)continue;
   const a0=phase+j*2.399963, h=.5+.5*Math.sin(j*17.07+seed*.49);
   const offset=base?(2.73+h*3.52)*rise+1.89*k:(1.05+2.1*h)*spread+1.11*k;
   const lift=base?.63*rise+.68*k:crest*(.45+.73*h)+.62*k;
   const a1=a0+(base?.09:-.23)*k;
   p.set(point.x+unit*(drift*(base?.2:1)+Math.cos(a1)*offset),point.y+unit*lift,point.z+unit*(Math.sin(a1)*offset+.35*k));
   const radius=unit*(base?(.51+1.97*spread+.68*k):(.6+3.37*spread+1.75*k))*(.83+.41*h);
   emit(4,p,null,radius,j%3===1?0x33394e:j%3===2?0x485268:0x7a7481,fade*smokeIn,phase+j*4.2+k*.68);
  }
  // A soft, detached run of exhaust with the same lifetime as the first
  // preview. The dark-to-light edge is visible against both noon and dusk.
  if(k>.27){
   const softness=clamp((k-.27)*2.6)*clear;
   for(let j=0;j<(mini?2:4)&&hasRoom();j++){
    const theta=phase+j*2.399963+.48*k;
    const air=(1.45+1.61*k)*rise;
    p.set(point.x+unit*(drift+Math.cos(theta)*air),point.y+unit*crest*(.89+.12*j),point.z+unit*Math.sin(theta)*air);
    emit(4,p,null,unit*(2.54+1.61*k),j===3?0xa1a5bc:0x30354b,softness*(j===3?.39:.59),j*1.7+phase+.45*k);
   }
  }
  if(!hasRoom())return;
  // A short pale-gold flare, then several uneven white-hot masses, then
  // smaller orange tongues. Vary the onset so the burst does not read as
  // a glowing ball changing opacity. All centres follow a rising arc.
  if(charge>0){
   p.set(point.x+unit*drift,point.y+unit*.49*crest,point.z);
   emit(2,p,null,unit*(6+8.28*spread),0xff4d0d,.325*charge**1.25,.82+phase);
   const count=mini?4:heavy?7:6;
   for(let j=0;j<count&&hasRoom();j++){
    const u=k-.017*j;
    if(u<=0)break;
    const a0=phase+j*2.399963;
    const high=j%3===1,grain=.5+.5*Math.cos(4.65*j+seed);
    const swell=1-Math.exp(-18*u);
    const swing=a0+(.19*rise+.38*k)*(j%2?-1:1);
    const ring=(j===0?.31:2.21+grain*1.45)*swell+1.29*k;
    const lift=(high?.94+grain*.31:j%3===2?.12:.39)*crest+.35*swell;
    const life=(shell?.42:heavy?.63:.52)*(high?1.07:.75+.29*grain);
    const cool=clamp(1-u/life);
    const flare=clamp(u/.044)*clamp(charge*6);
    const size=(.69+2.93*swell+.47*u)*(.76+.51*grain)*(1-.39*(1-cool));
    p.set(point.x+unit*(Math.cos(swing)*ring+drift),point.y+unit*lift,point.z+unit*(Math.sin(swing)*ring+.28*k));
    emit(2,p,null,unit*size,j%2?0xff9a15:0xff5911,(j%3===2?1.21:1.51)*flare*cool**1.46,phase+1.75*j+.82*u);
   }
  }
  // Long prismatic strokes only at lift-off. Ends detach early, leaving
  // isolated flecks flying *outwards* after the long strokes have gone.
  if(k<=0||k>=emberEnd||!hasRoom())return;
  const count=k<streakEnd?Math.ceil((mini?21:heavy?65:54)*profile.density):0;
  for(let j=0;j<count&&hasRoom();j++){
   const family=Math.floor(j/3),part=j%3;
   const id=seed*73+j;
   const h=.5+.5*Math.sin(34.11*id+1.72);
   const jitter=.5+.5*Math.sin(5.863*id+.3);
   const tail=part===2, lead=part===0;
   const delay=lead?.006*(family%6):tail?.058+jitter*.096:.013+jitter*.042;
   const u=k-delay;
   const ttl=lead?.247+.153*jitter:tail?.359+.227*h:.318+.151*h;
   if(u<=0||u>=ttl)continue;
   const frac=u/ttl;
   const azimuth=phase+family*2.399963+.24*Math.sin(family*3.241)+(lead?0:.55*(jitter-.5));
   const vy=Math.max(-.63,Math.min(.98,.21+.692*Math.sin(family*4.198+.46)+(lead?0:.54*(h-.5))));
   const scalar=Math.sqrt(1-vy*vy),vx=Math.cos(azimuth)*scalar,vz=Math.sin(azimuth)*scalar;
   const length=(lead?9.44+h*6.09:tail?7.46+h*7.11:8.01+h*5.18)*(mini?.9:1);
   const distance=length*(.69*(1-Math.exp(-u*16.8))+.31*frac);
   const factor=lead?.79:tail?.29:.49;
   const cut=distance*(1-factor*(1-.74*frac)*(1-frac**1.38));
   const radius=(lead?.46+.37*jitter:tail?.19+.18*jitter:.23+.19*jitter)*(1-.63*frac);
   const alpha=(lead?1.44:tail?.92:1.22)*clamp(u/.022)*(1-frac**2)*(1-.39*frac);
   const tint=part===1?0xff8623:family%4===0?0xff6747:family%4===2?0xffdb67:0xffae34;
   const dy=unit*.4*rise;
   p.set(point.x+vx*cut*unit,point.y+vy*cut*unit+dy,point.z+vz*cut*unit);
   q.set(point.x+vx*distance*unit,point.y+vy*distance*unit+dy,point.z+vz*distance*unit);
   emit(5,p,q,unit*radius,tint,alpha);
  }
  if(k<=.071)return;
  const sparks=mini?8:heavy?23:19;
  for(let j=0;j<sparks&&hasRoom();j++){
   const u=k-(.071+(j%6)*.038);
   if(u<=0)continue;
   const h=.5+.5*Math.sin(j*17.24+seed*35.1+1.9);
   const life=.38+h*.32;
   if(u>=life)continue;
   const mix=.5+.5*Math.cos(j*71.36+seed*25.33);
   const d=(1.89+4.57*mix)*(1-Math.exp(-u*9))+(2.89+4.22*mix)*u;
   const angle=phase+j*2.39996+.28;
   const lift=(.73+4.52*h)*(1-Math.exp(-u*8))+(1.47+3.93*h)*u-2.91*u*u;
   p.set(point.x+unit*Math.cos(angle)*d,point.y+unit*lift,point.z+unit*Math.sin(angle)*d);
   emit(10,p,null,unit*(.23+.185*mix),j%3?0xffc456:0xff9249,clamp(u/.058)*(1-(u/life)**2)*(1.26+.25*h));
  }
 };
}
