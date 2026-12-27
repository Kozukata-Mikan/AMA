// Used by catalog preparation only. The unit card is a read-only image consumer.
import {fieldGeometry} from './field-model.js';
import {roles} from './concept-kit.js';
const viewsOf=plan=>plan.branch==='army'?['side','top','angle']:['side','top'];
const tones={hull:.6,facet:.35,steel:.48,ink:.11,light:.84,white:.96,shadow:.19,glass:.2,tip:.99,mark:.94,deck:.42};

export function makePlates(spec,encode){
 const g=fieldGeometry(spec.plan);
 if(!g)return null;
 try{
  const mesh=g.getAttribute('position').array,material=g.getAttribute('paintRole').array;
  const views={};
  for(const direction of viewsOf(spec.plan)){
   const item=projection(mesh,material,spec,direction);
   if(!item)return null;
   const {width,height,pixels}=item;
   views[direction]={width,height,faces:mesh.length/9,src:encode(width,height,pixels)};
  }
  return views;
 }finally{g.dispose()}
}
function projection(mesh,material,spec,view){
 const pt=new Float64Array(mesh.length);
 if(!pt.length)return null;
 // In gaze the size multiplier of aircraft and land forces is uniform.
 // The -Z axis points to the bow. The army oblique view only rotates the
 // camera, retaining every original triangle, position and relative scale.
 const ship=spec.plan.branch==='navy',L=spec.length;
 let lo=Infinity,hi=-Infinity,low=Infinity,high=-Infinity;
 const yaw=view==='angle'?Math.PI*35/180:0,tilt=view==='angle'?Math.PI*27/180:0;
 const c=Math.cos(yaw),s=Math.sin(yaw),ce=Math.cos(tilt),se=Math.sin(tilt);
 for(let i=0;i<pt.length;i+=3){
  const x=mesh[i]*(ship?1:L),y=mesh[i+1]*(ship?Math.sqrt(L):L),z=mesh[i+2]*L;
  const a=z*c-x*s,D=-x*c-z*s,b=view==='top'?-x:-y*ce+D*se,d=view==='top'?y:D*ce+y*se;
  pt[i]=a;pt[i+1]=b;pt[i+2]=d;
  lo=Math.min(lo,a);hi=Math.max(hi,a);low=Math.min(low,b);high=Math.max(high,b);
 }
 if(!(hi>lo&&high>low))return null;
 const k=Math.min(1056/(hi-lo),(ship?440:558)/(high-low));
 const w=Math.ceil((hi-lo)*k)+10,h=Math.ceil((high-low)*k)+10;
 const zBuffer=new Float32Array(w*h).fill(-Infinity),grey=new Uint8Array(w*h);
 for(let i=0;i<pt.length;i+=3){
  pt[i]=(pt[i]-lo)*k+4.5;pt[i+1]=(pt[i+1]-low)*k+4.5;pt[i+2]*=k;
 }
 for(let i=0;i<pt.length;i+=9){
  const ax=pt[i],ay=pt[i+1],az=pt[i+2],bx=pt[i+3],by=pt[i+4],bz=pt[i+5],cx=pt[i+6],cy=pt[i+7],cz=pt[i+8];
  const dx=bx-ax,dy=by-ay,dz=bz-az,ex=cx-ax,ey=cy-ay,ez=cz-az;
  const det=dx*ey-ex*dy;
  if(Math.abs(det)<1e-7)continue;
  const inv=1/det;
  const x0=Math.ceil(Math.min(ax,bx,cx)),x1=Math.floor(Math.max(ax,bx,cx)),y0=Math.ceil(Math.min(ay,by,cy)),y1=Math.floor(Math.max(ay,by,cy));
  const slopeX=(dz*ey-dy*ez)*inv,slopeY=(dx*ez-dz*ex)*inv;
  const lit=(.43*slopeX+.72*slopeY+.52)/Math.hypot(1,slopeX,slopeY);
  const shade=Math.min(244,Math.max(52,Math.round(43+(tones[roles[material[i/3]]]??.58)*160+51*lit)));
  for(let y=y0;y<=y1;y++){
   for(let x=x0;x<=x1;x++){
    const u=((x-ax)*ey-(y-ay)*ex)*inv,v=(dx*(y-ay)-dy*(x-ax))*inv;
    if(u<-.00001||v<-.00001||u+v>1.00001)continue;
    const j=y*w+x,z=az+u*dz+v*ez;
    if(z<zBuffer[j]-1e-5)continue;
    zBuffer[j]=z;grey[j]=shade;
   }
  }
 }
 const pix=new Uint8ClampedArray(w*h*4);
 for(let j=w;j<grey.length-w;j++){
  if(!grey[j])continue;
  const z=zBuffer[j],outer=!grey[j-1]||!grey[j+1]||!grey[j-w]||!grey[j+w];
  const hard=z-Math.min(zBuffer[j-1],zBuffer[j+1],zBuffer[j-w],zBuffer[j+w])>2.3;
  const contour=Math.abs(2*z-zBuffer[j-1]-zBuffer[j+1])+Math.abs(2*z-zBuffer[j-w]-zBuffer[j+w])>1.2;
  const tint=outer?254:hard?235:contour?214:grey[j];
  const q=j*4;
  pix[q]=Math.max(3,tint-20);pix[q+1]=tint+7;pix[q+2]=tint+23;pix[q+3]=255;
 }
 return {width:w,height:h,pixels:pix};
}
