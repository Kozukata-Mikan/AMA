import {makeLossEffects} from './battle-loss.js';
import {makeSplash,sprayPixels,sprayTile} from './sea-impact.js';
import {makeRadiantImpact,usesRadiantImpact} from './radiant-impact.js';
import {flightProgress,beamStart} from './replay-flight.js';
import {radarTurns,computerTurns} from '../../tactical-map/guidance-art.js';
import {coldBurst,burstFront,radiantBurst} from '../../tactical-map/impact-burst.js';
import {residue,residueKind} from '../../tactical-map/combat-residue.js';
import * as T from 'three';

// Analytic, seekable attack effects. A single quad stream carries real world
// endpoints. The shader expands streaks in camera space and rings in world space.
// No pictures, random dice, timer state, extra lights or full-screen bloom.
const vertexShader=`
 uniform bool mirrorPass;
 attribute vec3 origin,delta,hue;
 attribute vec4 style;
 varying vec4 v;
 varying vec3 dye;
 varying vec2 uv0;
 void main(){
   // A wake beneath the surface has no second image in the sky.
   if(mirrorPass&&(origin.y<-.001||style.y==6.)){
     gl_Position=vec4(2.,2.,2.,1.);return;
   }
   v=style;dye=hue;uv0=position.xy;
   vec4 a=modelViewMatrix*vec4(origin,1.);
   vec3 d=mat3(modelViewMatrix)*delta;
   float size=style.x;
   if(style.y==14.){
     a.xyz+=mat3(modelViewMatrix)*vec3(position.x*size,0.,position.y*size*.83);
   }else if(style.y==3.||style.y==12.){
     vec3 normal=normalize(d);
     vec3 right=normalize(cross(normal,abs(normal.y)<.98?vec3(0.,1.,0.):vec3(1.,0.,0.)));
     a.xyz+=size*(position.x*right+position.y*cross(normal,right));
   }else if(style.y==11.){
     a.xyz+=d*(position.y*.5+.5);
     a.x+=position.x*size;
   }else if(style.y==0.||(style.y>=5.&&style.y<=8.)){
     vec2 axis=length(d.xy)>.0001?normalize(d.xy):vec2(1.,0.);
     a.xyz+=d*(position.x*.5+.5);
     float cap=style.y==0.?1.:style.y==8.?.12:style.y==6.?.23:0.;
     a.xy+=size*(cap*position.x*axis+position.y*vec2(-axis.y,axis.x));
   }else a.xy+=size*position.xy;
   gl_Position=projectionMatrix*a;
   // Spray respects ship silhouettes and shore geometry. The older additive
   // indicators (including underwater trails) remain visible through water.
   if(style.y<11.&&abs(gl_Position.z)<gl_Position.w)gl_Position.z=-gl_Position.w;
   if(style.y==12.)gl_Position.z-=.000003*gl_Position.w;
 }`;
const fragmentShader=`
 uniform sampler2D waterSheet;
 varying vec4 v;
 varying vec3 dye;
 varying vec2 uv0;
 float hash(vec2 p){
   vec3 q=fract(vec3(p.xyx)*.1031);
   q+=dot(q,q.yzx+33.33);
   return fract((q.x+q.y)*q.z);
 }
 float noise(vec2 p){
   vec2 i=floor(p),u=fract(p);
   u=u*u*(3.-2.*u);
   return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);
 }
 void main(){
   vec2 p=uv0;
   float r=length(p),amp=0.;
   vec3 c=dye;
   // Rounded type avoids branch noise from perspective interpolation.
   float mode=floor(v.y+.5);
   if(mode==14.){
     if(r>=1.)discard;
     float grain=noise(p*8.+v.w);
     float edge=r+.26*(grain-.5);
     float a=clamp(v.z*(1.-smoothstep(.42,1.,edge)),0.,1.);
     gl_FragColor=vec4(dye*(.6+grain)*a,a);return;
   }else if(mode==11.||mode==12.){
     float tile=floor(v.w+.5);
     vec2 offset=vec2(mod(tile,2.),floor(tile*.5));
     vec4 spray=texture2D(waterSheet,(uv0*.5+.5+offset)*.5);
     float a=clamp(spray.a*v.z,0.,1.);
     gl_FragColor=vec4(spray.rgb*a,a);return;
   }else if(mode==13.){
     float a=(1.-smoothstep(.26,1.,r))*v.z;
     gl_FragColor=vec4(vec3(.92,.98,1.)*a,a);return;
   }else if(mode==10.){
     amp=exp(-r*r*42.)+.31*exp(-r*r*5.);
     c=mix(c,vec3(1.,.94,.65),1.-smoothstep(.0,.16,r));
   }else if(mode==7.){
     // A single continuous hot beam. Its core stays bright all the way
     // to the two endpoints, even on a long, foreshortened trajectory.
     float y=abs(p.y);
     float orange=1.-smoothstep(.18,.39,y);
     float gold=1.-smoothstep(.095,.18,y);
     float core=1.-smoothstep(.042,.079,y);
     c=mix(c,vec3(1.,.072,.004),orange);
     c=mix(c,vec3(1.,.57,.058),gold);
     c=mix(c,vec3(1.,1.,.97),core);
     amp=.46*exp(-3.9*y)+.31*orange+.17*gold+.26*core;
   }else if(mode==6.){
     float ripple=.62+.38*noise(p*3.+v.w);
     amp=ripple*exp(-3.7*abs(p.y))*(1.-smoothstep(.57,1.,abs(p.x)));
   }else if(mode==5.){
     float along=.5+.5*p.x;
     float width=.042+1.18*min(1.,along*6.25)*pow(max(0.,1.-along),.88);
     float across=abs(p.y)/width;
     float hot=1.-smoothstep(.055,.17,across);
     amp=.36*exp(-across*3.5)+.81*(1.-smoothstep(.12,.45,across))+hot*.91;
     c=mix(c,vec3(1.),hot*.86);
   }else if(mode==0.||mode==8.){
     // White incandescent filament, coloured inner bloom, faint wide halo.
     float x=abs(p.x),y=abs(p.y);
     float tip=mode==8.?1.:1.-smoothstep(.46,1.,x);
     float core=(1.-smoothstep(.018,.13,y))*tip;
     amp=(.23*exp(-4.8*y)+.48*exp(-15.*y))*tip+core;
     if(mode==8.)amp+=.44*exp(-3.7*y);
     c=mix(c,vec3(1.),core*.83);
   }else if(mode==1.){
     float glint=exp(-abs(p.y)*95.-abs(p.x)*3.)+.23*exp(-abs(p.x)*62.-abs(p.y)*6.);
     amp=exp(-r*r*39.)+.55*exp(-r*4.)+glint;
     c=mix(c,vec3(1.),1.-smoothstep(.02,.19,r));
   }else if(mode==3.){
     float wave=abs(r-.91);
     if(v.w< -1.){
       // A bright lip and a soft inner condensation band. Keep fine rings
       // visible at oblique incidence without widening other shock waves.
       float lip=abs(r-.865);
       float aa=clamp(fwidth(r)*.64,.012,.092);
       // Outside both bands the pressure front contributes zero. Skip
       // procedural noise for the empty interior of every expanding ring.
       if(r<=.56||r>=1.006)discard;
       float rim=1.-smoothstep(.014,.049+aa,lip);
       float haze=smoothstep(.56,.83,r)*(1.-smoothstep(.84,.97,r));
       amp=(.79*rim+.32*haze)*(.78+.22*noise(p*5.+v.w));
       c=mix(c,vec3(1.),rim*.38);
     }else{
       // Beyond .29, even a 16x pulse falls below the final .002 alpha
       // cutoff. Leave the visible ring, including its soft edge, intact.
       if(wave>.29&&v.z<=16.)discard;
       amp=(.55*exp(-wave*30.)+.45*(1.-smoothstep(.003,.024,wave)))*(.66+.34*noise(p*8.+v.w));
     }
   }else{
     // Even the lowest noise value leaves the smoke outside its envelope.
     if(mode==4.&&r>=1.13)discard;
     vec2 coord=p*2.8+vec2(v.w,-v.w*.8);
     // Later octaves are nonnegative. Stop after the first when even
     // the smallest possible plume edge already has zero coverage.
     float f=.55*noise(coord);
     if(mode==4.&&r+.72*(f-.5)>.771)discard;
     f+=.32*noise(coord*2.25);
     f+=.13*noise(coord*5.);
     float edge=r+.72*(f-.5);
     if(mode==2.){
       // Broken hot edge and small incandescent pockets, in the same quad.
       edge+=.21*(f-.5);
       amp=(1.-smoothstep(.18,.67,edge))*(.72+.28*f)+.14*exp(-r*4.);
       c=mix(c,vec3(1.,.89,.56),.84*(1.-smoothstep(.02,.34,edge)));
     }else{
       amp=(1.-smoothstep(.1,.77,edge))*(.55+.45*f);
       // Cooler skylight catches the rolling upper edges of the plume.
       float rim=smoothstep(.05,.67,p.y+f*.22)*smoothstep(.18,.56,r);
       c=c*(.34+f)+vec3(.15,.18,.21)*rim;
     }
   }
   float edge=mode==7.?abs(p.y):max(abs(p.x),abs(p.y));
   amp*=v.z*(1.-smoothstep(.94,1.,edge));
   if(amp<.002)discard;
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
   // Premultiplied smoke attenuates the background. Additive light has
   // zero coverage and therefore leaves distant scenery unobscured.
   gl_FragColor.rgb*=amp;
   gl_FragColor.a=mode==4.?min(1.,amp):0.;
 }`;

