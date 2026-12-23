// The same small depth buffer serves every satellite, in the worker and on
// the main thread. Keep the local camera independent of globe resolution.
import {points,faces,paint,signal,raster} from './orbit-mesh.js?v=5920';

const w=144,h=72,scale=3;
const littleEndian=new Uint8Array(new Uint32Array([1]).buffer)[0]===1;
const byte=n=>Math.min(255,Math.round(n));
function shade(role,x,y,z){
 const [r,g,b]=paint[role];
 // Double-sided surface normals and the distant view's cool overhead light.
 const d=(z<0?-1:1)/(Math.hypot(x,y,z)||1);
 x*=d;y*=d;z*=d;
 const sun=Math.max(0,-.46*x+.82*y+.34*z),sky=.46+.31*y;
 const rim=55*(1-z)**3;
 const red=byte(r*Math.sqrt(.92*sky+sun)+rim);
 const green=byte(g*Math.sqrt(sky+sun)+rim);
 const blue=byte(b*Math.sqrt(1.13*sky+sun)+rim);
 return littleEndian?(255<<24)|(blue<<16)|(green<<8)|red:(red<<24)|(green<<16)|(blue<<8)|255;
}

function renderer(){
 const canvas=typeof OffscreenCanvas==='undefined'?document.createElement('canvas'):new OffscreenCanvas(w,h);
 canvas.width=w;canvas.height=h;
 const ctx=canvas.getContext('2d'),frame=ctx.createImageData(w,h);
 const pixels=new Uint32Array(frame.data.buffer),depth=new Float32Array(w*h);
 const triangle=raster(w,h,pixels,depth);
 const view=points.map(()=>({x:0,y:0,z:0}));
 const beacon={};
 return phase=>{
  pixels.fill(0);depth.fill(2);
  const pitch=.82+.32*Math.cos(phase),yaw=.16*Math.sin(phase);
  const c=Math.cos(pitch),s=Math.sin(pitch),a=Math.cos(yaw),b=Math.sin(yaw);
  function project(p,x,y,z){
   const f=z*a-x*b;
   p.x=w/2+scale*(x*a+z*b);
   p.y=h/2-scale*(y*c-f*s);
   p.z=-(y*s+f*c)/24;
  }
  for(let i=0;i<points.length;i++)project(view[i],...points[i]);
  for(const [i,j,k,role] of faces){
   const p=view[i],q=view[j],r=view[k];
   const ax=q.x-p.x,ay=p.y-q.y,az=(p.z-q.z)*24*scale;
   const bx=r.x-p.x,by=p.y-r.y,bz=(p.z-r.z)*24*scale;
   triangle(p,q,r,shade(role,ay*bz-az*by,az*bx-ax*bz,ax*by-ay*bx));
  }
  ctx.putImageData(frame,0,0);
  project(beacon,3.6,2.3,1.9);
  const {x,y,z}=beacon;
  const flash=Math.max(0,Math.cos(phase*4))**12;
  if(z<=depth[Math.floor(y)*w+Math.floor(x)]+.01){
   const radius=scale*(1.75+4.5*flash);
   const glow=ctx.createRadialGradient(x,y,0,x,y,radius);
   glow.addColorStop(0,'rgb('+signal+')');glow.addColorStop(1,'transparent');
   ctx.fillStyle=glow;ctx.fillRect(x-radius,y-radius,2*radius,2*radius);
  }
  return canvas;
 };
}
let render;
export function drawOrbiter(g,x,y,angle,size,phase){
 const image=(render??=renderer())(phase);
 g.save();g.translate(x,y);g.rotate(angle);
 g.scale(size/scale,size/scale);
 g.drawImage(image,-w/2,-h/2);
 g.restore();
}
