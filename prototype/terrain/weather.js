import * as T from 'three';
import {windLattice} from './sea-light.js';
import {lightning,weatherProfile,weatherZones} from './climate.js';
import {maxFronts} from '../../tactical-map/environment-data.js';

const capacity=4200;
const fract=x=>x-Math.floor(x);
const clamp=T.MathUtils.clamp;
// Separate launch times from the spatial lattice, otherwise a particular
// viewing angle can project the drops into marching rows.
function seed(i){
 i=Math.imul(i^(i>>>16),0x45d9f3b);
 i=Math.imul(i^(i>>>16),0x45d9f3b);
 return ((i^(i>>>16))>>>0)/4294967296;
}
const density={
 'light-rain':.17,'heavy-rain':.58,'torrential-rain':.9,thunderstorm:.72,typhoon:1,
 'light-snow':.19,'heavy-snow':.61,blizzard:.94
};

// The rule layer supplies active fronts in precedence order. A stronger or
// later front cuts a hole even if it is dry (e.g. dense fog over light rain).
function resolve(regions){
 return regions.map((r,i)=>{
  const angle=(r.bearing??115)*Math.PI/180,blockers=[];
  let first=regions.length,last=0;
  for(let j=i+1;j<regions.length;j++){
   const b=regions[j];
   if(r.global||Math.hypot(b.x-r.x,b.y-r.y)<=b.radius+r.radius){
    blockers.push(b);first=Math.min(first,j);last=j+1;
   }
  }
  return {...r,first,last,blockers,dx:Math.sin(angle),dy:-Math.cos(angle),...weatherProfile(r.weather)};
 });
}
function contains(zone,x,y,x1,y1){
 if(!zone.global&&((x-zone.x)**2+(y-zone.y)**2>zone.radius**2||
   (x1-zone.x)**2+(y1-zone.y)**2>zone.radius**2))return false;
 if(!zone.blockers.length)return true;
 // Test the entire streak, including a narrow dry front between endpoints.
 const dx=x1-x,dy=y1-y,d2=dx*dx+dy*dy;
 for(const b of zone.blockers){
  const t=d2?clamp(((b.x-x)*dx+(b.y-y)*dy)/d2,0,1):0;
  if((x+t*dx-b.x)**2+(y+t*dy-b.y)**2<=b.radius**2)return false;
 }
 return true;
}

