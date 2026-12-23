// Orthographic three-dimensional study, including z-buffer, sun-space
// shadows and object-space finishes. This path is never part of simulation.
import {paintColors} from './field-finish.js';
import {raster} from './software-3d.js';
import {roles} from './concept-kit.js';
import {surface,horizon,conditions,tones,rgb,accent,sample,noise,cap} from './study-atmosphere.js';
export {names,tones,accent} from './study-atmosphere.js';
const layers=new WeakMap();
const canvas=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
const mix=(a,b,t)=>a+(b-a)*t;
const min=Math.min,max=Math.max,abs=Math.abs;
const paletteFor=(style,side,branch)=>paintColors(branch,side,style);
export function renderStudy(out,mesh,style,{yaw,pitch,zoom=1,branch,side='ally',size=4,range=false,quick=false,domain,light=-1,wear=1}){
 const W=out.width,H=out.height,ctx=out.getContext('2d');
 if(!W||!H)return;
 const landscape=domain==='air'?'air':domain==='land'?'army':branch;
 const air=landscape==='air',sea=landscape==='navy';
 const illum=light===-1?style:light,env=conditions[illum];
 const key=[W,H,landscape,illum].join('/');let background=layers.get(out);
 if(background?.key!==key){
  const f=min(1,1270/W,850/H);
  const back=canvas(Math.round(W*f),Math.round(H*f));
  background={key,image:back};
  surface(back.getContext('2d'),back.width,back.height,landscape,illum);layers.set(out,background);
 }
 const rimY=air?0:Math.round(H*cap(.575-1.76*max(0,pitch)));
 if(rimY){
  if(!background.band){
   const bw=min(W,1280),bh=Math.ceil(bw*.36);
   background.band=canvas(bw,bh);horizon(background.band.getContext('2d'),bw,bh,illum);
  }
  ctx.drawImage(background.band,0,rimY-H*.585,W,H*.585);
  ctx.drawImage(background.image,0,rimY,W,H-rimY);
  const haze=ctx.createLinearGradient(0,rimY,0,rimY+.19*H);
  haze.addColorStop(0,'rgba('+env.sky.join(',')+',.44)');haze.addColorStop(1,'rgba('+env.sky.join(',')+',0)');
  ctx.fillStyle=haze;ctx.fillRect(0,rimY,W,H*.19);
 }else ctx.drawImage(background.image,0,0,W,H);
 if(!mesh.positions.length){
  ctx.font='500 '+max(13,W*.032)+'px sans-serif';ctx.textAlign='center';ctx.fillStyle='#bec9c7';
  ctx.fillText('有効な区画なし',W*.5,H*.5);return;
 }
 const scale=quick?min(.88,470/W):max(1,min(2,Math.sqrt(2160000/(W*H))));
 const w=Math.round(W*scale),h=Math.round(H*scale),buffer=canvas(w,h),c=buffer.getContext('2d');
 const face=new Uint32Array(w*h),depth=new Float32Array(w*h).fill(2),paint=raster(w,h,face,depth);
 const sw=quick?310:960;
 const smap=new Float32Array(sw*sw).fill(2),shpaint=raster(sw,sw,new Uint32Array(sw*sw),smap);
 const p=mesh.positions,mat=mesh.materials,colors=paletteFor(style,side,branch);
 const ps=[],cs=Math.cos(yaw),sn=Math.sin(yaw),up=Math.sin(pitch),down=Math.cos(pitch);
 let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity,z0=Infinity,z1=-Infinity;
 for(let i=0;i<p.length;i+=3){
  const x=cs*p[i]-sn*p[i+2],r=sn*p[i]+cs*p[i+2],y=up*r-down*p[i+1],z=-down*r-up*p[i+1];
  x0=min(x0,x);x1=max(x1,x);y0=min(y0,y);y1=max(y1,y);z0=min(z0,z);z1=max(z1,z);
  ps.push({x,y,z});
 }
 const length=branch==='navy'?8.42:branch==='air'?5.53:6.35;
 const factor=(branch==='air'?.74+.052*size:.65+.082*size);
 const fit=min(.898*w/(x1-x0),.8*h/(y1-y0));
 const unit=min(fit,min(w/length,h/(length*.42))*factor)*zoom*(range?.24:1);
 const span=max(x1-x0,y1-y0,z1-z0)*1.93*unit;
 const sx=w*.5,sy=h*.5,mx=(x0+x1)*.5,my=(y0+y1)*.5,mz=(z0+z1)*.5;
 const sa=Math.sin(env.az),ca=Math.cos(env.az),se=Math.sin(env.elevation),ce=Math.cos(env.elevation);
 // Rotate to a sun-centred basis; no view-dependent movement of paint.
 const lx=sa*ce,ly=-ca*ce*up-se*down,lz=ca*ce*down-se*up;
 const ax=ca,ay=sa*up,az=-sa*down;
 const bx=sa*se,by=-ca*se*up+ce*down,bz=ca*se*down+ce*up;
 const lightPts=[];
 const ground=!quick&&!air&&pitch>.035;
 const planar=ground?canvas(w,h):null,g=planar?.getContext('2d');
 if(g){g.beginPath();g.fillStyle='#04090e'}
 for(let i=0;i<ps.length;i++){
  const a=ps[i],X=(a.x-mx)*unit,Y=(a.y-my)*unit,Z=(a.z-mz)*unit;
  a.x=sx+X;a.y=sy+Y;a.z=Z/span;
  lightPts.push({x:sw*(.5+(X*ax+Y*ay+Z*az)/span),y:sw*(.5+(X*bx+Y*by+Z*bz)/span),z:-(lx*X+ly*Y+lz*Z)/span});
  if(g){
   const offset=max(0,p[i*3+1])*unit/se;
   a.dx=a.x-offset*lx;a.dy=a.y-offset*ly;
  }
 }
 const normals=[null],ambient=[null],direct=[null],role=[null],slopes=[0];
 for(let i=0;i<ps.length;i+=3){
  const a=ps[i],b=ps[i+1],d=ps[i+2],tag=i/3+1;
  const u=b.x-a.x,v=b.y-a.y,f=(b.z-a.z)*span,U=d.x-a.x,V=d.y-a.y,F=(d.z-a.z)*span;
  let nx=v*F-f*V,ny=f*U-u*F,nz=u*V-v*U;
  const length=Math.hypot(nx,ny,nz)||1,inv=(nz>0?-1:1)/length;
  nx*=inv;ny*=inv;nz*=inv;
  normals.push([nx,ny,nz]);
  const id=roles.indexOf(mat[tag-1]);role.push(id);
  const color=colors[id]??colors[0],glass=id===6;
  const L=nx*lx+ny*ly+nz*lz,upward=-ny*down-nz*up;
  const incidence=max(0,L),diffuse=cap((L+.16)/1.16);
  slopes.push(min(.009,.00055+.00092*(1-incidence)/(incidence+.11)));
  const reflect=max(0,-2*nz*L+lz),sky=cap(.55+.5*(-2*nz*upward-up));
  const grazing=cap(1+nz)**3;
  const shine=glass?1:id===4?.52:id===3?.15:id===5?.13:style===1?.52:.31;
  const ambientLevel=env.ambient*(.9+.44*upward+.11*sky+.11*max(0,-upward));
  const edge=grazing*(.08+shine*.21)+sky*sky*shine*.21;
  const lustre=(reflect**(glass?62:19)*.58+reflect**4*.14)*shine;
  const base=[],sun=[];
  for(let k=0;k<3;k++){
   base[k]=color[k]*ambientLevel*env.cast[k]+env.sky[k]*edge+env.air[k]*.068+2;
   sun[k]=color[k]*env.key[k]*diffuse*env.brightness+env.sun[k]*lustre;
   if(id===7){base[k]=base[k]*.68+color[k]*.46;sun[k]*=.4}
   if(glass){
    base[k]+=sky**6*env.sky[k]*.46;
    if(sea)base[k]+=[71,52,26][k]*(illum===0?.66:1);
    sun[k]*=.55;
   }
  }
  ambient.push(base);direct.push(sun);
  paint(a,b,d,tag);shpaint(lightPts[i],lightPts[i+1],lightPts[i+2],tag);
  if(g){
   const winding=(b.dx-a.dx)*(d.dy-a.dy)-(d.dx-a.dx)*(b.dy-a.dy);
   g.moveTo(a.dx,a.dy);
   if(winding>0){g.lineTo(b.dx,b.dy);g.lineTo(d.dx,d.dy)}
   else{g.lineTo(d.dx,d.dy);g.lineTo(b.dx,b.dy)}
   g.closePath();
  }
 }
 if(g)g.fill();
 const img=c.createImageData(w,h),raw=img.data;
 const width=max(1,Math.round(min(w/1330,h/700))),radius=max(2,Math.round(unit*.045));
 const steps=[1,-1,w,-w].map(k=>k*width),aoSteps=[1,-1,w,-w,w+1,-w-1,w-1,1-w].map(k=>k*radius);
 const dw=1/unit,edgeDist=max(width*2.8,unit*.015),grainScale=min(1,unit/110);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const i=x+y*w,t=face[i];if(!t)continue;
  const X=x-sx,Y=y-sy,Z=depth[i]*span,n=normals[t],k=i*4,id=role[t];
  const u=sw*(.5+(X*ax+Y*ay+Z*az)/span),v=sw*(.5+(X*bx+Y*by+Z*bz)/span);
  const at=Math.floor(v)*sw+Math.floor(u),signed=-(lx*X+ly*Y+lz*Z)/span-slopes[t];
  let occluded=+(signed>smap[at]);
  if(!quick)occluded=(occluded+ +(signed>smap[at-1])+ +(signed>smap[at+1])+ +(signed>smap[at-sw])+ +(signed>smap[at+sw]))*.2;
  let line=0,ao=0,rim=0;
  for(const step of steps){
   const j=i+step,other=face[j];
   if(!other){rim=1;continue}
   if(other===t)continue;
   const nn=normals[other],dz=(depth[j]-depth[i])*span;
   const dot=n[0]*nn[0]+n[1]*nn[1]+n[2]*nn[2];
   if(dz>edgeDist)line=max(line,.88);
   else if(dot<.85)line=max(line,.49);
   else if(role[other]!==id)line=max(line,.18);
  }
  if(!quick)for(const step of aoSteps){
   const dz=(depth[i]-depth[i+step])*span;
   if(dz>radius*.72&&dz<radius*10)ao+=.045;
  }
  const U=X*dw+mx,V=Y*dw+my,D=Z*dw+mz,R=up*V-down*D;
  const px=cs*U+sn*R,py=-down*V-up*D,pz=-sn*U+cs*R;
  // Immerse the keel in the preview sea, keeping the underside accessible
  // when the camera goes below the waterline.
  let skim=0;
  if(sea&&pitch>.035&&py<.105&&domain!=='submarine'){
   const surface=.012+.016*(sample(px*23+11,pz*11)-.5);
   const rise=py-surface;
   if(rise<0)continue;
   skim=cap(1-rise*33)*(.15+sample(px*54+py*6,pz*32)*.57);
  }
  let variation=0,scuff=0,wash=0;
  if(!quick&&id!==6&&id!==3&&id!==10){
   // Triplanar coordinates in local model space. Plates and rain marks
   // stay in place even with the camera below the wings.
   const P=px+.37*pz+.28*py,Q=pz+.73*py-.21*px;
   const mottling=sample(P*6.5,Q*6.5)-.5,grain=sample(P*55,Q*51)-.5;
   const run=sample(59*(px+.77*pz),2.4*py+.43*px);
   const top=abs(-down*n[1]-up*n[2]);
   variation=(mottling*17+grain*28+(run-.5)*12*(1-top))*grainScale;
   const sx=py*6.6+px*5.6+.11,sz=pz*3.65+py*3.9-.43;
   if(id===5&&sea&&top>.85){
    const plank=(px+.006)*38;
    variation+=(noise(Math.floor(plank))-.5)*21;
    if(plank-Math.floor(plank)<.12)variation-=20;
   }else{
    const band=noise(Math.floor(sx)+Math.floor(sz)*473);
    variation+=(band-.45)*8;
    if((sx-Math.floor(sx)<.038||sz-Math.floor(sz)<.025)&&band>.26)variation-=16;
   }
   scuff=cap((grain+mottling*.55-.24)*6)*(line*.86+rim*.21)*grainScale;
   wash=cap((run-.61)*4)*(1-top)*(.26+.7*ao)*grainScale;
   if(sea&&py<.166)wash+=cap((.166-py)*5)*.54;
  }
  const fresnel=(rim*.67+line*.47)*(.36+.64*max(0,-n[1]))*(1-occluded*.64);
  const lightScale=1-.9*occluded,ambientScale=1-.17*occluded;
  const shade=(1-ao)*(1-.20*wash*wear);
  const fog=cap(.032+.054*(Z/span)+.15*(range?1:0));
  for(let j=0;j<3;j++){
   let val=(ambient[t][j]*ambientScale+direct[t][j]*lightScale)*shade;
   val+=env.sun[j]*fresnel*.56+(scuff*(41+env.sun[j]*.19)+variation*(air?.66:.82)*min(1,val/85)+wash*[12,3,-4][j])*wear;
   if(id===6&&sea&&noise(t>>1)>.42)val+=[81,59,29][j];
   if(id===7)val=val*.7+colors[id][j]*.44;
   val+=noise(i)*2-1;
   if(val>212)val=212+42*(1-Math.exp(-(val-212)/42));
   raw[k+j]=mix(mix(val,env.air[j],fog),env.sky[j],skim);
  }
  raw[k+3]=255;
 }
 c.putImageData(img,0,0);
 ctx.save();
 const distance=range?.24:1;
 if(!air&&pitch>.035){
  if(g){
   ctx.globalAlpha=sea?.31:illum===0?.39:.6;
   ctx.filter='blur('+max(1,W*.004*distance)+'px)';
   ctx.drawImage(planar,0,0,W,H);
  }
  ctx.globalAlpha=sea?.48:.67;
  ctx.filter='brightness(0) blur('+max(1,W*.007*distance)+'px)';
  ctx.drawImage(buffer,0,H*.024*distance,W,H);ctx.filter='none';
  if(sea&&pitch<1.22&&!quick)waterReflection(ctx,c,face,raw,w,h,W,H,distance,pitch);
 }
 ctx.restore();
 ctx.imageSmoothingQuality='high';ctx.drawImage(buffer,0,0,W,H);
 if(range){
  // At standoff distance the paint is subpixel. Separate the team cue
  // from the mesh rather than compensating with luminous hull paint.
  const x=W*.5,y=min(H*.9,H*.5+(.5*(y1-y0)*unit*H/h)+H*.065),m=min(H*.036,W*.027);
  ctx.save();ctx.translate(x,y);ctx.shadowColor='#0b0f11';ctx.shadowBlur=4;
  ctx.fillStyle=accent(style,side);ctx.fillRect(-m*1.8,-m*.13,m*3.6,m*.26);
  ctx.font='500 '+max(12,m)+'px sans-serif';ctx.textAlign='center';ctx.fillStyle='#efefea';
  ctx.fillText(({ally:'味方',enemy:'敵',neutral:'中立'})[side],0,m*1.59);ctx.restore();
 }
}

