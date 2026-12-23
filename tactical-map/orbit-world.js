import {orbitTilt,viewLongitude} from './orbit-clock.js?v=5913';
import {drawOrbiter} from './orbit-satellite.js?v=5920';
import {drawSalvos} from './orbit-salvo.js';
import {polarField,polarGlow as glow,polarLight} from '../js/polar-field.js';
import {coastPath} from './orbit-coast.js';

// Orthographic sphere. Cache the inverse projection, the incident light and
// the surface separately. A spin is then a longitude offset, no new geometry.
const tau=2*Math.PI,clamp=n=>Math.max(0,Math.min(1,n));
function board(w,h){
 if(typeof OffscreenCanvas!=='undefined')return new OffscreenCanvas(w,h);
 const c=document.createElement('canvas');c.width=w;c.height=h;return c;
}
// Render the title sky at a lower exposure. Its cold horizon and diffused
// light are shared with the ice passage, not an independent star texture.
function sky(w,h,field){
 const base=board(w,h),g=base.getContext('2d');
 const plate=board(384,192),air=plate.getContext('2d'),frame=air.createImageData(384,192);
 const {rand,cloud}=field;
 for(let y=0,i=0;y<192;y++){
  for(let x=0;x<384;x++,i+=4){
   const u=x/384,v=y/192;
   const {shade,fibre}=cloud(22+3.4*u+.4*v,34+2*v);
   const light=clamp(1-Math.hypot(u-.35,(v-.21)*1.2));
   const dust=light*light*(.055+.25*shade)+(fibre-.5)*.011;
   for(let k=0;k<3;k++)frame.data[i+k]=polarLight.deep[k]*.31+polarLight.haze[k]*dust+light*polarLight.zenith[k]*.24;
   frame.data[i+3]=255;
  }
 }
 air.putImageData(frame,0,0);g.drawImage(plate,0,0,w,h);plate.width=0;
 for(let i=0;i<1200;i++){
  const x=w*rand(),y=h*rand(),s=rand()**9;
  g.fillStyle='#dae5ec';g.globalAlpha=.12+.54*s;
  g.fillRect(x,y,.55+.95*s,.55+.95*s);
  if(s>.93)glow(g,x,y,4,'#d4dcff4d');
 }
 return base;
}