// Project the same field of slanted streaks, drifting flakes and jagged
// lightning into WebGL and the compatibility renderer. Time is presentation
// time only, so replay seeks never consume combat dice or need a particle log.
export function precipitation(){
 const sphere=new T.Sphere(),frustum=new T.Frustum(),vp=new T.Matrix4();
 let fields=[],zones=[],limit=0,w=0,h=0;
 function configure(data,budget=capacity,prepared){
  limit=clamp(Math.floor(budget),0,capacity);
  fields=[];zones=[];
  if(!data||!limit)return;
  w=data.width/2;h=data.height/2;
  fields=resolve(prepared??weatherZones(data));
  for(const z of fields){
   if(!density[z.weather]||z.blockers.some(b=>Math.hypot(b.x-z.x,b.y-z.y)+z.radius<=b.radius))continue;
   zones.push({...z,rate:density[z.weather],weight:0});
  }
 }
 function paint(time,center,span,camera,emit,light){
  if(!zones.length||!(span>0))return 0;
  if(light?.motion===false)time=0;
  const axes=camera?.matrixWorld.elements;
  if(camera){
   camera.updateMatrixWorld();
   frustum.setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
  }
  const flash=lightning(time);
  let total=0,n=0;
  for(const z of zones){
   // Never divide a visible storm's budget among fronts across the map.
   const ratio=z.global?1:Math.min(1,z.radius/span);
   const visible=z.global||Math.hypot(center.x-z.x,center.y-z.y)<=span+z.radius;
   z.weight=visible?z.rate*Math.max(.025,ratio*ratio):0;
   total+=z.weight;
  }
  for(const z of zones){
   if(!z.weight||n>=limit)continue;
   const id=z.weather,snow=z.snow,cyclone=id==='typhoon';
   const size=Math.min(span,500);
   const radius=z.global?span:Math.min(z.radius,span);
   const cx=z.global?center.x:clamp(center.x,z.x-z.radius+radius,z.x+z.radius-radius);
   const cy=z.global?center.y:clamp(center.y,z.y-z.radius+radius,z.y+z.radius-radius);
   const height=Math.min(160,span*.38);
   if(id==='thunderstorm'&&flash>.16&&n+16<=limit){
    const step=Math.floor(time/6),a=Math.min(radius*.14,height*.18);
    const bx=cx+Math.sin(step*7.7)*a,by=cy+Math.cos(step*1.7)*a;
    let lx=bx,ly=by,lh=height;
    for(let j=1;j<=16;j++){
     const x=bx+Math.sin(j*3.91+step)*a*.17+Math.sin(j*.56)*a*.4;
     const y=by+Math.cos(j*2.4+step)*a*.21;
     const altitude=height*(1-j/16);
     if(Math.abs(x)<=w&&Math.abs(y)<=h&&Math.abs(lx)<=w&&Math.abs(ly)<=h&&contains(z,lx,ly,x,y)){
      emit(lx,lh,ly,x,altitude,y,id,flash,true);n++;
     }
     lx=x;ly=y;lh=altitude;
    }
   }
   const attempts=Math.min(limit-n,Math.ceil(limit*z.weight/Math.max(1,total)));
   const len=Math.max(.035,size*(snow?.0014+.0014*z.wind:.011+z.wind*.009));
   const wind=(snow?.45:.18)+z.wind*(snow?1.7:.64);
   const travel=time*(snow?.10+z.wind*.08:.56+z.wind*.36);
   sphere.radius=len*(2+wind);
   for(let i=0;i<attempts;i++){
    // The seeded tile stays fixed in world space while the camera
    // pans. Only the boundary band wraps. Elevation and drift stay coupled.
    const variation=seed(i+capacity+1);
    const age=fract(seed(i+1)+travel*(.83+.34*variation)),altitude=(1-age)*height;
    let dx=z.dx,dy=z.dy,x,y;
    const seedX=seed(i+2*capacity+1),seedY=seed(i+3*capacity+1);
    const drift=(age-.5)*wind*height;
    if(cyclone){
     // Rotate the trajectory itself, keeping each streak tangent to the
     // local circulation even when the camera is far from the eye.
     const u=cx+(2*fract(seedX-cx/(2*radius))-1)*radius-z.x;
     const v=cy+(2*fract(seedY-cy/(2*radius))-1)*radius-z.y;
     const r=Math.hypot(u,v),angle=drift/(r+height*.12);
     if(r<.06*radius)continue;
     const s=Math.sin(angle),c=Math.cos(angle);
     x=z.x+u*c-v*s;y=z.y+u*s+v*c;
     dx=(z.y-y)/r;dy=(x-z.x)/r;
    }else{
     const flutter=snow?Math.sin(i+time*2.9)*len*3.7:0;
     x=cx+(2*fract(seedX+(drift*dx+flutter*dy-cx)/(2*radius))-1)*radius;
     y=cy+(2*fract(seedY+(drift*dy-flutter*dx-cy)/(2*radius))-1)*radius;
    }
    if(Math.abs(x)>w||Math.abs(y)>h)continue;
    sphere.center.set(x,altitude,y);
    if(camera&&!frustum.intersectsSphere(sphere))continue;
    const depth=axes?clamp(.5+((x-center.x)*axes[8]+(y-center.y)*axes[10])/span,0,1):.5;
    const length=len*(.44+.58*depth+.54*variation);
    const endX=x-length*wind*dx,endY=y-length*wind*dy;
    if(Math.abs(endX)>w||Math.abs(endY)>h||!contains(z,x,y,endX,endY))continue;
    emit(x,altitude,y,endX,altitude+length,endY,id,.25+.34*depth+.4*variation,false);
    n++;
   }
  }
  return n;
 }
 return {configure,paint,get fields(){return fields}};
}

// Tint, cumulative optical depth, ceiling relative to the current field of
// view and scattering model. Sea phenomena stay low; rain falls through
// vertically separated layers. All layers share one instanced draw.
export const banks={
 cloudy:[0x9cabbf,.22,.26,0],fog:[0xc1cfdb,.37,.09,0],'dense-fog':[0xc7d9e1,.60,.13,0],
 'light-rain':[0x90adbf,.095,.18,1],'heavy-rain':[0x7895b1,.23,.20,1],
 'torrential-rain':[0x68889f,.39,.24,1],thunderstorm:[0x7988a0,.32,.25,2],
 typhoon:[0x88a6b7,.46,.27,3],
 'light-snow':[0xd2deeb,.12,.12,0],'heavy-snow':[0xdce6eb,.27,.16,0],
 blizzard:[0xcbdce9,.51,.17,0],icing:[0xb3dbf5,.16,.009,4],
 'sea-tide':[0x7fd6ec,.21,.003,4],'high-temperature':[0xffc082,.16,.042,4]
};