function waterReflection(ctx,c,face,raw,w,h,W,H,distance,pitch){
   const low=new Int32Array(w).fill(-1);
   for(let i=0;i<face.length;i++)if(raw[4*i+3])low[i%w]=Math.floor(i/w);
   const reach=Math.ceil(h*.32*distance),reflection=c.createImageData(w,h),rr=reflection.data;
   for(let x=0;x<w;x++){
    const base=low[x];
    if(base<0)continue;
    for(let a=1;a<reach&&base+a<h;a++){
     const y=base+a,t=a/reach,r=noise(Math.floor(y/2));
     const j=Math.round(x+((r-.5)*17+Math.sin(.27*y+.013*x)*6)*distance*(.31+t));
     if(j<0||j>=w||low[j]<0)continue;
     const row=low[j]-Math.round(a*(1.05+.64*r));
     if(row<0)continue;
     const at=(y*w+x)*4,k=(row*w+j)*4;
     if(!raw[k+3])continue;
     rr[at]=raw[k];rr[at+1]=raw[k+1];rr[at+2]=raw[k+2];
     rr[at+3]=Math.round((1-t)**2*(96+56*r)*Math.cos(pitch));
    }
   }
   const water=canvas(w,h);water.getContext('2d').putImageData(reflection,0,0);
   ctx.globalAlpha=1;ctx.drawImage(water,0,0,W,H);
  }
