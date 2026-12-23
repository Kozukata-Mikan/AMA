import {navalSymbolPath} from './naval-symbols.js';

// A separate, static chart. No save data or hidden contacts are read.
export function drawHomeChart(canvas){
  const w=canvas.clientWidth,h=canvas.clientHeight;
  if(!w||!h)return;
  const dpi=Math.min(window.devicePixelRatio||1,1.75);
  canvas.width=Math.round(w*dpi);canvas.height=Math.round(h*dpi);
  const c=canvas.getContext('2d');
  c.scale(dpi,dpi);
  const scale=Math.max(0.58,Math.min(w/1240,h/810));
  c.translate(w*.69,h*.5);c.scale(scale,scale);
  const tau=Math.PI*2;
  function path(points,color,width=1,fill){
    c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
    if(fill){c.closePath();c.fillStyle=fill;c.fill()}
    c.lineWidth=width;c.strokeStyle=color;c.stroke();
  }
  for(let j=-70;j<=70;j++){
    const a=j*46,color=j%5?'#6c9bc81a':'#82b7e02e';
    path([[-2000,a-990],[2000,a+990]],color,.85);
    path([[-2000,a+990],[2000,a-990]],color,.85);
  }
  // Contours projected to an inclined plane with vertical relief.
  function ridge(x,y,rx,ry,slope,seed,steps){
    c.save();c.translate(x,y);c.rotate(slope);
    for(let level=-4;level<steps;level++){
      const r=1-level/steps,outline=[];
      for(let i=0;i<460;i++){
        const a=tau*i/460,p=a+seed+.045*level;
        const rough=r*(1+.14*Math.sin(3*p)+.064*Math.cos(7*p)+.037*Math.sin(13*p)+.018*Math.cos(24*p)+.006*Math.sin(45*p));
        outline.push([rx*rough*Math.cos(a)+level*1.7,ry*rough*Math.sin(a)-level*2.5]);
      }
      path(outline,level===0?'#89c8caad':level<0?'#74b9d224':level%4?'#9dc2b844':'#b5d6c36e',level===0?1.35:.8,
        level<0?'#35617b22':`rgb(${26+level*2},${61+level*1.9},${71+level*1.55})`);
    }
    c.restore();
  }
  ridge(-248,-243,260,127,-.28,5,19);
  ridge(248,317,298,120,-.44,1,21);
  ridge(145,181,48,20,-.5,4,7);
  ridge(-405,351,178,58,-.31,3,14);
  ridge(373,-221,110,46,-.52,5,12);
  function arc(x,y,r,color,start=0,end=tau){
    c.strokeStyle=color;c.lineWidth=1;
    c.beginPath();c.ellipse(x,y,r,r*.57,0,start,end);c.stroke();
  }
  arc(0,0,342,'#a4dfda29');
  arc(0,0,239,'#a4dfda24');
  arc(0,0,117,'#a4dfda32');
  arc(0,0,342,'#a4dfda87',-1.42,-.78);
  arc(0,0,342,'#a4dfda87',.05,.48);
  for(let i=0;i<120;i++){
    const a=i*tau/120,r=i%5?348:355;
    path([[342*Math.cos(a),195*Math.sin(a)],[r*Math.cos(a),.57*r*Math.sin(a)]],'#a4dfda66');
  }
  const blue='#91deff',amber='#ffaf7c';
  c.setLineDash([6,7]);
  path([[-645,263],[-295,88],[-128,88],[0,0],[185,0]],'#99e4fc99',1.1);
  path([[558,-246],[147,-116],[0,0]],'#fcb78970');
  c.setLineDash([]);
  function vessel(x,y,angle,kind,size,color){
    c.save();c.translate(x,y);c.scale(.87,.53);c.rotate(angle);
    c.strokeStyle=color;c.lineWidth=2.2;c.shadowBlur=9;c.shadowColor=color;
    c.stroke(new Path2D(navalSymbolPath(kind,size)));c.restore();
  }
  vessel(-128,88,.78,'armored',4,blue);
  vessel(-179,68,.78,'combat',2,blue);
  vessel(-236,99,.78,'combat',2,blue);
  vessel(-178,119,.78,'recon',1,blue);
  vessel(150,-117,3.82,'combat',3,amber);
  vessel(214,-127,3.82,'combat',1,amber);
  vessel(208,-95,3.82,'carrier',3,amber);
  arc(-128,88,44,'#90dfffab');
  arc(0,0,28,'#ade5e791');
  for(let i=0;i<4;i++){
    path([[6,0],[16,0]],'#c5fef9');c.rotate(tau/4);
  }
  function caption(x,y,text,color){
    path([[x,y],[x+28,y-24],[x+43,y-24]],color);
    c.font='13px "Yu Gothic UI",sans-serif';c.fillStyle=color;c.fillText(text,x+51,y-20);
  }
  caption(-116,80,'第１艦隊',blue);caption(167,-130,'接触',amber);
}