function layers(){
 const noise=new T.DataTexture(windLattice(),128,128,T.RedFormat);
 noise.wrapS=noise.wrapT=T.RepeatWrapping;
 noise.minFilter=T.LinearMipmapLinearFilter;noise.magFilter=T.LinearFilter;
 noise.generateMipmaps=true;noise.needsUpdate=true;
 const geo=new T.InstancedBufferGeometry();
 const plane=new T.PlaneGeometry(2,2);
 geo.setIndex(plane.index);geo.setAttribute('position',plane.attributes.position);
 // A campaign has at most 24 active weather fronts, plus the base sky.
 const slots=maxFronts+1;
 function attribute(name){
  const attr=new T.InstancedBufferAttribute(new Float32Array(slots*3*4),4);
  geo.setAttribute(name,attr);return attr;
 }
 const disk=attribute('disk'),flow=attribute('flow'),ink=attribute('ink'),level=attribute('level');
 const u={
  lattice:{value:noise},focus:{value:new T.Vector2()},extent:{value:new T.Vector2()},
  clock:{value:0},range:{value:1},cuts:{value:new Float32Array(slots*3)},
  light:{value:new T.Color()},flash:{value:0}
 };
 const material=new T.ShaderMaterial({
  transparent:true,depthWrite:false,uniforms:u,
  vertexShader:`
   attribute vec4 disk,flow,ink,level;
   uniform vec2 extent;
   uniform float range;
   varying vec2 world,st;
   varying vec4 vFlow,vInk,vLevel;
   void main(){
    st=vec2(position.x,-position.y);
    world=disk.w>0.?st*extent:disk.xy+st*disk.z;
    float h=min(range,450.)*level.x;
    vFlow=flow; vInk=ink; vLevel=level;
    gl_Position=projectionMatrix*viewMatrix*vec4(world.x,h,world.y,1.);
   }`,
  fragmentShader:`
   uniform sampler2D lattice;
   uniform vec3 cuts[${slots}],light;
   uniform vec2 extent,focus;
   uniform float clock,range,flash;
   varying vec2 world,st;
   varying vec4 vFlow,vInk,vLevel;
   void main(){
    if(any(greaterThan(abs(world),extent)))discard;
    float radius=length(st);
    if(vLevel.w<.5&&radius>1.)discard;
    float mask=vLevel.w>.5?1.:1.-smoothstep(.86,1.,radius);
    // Only visit the span of stronger fronts that intersect this bank.
    for(int j=int(vFlow.z+.5);j<int(vFlow.w+.5);j++){
     vec3 b=cuts[j];vec2 d=world-b.xy;
     float d2=dot(d,d);
     if(d2<=b.z)discard;
     mask=min(mask,smoothstep(b.z,b.z*1.26,d2));
    }
    float mode=vLevel.y,layer=vLevel.z;
    vec2 axis=normalize(vFlow.xy);
    vec2 pos=world/max(1.,min(range,450.));
    vec2 q=vec2(dot(pos,axis),dot(pos,vec2(axis.y,-axis.x)));
    q.x-=clock*length(vFlow.xy)*(.035+.012*layer);
    q+=vec2(.57,.23)*layer;
    if(mode>3.5)q*=vec2(1.2,8.);
    float billow=texture2D(lattice,q*vec2(.025,.054)).r;
    float shreds=texture2D(lattice,q*vec2(.065,.16)+.019*billow).r;
    float detail=texture2D(lattice,q*vec2(.23,.46)+.022*shreds).r;
    float vapor=.57*billow+.3*shreds+.13*detail;
    float farSide=clamp(.5-dot(vec2(viewMatrix[0][2],viewMatrix[2][2]),world-focus)/range,0.,1.);
    float density=smoothstep(.08,.81,vapor)*(.7+.76*farSide);
    vec3 tint=vInk.rgb*light;
    if(mode>0.5&&mode<2.5){
     // Wind-stretched rain curtains darken between the illuminated gaps.
     density*=.48+.8*smoothstep(.20,.78,shreds);
     if(mode>1.5){
      float pulse=flash*exp(-28.*dot(world-focus,world-focus)/(range*range));
      tint=mix(tint,vec3(.64,.78,1.),pulse);
      density+=pulse*.5;
     }
    }else if(mode>2.5&&mode<3.5){
     float arm=sin(atan(st.y,st.x+.00001)*4.+radius*19.-clock*.82+vapor*3.);
     density*=smoothstep(.06,.16,radius)*(.56+.99*smoothstep(-.6,.86,arm));
    }
    gl_FragColor=vec4(tint*(.63+.7*vapor),mask*min(.75,vInk.a*density));
    #include <colorspace_fragment>
   }`
 });
 const mesh=new T.Mesh(geo,material);
 mesh.frustumCulled=false;mesh.renderOrder=2;
 const color=new T.Color(),sun=new T.Color();
 function configure(data,fields,budget){
  u.extent.value.set(data.width*.5,data.height*.5);
  const count=budget<=640?1:budget<=2400?2:3;
  let n=0;
  for(const [j,z] of fields.entries()){
   u.cuts.value.set([z.x,z.y,z.radius*z.radius],3*j);
   const bank=banks[z.weather];
   if(!bank)continue;
   const [hex,opacity,height,mode]=bank;
   const steps=mode===4?1:count;
   const alpha=1-(1-opacity)**(1/steps);
   color.set(hex);
   for(let i=0;i<steps;i++){
    const speed=.18+z.wind;
    disk.setXYZW(n,z.x,z.y,z.radius,+!!z.global);
    flow.setXYZW(n,z.dx*speed,z.dy*speed,z.first,z.last);
    ink.setXYZW(n,color.r,color.g,color.b,alpha);
    level.setXYZW(n,height*(i+.23)/steps,mode,i,+!!z.global);
    n++;
   }
  }
  geo.instanceCount=n;
  for(const attr of [disk,flow,ink,level])attr.needsUpdate=true;
 }
 function paint(time,center,span,light){
  if(light?.motion===false)time=0;
  u.clock.value=time;u.range.value=Math.max(.01,span);
  u.focus.value.set(center.x,center.y);
  u.flash.value=lightning(time);
  u.light.value.set(0xffffff).lerp(sun.set(light?.palette?.[2]??0xffffff),.33)
   .multiplyScalar(1-.81*(light?.night??0));
 }
 return {mesh,configure,paint,dispose(){material.dispose();geo.dispose();noise.dispose()}};
}

