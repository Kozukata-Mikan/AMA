import {coldBurst,burstFront,radiantBurst} from '../../tactical-map/impact-burst.js';
import {residue,residueKind} from '../../tactical-map/combat-residue.js';
import * as T from 'three';

// Analytic, seekable attack effects. A single quad stream carries real world
// endpoints. The shader expands streaks in camera space and rings in world space.
// No pictures, random dice, timer state, extra lights or full-screen bloom.
const vertexShader=`
 attribute vec3 origin,delta,hue;
 attribute vec4 style;
 varying vec4 v;
 varying vec3 dye;
 varying vec2 uv0;
 void main(){
   v=style;dye=hue;uv0=position.xy;
   vec4 a=modelViewMatrix*vec4(origin,1.);
   vec3 d=mat3(modelViewMatrix)*delta;
   float size=style.x;
   if(style.y==3.){
     vec3 normal=normalize(d);
     vec3 right=normalize(cross(normal,abs(normal.y)<.98?vec3(0.,1.,0.):vec3(1.,0.,0.)));
     a.xyz+=size*(position.x*right+position.y*cross(normal,right));
   }else if(style.y==0.||style.y==5.){
     vec2 axis=length(d.xy)>.0001?normalize(d.xy):vec2(1.,0.);
     a.xyz+=d*(position.x*.5+.5);
     a.xy+=size*((style.y==0.?position.x:0.)*axis+position.y*vec2(-axis.y,axis.x));
   }else a.xy+=size*position.xy;
   gl_Position=projectionMatrix*a;
 }`;
