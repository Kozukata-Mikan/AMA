import {sprayCanvas,sprayTile} from './sea-impact.js';
import {paintShaft} from '../../tactical-map/impact-burst.js';
import {paintWisp} from '../../tactical-map/combat-residue.js';
import * as T from 'three';

// Canvas fallback consumes the same deterministic instance stream as WebGL.
// Width/height are backing-store pixels, with the caller's camera already current.
const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),normal=new T.Vector3();
const axis=new T.Vector3(),side=new T.Vector3(),up=new T.Vector3(0,1,0),east=new T.Vector3(1,0,0);
const color=new T.Color();
const clamp=x=>Math.max(0,Math.min(1,x));
// Unit ring samples are shared by every pressure front and blast.
const rimX=Float64Array.from({length:33},(_,j)=>Math.cos(j*Math.PI/16));
const rimY=Float64Array.from({length:33},(_,j)=>Math.sin(j*Math.PI/16));
export function paintCombat(ctx,geometry,camera,width,height){
 const {origin,delta,hue,style}=geometry.attributes;
 const total=Math.min(geometry.instanceCount,origin.count);
 if(!total)return;
 // Keep the cost bounded under dense salvos. Prefer cores to secondary flecks.
 const stride=total>1152?Math.ceil(total/960):1;
 let budget=1152,beamGradients=48;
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
 function hotBeam(x,y,X,Y,r,tint,power){
  // Match the shader's cross-section with the gradient
  // perpendicular to the projected beam regardless of camera roll.
  const dx=X-x,dy=Y-y,length=Math.hypot(dx,dy);
  if(length<.25)return;
  const nx=-dy*r/length,ny=dx*r/length;
  const g=ctx.createLinearGradient(x-nx,y-ny,x+nx,y+ny);
  for(const sign of [-.5,.5]){
   g.addColorStop(.5+sign,tint+'00');
   g.addColorStop(.5+sign*.6,tint+'0b');
   g.addColorStop(.5+sign*.39,tint+'19');
   g.addColorStop(.5+sign*.29,'#ff380955');
   g.addColorStop(.5+sign*.18,'#ff4c0d89');
   g.addColorStop(.5+sign*.128,'#ff9c30ac');
   g.addColorStop(.5+sign*.095,'#ffc73fcc');
   g.addColorStop(.5+sign*.066,'#ffda7de0');
   g.addColorStop(.5+sign*.042,'#fffffc');
  }
  ctx.lineCap='butt';
  stroke(x,y,X,Y,r*2,g,power);
  stroke(x,y,X,Y,Math.max(.7,r*.104),'#fffde8',power*.21);
  ctx.lineCap='round';
 }
 ctx.save();
 ctx.lineCap='round';
 for(let i=0;i<total&&budget;i++){
  const type=style.getY(i),power=style.getZ(i),r=style.getX(i);
  if(stride>1&&i%stride&&type!==1&&type!==7&&type!==11)continue;
  c.fromBufferAttribute(origin,i);
  const scale=project(a.copy(c));
  if(!scale)continue;
  const size=Math.min(Math.max(width,height),r*scale);
  if(size<.25)continue;
  const {x,y}=a;
  const segment=type===11||type===0||type>=5&&type<=8;
  if(!segment&&(x<-size||x>width+size||y<-size||y>height+size))continue;
  budget--;
  if(type===14){
   ctx.globalCompositeOperation='source-over';
   ctx.globalAlpha=clamp(power*.81);
   ctx.fillStyle='#30251f';ctx.beginPath();
   ctx.ellipse(x,y,size*.8,size*.37,0,0,Math.PI*2);ctx.fill();continue;
  }
  if(type===11||type===12||type===13){
   ctx.globalCompositeOperation='source-over';ctx.globalAlpha=clamp(power);
   if(type===13){
    ctx.fillStyle='#ebfaff';ctx.fillRect(x-size*.6,y-size,.99*size,1.48*size);
   }else if(ctx.drawImage){
    const tile=style.getW(i),N=sprayTile;
    ctx.save();
    if(type===11){
     b.fromBufferAttribute(delta,i).add(c);
     if(project(b)){
      ctx.transform(size,0,b.x-x,b.y-y,x,y);
      ctx.drawImage(sprayCanvas(),(tile&1)*N,(tile>>1)*N,N,N,-1,0,2,1);
     }
    }else{
     b.copy(c);b.x+=r;
     if(project(b)){
      axis.copy(c);axis.z+=r;
      if(project(axis)){
       ctx.transform(b.x-x,b.y-y,axis.x-x,axis.y-y,x,y);
       ctx.drawImage(sprayCanvas(),N,N,N,N,-1,-1,2,2);
      }
     }
    }
    ctx.restore();
   }
   continue;
  }
  color.fromBufferAttribute(hue,i);
  ctx.globalCompositeOperation=type===4?'source-over':'lighter';
  if(ctx.drawImage&&(type===4||type===2&&style.getW(i)!==0)){
   // A smoke or plasma stamp only needs its packed tint. Avoid converting
   // every channel twice and allocating an unused CSS string.
   paintWisp(ctx,x,y,size,color.getHex(),power,style.getW(i));continue;
  }
  const tint='#'+color.getHexString();
  if(type===10){
   const gradient=ctx.createRadialGradient(x,y,0,x,y,size);
   gradient.addColorStop(0,'#fff1b8');gradient.addColorStop(.16,tint+'bb');
   gradient.addColorStop(.35,tint+'32');gradient.addColorStop(1,tint+'00');
   ctx.globalAlpha=clamp(power);ctx.fillStyle=gradient;
   ctx.fillRect(x-size,y-size,2*size,2*size);continue;
  }
  if(segment){
   b.fromBufferAttribute(delta,i).add(c);
   const endScale=project(b);
   if(!endScale)continue;
   if(type===7){
    const radius=(size+Math.min(Math.max(width,height),r*endScale))*.5;
    if(beamGradients>0&&ctx.createLinearGradient){
     beamGradients--;
     hotBeam(x,y,b.x,b.y,radius,tint,power);
    }else{
     // Keep the core and warm edge without allocating gradients for a swarm.
     stroke(x,y,b.x,b.y,Math.max(1,radius*.56),tint,power*.36);
     stroke(x,y,b.x,b.y,Math.max(.9,radius*.26),'#ffb93c',power*.54);
     stroke(x,y,b.x,b.y,Math.max(.7,radius*.11),'#fffffc',power);
    }
    continue;
   }
   if(type===8){
    stroke(x,y,b.x,b.y,Math.max(1,size*.93),tint,power*.21);
    stroke(x,y,b.x,b.y,Math.max(.8,size*.39),tint,power*.58);
    stroke(x,y,b.x,b.y,Math.max(.6,size*.14),'#e7ffff',power);
    continue;
   }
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
    b.copy(c).addScaledVector(axis,.91*r*rimX[j]).addScaledVector(side,.91*r*rimY[j]);
    if(!project(b)){starting=true;continue}
    if(starting)ctx.moveTo(b.x,b.y);else ctx.lineTo(b.x,b.y);
    starting=false;
   }
   ctx.strokeStyle=tint;
   if(style.getW(i)<-1){
    if(total<=384){ctx.lineWidth=Math.max(2.4,size*.23);ctx.globalAlpha=clamp(power*.17);ctx.stroke()}
    ctx.globalAlpha=clamp(power*.94);ctx.lineWidth=Math.max(1.2,size*.075);
   }else{
    ctx.globalAlpha=clamp(power*.72);ctx.lineWidth=Math.max(.65,size*.028);
   }
   ctx.stroke();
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
