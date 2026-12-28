import * as T from 'three';
import {banks,precipitation} from './weather.js';
import {lightning,weatherProfile} from './climate.js';
import {windLattice} from './sea-light.js';

// Smoothly interpolate the same periodic noise field used by the sky shader.
function noise(field,x,y){
 const u=Math.floor(x),v=Math.floor(y);
 const i=u&127,j=(u+1)&127,r=(v&127)*128,s=((v+1)&127)*128;
 const dx=x-u,dy=y-v,a=dx*dx*(3-2*dx),b=dy*dy*(3-2*dy);
 return ((field[r+i]*(1-a)+field[r+j]*a)*(1-b)+(field[s+i]*(1-a)+field[s+j]*a)*b)/255-.5;
}

// The software renderer has neither a GPU depth texture nor a post pass.
// Sample its terrain depth before the unit pass clears it. A small scattering
// buffer and five stroke batches bound cost independently of the map size.
export function softwareWeather(){
 const field=precipitation(),inverse=new T.Matrix4();
 const lattice=windLattice();
 const point=new T.Vector3(),start=new T.Vector3(),end=new T.Vector3();
 const batches=Array.from({length:5},()=>[]);
 let data,tier,center,span,time,light,count=0,veil,context,image,flash;
 function set(weather,focus,range,seconds,lighting,quality){
  if(weather!==data||tier!==quality){
   tier=quality;data=weather;
   field.configure(data,tier==='low'?640:tier==='high'?1400:1050);
  }
  center=focus;span=Math.max(1,range);light=lighting;
  time=light.motion===false?0:seconds;
  flash=lightning(time);
 }
 function at(x,y){
  const regions=field.fields;
  for(let i=regions.length-1;i>=0;i--){
   const z=regions[i];
   if(z.global||(x-z.x)**2+(y-z.y)**2<=z.radius**2)return z;
  }
 }
 // Whitecaps run across the local wind, including the rotating circulation.
 // The terrain pass subsequently covers any sampling that fell on the coast.
 function sample(x,y,w,h,d){
  if(!field.fields.length||d===2)return;
  point.set(2*(x+.5)/w-1,1-2*(y+.5)/h,d).applyMatrix4(inverse);
  return at(point.x,point.z);
 }
 function edge(z){
  if(z.global)return 1;
  const r2=((point.x-z.x)**2+(point.z-z.y)**2)/(z.radius*z.radius);
  return 1-T.MathUtils.smoothstep(r2,.47,1);
 }
 function waves(bytes,depth,w,h,vp,fieldNoise,covered){
  if(!field.fields.length)return;
  inverse.copy(vp).invert();
  const m=vp.elements;
  for(let i=0,n=Math.min(2600,Math.floor(w*h/300));i<n;i++){
   const k=i*6;
   const x=Math.floor((fieldNoise[k]*256+fieldNoise[k+1])*w/65536);
   const y=Math.floor((fieldNoise[k+2]*256+fieldNoise[k+3])*h/65536);
   const z=sample(x,y,w,h,depth[y*w+x]);
   if(!z||z.wind<.2||fieldNoise[k+4]>255*z.wind)continue;
   let dx=-z.dy,dy=z.dx;
   if(z.weather==='typhoon'){dx=point.x-z.x;dy=point.z-z.y}
   const sx=(dx*m[0]+dy*m[8])*w,sy=-(dx*m[1]+dy*m[9])*h;
   const len=Math.hypot(sx,sy)||1;
   const pulse=Math.max(0,Math.sin(i*1.53+time*(.7+z.wind*2)));
   const value=(69+52*(z.weather==='sea-tide'))*edge(z)*pulse*z.wind*(1-light.night*.68);
   if(value<2)continue;
   for(let j=0;j<2+z.wind*fieldNoise[k+5]/34;j++){
    const u=x+Math.round(j*sx/len),v=y+Math.round(j*sy/len);
    if(u<0||u>=w||v<0||v>=h||depth[v*w+u]===2)break;
    if(covered?.[v*w+u])continue;
    const b=(v*w+u)*4;
    bytes[b]+=value*.7;bytes[b+1]+=value*.91;bytes[b+2]+=value;
   }
  }
 }
 function mist(depth,w,h){
  const width=Math.min(144,Math.ceil(w/9)),height=Math.min(88,Math.ceil(h/9));
  if(!veil){veil=document.createElement('canvas');context=veil.getContext('2d')}
  if(!image||veil.width!==width||veil.height!==height){
   veil.width=width;veil.height=height;image=context.createImageData(width,height);
  }
  const pixels=image.data;
  pixels.fill(0);
  for(let v=0;v<height;v++)for(let u=0;u<width;u++){
   const x=Math.floor((u+.5)*w/width),y=Math.floor((v+.5)*h/height);
   const z=sample(x,y,w,h,depth[y*w+x]);
   if(!z||!banks[z.weather])continue;
   const [rgb,opacity,ceiling,type]=banks[z.weather];
   const a=(point.x-z.x)/span,b=(point.z-z.y)/span;
   const s=(a*z.dx+b*z.dy)*8-time*(.18+z.wind*.7),t=(a*z.dy-b*z.dx)*5;
   const broad=noise(lattice,s,t);
   const billow=1+.54*broad+.31*noise(lattice,s*3.3,t*2.4+broad)+.15*noise(lattice,t*6,s*7)
    +(type===3?.18*Math.sin(Math.atan2(b,a)*4-Math.hypot(a,b)*44-time*2):0);
   const scatter=Math.max(.18,1-point.y/(ceiling*span+1));
   const bolt=type===2?flash:0;
   const factor=1-.64*light.night+.45*bolt;
   const i=(v*width+u)*4;
   pixels[i]=(rgb>>16)*factor;
   pixels[i+1]=(rgb>>8&255)*(factor-.1*light.dusk);
   pixels[i+2]=(rgb&255)*(factor+.13*light.night-.19*light.dusk);
   pixels[i+3]=255*edge(z)*Math.min(.86,(opacity*billow+bolt*.2)*Math.min(1,scatter));
  }
  context.putImageData(image,0,0);
 }
 function prepare(depth,w,h,vp,camera){
  count=0;
  for(const batch of batches)batch.length=0;
  if(!field.fields.length)return;
  inverse.copy(vp).invert();
  mist(depth,w,h);
  field.paint(time,center,span,camera,(x0,h0,y0,x1,h1,y1,id,brightness,bolt)=>{
   start.set(x0,h0,y0).applyMatrix4(vp);
   end.set(x1,h1,y1).applyMatrix4(vp);
   if(Math.abs(start.z)>1||Math.abs(end.z)>1)return;
   const x=(1+start.x)*w/2,y=(1-start.y)*h/2;
   if(x<0||x>=w||y<0||y>=h||start.z>depth[Math.floor(y)*w+Math.floor(x)]+1e-6)return;
   const batch=bolt?4:(weatherProfile(id).snow?2:0)+(brightness>.58?1:0);
   batches[batch].push(x,y,(1+end.x)*w/2,(1-end.y)*h/2);
   count++;
  },light);
 }
 function draw(ctx,w,h){
  if(!field.fields.length)return;
  ctx.save();
  ctx.drawImage(veil,0,0,w,h);
  ctx.lineCap='round';
  for(let i=0;i<batches.length;i++){
   const batch=batches[i];
   if(!batch.length)continue;
   ctx.beginPath();
   for(let k=0;k<batch.length;k+=4){ctx.moveTo(batch[k],batch[k+1]);ctx.lineTo(batch[k+2],batch[k+3])}
   if(i===4){
    ctx.strokeStyle='#8cbffa';ctx.lineWidth=7;ctx.globalAlpha=.34*flash;ctx.stroke();
   }
   ctx.strokeStyle=i<2?'#c1dbf2':'#f4faff';
   ctx.lineWidth=[.8,1,1.4,2,1.8][i];
   ctx.globalAlpha=i===4?flash:[.24,.48,.54,.84][i]*(1-.37*light.night);
   ctx.stroke();
  }
  ctx.restore();
 }
 return {set,waves,prepare,draw,at,sample,get count(){return count},get flash(){return flash}};
}
