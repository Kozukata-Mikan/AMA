// The receiver looks down even in a fully framed, orthographic view.
// Compress the distant sky into the upper field of view. This transparent
// layer sits behind captions and the CRT glass on both rendering paths.
// Replays can seek to any time without storing a history of meteor positions.
const tau=2*Math.PI;
const fract=n=>n-Math.floor(n);
const random=i=>fract(Math.sin(i*47.175+6.198)*7153.791);
export const celestial=id=>id==='full-moon'||id==='meteor-shower'||id==='aurora';
export function moonLane(solar,camera){
 const m=camera.matrixWorld.elements;
 return .5+.27*(solar[0]*m[0]+solar[2]*m[2]);
}
function bloom(ctx,x,y,r,tone,strength){
 const g=ctx.createRadialGradient(x,y,0,x,y,r);
 g.addColorStop(0,'rgba('+tone+','+strength+')');
 g.addColorStop(.24,'rgba('+tone+','+strength*.44+')');
 g.addColorStop(1,'rgba('+tone+',0)');
 ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r);
}
function moon(ctx,x,y,r){
 bloom(ctx,x,y,r*5.5,'128,173,238',.38);
 bloom(ctx,x,y,r*1.8,'201,235,255',.7);
 ctx.save();
 ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.clip();
 const disc=ctx.createRadialGradient(x-r*.22,y-r*.27,0,x,y,r);
 disc.addColorStop(0,'#fbfaf1');disc.addColorStop(.78,'#e5f2ff');disc.addColorStop(1,'#afcaee');
 ctx.fillStyle=disc;ctx.fillRect(x-r,y-r,2*r,2*r);
 // Soft lunar maria and a field of small, low-contrast craters.
 for(let i=1;i<=94;i++){
  const u=random(i),v=random(i+250);
  bloom(ctx,x+r*(2*u-1),y+r*(2*v-1),r*(i<17?.24:.014)*(1+random(970+i)),
    '80,108,144',i<17?.2:.24);
 }
 ctx.restore();
}
function meteors(ctx,w,h,t,yaw){
 const span=Math.min(w,h*4);
 for(let i=0;i<9;i++){
  const step=t*(.39+random(i)*.23)+i*.618;
  const n=i+Math.floor(step)*23,age=fract(step);
  if(age>.36)continue;
  const f=age/.36,fade=Math.sin(Math.PI*f);
  const x=w*(.17+.8*random(n+83)-yaw*.03)-span*.18*f;
  const y=h*(.025+random(n+89)*.32+.46*f);
  const dx=span*(.043+.084*random(n+55))*(.31+fade);
  const dy=-dx*(.29+random(n+67)*.26);
  const trail=ctx.createLinearGradient(x,y,x+dx,y+dy);
  trail.addColorStop(0,'#f4fbff');trail.addColorStop(.17,'#a4d9ff');trail.addColorStop(1,'#7d97ed00');
  ctx.strokeStyle=trail;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+dx,y+dy);
  ctx.globalAlpha=fade*.14;ctx.lineWidth=4;ctx.stroke();
  ctx.globalAlpha=fade;ctx.lineWidth=1.1;ctx.stroke();
  bloom(ctx,x,y,7,'163,220,255',.92);ctx.fillStyle='#fff';ctx.fillRect(x-1,y-1,2.2,2);
 }
 ctx.globalAlpha=1;
}
function aurora(ctx,w,h,t,yaw){
 // Draw warped curtains as vertical slices of a small emission gradient.
 // Vary the cut-off, inclination and local brightness independently.
 ctx.save();ctx.globalCompositeOperation='lighter';
 for(let j=0;j<2;j++){
  const g=ctx.createLinearGradient(0,-1,0,.12);
  g.addColorStop(0,'#957eff00');g.addColorStop(.3,'#716ac42e');
  g.addColorStop(.68,j?'#4192c666':'#31b8aa68');
  g.addColorStop(.86,j?'#a292e97a':'#56f5bf96');
  g.addColorStop(.895,j?'#afa4ef8a':'#90ffdcba');
  g.addColorStop(.94,'#30a6ad24');g.addColorStop(1,'#2646a600');
  ctx.fillStyle=g;
  const step=w>950?2:1;
  for(let i=-w*.13;i<w*1.15;i+=step){
   const u=i/w-.09*yaw,v=u*8+j*4.5;
   const a=v+.5*Math.sin(v*1.8+t*.29)+.16*Math.sin(4*v-t*.21)+t*.1;
   const y=h*(.54-.14*j+.125*Math.sin(a)+.045*Math.cos(a*3+t*.24)+.036*Math.sin(v*3.7+t*.5));
   const fibre=.68+.12*Math.sin(v*62+t)+.14*Math.sin(v*183-t*.71)+.06*Math.sin(v*29+t*.34);
   const tall=h*(.58+.22*Math.sin(a*2)+.12*fibre);
   ctx.globalAlpha=(j?.46:.81)*fibre*(.72+.27*Math.cos(a*1.5));
   ctx.setTransform(1,0,(i/w-.5)*tall*.44,tall,i,y);
   ctx.fillRect(0,-1,step+.4,1.12);
  }
 }
 ctx.restore();
}

export function nightSky(view){
 let canvas,ctx,previous='';
 function paint(light,camera,time,w,h,quality){
  const id=light.weather;
  if(!celestial(id)||!w||!h){
   if(canvas)canvas.hidden=true;
   previous='';return;
  }
  const m=camera.matrixWorld.elements;
  const yaw=m[0]-m[2];
  const lane=moonLane(light.solar,camera);
  const rate=id==='aurora'?(quality==='low'?7:15):30;
  const frame=!light.motion||id==='full-moon'?0:Math.floor(time*rate);
  const key=[id,w,h,frame,yaw.toFixed(3),lane.toFixed(4),light.night.toFixed(3),quality].join('/');
  if(previous===key)return;
  previous=key;
  if(!canvas){
   canvas=document.createElement('canvas');canvas.className='receiver-sky';
   canvas.setAttribute('aria-hidden','true');
   canvas.style.cssText='position:absolute;top:0;left:0;width:100%;height:42%;pointer-events:none;z-index:0';
   view.append(canvas);ctx=canvas.getContext('2d');
  }
  canvas.hidden=false;canvas.dataset.sky=id;
  const scale=Math.min(1,(quality==='low'?750:quality==='high'?1920:1320)/w);
  w=Math.ceil(w*scale);h=Math.ceil(h*scale*.42);
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  else ctx.clearRect(0,0,w,h);
  const band=ctx.createLinearGradient(0,0,0,h);
  band.addColorStop(0,'#060a21e0');band.addColorStop(.35,'#10162e99');
  band.addColorStop(.74,'#20254424');band.addColorStop(1,'#21274700');
  ctx.fillStyle=band;ctx.fillRect(0,0,w,h);
  ctx.fillStyle='#d6ebff';
  for(let i=1;i<Math.min(360,w*.28);i++){
   const y=random(i+601),size=.55+1.2*random(i+150);
   ctx.globalAlpha=(1-y)*(.32+.62*random(i));
   ctx.fillRect(w*fract(random(i+66)-yaw*.09),h*y*.85,size,size);
  }
  ctx.globalAlpha=1;
  if(id==='full-moon')moon(ctx,lane*w,h*(.45-light.solar[1]*.48),Math.min(h*.099,w*.048));
  if(id==='aurora')aurora(ctx,w,h,frame/rate,yaw);
  if(id==='meteor-shower')meteors(ctx,w,h,frame/rate,yaw);
 }
 return {paint,dispose(){canvas?.remove();canvas=ctx=null;previous=''}};
}
