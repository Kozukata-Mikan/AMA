import {paintShaft} from '../../tactical-map/impact-burst.js';
import {paintWisp} from '../../tactical-map/combat-residue.js';
import * as T from 'three';

// Canvas fallback consumes the same deterministic instance stream as WebGL.
// Width/height are backing-store pixels, with the caller's camera already current.
const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),normal=new T.Vector3();
const axis=new T.Vector3(),side=new T.Vector3(),up=new T.Vector3(0,1,0),east=new T.Vector3(1,0,0);
const color=new T.Color();
const clamp=x=>Math.max(0,Math.min(1,x));
export function paintCombat(ctx,geometry,camera,width,height){
 const {origin,delta,hue,style}=geometry.attributes;
 const total=Math.min(geometry.instanceCount,origin.count);
 if(!total)return;
 // Keep the cost bounded under dense salvos. Prefer cores to secondary flecks.
 let budget=1152;
 function project(v){
  v.applyMatrix4(camera.matrixWorldInverse);
  const d=camera.isPerspectiveCamera?-v.z:1;
  if(d<=0)return 0;
  v.applyMatrix4(camera.projectionMatrix);
  if(Math.abs(v.z)>1)return 0;
  v.x=width*(1+v.x)*.5;v.y=height*(1-v.y)*.5;
  return height*.5*camera.projectionMatrix.elements[5]/d;
 }
 function stroke(x,y,x2,y2,w,tint,opacity){
  ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x2,y2);
  ctx.strokeStyle=tint;ctx.lineWidth=w;ctx.globalAlpha=clamp(opacity);ctx.stroke();
 }
 ctx.save();
 ctx.lineCap='round';
 for(let i=0;i<total&&budget;i++){
  const type=style.getY(i),power=style.getZ(i),r=style.getX(i);
  if(total>1152&&i%Math.ceil(total/960)&&type!==1)continue;
  c.fromBufferAttribute(origin,i);
  const scale=project(a.copy(c));
  if(!scale)continue;
  const size=Math.min(Math.max(width,height),r*scale);
  if(size<.25)continue;
  const {x,y}=a;
  if(type!==0&&type!==5&&type!==6&&(x<-size||x>width+size||y<-size||y>height+size))continue;
  budget--;
  const tint='#'+color.fromBufferAttribute(hue,i).getHexString();
  ctx.globalCompositeOperation=type===4?'source-over':'lighter';
  if(type===0||type===5||type===6){
   b.fromBufferAttribute(delta,i).add(c);
   if(!project(b))continue;
   if(type===6){
    stroke(x,y,b.x,b.y,Math.max(1,size*1.45),tint,power*.21);
    stroke(x,y,b.x,b.y,Math.max(.65,size*.42),tint,power*.54);
    continue;
   }
   if(type===5&&ctx.fill){
    paintShaft(ctx,x,y,b.x,b.y,size,tint,power);continue;
   }
   stroke(x,y,b.x,b.y,Math.max(1,size*1.5),tint,power*.14);
   stroke(x,y,b.x,b.y,Math.max(.75,size*.58),tint,power*.55);
   stroke(x,y,b.x,b.y,Math.max(.54,size*.18),'#fffcf5',power*.87);
  }else if(type===3){
   // A pressure front is a world-space circle, including for oblique fire.
   normal.fromBufferAttribute(delta,i).normalize();
   axis.crossVectors(normal,Math.abs(normal.y)>.98?east:up).normalize();
   side.crossVectors(normal,axis);
   ctx.beginPath();let starting=true;
   for(let j=0;j<=32;j++){
    const angle=j*Math.PI/16;
    b.copy(c).addScaledVector(axis,.91*r*Math.cos(angle)).addScaledVector(side,.91*r*Math.sin(angle));
    if(!project(b)){starting=true;continue}
    if(starting)ctx.moveTo(b.x,b.y);else ctx.lineTo(b.x,b.y);
    starting=false;
   }
   ctx.globalAlpha=clamp(power*.72);ctx.strokeStyle=tint;ctx.lineWidth=Math.max(.65,size*.028);ctx.stroke();
  }else if(type===4&&ctx.drawImage){
   paintWisp(ctx,x,y,size,color.getHex(),power,style.getW(i));
  }else{
   const smoke=type===4,flare=type===1;
   const g=ctx.createRadialGradient(x,y,0,x,y,size);
   g.addColorStop(0,smoke?tint:'#fffef2');
   g.addColorStop(flare?.14:.34,tint+(smoke?'9a':flare?'c0':'cb'));
   g.addColorStop(.64,tint+(smoke?'43':'15'));g.addColorStop(1,tint+'00');
   ctx.globalAlpha=clamp(power);ctx.fillStyle=g;
   ctx.fillRect(x-size,y-size,2*size,2*size);
   if(flare&&size>3){
    stroke(x-size*.73,y,x+size*.73,y,.7,tint,power*.28);
    stroke(x-size*.22,y,x+size*.22,y,.8,'#ffffff',power*.69);
   }
  }
 }
 ctx.restore();
}