// Allocate the GPU resources only when an effective field has a nonzero
// budget. Buffers remain reusable across camera moves and daylight updates.
export function atmosphere(scene){
 const field=precipitation();
 let lines,mist,key='',n=0,night=0,enabled=false;
 const rain=new T.Color(0x95c9e6),flake=new T.Color(0xf5f9ff),bolt=new T.Color(0xd6ebff);
 function allocate(){
  const geo=new T.BufferGeometry();
  for(const name of ['position','color'])geo.setAttribute(name,
   new T.BufferAttribute(new Float32Array(capacity*6),3).setUsage(T.DynamicDrawUsage));
  lines=new T.LineSegments(geo,new T.LineBasicMaterial({vertexColors:true,transparent:true,opacity:.63,depthWrite:false}));
  lines.frustumCulled=false;lines.renderOrder=3;mist=layers();
  scene.add(lines,mist.mesh);
 }
 function configure(data,budget=capacity){
  const stamp=budget+'|'+JSON.stringify(data);
  if(stamp===key)return;
  key=stamp;
  field.configure(data,budget);
  enabled=field.fields.some(z=>banks[z.weather]);
  if(enabled){
   if(!lines)allocate();
   mist.configure(data,field.fields,budget);
  }
  n=0;
  if(lines){
   lines.visible=false;lines.geometry.setDrawRange(0,0);
   mist.mesh.visible=enabled;
  }
 }
 function emit(x,h,y,x1,h1,y1,id,strength,flash){
  const {position,color}=lines.geometry.attributes;
  const i=2*n++;
  position.setXYZ(i,x,h,y);position.setXYZ(i+1,x1,h1,y1);
  const tone=flash?bolt:id.includes('snow')||id==='blizzard'?flake:rain;
  const k=flash?strength*1.8:strength*(1-night*.53)*(tone===flake?1.32:1);
  const tail=tone===rain?k*.28:k;
  color.setXYZ(i,tone.r*k,tone.g*k,tone.b*k);
  color.setXYZ(i+1,tone.r*tail,tone.g*tail,tone.b*tail);
 }
 function paint(time,center,span,camera,light){
  if(!enabled)return;
  night=light?.night??0;n=0;
  mist.paint(time,center,span,light);
  field.paint(time,center,span,camera,emit,light);
  const geo=lines.geometry;
  lines.visible=n>0;geo.setDrawRange(0,n*2);
  if(n)for(const attr of [geo.attributes.position,geo.attributes.color]){
   attr.clearUpdateRanges();attr.addUpdateRange(0,n*6);attr.needsUpdate=true;
  }
 }
 function dispose(){
  enabled=false;n=0;
  if(!lines)return;
  scene.remove(lines,mist.mesh);lines.geometry.dispose();lines.material.dispose();mist.dispose();
 }
 return {configure,paint,get count(){return n},active:()=>enabled,dispose};
}