// Weather and reflected light are baked once, without city lights or unit
// positions. Blend the meridian over a narrow strip so a full turn is seamless.
function surface(w,field){
 const h=w/2,base=board(w,h),c=base.getContext('2d',{willReadFrequently:true});
 const coast=coastPath(w,h),{cloud,rand}=field;
 c.fillStyle='#f00';c.fill(coast,'evenodd');
 c.globalCompositeOperation='lighter';c.strokeStyle='#0f0';c.lineWidth=w/1800;c.stroke(coast);
 const d=w/4,tile=board(d,d/2),g=tile.getContext('2d'),weather=g.createImageData(d,d/2);
 for(let y=0,i=0;y<d/2;y++){
  const lat=y/(d/2);
  for(let x=0;x<d;x++,i+=4){
   const u=x/d,lon=u*25+22,v=lat*7+34;
   const warp=.44*Math.sin(7*lat+u*tau*3)+.26*Math.cos(17*lat-u*tau*2);
   const sample=s=>{
    const {shade,d,fibre}=cloud(s+warp,v+.38*warp);
    return .44+shade*1.07+(d-fibre)*.23;
   };
   let cover=sample(lon);
   if(u>.9)cover+=(sample(lon-25)-cover)*(u-.9)*10;
   weather.data[i+2]=cover*255;
   weather.data[i+3]=255;
  }
 }
 g.putImageData(weather,0,0);
 c.drawImage(tile,0,0,w,h);
 const data=c.getImageData(0,0,w,h).data;
 const sea=new Uint8Array(w*h),ink=new Uint8Array(w*h);
 for(let y=0,i=0;y<h;y++){
  const lat=Math.abs(y/h-.5)*2;
  for(let x=0;x<w;x++,i++){
   const land=data[4*i],edge=data[4*i+1],texture=data[4*i+2];
   const billow=clamp((texture-110)/111);
   const ice=clamp((lat-.79)*8+(texture-137)*.004);
   const white=billow*billow*(2-billow)*.72+ice*.56;
   const grit=(rand()+rand()-1)*12;
   sea[i]=Math.min(255,23+land*.245+texture*.065+white*144+edge*.18+grit);
   ink[i]=edge*.105+land*.023+white*10;
  }
 }
 base.width=tile.width=0;
 return {sea,ink};
}
function planet(d,w,field){
 const {sea,ink}=surface(w,field),orb=board(d,d),c=orb.getContext('2d');
 const pixels=c.createImageData(d,d),rgba=pixels.data;
 const indexes=new Int32Array(d*d),shade=new Uint8Array(d*d),air=new Uint8Array(d*d);
 const sin=Math.sin(orbitTilt),cos=Math.cos(orbitTilt);
 // Each scan line is a span through the projected disc. Pixels outside it
 // remain transparent so satellites pass behind the solid body of the planet.
 const span=new Uint32Array(2*d);
 for(let y=0;y<d;y++){
  const ny=1-(2*y+1)/d,lim=Math.sqrt(1-ny*ny);
  const a=Math.round(d*(1-lim)/2),end=d-a;
  span[y*2]=y*d+a;span[y*2+1]=y*d+end;
  for(let x=a,i=y*d+a;x<end;x++,i++){
   const nx=(2*x+1)/d-1,nz=Math.sqrt(Math.max(0,1-nx*nx-ny*ny));
   const lat=Math.asin(Math.max(-1,Math.min(1,ny*cos+nz*sin)));
   const lon=Math.atan2(nx,nz*cos-ny*sin);
   const u=Math.floor(w*(.5+lon/tau)),v=Math.min(w/2-1,Math.floor(w*(.25-lat/tau)));
   indexes[i]=v*w+(u&(w-1));
   const lit=.17-.72*nx+.76*ny-.24*nz;
   const sun=clamp((lit+Math.sqrt(lit*lit+.026))*.5);
   shade[i]=Math.round(255*Math.sqrt(sun));
   air[i]=Math.min(255,Math.pow(1-nz,3)*(70+sun*255)+Math.pow(1-nz,13)*93);
   rgba[4*i+3]=255;
  }
 }
 let previous;
 return (longitude)=>{
  const offset=Math.floor(longitude*w/tau)&(w-1);
  if(previous===offset)return orb;
  previous=offset;
  for(let y=0;y<d;y++){
   for(let i=span[2*y],end=span[2*y+1];i<end;i++){
    const q=indexes[i],j=(q&-w)|((q+offset)&(w-1));
    const k=4*i,s=shade[i],mist=air[i],night=ink[j];
    const t=sea[j]*(.09+s*.00415);
    rgba[k]=5+t*.84+night*.8+mist*.78;
    rgba[k+1]=9+t*.97+night*.92+mist*.91;
    rgba[k+2]=21+t*1.15+night+mist*1.07;
   }
  }
  c.putImageData(pixels,0,0);return orb;
 };
}
const tracks=[
 // radius, inclination, node, phase, angular speed, hull size
 [1.28,.34,-.35,4.7,.52,1],[1.63,.29,.49,1.04,.45,.68],
 [1.46,.51,-1.02,1.25,.72,.84],[1.83,.17,-.15,2.64,.39,.52]
];
function orbit(g,r,t,front,width){
 for(const [a,k,angle,start,speed,size] of tracks){
  const major=r*a,minor=major*k;
  g.save();g.rotate(angle);
  g.beginPath();g.ellipse(0,0,major,minor,0,front?0:Math.PI,front?Math.PI:tau);
  g.strokeStyle=a===1.28?(front?'#f1cea086':'#f1cea054'):(front?'#c4dcee78':'#c2cadd54');
  if(a!==1.28)g.setLineDash([5*width,5*width]);
  g.lineWidth=width;g.stroke();g.setLineDash([]);
  // Projection of the same thin range ticks used for selected fire orders.
  g.beginPath();
  for(let i=0;i<10;i++){
   const u=(i+.5)*Math.PI/10+(front?0:Math.PI);
   const x=major*Math.cos(u),y=minor*Math.sin(u);
   const d=width*3/Math.hypot(k*Math.cos(u),Math.sin(u));
   const dx=d*k*Math.cos(u),dy=d*Math.sin(u);
   g.moveTo(x-dx,y-dy);g.lineTo(x+dx,y+dy);
  }
  g.stroke();
  const phase=start+speed*t;
  for(let i=0;i<2;i++){
   const u=phase+i*Math.PI;
   if((Math.sin(u)>0)!==front)continue;
   const x=major*Math.cos(u),y=minor*Math.sin(u);
   const heading=Math.atan2(y/k,-x*k);
   if(i===0||a===1.28){
    drawOrbiter(g,x,y,heading,Math.min(3,r/285)*size*(front?1.33:.9),u);
   }else{
    glow(g,x,y,11*width,'#c5d2e048');g.fillStyle='#dee1e7';
    g.beginPath();g.arc(x,y,1.65*width,0,tau);g.fill();
   }
  }
  g.restore();
 }
}
export function makeOrbitWorld(canvas,tier,{width=innerWidth,height=innerHeight,dpr=devicePixelRatio}={}){
 const g=canvas.getContext('2d',{alpha:false});
 if(!g)throw Error('Canvas unavailable');
 const low=tier==='low',high=tier==='high';
 const diameter=low?440:high?1060:784;
 const field=polarField();
 const sphere=planet(diameter,low?1024:2048,field);
 function prepareSky(){
  const ratio=Math.min(dpr||1,Math.sqrt((low?840000:high?3200000:2050000)/(width*height)));
  canvas.width=Math.max(1,Math.round(width*ratio));
  canvas.height=Math.max(1,Math.round(height*ratio));
  return sky(Math.ceil(canvas.width*1.12),Math.ceil(canvas.height*1.12),field);
 }
 const back=prepareSky();
 return ({t,pull,push,flash})=>{
  const w=canvas.width,h=canvas.height,base=Math.min(w,h);
  const radius=.318*base, full=Math.hypot(w*.59,h*.69)*1.02;
  const r=radius+(full-radius)*((1-pull)*.84+push);
  const cx=w*(.5+.06*(1-pull)-.09*push),cy=h*(.5+.38*(1-pull)+.19*push);
  const width=Math.max(.72,base/1050),zoom=1.09-.09*pull+.1*push;
  g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;
  g.drawImage(back,(w-back.width*zoom)/2,(h-back.height*zoom)/2,back.width*zoom,back.height*zoom);
  g.translate(cx,cy);
  glow(g,-.55*r,-.78*r,r*1.14,'#9facc84f');
  const halo=g.createRadialGradient(0,0,r*.993,0,0,r*1.24);
  for(const [at,color] of [[0,'#e6ebf7c5'],[.035,'#afc6ee71'],[.16,'#7382aa46'],[1,'#52649200']])halo.addColorStop(at,color);
  g.fillStyle=halo;g.fillRect(-r*1.24,-r*1.24,r*2.48,r*2.48);
  orbit(g,r,t,false,width);
  g.save();g.rotate(-.245+.04*(1-pull)-.14*push);
  const longitude=viewLongitude(t,push);
  const earth=sphere(longitude);
  g.drawImage(earth,-r,-r,2*r,2*r);
  g.beginPath();g.arc(0,0,r,0,tau);g.lineWidth=width;g.strokeStyle='#d0e4fac1';g.stroke();
  drawSalvos(g,r,t,longitude,tier);
  g.restore();
  orbit(g,r,t,true,width);
  const sx=-.56*r,sy=-.8285*r;
  g.save();g.globalCompositeOperation='lighter';
  glow(g,sx,sy,r*.51,'#fff5e640');
  glow(g,sx,sy,r*.11,'#fffcec76');
  glow(g,sx,sy,r*.36,'#fffadbad',.025);
  glow(g,sx,sy,r*.06,'#ffffedd2',.44);
  g.restore();
  if(flash>0){
   g.setTransform(1,0,0,1,0,0);
   for(let j=0;j<13;j++){
    const y=h*((j*.73+t*1.6)%1),dy=h*(j%4===0?.026:.005);
    g.drawImage(canvas,0,y,w,dy,Math.sin(263*t+j)*.054*w*flash,y,w,dy);
   }
  }
 };
}
