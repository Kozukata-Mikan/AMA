import {chartOutput} from './chart-surface.js?v=5930r46';
import {panCompass,wrapDegrees} from './pan-compass.js';
import {glassMotion} from './glass-motion.js';
import {intensity,qualityTier} from './visual-settings.js?v=5930r49';
const $=s=>document.querySelector(s);
let g,bend=1;
const rad=Math.PI/180,clip=(x,a,b)=>Math.min(b,Math.max(a,x));
const fg='#e1ecef',dim='#a6bac9',gold='#fff2db',blue='#8edbff',amber='#ff9e61',yellow='#ffdd71';
const sans='"Yu Gothic UI","Hiragino Sans","Noto Sans CJK JP",sans-serif',mincho='"Yu Mincho","Hiragino Mincho ProN","Noto Serif CJK JP",serif',mono='"AMA Signal","AMA Dial",Consolas,"SFMono-Regular","Liberation Mono",monospace';
function path(points,c,w=1,a=1,fill=false){
 g.save();g.globalAlpha*=a;g.beginPath();g.moveTo(...points[0]);for(const p of points.slice(1))g.lineTo(...p);
 if(fill){g.fillStyle=c;g.fill()}else{g.strokeStyle=c;g.lineWidth=w;g.stroke()}g.restore()
}
function ln(x,y,u,v,c,w=1,a=1){path([[x,y],[u,v]],c,w,a)}
function dot(x,y,r,c,a=1){g.save();g.globalAlpha*=a;g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,2*Math.PI);g.fill();g.restore()}
function t(v,x,y,n=16,c=fg,al='left',fam=sans,a=1,ls=.5,bold=400){
 g.save();g.globalAlpha*=a;g.font=bold+' '+n+'px '+fam;g.textAlign=al;g.textBaseline='middle';g.letterSpacing=ls+'px';g.fillStyle=c;g.fillText(v,x,y);g.restore()
}
function num(v,x,y,n=15,c=fg,al='left',a=1,ls=.4){t(v,x,y,n,c,al,mono,a,ls)}
function arc(cx,cy,r,a,b,c,w=1,alpha=1){
 g.beginPath();g.arc(cx,cy,r,a*rad,b*rad);g.lineWidth=w;g.strokeStyle=c;g.save();g.globalAlpha*=alpha;g.stroke();g.restore()
}
function polar(r,a){return [r*Math.cos(a*rad),r*Math.sin(a*rad)]}
const fmt=n=>String((Math.round(n)+360)%360).padStart(3,'0')+'°';
function box(x,y,w,h,c,a=1){g.save();g.globalAlpha*=a;g.fillStyle=c;g.fillRect(x,y,w,h);g.restore()}
function marks(x,y,w,h,leg,col,opacity=1,weight=1.5){
 for(let i of [-1,1]) for(let j of [-1,1]) {
  let X=x+i*w/2,Y=y+j*h/2;
  path([[X-i*leg,Y],[X,Y],[X,Y-j*leg]],col,weight,opacity)
 }
}
function tick(r1,r2,deg,c,w=1,a=1){path([polar(r1,deg),polar(r2,deg)],c,w,a)}
// Both specifications are included angles, measured at the vertices.
// The inner and outer triangles share a half-width along the tangent.
const innerHalf=15*rad/2,outerHalf=30*rad/2;
const innerRun=1/Math.tan(innerHalf),outerRun=1/Math.tan(outerHalf);
function indexKite(radius,deg,length,alpha){
 const half=length/(innerRun+outerRun);
 const inward=half*innerRun,outward=half*outerRun;
 const tip=[0,-inward],foot=[0,outward],left=[-half,0],right=[half,0];
 g.save();g.rotate(deg*rad);g.translate(radius,0);
 // Project the anchor and radial axis. Use its perpendicular in screen
 // space so a wide viewport or a sheared instrument cannot bend the kite.
 const m=g.getTransform(),{px,py}=g.canvas.kiteScale;
 const ux=m.a/px,uy=m.b/py;
 g.setTransform(uy*px,-ux*py,ux*px,uy*py,m.e,m.f);
 g.globalAlpha*=alpha;
 const outline=[tip,left,foot,right];
 g.save();g.globalCompositeOperation='destination-out';g.globalAlpha=1;
 path(outline,gold,1,1,true);g.restore();
 // A single compound fill keeps the sharp silhouette exact, even at
 // small sizes. Inset the window into the left half; no exterior stroke.
 const scale=Math.hypot(ux,uy);
 const inset=Math.min(half*.32,.82/scale),seam=.33*inset;
 const a=-inward+inset/Math.sin(innerHalf);
 const b=outward-inset/Math.sin(outerHalf);
 const width=(b-a)/(innerRun+outerRun);
 g.beginPath();g.moveTo(...tip);g.lineTo(...left);g.lineTo(...foot);g.lineTo(...right);g.closePath();
 g.moveTo(-seam,a+seam*innerRun);g.lineTo(-seam,b-seam*outerRun);
 g.lineTo(-width,a+width*innerRun);g.closePath();
 g.fillStyle=gold;g.fill('evenodd');
 g.restore();
}
function edgeScale(s,dx,dy,lean){
 // The HUD and its controls follow the lens independently of map coordinates.

  g.save();g.translate(800+dx,450+dy);g.scale(s,1);g.globalAlpha=.79*Math.min(1,bend*1.55);
  const edge=y=>769-y*y*.00045*bend*(1+s*lean*.24);
  // Each subpath is separated by a gap. Batch the matching strokes,
  // retaining the exact sampling, weights, positions and alpha.
  const alpha=g.globalAlpha;
  g.beginPath();
  for(const [a,b] of [[-301,-254],[-235,-127],[-116,-19],[19,116],[127,235],[254,301]]){
   g.moveTo(edge(a),a);
   for(let y=a+2;y<=b;y+=2)g.lineTo(edge(y),y);
  }
  g.strokeStyle=dim;g.lineWidth=1.2;g.globalAlpha=alpha*.60;g.stroke();
  for(const major of [false,true]){
   g.beginPath();
   for(let y=-300;y<=300;y+=10){
    if(y===0||Math.abs(y)===240||(y%60===0)!==major)continue;
    const x=edge(y),w=major?18:y%30===0?9:4;
    g.moveTo(x+3,y);g.lineTo(x-w,y);
   }
   g.strokeStyle=major?gold:fg;g.lineWidth=major?1.8:1;g.globalAlpha=alpha*(major?.9:.56);g.stroke();
  }
  g.globalAlpha=alpha;
  for(let Y of [-240,0,240]){
   g.save();g.translate(edge(Y),Y);g.rotate(Y*.0009*bend*(1+s*lean*.24));
   indexKite(3,0,32,.95);
   g.restore()
  }
  g.restore()
}
// Only ticks and their labels move. The centre readout and caret share a
// fixed origin even when the other instruments respond to the glass spring.
function north(heading){
 const reach=31,dx=10.9,curve=24*bend/(reach*reach);
 const first=Math.ceil(heading-reach);
 g.lineCap='butt';
 for(let batch=0;batch<2;batch++){
  g.beginPath();
  for(let mark=first;mark<=heading+reach;mark++){
   const major=mark%15===0;
   if(major!==!!batch)continue;
   const i=mark-heading,x=800+i*dx,y=45+curve*i*i,deg=wrapDegrees(mark);
   const h=major?14:mark%5===0?9:4;
   const tilt=2*curve*i/dx;
   g.moveTo(x,y);g.lineTo(x+h*tilt,y-h);
   if(!major||Math.abs(i)<4)continue;
   const fade=Math.min(1,(Math.abs(i)-4)/2,(reach-Math.abs(i))/2);
   g.save();g.translate(x,y);g.rotate(Math.atan(tilt));
   num(deg===0?'N':deg===270?'W':String(deg).padStart(3,'0'),0,-26,14,dim,'center',.94*fade,.65);
   g.restore();
  }
  g.globalAlpha=batch?.88:.62;
  g.strokeStyle=batch?gold:fg;g.lineWidth=batch?1.8:1;g.stroke();
  g.globalAlpha=1;
 }
 g.save();g.shadowColor='#010914';g.shadowBlur=3;g.shadowOffsetY=1;
 num(fmt(heading),800,19,17,gold,'center',1,1.1);
 g.restore();
 path([[794,57],[800,51],[806,57]],gold,1.5);
}
function instrument(roll){
 const r=265;
 g.save();
 g.rotate(roll*rad);
 for(let s of [0,180]){
   for(let [u,v,w,op] of [[-64,-49,.9,.45],[-42,-8,1.3,.6],[8,42,1.3,.6],[49,68,1,.45],[72,86,.8,.27]]){
    arc(0,0,r,u+s,v+s,gold,w*1.14,op*1.14);
    if(w>1)arc(0,0,r-4,u+s,v+s,gold,1,.29)
   }
   for(let [u,v] of [[-37,-6],[6,37]])arc(0,0,r-13,s+u,s+v,gold,8,.105);
   for(let i=-65;i<=65;i+=5){
    if(i%45===0)continue;
    const major=i%15===0;
    tick(r+3,r-(major?18:5),s+i,major?gold:'#c1cedc',major?2:1,major?.79:.57)
   }
   for(let m of [-45,0,45]){
    indexKite(r+3,m+s,34,.96);
   }
   for(let i of [-1,1]){
    tick(r-47,r-31,s+23*i,fg,2,.43);
    tick(r-76,r-57,s+23*i,fg,1,.35)
   }
 }
 for(let i of [90,270]){
    arc(0,0,r,i-18,i+18,gold,1.18,.53);
    tick(r+4,r-22,i,gold,1.6,.77)
 }
 for(let s of [-1,1]){
   for(let [a,b,w,op] of [[70,135,1,.44],[150,156,1,.68],[161,174,1,.68],[185,224,1,.47],[285,324,1.9,.42],[337,365,1,.27]]){
     ln(s*a,0,s*b,0,fg,w,op)
   }
   for(let [a,b] of [[42,81],[92,111],[123,138],[154,201],[209,224]])ln(0,a*s,0,b*s,fg,1,.36);
   for(let j=0;j<7;j++)ln(-3, s*(142+8*j),j%3?3:11,s*(142+8*j),dim,1,.45);
   for(let j=0;j<4;j++)for(let k=0;k<2;k++)box(s*(192+j*6),8+k*6,3,3,dim,.47);
   ln(175*s,-10,203*s,-10,fg,1.6,.34);
   ln(175*s,-16,190*s,-16,fg,1.35,.25)
 }
g.restore()
}
// Rebuild only when radius or ink changes. Rotation is on the small
// pre-rendered layer, never the targeting plate or the corner brackets.
function makeOrbit(root){
 const plane=document.createElement('div');plane.className='glass-orbit';
 plane.hidden=true;plane.setAttribute('aria-hidden','true');
 const rotor=document.createElement('canvas');rotor.className='glass-rotor';
 let travel,signature='',lastNode,entry,flash;
 const lift=document.createElement('div');
 lift.className='iris49';lift.append(rotor);
 const tabs=document.createElement('div');tabs.className='lock49';
 tabs.innerHTML='<svg viewBox="-60 -60 120 120" fill="none" stroke="currentColor" stroke-width="1.3"><g class="port49"><path d="M-37 -20 Q-48 0 -37 20M-49 0H-35M-41 -11l-6 -2m6 24-6 2M37 -20Q48 0 37 20M35 0H49M41 -11l6 -2m-6 24 6 2"/><path stroke-width="2" d="M-40 -12Q-44 0 -40 12M40 -12Q44 0 40 12"/></g><g class="signal49"><path d="M-26 -26L0 -45 26 -26M-26 26L0 45 26 26"/><path d="M-10 -42L0 -50 10 -42M-10 42L0 50 10 42"/></g></svg>';
 plane.append(lift,tabs);root.append(plane);
 function stopEntry(){entry?.cancel();flash?.cancel();entry=flash=null;}

 function hide(){if(plane.hidden)return;stopEntry();lastNode=null;plane.hidden=true;travel?.cancel();travel=null}
 function paint(pt,r,kind,tone,spin,allow){
   const keyId=pt.node.dataset.instanceId;
   if(lastNode!==keyId||plane.dataset.kind!==kind||(!allow&&entry)){
     stopEntry();lastNode=keyId;
     if(allow&&kind!=='enemy'&&pt.node.chartUnit?.observationLevel==='identified'){
       const contact=kind==='contact';
       tabs.style.color=tone;
       entry=lift.animate([
         {scale:contact?'0.84':'1.38',rotate:contact?'0deg':'-21deg',opacity:.18},
         {scale:'1',rotate:'0deg',opacity:1}
       ],{duration:contact?490:385,easing:'cubic-bezier(.18,.68,.21,1)'});
       flash=tabs.animate([
         {opacity:0,scale:contact?'.74':'1.42'},
         {opacity:.94,scale:contact?'.99':'1.13',offset:.32},
         {opacity:.8,scale:contact?'1.12':'1',offset:.62},
         {opacity:0,scale:contact?'1.31':'.95'}
       ],{duration:contact?700:565,easing:'ease-out'});
     }
   }

  if(plane.hidden)plane.hidden=false;
  if(plane.dataset.kind!==kind)plane.dataset.kind=kind;
  r=Math.round(r*2)/2;
  const size=Math.ceil(2*(r+16)),key=[r,tone,qualityTier()].join(':');
  if(signature!==key){
   signature=key;
   plane.style.width=plane.style.height=size+'px';
   const pixels=qualityTier()==='low'?1.5:2.5;
   rotor.width=rotor.height=Math.ceil(size*pixels);
   g=rotor.getContext('2d');
   const unit=rotor.width/size;
   g.setTransform(unit,0,0,unit,rotor.width/2,rotor.height/2);
   g.lineCap='round';
   for(let i=0;i<4;i++){
    const a=i*90+10,t=i*90-12;
    arc(0,0,r,a+13,a+77,tone,1.34,.94);
    arc(0,0,r+3,a+13,a+27,fg,1.7,1);
    tick(r-3,r+5,a+13,tone,1.45,.96);
    arc(0,0,r+9,t+16,t+49,gold,1.06,.69);
    tick(r+5,r+14,t+49,gold,1.45,.98);
   }
  }
  plane.style.transform='translate3d('+(pt.x-size/2)+'px,'+(pt.y-size/2)+'px,0)';
  if(!spin){travel?.cancel();travel=null;return}
  if(!travel)travel=rotor.animate([{transform:'rotate(0turn)'},{transform:'rotate(1turn)'}],
    {id:'glass-orbit',duration:5800,easing:'linear',iterations:Infinity});
 }
 return {paint,hide,destroy(){hide();plane.remove()}};
}
export function mountGlass({store,svg,viewport,getDrag,selectUnit,unitCards,deck}){
 const stop=new AbortController(),on=(node,key,fn,opt={})=>node?.addEventListener(key,fn,{...opt,signal:stop.signal});
 const root=document.body;
 const surface=(tag,cls)=>{const c=document.createElement(tag);c.className=cls;c.setAttribute('aria-hidden','true');root.append(c);return c};
 const lens=surface('div','glass-optics'),rim=surface('div','glass-horizon'),dial=surface('canvas','glass-sweep');
 // The moving graduations occupy three narrow strips. Crop in *device*
 // pixels and keep the original 1600×900 projection and pixel density.
 // The parent keeps the same clipping, safe area and deck visibility.
 const panes=[-1,1,0].map(side=>{
   const canvas=document.createElement('canvas');
   rim.append(canvas);
   return {canvas,side,ctx:canvas.getContext('2d')};
 });
 function sizePanes(){
   const w=Math.max(1,Math.floor(innerWidth*dpr)),h=Math.max(1,Math.floor(innerHeight*dpr));
   // When the full backing spans whole device pixels, align interior
   // crops to the common CSS/device grid at quarter-step display scales.
   const unit=dpr%1 && Number.isInteger(dpr*4) &&
     innerWidth*dpr===w && innerHeight*dpr===h ? dpr*4 : 1;
   for(const pane of panes){
     const {side,canvas}=pane;
     // Include the largest bend, spring overshoot, selection dots and
     // rotated kite tips. In small views the north scale is not drawn.
     const width=Math.ceil(w*(side?180:820)/1600/unit)*unit;
     const left=side<0?0:side>0?w-width:Math.floor((w-width)/2/unit)*unit;
     const top=side?Math.floor(h*75/900/unit)*unit:0;
     const height=side?h-2*top:Math.min(h,Math.ceil(h*(115/900+85/Math.max(1,innerHeight))/unit)*unit);
     canvas.width=width;canvas.height=height;
     canvas.kiteScale={px:w/Math.max(1,innerWidth),py:h/Math.max(1,innerHeight)};
     canvas.style.cssText='position:absolute;left:'+left*100/w+'%;top:'+top*100/h+
       '%;width:'+width*100/w+'%;height:'+height*100/h+'%';
     pane.projection=[w/1600,0,0,h/900,-left,-top];
   }
 }
 const compass=panCompass();
 const tape=panes.find(p=>!p.side);
 let compassTime=0,tapeDirty=true;
 // Keep the original three cropped surfaces. The top strip never remeasures
 // unit geometry or clears the side scales while the heading settles.
 function paintTape(now,motion){
  if(!compass.moving&&!tapeDirty)return;
  if(compass.moving)compass.advance(compassTime?now-compassTime:16,motion);
  compassTime=compass.moving?now:0;
  tapeDirty=false;
  if(innerWidth<970||innerHeight<=600)return;
  const {ctx,canvas,projection}=tape;
  g=ctx;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,canvas.width,canvas.height);
  g.setTransform(...projection);g.translate(0,74*900/innerHeight-9);
  north(compass.heading);
 }
 const orbit=makeOrbit(root);
 const read=(k,d)=>{try{return localStorage.getItem('ama.optics.'+k)??d}catch{return d}};
 const save=(k,v)=>{try{localStorage.setItem('ama.optics.'+k,v)}catch{}};
 const rm=matchMedia('(prefers-reduced-motion: reduce)');
 const settings=document.createElement('div');
 settings.id='glassSettings';
 settings.innerHTML='<label>球面の曲率<input id="glassCurve" type="range" min="0" max="135" value="100" step="5"></label><label>選択環の常時回転<input id="glassSpin" type="checkbox" checked></label><label>敵の照準環<input id="glassRing" type="checkbox" checked></label>';
 $('#renderSettings').append(settings);
 const curve=$('#glassCurve'),spins=$('#glassSpin'),rings=$('#glassRing');
 curve.value=read('curve','100');spins.checked=read('spin','on')==='on';rings.checked=read('rings','on')==='on';
 bend=+curve.value/100;
 let active='',actor='',color='',started=-3000,ticket=0,wait=0,dpr=1,u=1,sz=0,radius=38;
 let dirty=true,low=false,paused=false,ringPending=false;
 const sway=glassMotion();
 let lastFrame=0,panPointer=null,lastEdges,lastAim;
 let level=intensity();
 const strength=()=>rm.matches ? 0 : Math.min(1.15,level/.7)*bend;
 // The command deck owns pointer capture. Follow only an actual map drag,
 // including large battles that translate the cached SVG between redraws.
 on(svg,'pointermove',event=>{
   const drag=getDrag();
   if(!drag||event.pointerId!==drag.id||concealed)return;
   if(panPointer!==drag.id){
     compass.start(drag.clientX,drag.clientY);
     panPointer=drag.id;
   }
   compass.drag(event.clientX,event.clientY);
   if(!strength()){if(compass.moving)queue();return}
   sway.pan((event.clientX-drag.clientX)/innerWidth,(event.clientY-drag.clientY)/innerHeight);
   queue();
 });
 function release(event){
   if(panPointer===null||event.pointerId!=null&&event.pointerId!==panPointer)return;
   panPointer=null;sway.pan(0,0);queue();
 }
 for(const type of ['pointerup','pointercancel','lostpointercapture'])on(svg,type,release);
 on(window,'blur',release);
 const targets=new Map();
 function target(id){
  if(!id)return null;
  let node=targets.get(id);
  if(node?.isConnected)return node;
  node=svg.querySelector('#unitLayer .unit[data-instance-id="'+CSS.escape(id)+'"]');
  if(targets.size>=4)targets.clear();
  if(node)targets.set(id,node);
  return node;
 }
 const hidden=n=>!n||!n.isConnected||!n.getClientRects().length||n.style.display==='none'||n.style.opacity==='0'||n.classList.contains('ml-locked');
 const tone=node=>node.chartUnit?.observationLevel!=='identified'?'#b7bdcf':node.classList.contains('ally')?blue:node.classList.contains('enemy')?amber:node.classList.contains('neutral')?yellow:'#b7bdcf';
 function queue(){clearTimeout(wait);if(!ticket)ticket=requestAnimationFrame(draw)}
 function resize(){
  low=qualityTier()==='low';
  dpr=Math.min(devicePixelRatio,low?1:1.75);
  u=clip(Math.min(innerWidth/1600,innerHeight/900),.64,1.45);
  sizePanes();lastEdges=lastAim=null;tapeDirty=true;
  sz=Math.ceil(862*u);
  dial.width=dial.height=Math.ceil(sz*dpr);
  dial.style.width=dial.style.height=sz+'px';
  dial.kiteScale={px:dial.width/sz,py:dial.height/sz};
  dirty=true;queue()
 }
 function aim(id,from=''){
  if(active!==(id||''))started=performance.now();
  active=id||'';actor=from;dirty=true;queue()
 }
 function faces(){
  const node=target(active);
  if(hidden(node))return null;
  const pt=node.getScreenCTM();if(!pt)return null;

  const {x,y}=chartOutput(svg,pt.e,pt.f);
  const icon=node.querySelector('.unit-icon')?.getBoundingClientRect();
  if(icon?.width)radius=clip(Math.max(icon.width*.615,icon.height*.64)+6,33,108);
  else radius=34;
  if(x<0||x>innerWidth||y<0||y>innerHeight)return null;
  color=tone(node);return {x,y,node}
 }
 function frame(pt,lean,lift){
  const gazeX=pt?clip(pt.x/innerWidth*2-1,-1,1):0;
  const gazeY=pt?clip(pt.y/innerHeight*2-1,-1,1):0;
  const dx=clip(gazeX*7.8*bend-21*lean,-24,24);
  const dy=clip(gazeY*9*bend-22*lift,-32,32);
  for(const {ctx,projection,side,canvas} of panes){
    if(!side)continue;
    g=ctx;
    g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,canvas.width,canvas.height);
    g.setTransform(...projection);
    edgeScale(side,dx,dy,lean);
    if(pt){
      const hh=clip(900*pt.y/innerHeight-450,-262,262);
      const x=800+side*(769-hh*hh*.00045*bend*(1+side*lean*.24))+dx;
      const y=450+hh+dy;
      if(bend>0){
        dot(x,y,2.1,color,.95);
        ln(x,y,x-side*13,y,color,1.2,.74);
      }
    }
  }
 }
 function draw(now){
  ticket=0;
  if(document.hidden||root.matches('.gaze-only,.cd-clean')){
    sway.reset();panPointer=null;lastFrame=0;compassTime=0;paused=true;dial.hidden=true;orbit.hide();return
  }
  const motion=!rm.matches&&level>0;
  paintTape(now,motion);
  const gain=strength();
  if(!gain&&sway.moving){sway.reset();dirty=true}
  if(sway.moving){
   sway.advance(lastFrame ? now-lastFrame : 16);
   dirty=true;
  }
  lastFrame=sway.moving ? now : 0;
  if(sway.moving||compass.moving){if(low)wait=setTimeout(queue,18);else queue()}
  if(!dirty&&!paused&&!ringPending)return;
  ringPending=false;
  const pt=faces();
  const lean=sway.x*gain,lift=sway.y*gain;
  if(dirty||paused){
   // Layer refreshes and unrelated marker changes may leave both side
   // scales exactly where they were. Their canvas pixels remain valid.
   if(paused||!lastEdges||lastEdges.x!==pt?.x||lastEdges.y!==pt?.y||lastEdges.color!==color||
      lastEdges.lean!==lean||lastEdges.lift!==lift||lastEdges.bend!==bend){
    frame(pt,lean,lift);
    lastEdges={x:pt?.x,y:pt?.y,color,lean,lift,bend};
   }
   dirty=false;paused=false;
  }
  if(!pt){if(!dial.hidden)dial.hidden=true;orbit.hide();return}
  const unit=pt.node.chartUnit;
  const known=unit?.observationLevel==='identified';
  const friend=known&&unit.observationOwn;
  const hostile=known&&!friend&&(unit.side==='enemy'||unit.side==='ally');
  const aimVisible=hostile&&rings.checked;
  orbit.paint(pt,radius,friend?'friend':hostile?'enemy':'contact',color,motion&&spins.checked,motion);
  if(dial.hidden===aimVisible)dial.hidden=!aimVisible;
  if(!aimVisible)return;
  const t=motion?clip((now-started)/265,0,1):1;
  const spread=(1-t)**3;

  dial.style.transform='translate3d('+(pt.x-sz/2)+'px,'+(pt.y-sz/2)+'px,0)';
  // Reposition a settled sight without repainting its large bitmap when
  // only the vertical position changes. The independently rotating ring
  // was already updated above. Never skip the entrance animation.
  const tilt=clip((pt.x/innerWidth-.5)*2,-1,1)*bend;
  if(!spread&&lastAim&&lastAim.tilt===tilt&&lastAim.lean===lean&&lastAim.lift===lift&&
    lastAim.actor===actor&&lastAim.radius===radius&&lastAim.color===color)return;
  lastAim=spread?null:{tilt,lean,lift,actor,radius,color};
  g=dial.getContext('2d');
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,dial.width,dial.height);
  g.setTransform(dpr,0,0,dpr,dial.width*.5,dial.height*.5);
  g.save();
  const mag=u*(.94+.20*spread);
  g.transform(mag*(1-.12*tilt*tilt),mag*.024*lift,-mag*(.064*tilt+.027*lean),mag*(1-.045*lift*lift),0,0);
  g.globalAlpha=actor ? .90 : .80+.08*spread;
  instrument(-3+tilt*8+lean*6.8);
  g.restore();
  marks(0,0,radius*1.69+24*spread,radius*1.31+16*spread,8+3*spread,color,.92,1.7);
  ringPending=t<1;
  if(ringPending&&!sway.moving&&!compass.moving){if(low)wait=setTimeout(queue,22);else queue()}
 }
 on(document,'ama-lock',e=>aim(e.detail.id));
 on(document,'glass-aim',e=>{
  const {id,actor:source}=e.detail;
  if(!id||!source){
   if(actor)unitCards.select(!hidden(target(source))?source:'');
   actor='';dirtyView();return
  }
  if(hidden(target(id))||hidden(target(source))){actor='';dirtyView();return}
  // Keep the original commanding actor for subsequent right-click orders.
  unitCards.select(id);aim(id,source)
 });
 on(curve,'input',()=>{save('curve',curve.value);bend=+curve.value/100;tapeDirty=dirty=true;queue()});
 on(spins,'change',()=>{save('spin',spins.checked?'on':'off');aim(active,actor)});
 const dirtyView=()=>{dirty=true;queue()};
 on(rings,'change',()=>{save('rings',rings.checked?'on':'off');dirtyView()});
 on($('#effectStrength'),'input',e=>{level=+e.target.value/100;dirtyView()});
 on(rm,'change',dirtyView);
 on(window,'storage',event=>{
   if(event.key===null||event.key==='ama.intensity'){level=intensity();dirtyView()}
   if(event.key===null||event.key==='ama.quality')resize()
 });
 on(window,'pageshow',event=>{if(event.persisted){level=intensity();resize()}});
 on(window,'resize',resize);on(document,'visibilitychange',dirtyView);
 // Folding a command pane only clips the left scale in CSS. Repainting
 // the full horizon (and remeasuring the target) is unnecessary there.
 let concealed=root.matches('.gaze-only,.cd-clean');
 const viewWatch=new MutationObserver(records=>{
  const next=root.matches('.gaze-only,.cd-clean');
  // An unselected horizon is screen-fixed. The pan spring already queues
  // its own frames, so scrolling alone need not repaint a full-size canvas.
  if(next!==concealed||(active&&records.some(change=>change.target!==root)))dirtyView();
  concealed=next;
 });
 for(const [el,attrs] of [[viewport,['transform']],[root,['class']],[svg,['class','style']],[svg.parentElement,['style']]])viewWatch.observe(el,{attributes:true,attributeFilter:attrs});
 // Layer opacity edits touch a large number of independent symbols.
 // Only mutations affecting the target or its ancestors can move its HUD.
 const unitWatch=new MutationObserver(records=>{
  if(!active)return;
  const node=targets.get(active);
  if(!node?.isConnected||records.some(({target:n})=>node.contains(n)||n.contains(node)))dirtyView();
 });
 unitWatch.observe($('#unitLayer'),{childList:true,subtree:true,attributes:true,attributeFilter:['style','class','transform']});
 on(svg,'layerspainted',()=>{if(active)dirtyView()});
 on(svg,'chartprojection',dirtyView);
 on(deck?.actor,'change',()=>{
  if(actor)unitCards.select(!hidden(target(deck.actor.value))?deck.actor.value:'');
  actor='';dirtyView()
 });
 on(document,'keydown',e=>{
  if(e.key!=='Escape'||!active||!root.matches('.cd-fold:not(.cd-clean,.gaze-only)')||document.querySelector('dialog[open],.cd-menu:not([hidden]),.ml-panel:not([hidden]),details.cd-more[open],.cd-options[open]'))return;
  selectUnit('');
 },{capture:true});
 document.fonts?.load('17px "AMA Signal"','0123456789°NW').then(()=>{
   if(!stop.signal.aborted){tapeDirty=true;queue()}
 }).catch(()=>{}); // The system dial font remains a valid fallback.
 const unlisten=store.subscribe(()=>{actor='';targets.clear();dirtyView()});
 resize();
 return ()=>{stop.abort();viewWatch.disconnect();unitWatch.disconnect();unlisten?.();cancelAnimationFrame(ticket);clearTimeout(wait);orbit.destroy();for(let h of [lens,rim,dial,settings])h?.remove()}
}