const fragmentShader=`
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
   if(mode==5.){
     float along=.5+.5*p.x;
     float width=.042+1.18*min(1.,along*6.25)*pow(max(0.,1.-along),.88);
     float across=abs(p.y)/width;
     float hot=1.-smoothstep(.055,.17,across);
     amp=.36*exp(-across*3.5)+.81*(1.-smoothstep(.12,.45,across))+hot*.91;
     c=mix(c,vec3(1.),hot*.86);
   }else if(mode==0.){
     // White incandescent filament, coloured inner bloom, faint wide halo.
     float x=abs(p.x),y=abs(p.y);
     float tip=1.-smoothstep(.46,1.,x);
     float core=(1.-smoothstep(.018,.13,y))*tip;
     amp=(.23*exp(-4.8*y)+.48*exp(-15.*y))*tip+core;
     c=mix(c,vec3(1.),core*.83);
   }else if(mode==1.){
     float glint=exp(-abs(p.y)*95.-abs(p.x)*3.)+.23*exp(-abs(p.x)*62.-abs(p.y)*6.);
     amp=exp(-r*r*39.)+.55*exp(-r*4.)+glint;
     c=mix(c,vec3(1.),1.-smoothstep(.02,.19,r));
   }else if(mode==3.){
     float wave=abs(r-.91);
     amp=(.55*exp(-wave*30.)+.45*(1.-smoothstep(.003,.024,wave)))*(.66+.34*noise(p*8.+v.w));
   }else{
     vec2 coord=p*2.8+vec2(v.w,-v.w*.8);
     float f=.55*noise(coord)+.32*noise(coord*2.25)+.13*noise(coord*5.);
     float edge=r+.72*(f-.5);
     if(mode==2.){
       amp=(1.-smoothstep(.04,.64,edge))+.18*exp(-r*4.);
       c=mix(c,vec3(1.,.91,.65),.88*(1.-smoothstep(-.12,.32,edge)));
     }else{
       amp=(1.-smoothstep(.1,.77,edge))*(.55+.45*f);
       // Cooler skylight catches the rolling upper edges of the plume.
       float rim=smoothstep(.05,.67,p.y+f*.22)*smoothstep(.18,.56,r);
       c=c*(.34+f)+vec3(.15,.18,.21)*rim;
     }
   }
   amp*=v.z*(1.-smoothstep(.94,1.,max(abs(p.x),abs(p.y))));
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
export const flightProgress=t=>clamp((t-.085)/.615);
const palettes={direct:0xff751a,lobbed:0xff9e38,inertial:0xffb24d,ray:0xab88ff,radar:0xff5934,computer:0x3aeebd};
export function attackEffects(root,profile,shots,gain=1){
 const capacity=Math.max(1,Math.min(profile.trails,shots*164));
 const geometry=new T.InstancedBufferGeometry();
 geometry.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));
 geometry.setIndex([0,1,2,0,2,3]);
 function stream(name,width){
  const attr=new T.InstancedBufferAttribute(new Float32Array(capacity*width),width);
  attr.setUsage(T.DynamicDrawUsage);geometry.setAttribute(name,attr);return attr;
 }
 const origin=stream('origin',3),delta=stream('delta',3),hue=stream('hue',3),style=stream('style',4);
 const material=new T.ShaderMaterial({vertexShader,fragmentShader,transparent:true,
  side:T.DoubleSide,depthTest:false,depthWrite:false,blending:T.CustomBlending,
  blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor});
 material.forceSinglePass=true;
 const layer=new T.Mesh(geometry,material);
 layer.frustumCulled=false;layer.renderOrder=12;layer.visible=false;layer.name='replay-attack-batch';root.add(layer);
 const color=new T.Color(),up=new T.Vector3(0,1,0),axis=new T.Vector3(),side=new T.Vector3();
 const p=new T.Vector3(),q=new T.Vector3(),head=new T.Vector3();
 const slope=new T.Vector3(.23,.91,.34).normalize();
 const launches=new Set(),impacts=new Map();
 let n=0,end=capacity;
 // 0 = luminous segment, 1 = hot core, 2 = fire, 3 = pressure front, 4 = smoke, 5 = tapered shaft.
 function emit(mode,at,towards,radius,tint,power,seed=0){
  power*=gain;
  if(n>=end||power<.004||radius<=0)return;
  origin.setXYZ(n,at.x,at.y,at.z);
  if(mode===0||mode===5)delta.setXYZ(n,towards.x-at.x,towards.y-at.y,towards.z-at.z);
  else if(mode===3)delta.setXYZ(n,towards.x,towards.y,towards.z);
  color.set(tint);hue.setXYZ(n,color.r,color.g,color.b);
  style.setXYZW(n,radius,mode,power,seed);n++;
 }
 function launch(c,t,s,tint,water){
  const age=clamp(t/.36),burst=1-clamp((t-.095)/.16),remain=1-age;
  const {a,curve,i}=c;
  const length=curve.getPoint(.04,axis).sub(a).length();
  if(length<.0001)return;
  axis.normalize();side.crossVectors(axis,up);
  if(side.lengthSq()<.001)side.set(1,0,0);else side.normalize();
  // Water launch is pressure and bubbles only. No flame or powder smoke.
  if(water){
   emit(3,a,axis,s*(.3+age*3.4),0x6aebff,remain*.7,i);
   for(let j=0;j<12&&n<end;j++){
    const k=j*2.4+i;
    p.copy(a).addScaledVector(axis,s*age*(j*.32+.35)).addScaledVector(side,s*.56*Math.sin(k));
    p.y+=s*(.45*Math.cos(k)+age*age);
    emit(1,p,null,s*(.26+j*.044),0x77dfff,.55*remain);
   }
   return;
  }
  const h=s*.55;
  head.copy(a);head.y+=h;
  emit(1,head,null,s*(5.8+age*2),tint,burst*1.5);
  p.copy(head).addScaledVector(axis,s*(2.8+age*4.3));
  emit(0,head,p,1.06*s,tint,1.4*burst);
  emit(3,p,axis,s*(.55+age*4.1),0xffcb89,.56*remain,i);
  for(let j=0;j<5&&n<end;j++){
   p.copy(head).addScaledVector(axis,s*(1.7+2.2*age+j*.42));
   p.addScaledVector(side,(j%2?-1:1)*s*(.28+.15*j));
   p.y+=s*.58*Math.sin(j*7.5);
   emit(2,p,null,s*(1.75-j*.16),tint,burst*.94,i+j*.72+age);
  }
 }
 function muzzleSmoke(c,t,s,water){
  const age=t/.47;
  if(age>=1||water||c.shot.kind==='ray')return;
  const strength=.38*clamp(age*4.8)*(1-age**3);
  const count=Math.ceil(4*profile.density);
  for(let j=0;j<count&&n<end;j++){
   const k=c.i+j*2.39996;
   const drift=age*(1+j/count)*s*1.66;
   p.copy(c.a);
   p.x+=drift*(Math.cos(k)+.59);p.z+=drift*Math.sin(k);
   p.y+=age*s*(1.2+4.2*j/count);
   emit(4,p,null,s*(.74+age*2.7),0x767779,strength,k+age*.9);
  }
 }
 function lingeringCloud(c,age,s){
  const type=residueKind(c.shot,c.b.y);
  const limit=Math.min(end-n,Math.ceil(16*profile.density));
  residue(type,age,c.i,limit,(x,y,z,r,tint,opacity,phase)=>{
   p.set(c.b.x+x*s,c.b.y+y*s,c.b.z+z*s);
   emit(type==='bubbles'?1:4,p,null,r*s*1.24,tint,opacity,phase);
  });
 }
 function trail(c,f,s,tint,reduced,water){
  const ray=c.shot.kind==='ray';
  const k=ray?1:f;
  if(k<=0)return;
  const length=ray?1:Math.min(f,water?.23:c.shot.large?.17:.102);
  c.curve.getPoint(k,head);
  const width=s*(ray?.84:water?.55:.69);
  const steps=ray||reduced?1:Math.min(8,Math.max(1,end-n-1));
  p.copy(head);
  for(let j=1;j<=steps&&n<end;j++){
   c.curve.getPoint(k-length*j/steps,q);
   emit(0,p,q,width*(1-.4*j/steps),tint,(reduced?.42:1.23)*(1-.88*(j-1)/steps));
   p.copy(q);
  }
  if(reduced)return;
  emit(1,head,null,s*(c.shot.large?3.4:water?1.6:2.2),tint,1.26);
  if(!ray)for(let j=0;j<8&&n<end;j++){
   c.curve.getPoint(k-length*(j+1)/9,p);
   p.x+=s*.37*Math.cos(j*3.32+c.i);p.y+=s*(water?.33:-.14)*Math.sin(j*6.7+c.i);
   emit(1,p,null,s*(.28+.33*(1-j/8)),tint,.54*(1-j/9));
  }
 }
 function impact(c,age,s,water,hit,reduced){
  const {b,i,shot}=c,remain=1-age;
  const spray=water||!hit&&Math.abs(b.y)<.01;
  const cold=coldBurst(shot.kind,water);
  const deflect=hit&&!shot.blast&&(shot.cue==='shatter'||shot.cue==='equipment');
  const hue=spray?0x6ddaff:hit?cold?0x57dcff:0xff861b:0xd2b69f;
  const flash=1-clamp((age-.09)/.31);
  if(reduced){
   emit(1,b,null,s*(hit?2:1.3),hue,.33*remain);return;
  }
  // Glancing equipment strikes have a short directional fan instead of
  // the explosive flash. Orient it along the observed incoming flight path.
  if(deflect){
   c.curve.getPoint(.96,axis).sub(b);axis.y=0;
   if(axis.lengthSq()<.0001)axis.set(0,0,1);
   axis.normalize();side.crossVectors(axis,up).normalize();
   for(let j=0;j<15&&n<end;j++){
    const f=clamp(age/(.24+.36*((j*31)%17)/17));
    const d=(2+4*(j%7)/7)*burstFront(age)*s;
    p.copy(b).addScaledVector(axis,-d).addScaledVector(side,d*.57*Math.cos(j*7));
    p.y+=s*(.3+(1.5+1.2*Math.sin(j*11))*burstFront(age)-1.4*f*f);
    q.copy(b).lerp(p,.24+.66*f);
    emit(5,q,p,s*(j%3?.22:.44),cold?0x83eeff:j%3?0xffc670:0xd5f4ff,(1-f)*1.3);
   }
   return;
  }
  const front=burstFront(age);
  // The shock shell for an area event is drawn at its actual radius by wave.js.
  if(hit)emit(1,b,null,s*(5+7*front+age*2),hue,1.93*flash);
  if(!shot.blast){
   emit(3,b,up,s*(hit?front*8+age*4:.42+Math.sqrt(age)*7.2),hue,.62*remain*remain,i);
   if(hit)emit(3,b,slope,s*(front*5.6+age*5.1),cold?0xceffff:0xffd799,.55*remain**3,i+.38);
  }
  if(hit){
   const limit=Math.min(Math.ceil((cold?83:65)*profile.density),Math.floor((end-n)*.65));
   radiantBurst(i,age*1.058,cold,water,limit,(x,y,z,X,Y,Z,r,dye,power)=>{
    p.set(b.x+x*s,b.y+y*s,b.z+z*s);
    q.set(b.x+X*s,b.y+Y*s,b.z+Z*s);
    emit(5,p,q,s*r,dye,power);
   });
  }
  if(hit&&!cold){
   const radius=s*(.55+front*2.1+age*1.7);
   for(let j=0;j<8&&n<end;j++){
    const theta=i+j*2.39996;
    p.copy(b);p.x+=radius*Math.cos(theta)*.65;p.z+=radius*Math.sin(theta)*.63;
    p.y+=s*(.41+age*(1+j*.63));
    const heat=clamp(1.2-age*1.7-j*.027);
    emit(2,p,null,radius*(.88+.38*Math.sin(theta*4.9)),j%3?0xff6321:hue,heat*.73,i+j+age*1.3);
   }
  }
  // Ballistic debris has an analytic velocity, drag and gravity. Misses throw
  // up a narrower, cooler water column or dust instead of a damage flash.
  const count=Math.ceil((hit?40:14)*profile.density);
  for(let j=0;j<count&&n<end;j++){
   const angle=i*1.84+j*2.39996,k=.5+.5*Math.sin(j*93.1+i);
   const travel=(spray?3.3:hit?14.2:4.2)*(.41+.85*k)*s;
   const speed=(spray?11.7:hit?8.1:3.4)*s*(.47+.55*Math.cos(j*4.14+i));
   const dt=Math.min(age,.018+.094*k);
   const gravity=(water?1.1:spray?9.6:6.3)*s;
   const place=(v,a)=>{
    const d=travel*a*(1-.31*a);
    v.set(b.x+d*Math.cos(angle),b.y+speed*a-gravity*a*a,b.z+d*Math.sin(angle));
   };
   place(p,age);place(q,age-dt);
   if(spray&&!water&&p.y<0)continue;
   emit(0,p,q,s*(spray?.51:j%4?.37:.66),spray?0xb8efff:j%4?hue:cold?0xd5ffff:0xffedd4,remain*(spray?.61:1.63));
  }
 }
 function paint(active,t,scale,visible,reduced,tail=Infinity){
  n=0;launches.clear();impacts.clear();
  if(t>=.7){
   // Multiple batteries may register both a miss and a hit on one target.
   // Keep the strongest contact independently of shot ordering.
   for(const c of active){
    if(c.shot.pendingImpact)continue;
    const previous=impacts.get(c.b);
    if(!previous||c.shot.hits>previous.shot.hits)impacts.set(c.b,c);
   }
  }
  const per=Math.max(1,Math.floor(capacity/Math.max(1,t<.7?active.length:impacts.size)));
  const f=flightProgress(t),age=clamp((t-.7)/.3);
  for(const c of active){
   if(n>=capacity||!gain||t<.04||t>=1&&(!Number.isFinite(tail)||reduced))break;
   const {shot,a,b}=c;
   const water=shot.underwater||b.y<0&&t>=.7;
   const tint=water?0x34dcff:shot.large?0xff6227:palettes[shot.kind]??0xff922d;
   const s=scale*(shot.large?1.49:1.24)*(active.length<=6?1.30:1);
   const endpoint=b;
   const hit=shot.hits>0||!!shot.blast;
   const start=n;
   // Reserve a projectile for every visible lane before spending detail.
   end=Math.min(capacity,start+per);
   if(t<.7&&!reduced&&t<.47&&!shot.skipFlash&&!launches.has(a)&&visible(a,9*s)){
    launches.add(a);
    const budget=end;
    end=start+Math.floor(per*.18);muzzleSmoke(c,t,s,water);
    end=f===0?budget:Math.min(budget-1,start+Math.floor(per*.44));launch(c,t,s,tint,water);
    end=budget;
   }
   if(t<.7){trail(c,f,s,tint,reduced,water);continue}
   if(impacts.get(endpoint)!==c||!visible(endpoint,12*s))continue;
   impacts.delete(endpoint);
   end=Math.min(capacity,start+Math.floor(per*.24));
   if(!reduced)lingeringCloud(c,age*1.058+(t>=1?tail:0),s*.8);
   if(t>=1)continue;
   end=Math.min(capacity,start+per);impact(c,age,s,water,hit,reduced);
  }
  geometry.instanceCount=n;layer.visible=n>0;
  if(n)for(const attr of [origin,delta,hue,style]){
   attr.clearUpdateRanges();attr.addUpdateRange(0,n*attr.itemSize);attr.needsUpdate=true;
  }
 }
 return {paint,get count(){return n}};
}