const tau=Math.PI*2;
const clamp=x=>Math.min(1,Math.max(0,x));
export {flightProgress};
const palettes={direct:0xff751a,lobbed:0xff9e38,inertial:0xffb24d,ray:0xab88ff,radar:0xff5934,computer:0x3aeebd};
const hotRay=shot=>shot.hotRay===true&&shot.kind==='ray'&&!shot.skipFlash&&!shot.underwater;
const railgun=shot=>shot.railgun===true&&shot.kind==='direct'&&!shot.skipFlash&&!shot.underwater;
const shortBurst=shot=>shot.burst3===true&&!shot.skipFlash&&!shot.large&&!shot.ram&&!shot.reentry&&
 (shot.kind==='direct'||shot.kind==='lobbed'||shot.kind==='radar'||shot.kind==='computer');
// About 78 ms between pulses at the default playback rate. The final round
// arrives at exactly the recorded impact, including on the staggered clock.
const spacing=.044,burstSpeed=.615/(.615-2*spacing);
export function attackEffects(root,profile,shots,gain=1){
 const capacity=Math.max(1,Math.min(profile.trails,shots*164));
 // A small afterimage reserve never consumes impact slots or exceeds the tier.
 const streamLimit=Math.min(profile.trails,capacity+Math.min(480,shots*144));
 const geometry=new T.InstancedBufferGeometry();
 geometry.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));
 geometry.setIndex([0,1,2,0,2,3]);
 function stream(name,width){
  const attr=new T.InstancedBufferAttribute(new Float32Array(streamLimit*width),width);
  attr.setUsage(T.DynamicDrawUsage);geometry.setAttribute(name,attr);return attr;
 }
 const origin=stream('origin',3),delta=stream('delta',3),hue=stream('hue',3),style=stream('style',4);
 const sheet=new T.DataTexture(sprayPixels(),sprayTile*2,sprayTile*2);
 sheet.magFilter=T.LinearFilter;sheet.minFilter=T.LinearMipmapLinearFilter;
 sheet.generateMipmaps=true;sheet.needsUpdate=true;
 const material=new T.ShaderMaterial({vertexShader,fragmentShader,uniforms:{waterSheet:{value:sheet},mirrorPass:{value:false}},transparent:true,
  side:T.DoubleSide,depthTest:true,depthWrite:false,blending:T.CustomBlending,
  blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor});
 material.addEventListener('dispose',()=>sheet.dispose());
 material.forceSinglePass=true;
 const layer=new T.Mesh(geometry,material);
 layer.onBeforeRender=(_renderer,_scene,camera)=>{
  material.uniforms.mirrorPass.value=!!camera.userData.reflection;
  material.uniformsNeedUpdate=true;
 };
 layer.frustumCulled=false;layer.renderOrder=12;layer.visible=false;layer.name='replay-attack-batch';root.add(layer);
 const color=new T.Color(),up=new T.Vector3(0,1,0),axis=new T.Vector3(),side=new T.Vector3();
 const p=new T.Vector3(),q=new T.Vector3(),head=new T.Vector3();
 const slope=new T.Vector3(.23,.91,.34).normalize();
 const launches=new Set(),railLaunches=new Set(),burstLaunches=new Set(),impacts=new Map();
 // A small per-replay palette avoids converting the same smoke and beam
 // colours from sRGB for every puff. Never cache a mutable colour object.
 const pigments=new Map();
 let n=0,end=capacity,attenuation=1;
 // 0 = luminous segment, 1 = hot core, 2 = fire, 3 = pressure front, 4 = smoke,
 // 5–8 carry endpoints (shaft, wake, beam, arc). 10 is a spark billboard.
 const splash=makeSplash(emit,p,q,up,profile,()=>n<end);
 const radiantImpact=makeRadiantImpact(emit,p,q,up,slope,profile,()=>n<end,shortBurst);
 const lossFX=makeLossEffects(emit,p,()=>n<end,radiantImpact,splash,profile);
 function emit(mode,at,towards,radius,tint,power,seed=0){
  power*=gain*attenuation;
  if(n>=end||power<.004||radius<=0)return;
  origin.setXYZ(n,at.x,at.y,at.z);
  if(mode===0||mode===11||mode>=5&&mode<=8)delta.setXYZ(n,towards.x-at.x,towards.y-at.y,towards.z-at.z);
  else if(mode===3||mode===12)delta.setXYZ(n,towards.x,towards.y,towards.z);
  let ink=pigments.get(tint);
  if(!ink){
   if(typeof tint==='number'&&pigments.size<96){
    ink=new T.Color(tint);pigments.set(tint,ink);
   }else ink=color.set(tint);
  }
  hue.setXYZ(n,ink.r,ink.g,ink.b);
  style.setXYZW(n,radius,mode,power,seed);n++;
 }
 const normal=new T.Vector3(),anchor=new T.Vector3();
 function basis(){
  axis.normalize();side.crossVectors(axis,up);
  if(side.lengthSq()<.001)side.set(1,0,0);else side.normalize();
  normal.crossVectors(side,axis).normalize();
 }
 // Flight marks are evaluated at the replay cursor, never integrated from
 // the previous frame. Reverse, pause, zoom and camera changes are lossless.
 const rocket=shot=>shot.kind==='inertial'&&shot.large&&!shot.underwater&&
  !shot.reentry&&!shot.ram&&!shot.skipFlash;
 const rocketLaunches=new Set();
 function boosterCloud(c,t,s){
  const u=(t-.04)/.54;
  if(u<0||u>=1)return;
  const {a,i}=c,spread=1-Math.exp(-7*u),dim=(1-u)**1.55;
  const count=Math.min(32,Math.ceil(25*profile.density),end-n);
  if(count<1)return;
  emit(1,a,null,s*(5+spread*3),0xffb058,1.35*dim*dim);
  // The gas hits the deck, rolls radially outwards and curls upward.
  // Golden-angle sampling keeps even the lowest tier evenly distributed.
  for(let j=0;j<count&&n<end;j++){
   const k=j*2.39996+i*1.73,band=.5+.5*Math.sin(7.7*j+i);
   const dist=s*spread*(1.65+6.9*band);
   p.set(a.x+dist*Math.cos(k),a.y+s*(.15+u*(.84+2.1*(1-band))+
    .52*spread*Math.sin(2*k+u*5)),a.z+dist*Math.sin(k));
   emit(4,p,null,s*(.82+spread*(1.9+1.55*(1-band))+u),j%3?0xf3f1e7:0xc3cedb,.85*dim,k+u*.64);
  }
  if(u<.43){
   emit(3,a,up,s*(.64+spread*9.5),0xfff7da,.55*(1-u/.43),i);
   q.copy(a);q.y+=s*(2+spread*2);
   emit(5,a,q,s*1.25,0xffba46,1.18*dim);
  }
 }
 function booster(c,f,s,reduced){
  const {curve,i,shot}=c;
  const burn=(shot.pendingImpact?1-clamp((f-.86)/.14):1-clamp((f-.68)/.32))*
   (.92+.08*Math.sin(f*103+i));
  emit(1,head,null,s*(1.25+burn*1.65),0xffb45c,reduced?.34:1.27);
  if(reduced||burn<.01||n>=end)return;
  const reach=Math.min(f,.15)*burn;
  // A white throat, an amber envelope and turbulent orange flame tips.
  // Stop at the muzzle rather than painting through the launching unit.
  curve.getPoint(f-reach*.8,anchor);
  axis.subVectors(anchor,head);
  if(axis.lengthSq()<1e-9)return;
  basis();
  emit(5,head,anchor,s*1.52,0xff5817,1.36*burn);
  curve.getPoint(f-reach*.44,p);
  emit(0,head,p,s*1.03,0xffed9c,1.65*burn);
  const steps=Math.min(end-n,Math.ceil(profile.density*12));
  for(let j=0;j<steps;j++){
   const u=(j+.5)/steps,k=(f-reach*u)*97+i;
   curve.getPoint(f-reach*u,q);
   q.addScaledVector(side,s*.28*u*Math.sin(k)).addScaledVector(normal,s*u*.22*Math.cos(k*1.65));
   emit(2,q,null,s*(.93-.59*u)*(.91+.16*Math.cos(k)),u<.29?0xffbf37:0xff4e11,
    burn*(1-u)*.94,k*.1+.14);
  }
 }
 // Vapour stays at the point where the round crossed the air. An older puff
 // is wider and less opaque. New samples never jump ahead at a course change.
 // Exhaust is sampled on a fixed lattice along an immutable replay curve.
 // Reuse only the anchor and drift coefficients, never frame opacity or
 // position after drift. The cache is bounded and discarded with the replay.
 const plumes=new WeakMap();
 let slots=Math.min(profile.trails*2,24576);
 function vapour(c,f,s,mini,spent=0){
  const {curve,shot,i}=c,radar=shot.kind==='radar';
  const span=(radar?.40:.46)*(mini?.55:1),left=end-n;
  if(left<2||f<=0||spent>=1)return;
  const full=Math.ceil((mini?11:30)*profile.density),count=Math.min(left,full);
  const step=span/count,base=Math.floor(f/step);
  let table;
  if(count===full&&count>=5){
   let cached=plumes.get(c);
   if(!cached&&!spent){
    const size=1+Math.floor(1/step);
    if(size<=slots){
     slots-=size;
     cached={curve,step,i,data:new Float64Array(size*8)};
     plumes.set(c,cached);
    }
   }
   if(cached&&cached.curve===curve&&cached.step===step&&cached.i===i)table=cached.data;
  }
  const first=Math.max(0,base-count+1);
  for(let j=base;j>=first&&n<end;j--){
   const k=j*step,u=(f-k)/span+spent;
   if(u>=1)break;
   const seed=k*98+i*1.73;
   const offset=j*8;
   let dx,dy,dz,width;
   if(table&&table[offset+7]){
    p.set(table[offset],table[offset+1],table[offset+2]);
    dx=table[offset+3];dy=table[offset+4];dz=table[offset+5];width=table[offset+6];
   }else{
    curve.getPoint(k,p);
    dx=Math.cos(seed*1.7);dy=.6+.23*Math.sin(seed*1.29);
    dz=Math.sin(seed);width=1+.15*Math.cos(seed);
    if(table){
     table[offset]=p.x;table[offset+1]=p.y;table[offset+2]=p.z;
     table[offset+3]=dx;table[offset+4]=dy;table[offset+5]=dz;
     table[offset+6]=width;table[offset+7]=1;
    }
   }
   const drift=u*s*(mini?.54:1);
   p.x+=drift*.22*dx;p.y+=drift*dy;p.z+=drift*.29*dz;
   const r=(mini?.50:.84)+u*(mini?.69:1.24);
   emit(4,p,null,s*r*width,j%4?0xf1f7ff:0xd9e6f0,
    (mini?.46:.69)*(1-u)**1.42*clamp((f-k)/step),seed*.32+u*.39);
  }
 }
 function whiteTrail(c,f,s,mini,guided){
  const {curve,shot}=c;
  if(!guided){
   // Thin, rapidly breaking chalk-white threads for unpowered shells.
   const length=Math.min(f,(shot.kind==='lobbed'?.178:.122)*(mini?.48:1));
   const parts=Math.min(end-n,mini?3:Math.ceil(6*profile.density));
   p.copy(head);
   for(let j=1;j<=parts&&n<end;j++){
    const u=j/parts;
    curve.getPoint(f-length*u,q);
    emit(0,p,q,s*(mini?.25:.44)*(1-.63*u),0xf4faff,1.12*(1-.91*u));
    p.copy(q);
   }
   return;
  }
  // A short hot nozzle blends into a much wider opaque-white exhaust.
  curve.getPoint(Math.max(0,f-(mini?.024:.043)),p);
  emit(0,head,p,s*(mini?.39:.75),0xfff4df,1.31);
  if(!mini)emit(5,head,p,s*.75,0xffa24a,.88);
  vapour(c,f,s,mini);
 }
 function compression(c,f,s,ray){
  if(n>=end||f<=.048||f>=.948+(ray?.63:.42))return;
  const {a,b,i,shot}=c;
  axis.subVectors(b,a);
  if(axis.lengthSq()<1e-9||shot.skipFlash||shot.ram||shot.underwater)return;
  axis.normalize();
  // A negative seed distinguishes swept fronts from blast/water rings in
  // both renderers. No extra material, history buffer or full-frame pass.
  const tint=ray?(shot.hotRay?0xffd99a:0xd9c6ff):0x99eaff;
  const white=ray?(shot.hotRay?0xfff4cf:0xf3edff):0xd9f9ff;
  const mass=!!shot.timing?.mass&&!shot.featured,life=ray?.63:.42;
  // Newest first. Preserve live fronts when the salvo budget is tight.
  for(let j=6;j>=0&&n<end;j--){
   const k=.048+j*.15,age=(f-k)/life;
   if(age<0)continue;
   if(age>=1)break;
   const u=clamp((age-.105)/.895);
   const power=(1-u*u*(3-2*u))*clamp(age/.055)*(mass?.69:1);
   const r=s*((ray?1.67:1.15)+(ray?5.14:4.46)*Math.sqrt(age));
   const seed=-2-((i+j)%79);
   p.lerpVectors(a,b,k+.032*age);
   emit(3,p,axis,r,tint,1.07*power,seed);
   if(!mass&&profile.density>.7&&age<.78&&n<end){
    q.copy(p).addScaledVector(axis,-s*(.42+.68*age));
    emit(3,q,axis,r*.82,white,.48*power*clamp((.78-age)/.24),seed-.6);
   }
  }
 }
 function railPulse(c,t,s){
  // A brief blue-white discharge along the bore, with a front advancing
  // downrange and two broken arcs closing around it. No propellant cloud.
  const age=clamp((t-.04)/.22);
  if(age>=1)return;
  const power=1-clamp((t-.085)/.175),reach=1-Math.exp(-12*age);
  head.copy(c.a);
  emit(1,head,null,s*5.8,0x308aff,power*power*1.54);
  anchor.copy(head).addScaledVector(axis,s*(1.2+reach*7.4));
  emit(5,head,anchor,s*.98,0x88ebff,1.54*power*power);
  p.copy(head).addScaledVector(axis,s*(.55+age*6));
  emit(3,p,axis,s*(.48+reach*1.2+age*.88),0x63deff,power*.97,c.i);
  const steps=Math.min(8,Math.floor((end-n)/2));
  if(steps<3)return;
  for(const sign of [-1,1]){
   p.copy(head);
   for(let j=1;j<=steps;j++){
    const u=j/steps,k=c.i*7+sign*j*4.3+age*19;
    const r=s*reach*Math.sin(Math.PI*u);
    q.copy(head).lerp(anchor,u);
    q.addScaledVector(normal,sign*r*(1.12+.69*Math.cos(k)));
    q.addScaledVector(side,r*(1.1*Math.sin(k*1.7)+sign*.64));
    emit(8,p,q,s*.39,0x329dff,power*1.12);
    p.copy(q);
   }
  }
 }
 function burstFlash(c,t,s,tint,water){
  const dt=t-.065;
  if(dt<0||dt>=3*spacing||c.shot.underwater&&c.a.y>0)return;
  const age=(dt%spacing)/spacing,light=1-clamp(age*1.26)**2;
  if(!light||c.curve.getPoint(.025,axis).sub(c.a).lengthSq()<1e-9)return;
  axis.normalize();
  head.copy(c.a);
  if(!water)head.y+=s*.28;
  p.copy(head).addScaledVector(axis,s*(1.3+age*1.28));
  emit(1,head,null,s*(water?1.4:2.3),tint,(water?.47:1.27)*light);
  emit(water?6:5,head,p,s*.54,water?0x89cfda:tint,light);
 }
 function launch(c,t,s,tint,water){
  const {a,curve,i,shot}=c;
  if(shot.reentry||shot.kind==='ray'||shot.underwater&&a.y>0)return;
  if(curve.getPoint(.04,axis).sub(a).lengthSq()<1e-9)return;
  basis();
  const age=clamp((t-.04)/.27),remain=1-age;
  if(water){
   emit(3,a,axis,s*(.3+age*3.4),0x66c6d4,remain*.35,i);
   for(let j=0;j<12&&n<end;j++){
    const k=j*2.4+i;
    p.copy(a).addScaledVector(axis,s*age*(j*.32+.35)).addScaledVector(side,s*.56*Math.sin(k));
    p.y+=s*(.45*Math.cos(k)+age*age);
    emit(1,p,null,s*(.26+j*.044),0x89cfda,.27*remain);
   }
   return;
  }
  if(railgun(shot)){railPulse(c,t,s);return}
  const gun=shot.kind==='lobbed'||shot.kind==='direct';
  const burst=(1-clamp((t-.072)/(gun?.13:.18)))**2;
  if(!burst)return;
  const r=s*(shot.kind==='direct'?.84:gun?1:.61);
  head.copy(a);head.y+=s*.54;
  const blast=1-Math.exp(-.45-16*age);
  emit(1,head,null,r*(gun?9.2:6),tint,burst*(gun?2.32:1.35));
  p.copy(head).addScaledVector(axis,r*(gun?9.6:5)*blast);
  emit(5,head,p,1.65*r,tint,1.65*burst);
  if(gun){
   // A compact overpressure disc and two lateral vents at the muzzle.
   anchor.copy(head).addScaledVector(axis,r*(.8+age*9));
   emit(3,anchor,axis,r*(.28+blast*2.7+age*4.2),0xffd696,.76*burst,i);
   for(const sign of [-1,1]){
    q.copy(head).addScaledVector(side,sign*r*(2+blast*4)).addScaledVector(axis,r*.68);
    emit(5,head,q,r*1.24,0xff8b2e,burst*1.24);
   }
   for(let j=0;j<14&&n<end;j++){
    const k=j*2.4+i;
    p.copy(head).addScaledVector(axis,r*blast*(3+6*(.5+.5*Math.sin(j*49))));
    p.addScaledVector(side,r*blast*Math.cos(k)*3).addScaledVector(normal,r*blast*Math.sin(k)*2.6);
    q.copy(head).lerp(p,.18+.63*age);
    emit(5,q,p,r*(j%4?.19:.52),j%3?tint:0xffdb86,burst);
   }
  }
  for(let j=0;j<6&&n<end;j++){
   p.copy(head).addScaledVector(axis,r*blast*(1.7+j*.84));
   p.addScaledVector(side,(j%2?-1:1)*r*(.28+.19*j));
   p.y+=r*.58*Math.sin(j*7.5);
   emit(2,p,null,r*(2.1-j*.17),tint,burst*.91,i+j*.72+age);
  }
 }
 function muzzleSmoke(c,t,s,water){
  const age=(t-.04)/.60;
  if(age>=1||water||c.shot.kind==='ray'||c.shot.reentry||c.shot.underwater||railgun(c.shot))return;
  const strength=.57*clamp(age*6.8)*(1-age**2);
  const count=Math.ceil(7*profile.density);
  c.curve.getPoint(.04,axis).sub(c.a);basis();
  for(let j=0;j<count&&n<end;j++){
   const k=c.i+j*2.39996;
   const drift=Math.sqrt(age)*(1+j/count)*s*2;
   p.copy(c.a).addScaledVector(axis,drift*(.35+.8*Math.sin(k*4)));
   p.addScaledVector(side,drift*Math.cos(k));
   p.x+=drift*.38;p.y+=age*s*(1.2+3.6*j/count);
   emit(4,p,null,s*(1.15+Math.sqrt(age)*2.9),j%2?0x909197:0x626674,strength,k+age*.9);
  }
 }
 function lingeringCloud(c,age,s){
  const type=residueKind(c.shot,c.b.y);
  const limit=Math.min(end-n,Math.ceil(16*profile.density));
  residue(type,age,c.i,limit,(x,y,z,r,tint,opacity,phase)=>{
   p.set(c.b.x+x*s,c.b.y+y*s,c.b.z+z*s);
   emit(type==='bubbles'?1:4,p,null,r*s*1.24,tint,type==='bubbles'?opacity*.48:opacity,phase);
  });
 }
 // 151 ms gather, 650 ms cut-through, 1242 ms impact. The individual
 // salvo clock supplies t. No simulation state or previous frame is read.
 const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
 function beam(c,t,s,tint,reduced){
  const {a,b,shot}=c,hot=hotRay(shot),mass=!!shot.timing?.mass&&!shot.featured;
  const charge=.085;
  const elapsed=t-beamStart;
  if(elapsed<0){
   if(reduced||shot.skipFlash||shot.underwater||t<=charge)return;
   const u=clamp((t-charge)/(beamStart-charge));
   axis.subVectors(b,a);if(axis.lengthSq()<1e-9)return;
   basis();
   // The intake expands briefly, then snaps back into the emitter.
   const swell=smooth(u/.47),pinch=smooth((u-.66)/.34);
   const r=s*(.5+5.5*swell)*(1-.86*pinch);
   const power=smooth(u/.65)*(.94-.39*pinch);
   const lip=hot?0xffbf68:0xc7c0ff;
   emit(1,a,null,s*(.85+4.8*swell-3.45*pinch),tint,power);
   if(mass)return;
   emit(3,a,axis,r,lip,power*.95,c.i);
   emit(1,a,null,s*(.75+1.52*swell-.91*pinch),lip,power*1.12);
   if(u>.28)emit(3,a,up,r*.81,tint,power*.55,c.i+.31);
   const count=Math.ceil(13*profile.density);
   for(let j=0;j<count&&n<end;j++){
    const k=j*2.39996+c.i+.46*u;
    const v=clamp((u-.24*(j%5)/4)/.75);
    if(v<=0||v>=1)continue;
    const radius=s*(1-smooth(v))*(5.8+1.6*Math.cos(j*3.7));
    p.copy(a).addScaledVector(side,radius*Math.cos(k)).addScaledVector(normal,radius*Math.sin(k));
    p.addScaledVector(axis,radius*.44*Math.sin(k*5.2));
    q.copy(p).lerp(a,.12+.52*v);
    emit(5,p,q,s*(.21+.27*v),j%4?tint:lip,.91*Math.sin(v*Math.PI),j+.3);
   }
   return;
  }
  const u=clamp(elapsed/(.7-beamStart));
  const snap=1-smooth(u/.18),load=smooth((u-.58)/.42);
  // Immediate leading edge, stable shaft and a final hot spot on target.
  // The travelling pressure front is separate from the instantaneous beam.
  const energy=.79+.21*snap+.085*load+.026*Math.sin(u*5*Math.PI)*Math.sin(u*Math.PI);
  if(hot)emit(7,a,b,s*(reduced?1.6:3.12+.91*snap+.24*load),0xff2609,(reduced?.29:1.36)*energy);
  else emit(0,a,b,s*(reduced?.78:1.24+.62*snap+.16*load),tint,(reduced?.26:1.66)*energy);
  if(reduced||shot.skipFlash||shot.underwater||n>=end)return;
  const rim=hot?0xffc062:0xd3c5ff;
  const contact=smooth(u/.14);
  const heat=shot.hits>0||shot.blast?load:0;
  emit(1,a,null,s*(hot?5.7+3.2*snap:3.5+2.9*snap),tint,.88+.8*snap);
  emit(1,b,null,s*(3.2+1.2*contact+2.1*heat),tint,.7+.38*contact+.46*heat);
  if(!hot)emit(0,a,b,s*(3.25+1.64*snap),tint,.32+.14*snap);
  if(mass||n>=end)return;
  emit(1,a,null,s*(hot?3.05:2.1),rim,.97+.4*snap);
  emit(1,b,null,s*(1.62+1.15*heat),rim,.84+.5*heat);
  // The front crosses the range in ~340 ms, then clears the impact.
  compression(c,u*1.74,s,true);
  if(n>=end||axis.subVectors(b,a).lengthSq()<1e-9)return;
  basis();
  // One flare at release. Short lateral jets track the hot contact;
  // they never make a second impact event, even on reverse seek.
  if(snap>0){
   for(let j=0;j<8&&n<end;j++){
    const k=j*2.4+c.i,reach=s*(.6+3.2*(1-snap));
    p.copy(a).addScaledVector(axis,s*(1.7+4.2*(1-snap)));
    p.addScaledVector(side,reach*Math.cos(k)).addScaledVector(normal,reach*Math.sin(k));
    q.copy(a).lerp(p,.28+.55*(1-snap));
    emit(5,q,p,s*.23,j%2?tint:rim,snap*.9,j);
   }
  }
  if(!shot.hits&&!shot.blast)return;
  for(let j=0;j<6&&n<end;j++){
   const phase=u*2.15+j/6;
   const v=phase-Math.floor(phase),k=j*2.4+c.i+Math.floor(phase)*1.7;
   const r=s*(.38+v*(1.35+1.15*heat));
   p.copy(b).addScaledVector(axis,-s*v*1.55);
   p.addScaledVector(side,r*Math.cos(k)).addScaledVector(normal,r*Math.sin(k));
   q.copy(b).lerp(p,.33+.45*v);
   emit(5,q,p,s*.24,rim,.86*contact*Math.sin(v*Math.PI),k);
  }
 }
 // After the hit the source cuts out quickly. The afterimage then fades.
 // This pass runs after explosion allocation, including for shared endpoints.
 const retiring=[];
 function residualBeam(c,seconds,s,gainAtHit){
  const {a,b,shot}=c,hot=hotRay(shot);
  const u=clamp(seconds/.328),cut=smooth(seconds/.108);
  const fade=(1-.57*cut)*(1-u);
  attenuation=gainAtHit;
  if(hot)emit(7,a,b,s*(3.36-2.22*cut-.8*u),0xff2609,1.19*fade);
  else emit(0,a,b,s*(1.40-.77*cut-.39*u),0xab88ff,1.4525*fade);
  if((!shot.timing?.mass||shot.featured)&&n<end&&seconds<.145){
   emit(1,a,null,s*(hot?5.7:3.5)*(1-.78*cut),hot?0xff5215:0xab88ff,.86*(1-smooth(seconds/.145)));
  }
 }
 function wake(c,f,s,reduced){
  const {curve,i,shot}=c,entry=curve.entry||0;
  const count=reduced?3:Math.ceil(profile.density*19);
  const L=Math.min(f-entry,.34);
  if(L<.001)return;
  emit(1,head,null,s*1.42,0x80cbd7,reduced?.19:.46);
  // A widening pair of cool, broken eddies. No hot filament in water.
  for(const sign of [-1,1]){
   p.copy(head);
   for(let j=1;j<=count&&n<end;j++){
    const u=j/count,k=f-L*u;
    curve.getPoint(k,q);
    axis.subVectors(head,q);axis.y=0;basis();
    const phase=i+sign*3+k*126;
    q.addScaledVector(side,sign*s*(.10+u*.77+.09*Math.cos(phase)));
    q.y+=s*u*(.3+.18*Math.cos(phase*2));
    emit(6,p,q,s*(.18+.39*u),0x83c5cc,(reduced?.18:.54)*(1-u*.94),phase);
    p.copy(q);
    if(!reduced&&j%2){
     q.addScaledVector(side,s*.43*Math.sin(phase));
     q.y+=s*u*(.55+.4*Math.sin(phase));
     emit(1,q,null,s*(.26+.17*Math.cos(phase)),0x91d5df,.41*(1-u));
    }
   }
  }
  const since=f-entry;
  if(!reduced&&entry>0&&since<.26){
   curve.getPoint(entry,anchor);
   const u=since/.26;
   emit(3,anchor,up,s*(.42+u**.6*4.8),0x93d1e1,.66*(1-u),i);
   const prior=attenuation;attenuation*=.56;
   splash(anchor,u*.87,s*.68,i,false,.31);attenuation=prior;
  }
  if(!reduced&&(shot.kind==='radar'||shot.kind==='computer')){
   for(const k of shot.kind==='radar'?radarTurns:computerTurns){
    const u=(f-k)/.16;
    if(k<=entry||u<0||u>=1)continue;
    curve.getPoint(k,p);
    emit(3,p,up,s*(.48+u*1.42),0x93dadd,.32*(1-u),i);
   }
  }
  if(!reduced&&shot.kind==='radar')emit(3,head,up,s*(.5+2*(f*4%1)),0x86dae5,.25*(1-f*4%1),i);
 }
 // Three compact heads on a single observed curve. Do not duplicate journal
 // events, hit effects, damage or camera impulses.
 function burstTrail(c,t,s,tint,reduced){
  const {shot,curve}=c;
  const guided=shot.kind==='radar'||shot.kind==='computer';
  const limit=end;
  for(let j=0;j<3&&n<limit;j++){
   const local=.085+(t-.085-j*spacing)*burstSpeed;
   if(local<=.085)break;
   if(local>=.7)continue;
   const f=flightProgress(local,shot);
   const wet=shot.underwater&&f>=(curve.entry||0)&&f<=(curve.exit??1);
   const cold=shot.underwater,base=cold?0x96deeb:tint;
   curve.getPoint(f,head);
   end=limit;
   emit(1,head,null,s*(cold?.72:1.05),base,reduced?.29:cold?.68:1.33);
   // Leave a head for each following round when many units fire at once.
   end=limit-(2-j);
   if(!reduced&&n<end){
    if(cold){
     curve.getPoint(f-Math.min(f,wet?.054:guided?.035:.029),p);
     emit(6,head,p,s*(wet?.22:.32),base,.61);
    }else{
     const available=end;
     end=Math.min(available,n+Math.ceil((available-n)/(3-j)));
     whiteTrail(c,f,s,true,guided);
     end=available;
    }
   }
  }
  end=limit;
 }
 function trail(c,f,s,tint,reduced){
  if(f<=0)return;
  const {shot,curve,i}=c;
  curve.getPoint(f,head);
  const wet=shot.underwater&&f>=(curve.entry||0)&&f<=(curve.exit??1);
  if(wet){wake(c,f,s,reduced);return}
  if(shot.underwater){
   // A released store coasts unpowered until it physically reaches the sea.
   curve.getPoint(Math.max(0,f-.029),p);
   emit(6,p,head,s*.24,0xcbe0e8,.78);
   emit(1,head,null,s*.96,0xbcd9ee,reduced?.26:.65);return;
  }
  if(shot.ram||shot.skipFlash){
   emit(1,head,null,s*1.5,0xe4ebf1,reduced?.27:.88);
   return;
  }
  if(rocket(shot)){booster(c,f,s,reduced);return}
  if(shot.large&&shot.reentry){
   // Re-entry retains the incandescent nose, never another launch cloud.
   curve.getPoint(Math.max(0,f-.008),axis).sub(head).normalize();
   const heat=clamp((f-.25)*1.5);
   p.copy(head).addScaledVector(axis,-s*.96);
   emit(1,p,null,s*(1+3.4*heat),0xff481c,heat*(reduced?.28:1.31));
   if(reduced)return;
   basis();
   for(const sign of [-1,1]){
    q.copy(p).addScaledVector(axis,s*3.42).addScaledVector(side,sign*s*.67);
    emit(5,p,q,s*.42,0xff6b31,heat);
   }
   return;
  }
  if(shot.kind==='inertial'){
   // A specular point, never a burning exhaust or a painted route.
   emit(1,head,null,s*2.82,0xff384d,reduced?.42:1.52);
   if(!reduced)emit(1,head,null,s*1.1,0xffd5cc,1);
   return;
  }
  const radar=shot.kind==='radar',computer=shot.kind==='computer',guided=radar||computer;
  emit(1,head,null,s*(guided?2.24:2.7),tint,reduced?.27:1.48);
  if(reduced||n>=end)return;
  if(railgun(shot)){
   curve.getPoint(Math.max(0,f-.057),p);
   emit(5,head,p,s*.68,0xa9ebff,1.38);
   compression(c,f,s,false);
   return;
  }
  whiteTrail(c,f,s,false,guided);
  if(!guided||n>=end)return;
  if(radar){
   if(!shot.pendingImpact&&f>.36){
    const u=(f-.36)/.64;
    emit(3,c.b,up,s*(1.26+6*(1-u)**2),0xff7557,.68*Math.sin(Math.PI*u),i);
   }
  }
  // Short transverse flashes mark the bends in each guidance path.
  for(const k of radar?radarTurns:computerTurns){
   const u=(f-k)/.16;
   if(u< -1e-8||u>1)continue;
   curve.getPoint(k,anchor);
   curve.getPoint(k+.03,axis).sub(anchor);basis();
   for(const sign of [-1,1]){
    p.copy(anchor).addScaledVector(side,sign*s*(.55+Math.abs(u)));
    q.copy(p).addScaledVector(side,sign*s*1.6);
    emit(0,p,q,s*.42,tint,1.1*(1-Math.abs(u)));
   }
  }
 }
 function impact(c,age,s,water,hit,reduced,density){
  const {b,i,shot}=c,remain=1-age;
  const hot=hotRay(shot)&&!water,cold=!hot&&coldBurst(shot.kind,water);
  const deflect=hit&&!shot.blast&&(shot.cue==='shatter'||shot.cue==='equipment');
  const hue=water?0x6ddaff:hit?cold?0x57dcff:0xff861b:0xd2b69f;
  const flash=(!shot.timing||shot.timing.mass&&(shot.large||!density))?1-clamp((age-.09)/.31):
    shots>6?1-clamp((age-.021)/.069):1-clamp((age-.034)/.117);
  if(reduced){
   emit(1,b,null,s*(hit?2:1.3),hue,.33*remain);return;
  }
  if(water){
   // A deep hit stays submerged. Keep its cold core and bubble residue
   // without the superseded radial projectiles or a surface water column.
   if(hit)emit(1,b,null,s*(3+age*4),0x91eaff,flash*1.44);
   emit(3,b,up,s*(.41+Math.sqrt(age)*5.9),0x76c0d0,remain*remain*.75,i);
   return;
  }
  // Glancing equipment strikes have a short directional fan instead of
  // the explosive flash. Orient it along the observed incoming flight path.
  if(deflect){
   c.curve.getPoint(.96,axis).sub(b);axis.y=0;
   if(axis.lengthSq()<.0001)axis.set(0,0,1);
   axis.normalize();side.crossVectors(axis,up).normalize();
   for(let j=0;j<15&&n<end;j++){
    const f=clamp(age/(.24+.36*((j*31)%17)/17));
    const d=(3+5*(j%7)/7)*(.63*burstFront(age)+.37*f)*s;
    p.copy(b).addScaledVector(axis,-d).addScaledVector(side,d*.57*Math.cos(j*7));
    p.y+=s*(.3+(1.5+1.2*Math.sin(j*11))*burstFront(age)-.29*f*f);
    q.copy(b).lerp(p,.24+.66*f);
    emit(5,q,p,s*(j%3?.22:.44),cold?0x83eeff:j%3?0xffc670:0xd5f4ff,(1-f)*1.3);
   }
   return;
  }
  const inertial=hit&&!water&&shot.kind==='inertial';
  const front=burstFront(age);
  if(inertial&&shot.large){
   // A transient planar pressure pulse, independent of the recorded area
   // shell. The second, paler condensation front follows the initial shock.
   for(let j=0;j<2&&n<end;j++){
    const u=age-j*.075;
    if(u<0||u>.85)continue;
    const radius=s*((1-Math.exp(-4.2*u))*22+u*4);
    emit(3,b,up,radius,j?0xffcc9d:0xff7c3d,(1-u/.85)**2*(j?.61:1.08),i+j);
    emit(3,b,up,radius*.936,0xffebcc,(1-u/.85)**3*.42,i+j);
   }
  }
  // The shock shell for an area event is drawn at its actual radius by wave.js.
  if(hit){
   const snap=clamp(1-age/.16);
   // Keep exactly one core per contact, even during a staggered salvo.
   emit(1,b,null,s*(5+7*front+age*2),hue,flash*(1.26+snap*1.26));
  }
  if(!shot.blast){
   emit(3,b,up,s*(hit?front*8+age*4:.42+Math.sqrt(age)*7.2),hue,(hit?.54*clamp(1-age/.48)**2:.62*remain*remain),i);
   if(hit)emit(3,b,slope,s*(front*5.6+age*5.1),cold?0xceffff:0xffd799,.48*clamp(1-age/.36)**2,i+.38);
  }
  if(hit){
   const limit=Math.min(Math.ceil((inertial?94:cold?83:65)*profile.density),Math.floor((end-n)*.65));
   const reach=s*(inertial?shot.large?1.59:1.34:1);
   radiantBurst(i,age*1.058,cold,water,limit,(x,y,z,X,Y,Z,r,dye,power)=>{
    p.set(b.x+x*reach,b.y+y*reach,b.z+z*reach);
    q.set(b.x+X*reach,b.y+Y*reach,b.z+Z*reach);
    emit(5,p,q,s*r*(inertial?1.25:1),dye,power*(inertial?1.22:1));
   });
  }
  if(hit&&!cold&&!hot&&age<.77){
   // Delayed, unequal pockets of burning gas. The lower pocket dies first,
   // then the hotter upper rolls open into the existing smoke plume.
   const scale=s*(shortBurst(shot)?.74:inertial?1.28:1);
   for(let j=0;j<8&&n<end;j++){
    const theta=i*1.61+j*2.39996,h=.5+.5*Math.sin(theta*4.9);
    const u=(age-(j%4)*.023)/(.4+.29*h);
    if(u<=0||u>=1)continue;
    const swell=1-Math.exp(-7*u),lift=scale*swell;
    const ring=(1.15+2.9*h)*lift;
    p.set(b.x+ring*Math.cos(theta),b.y+lift*(.31+u*(3.2+4.6*h)),b.z+ring*Math.sin(theta));
    const heat=(1-u*u)*(1-.38*u);
    emit(2,p,null,scale*(1.38+2.59*swell+.92*u)*(1.16-.48*h),
     u>.56?0xe33b0c:j%3?0xff5713:0xffae3d,heat*(j%2?.67:.88),i+j+u*.63);
   }
  }
  // Dry ballistic debris. Water contacts are handled in a distinct pass.
  const count=Math.ceil((hit?27:14)*profile.density);
  for(let j=0;j<count&&n<end;j++){
   const angle=i*1.84+j*2.39996,k=.5+.5*Math.sin(j*93.1+i);
   const glowing=hit;
   const life=.32+.43*k;
   if(glowing&&age>=life)continue;
   const travel=(hit?17.2:4.2)*(.41+.85*k)*s;
   const speed=(hit?8.1:3.4)*s*(.47+.55*Math.cos(j*4.14+i));
   const dt=Math.min(age,glowing?.022+.034*k:.018+.094*k);
   const gravity=(glowing?1.12:6.3)*s;
   const place=(v,a)=>{
    const d=travel*(inertial?.93*(1-Math.exp(-4.6*a))+.49*a:glowing?a*(1-.13*a):a*(1-.31*a));
    v.set(b.x+d*Math.cos(angle),b.y+speed*a-gravity*a*a,b.z+d*Math.sin(angle));
   };
   place(p,age);place(q,Math.max(0,age-dt));
   emit(0,p,q,s*(j%4?.37:.66),j%4?hue:cold?0xd5ffff:0xffedd4,glowing?1.37*(1-(age/life)**2):remain*1.63);
  }
 }
 function paint(active,clock,scale,visible,reduced,tail=Infinity,density=0,losses=[],flyers=null,ms=0,unitSize=1){
  n=0;retiring.length=0;rocketLaunches.clear();launches.clear();railLaunches.clear();burstLaunches.clear();impacts.clear();
  let lanes=0,weight=0;
  // Reserve the core of each live shot. Recycle capacity from cooling
  // impacts for the first shock front and the new muzzle flashes.
  let mass=false;
  for(const c of active)if(c.shot.timing?.mass){mass=true;break}
  if(mass)for(const c of active){
   const t=c.time??clock;
   c.weight=t<.7?(t<.18?6:2):t<.76?(c.shot.hits||c.shot.blast?14:4):t<.9?3:t<1?1.5:.65;
   if(c.shot.featured)c.weight*=4;
   weight+=c.weight;
  }
  for(const c of active){
   if((c.time??clock)<.7){lanes++;continue}
   if(c.shot.pendingImpact)continue;
   // A single time bucket must not suppress subsequent arrivals on the same hull.
   const key=c.shot.timing?c:c.b;
   const previous=impacts.get(key);
   if(!previous||c.shot.hits>previous.shot.hits)impacts.set(key,c);
  }
  const share=(capacity-active.length)/Math.max(1,weight);
  const flat=Math.max(1,Math.floor(capacity/Math.max(1,lanes+impacts.size)));
  for(const c of active){
   if(n>=capacity||!gain)break;
   const {shot,a,b,time:t=clock}=c;
   if(t<.04||t>=1&&(!Number.isFinite(tail)||reduced))continue;
   const per=mass?Math.max(1,1+Math.floor(share*c.weight)):flat;
   const age=clamp((t-.7)/.3);
   const f=t<.7?(c.progress??flightProgress(t,shot)):1;
   const water=t<.7?shot.underwater&&a.y<=0:b.y<0||shot.underwater&&b.y===0;
   const stacked=c.overlap??1;
   const waterLight=t>=.7&&water?.41:1;
   attenuation=waterLight*stacked;
   const rail=railgun(shot),burst=t<.7&&shortBurst(shot);
   const tint=water?0x34dcff:hotRay(shot)?0xff5215:rail?0x59cfff:
     shot.large?0xff6227:palettes[shot.kind]??0xff922d;
   // Tighten the halo only where many events share a screen area.
   // At inspection distance the original radius and peak are restored.
   const packed=shot.timing?.mass&&!shot.large&&!shot.featured;
   const s=shot.timing?.mass?scale*(packed?1.24*(1-.28*density)*(.70+.30*stacked):1.49):scale*(shot.timing?(shots<=6?1.40:1.08):(shot.large?1.49:1.24)*(active.length<=6?1.30:1));
   const endpoint=b;
   const hit=shot.hits>0||!!shot.blast;
   const start=n;
   // Reserve a projectile for every visible lane before spending detail.
   end=Math.min(capacity,start+per);
   // One hull may fire both conventional and electromagnetic mounts.
   const fired=burst?burstLaunches:rail?railLaunches:rocket(shot)?rocketLaunches:launches;
   if(!reduced&&t<.64&&!shot.skipFlash&&shot.kind!=='ray'&&(shot.timing||!fired.has(a))&&visible(a,9*s)){
    fired.add(a);
    const budget=end;
    if(burst){
     end=f===0?budget:budget-3;
     burstFlash(c,t,s,tint,water);
    }else if(rocket(shot)){
     end=f===0?budget:Math.min(budget-1,start+Math.floor(per*.55));
     boosterCloud(c,t,s);
    }else{
     end=start+Math.floor(per*.18);if(!shot.timing||shot.timing.mass||shot.slot===0&&shot.kind==="lobbed")muzzleSmoke(c,t,s,water);
     end=f===0?budget:Math.min(budget-1,start+Math.floor(per*.44));launch(c,t,s*(shot.timing&&!shot.timing.mass?(shot.slot>0?.56:.87):1),tint,water);
    }
    end=budget;
   }
   if(t<.7){
    if(shot.kind==='ray')beam(c,t,s,tint,reduced);
    else if(burst)burstTrail(c,t,s,tint,reduced);
    else trail(c,f,s,tint,reduced);
    continue;
   }
   if(!reduced&&!shot.skipFlash&&!shot.pendingImpact&&!shot.ram&&!shot.underwater&&
      shot.kind==='ray'&&t<.794&&visible(endpoint,12*s)){
    const dt=(t-.7)*1.058/.3;
    if(dt<.328)retiring.push(c,dt,s,attenuation*(shot.timing&&shots>6?(shot.timing.mass?1-density*.5:.48):1));
   }
   const key=shot.timing?c:endpoint;
   if(impacts.get(key)!==c||!visible(endpoint,(shot.large?25:12)*s))continue;
   impacts.delete(key);
   if(shot.timing&&shots>6)attenuation*=shot.timing.mass?1-density*.5:.48;
   const seconds=shot.timing?(t-.7)*1.058/.3:age*1.058+(t>=1?tail:0);
   // At contact, let the last unpowered wisps thin behind the flash.
   // Only use spare capacity and leave the impact core its own budget.
   if(!reduced&&!water&&!shot.skipFlash&&!shot.ram&&!shot.underwater&&(!shot.timing?.mass||shot.featured)&&
      seconds<.38&&per>=48&&(shot.kind==='radar'||shot.kind==='computer')){
    const full=end;
    end=Math.min(full,n+Math.min(24,Math.floor(per*.16)));
    vapour(c,1,s,shortBurst(shot),seconds/.38);
    end=full;
   }
   // An airborne miss never raises a plume. For surface hits on a hull
   // keep the actual detonation unless the weapon strikes from below.
   if(!reduced&&Math.abs(b.y)<.01&&(!hit||water)&&c.seaContact!==false){
    attenuation=stacked*(1-density*.38);
    splash(b,seconds,s*(shot.timing?.mass?1:.78),c.i,water&&hit,1-density*.7);
    continue;
   }
   if(c.landContact&&!reduced){
    // Impact 02 remains the leading light. Only throw earth around its base.
    const full=end;
    if(hit)end=Math.min(end,n+Math.floor(per*.19));
    lossFX.earth(c,seconds,s*(hit?.76:1.09),density);
    end=full;
    if(!hit)continue;
   }
   // Ordinary air-to-ground missiles and free-fall bombs share the
   // original 02 core. Large area attacks retain their dedicated wave.
   const strike=c.landContact&&hit&&!reduced&&!water&&!shot.blast&&!shot.large&&
     !shot.ram&&!shot.pendingImpact&&shot.cue!=='shatter'&&shot.cue!=='equipment'&&
     (shot.kind==='computer'||shot.kind==='inertial');
   if(strike||usesRadiantImpact(shot,water,reduced)){
    radiantImpact(c,seconds,s*(strike?1.13:1));
   }else{
    end=Math.min(capacity,start+(mass&&t>=1?per:Math.floor(per*.24)));
    if(!reduced)lingeringCloud(c,seconds,s*.8);
    if(shot.timing?.mass)attenuation=waterLight*stacked*(1-density*.66*clamp((age-.065)/.32));
    else if(shot.timing&&shots>6)attenuation=1-.66*clamp((age-.065)/.32);
    if(t>=1)continue;
    end=Math.min(capacity,start+per);impact(c,age,s,water,hit,reduced,density);
   }
   // Let the last fronts roll out after contact. Preserve core and burst budgets.
   if(!reduced&&!water&&!shot.skipFlash&&!shot.ram&&!shot.underwater&&(!shot.timing?.mass||shot.featured)&&
      seconds<.18&&per>=64&&n<end&&rail){
    const full=end;
    end=Math.min(full,n+Math.min(10,Math.floor(per*.1)));
    compression(c,1+seconds/.44,s,false);
    end=full;
   }
  }
  end=streamLimit;
  for(let j=0;j<retiring.length&&n<end;j+=4)residualBeam(retiring[j],retiring[j+1],retiring[j+2],retiring[j+3]);
  retiring.length=0;
  if(!reduced&&gain&&losses.length){
   attenuation=1-density*.36;
   const extra=Math.max(1,Math.floor((streamLimit-n)/losses.length));
   for(const d of losses){
    if(n>=streamLimit)break;
    end=Math.min(streamLimit,n+extra);
    lossFX.render(d,density);
   }
  }
  // Short wing-tip condensation only during the merge. Reuse the
  // built-in stream and leave all primary and secondary bursts first claim.
  if(flyers&&!reduced&&gain){
   end=streamLimit;attenuation=1;
   for(const e of flyers){
    const u=e.u,pass=u.pass;
    if(!pass||!e.visible||e.frameLoss||!e.flight||e.far||n+2>end)continue;
    const load=Math.max(0,1-Math.abs(ms*.001-pass.at-.07)/.73);
    if(!load)continue;
    const k=(u.heading||0)*Math.PI/180,c=Math.cos(k),s=Math.sin(k);
    const l=unitSize*.91,run=Math.min(ms*.001,.21)*pass.speed*load;
    for(const sign of [-1,1]){
      p.copy(e.p);p.x+=c*sign*l-s*l*.24;p.z+=s*sign*l+c*l*.24;p.y+=Math.sin(e.bank||0)*sign*l;
      q.copy(p);q.x-=s*run;q.z+=c*run;q.y-=run*Math.sin(e.pitch||0);
      emit(5,p,q,l*.062,0xd3ebfc,.23*load);
    }
   }
  }
  geometry.instanceCount=n;layer.visible=n>0;
  if(n)for(const attr of [origin,delta,hue,style]){
   attr.clearUpdateRanges();attr.addUpdateRange(0,n*attr.itemSize);attr.needsUpdate=true;
  }
 }
 return {paint,get count(){return n}};
}
