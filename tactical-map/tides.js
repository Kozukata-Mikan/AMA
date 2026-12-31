import {qualityTier,intensity} from './visual-settings.js?v=5930r49';
import {sampleTerrain} from './terrain-data.js';
import {unprojectDisplayPoint} from './relief-display.js';
// Two budgeted canvases, outside of the full map displacement filter. Project from the current observer, through
// the real camera and the curved-glass lens, only when the projection changes.
const TAU=2*Math.PI, {sin,cos,exp,min,max,sqrt,hypot}=Math;
const clamp=x=>min(1,max(0,x)),ease=x=>(x=clamp(x),x*x*(3-2*x)),f=x=>x-Math.floor(x);
const fade=(t,d,r=.36)=>clamp(t/r)*clamp((d-t)/r);
const L='#95e3ff',C='#e3fbff',G='#ffdf9f';
const now=()=>performance.now()/1000;
function sprite(color,soft=1){
 const pic=document.createElement('canvas');pic.width=pic.height=96;
 const g=pic.getContext('2d'),a=g.createRadialGradient(48,48,0,48,48,48);
 a.addColorStop(0,color);a.addColorStop(.17*soft,color+'b0');a.addColorStop(.53*soft,color+'40');a.addColorStop(1,color+'00');
 g.fillStyle=a;g.fillRect(0,0,96,96);return pic;
}

const arclength=p=>{let n=0;for(let i=0;i<p.length;i++){if(i)n+=hypot(p[i].x-p[i-1].x,p[i].y-p[i-1].y);p[i].s=n}return p};
function at(p,t){
 const d=clamp(t)*p.at(-1).s;
 let i=1,hi=p.length-1;while(i<hi){const mid=(i+hi)>>1;if(p[mid].s<d)i=mid+1;else hi=mid}
 const a=p[i-1],b=p[i],q=(d-a.s)/(b.s-a.s||1);
 return {x:a.x+(b.x-a.x)*q,y:a.y+(b.y-a.y)*q,a:Math.atan2(b.y-a.y,b.x-a.x)};
}
// A fixed budget even for the 14401-cell chart. At close zoom, sample a
// stable world-space lattice around the aperture instead of the entire world.
export function seaSamples(terrain,center,rx,ry,limit,visit){
 const {width,height}=terrain;
 let seed=167;const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 if(width<=2*rx&&height<=2*ry){
   for(let i=0;i<limit;i++)visit((random()-.5)*width,(random()-.5)*height,i);
   return;
 }
 const left=max(-width*.5,center.x-rx),right=min(width*.5,center.x+rx);
 const top=max(-height*.5,center.y-ry),bottom=min(height*.5,center.y+ry);
 if(!(right>left&&bottom>top))return;
 const step=2**(Math.ceil(2*Math.log2(max(
   sqrt(min(2*rx,width)*min(2*ry,height)/limit),2*(rx+ry)/limit,.001)))/2);
 const gridX=Math.floor(left/step),gridY=Math.floor(top/step);
 let n=0;
 for(let row=gridY;row*step<bottom;row++)for(let col=gridX;col*step<right;col++){
    if(++n>limit*2)return;
    seed=(Math.imul(col,73856093)^Math.imul(row,19349663))>>>0;
    const i=seed;
    const x=(col+random())*step,y=(row+random())*step;
    if(x>=left&&x<=right&&y>=top&&y<=bottom)visit(x,y,i);
 }
}
// Hand off only counters with a live effect. On a static chart this set
// stays empty even when thousands of units are present.
export function effectTargets(ack,flashes,shadowIds,wakes,cutoff){
 const ids=new Set(shadowIds);
 for(const a of ack)ids.add(a.owner);
 for(const flash of flashes)ids.add(flash.id);
 for(const [id,record] of wakes){
   if(record.time<=cutoff)wakes.delete(id);
   else ids.add(id);
 }
 return ids;
}

export function mountTides({svg,viewport,plane,store,project,unitHeight,scene,markers,shadowIds,wakes,forecast,output}){
 const field=document.getElementById('chartField'),terrainLayer=document.getElementById('terrainLayer');
 const mode=document.getElementById('chartMotion'),strength=document.getElementById('effectStrength');
 const reduce=matchMedia('(prefers-reduced-motion:reduce)');
 const canvas=document.createElement('canvas'),seaCanvas=document.createElement('canvas');
 const seaCtx=seaCanvas.getContext('2d'),inkCtx=canvas.getContext('2d');
 if(!field||!terrainLayer||!mode||!seaCtx||!inkCtx)return ()=>{};
 let g=inkCtx;
 canvas.id='sea-veil';seaCanvas.id='sea-shimmer';
 for(const node of [canvas,seaCanvas]){node.hidden=true;node.setAttribute('aria-hidden','true')}
 field.after(seaCanvas,canvas);
 const aqua=sprite('#62dfff'),pearl=sprite('#dcf7ff'),haze=sprite('#071726'),sand=sprite('#ffb971');
 let dirty=true,dirtyUnits=true,aff,r,w,h,s,k,low,q,last=0,amp=1,level=0;
 let terrainOpacity=1,coastHidden=false,units=[],sea=[],edge=[],clouds=[],ack=[],flashes=[],activeWakes=[];
 const unitMap=new Map(),M=(x,y)=>{const p=output(svg,x*aff.a+y*aff.c+aff.e,x*aff.b+y*aff.d+aff.f);p.x-=r.left;p.y-=r.top;return p};
 const P=(x,y,z=0)=>{const p=project(x,y,z);return M(p.x,p.y)};
 const on=(p,m=26)=>p.x>-m&&p.x<w+m&&p.y>-m&&p.y<h+m;
 const events=new AbortController(),listen=(target,event,handler)=>target.addEventListener(event,handler,{signal:events.signal});
 const invalidate=()=>{dirty=true};
 const watch=new MutationObserver(invalidate);
 watch.observe(viewport,{attributes:true,attributeFilter:['transform']});
 watch.observe(plane,{attributes:true,attributeFilter:['style','class']});
 watch.observe(terrainLayer,{childList:true});
 const resize=new ResizeObserver(invalidate);
 resize.observe(field);
 listen(svg,'chartprojection',invalidate);
 listen(svg,'chartunitsupdated',()=>dirtyUnits=true);
 listen(svg,'layerspainted',()=>{
   dirtyUnits=true;
   const hidden=!!terrainLayer.querySelector('.chart-coast.ml-off');
   if(coastHidden!==hidden){coastHidden=hidden;invalidate()}
   const opacity=terrainLayer.style.opacity;
   terrainOpacity=opacity===''?1:+opacity;
 });
 function refresh(){
  r=field.getBoundingClientRect();w=r.width;h=r.height;aff=viewport.getScreenCTM();
  if(!aff||w<2||h<2||!Number.isFinite(aff.a)||aff.a<=0)return;
  q=qualityTier();low=q==='low';s=min(1.6,max(.6,min(w/1480,h/840)));
  const dpr=min(devicePixelRatio,1.5,sqrt((low?1100000:q==='high'?3600000:2150000)/(w*h)));
  if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){
   canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
  }
  g.setTransform(dpr,0,0,dpr,0,0);
  k=aff.a;
  const terrain=scene().terrain;
  edge=[];sea=[];clouds=[];
  // Follow coasts as generated by the chart mesher, including islands.
  const shore=terrainLayer.querySelector('.chart-coast');
  const raw=shore&&!shore.classList.contains('ml-off')?shore.getAttribute('d')||'':'';
  const joints=new Map();
  const joint=(pt,x,y,nx,ny)=>{
   const key=x+'/'+y;
   if(!joints.has(key))joints.set(key,{...pt,nx:0,ny:0});
   const j=joints.get(key);j.nx+=nx;j.ny+=ny;return j;
  };
  const re=/M([\d.-]+),([\d.-]+)L([\d.-]+),([\d.-]+)/g;
  const limit=low?260:q==='high'?980:620;
  // Resample long SVG coastlines uniformly without allocating a split list.
  const stride=Math.floor(raw.length/limit);
  let e;
  while(edge.length<limit&&(e=re.exec(raw))){
   if(stride>48)re.lastIndex=max(re.lastIndex,e.index+stride-15);
   const x=+e[1],y=+e[2],u=+e[3],v=+e[4],dx=u-x,dy=v-y,l=hypot(dx,dy);
   if(l<.01)continue;
   const a=M(x,y);if(!on(a,80))continue;
   const b=M(u,v);
   const z=unprojectDisplayPoint({x:(x+u)*.5-dy/l,y:(y+v)*.5+dx/l});
   const sign=sampleTerrain(terrain,z.x,z.y).height<=0?1:-1;
   const phase=.058*(x+u)+.031*(y+v)+sin(.05*(u+v));
   const nx=-dy*sign/l,ny=dx*sign/l;
   edge.push({a:joint(a,x,y,nx,ny),b:joint(b,u,v,nx,ny),phase});
  }
  for(const a of joints.values()){
   const d=hypot(a.nx,a.ny)||1;a.nx/=d;a.ny/=d;
  }
  const inverse=aff.inverse(),unmap=(x,y)=>unprojectDisplayPoint({
    x:x*inverse.a+y*inverse.c+inverse.e,y:x*inverse.b+y*inverse.d+inverse.f});
  const center=unmap(r.left+w/2,r.top+h/2);
  const a=unmap(r.left-80,r.top-80),b=unmap(r.right+80,r.top-80);
  const rx=max(Math.abs(a.x-center.x),Math.abs(b.x-center.x));
  const ry=max(Math.abs(a.y-center.y),Math.abs(b.y-center.y));
  seaSamples(terrain,center,rx,ry,low?1050:2300,(x,y,i)=>{
   const z=sampleTerrain(terrain,x,y);
   if(z.height>=-1&&!(z.height>2&&i%8===1))return;
   const pt=P(x,y,z.surface);
   if(!on(pt,70))return;
   if(z.height< -1){
    const a=1.1*sin(.047*x)+1.3*cos(.032*y)+.07*x+.04*y;
    sea.push({...pt,xm:x,ym:y,a,i,phase:sin(13*x+33*y)*47});
   }else clouds.push({...pt,i});
  });
  dirty=false;dirtyUnits=true;
  for(const a of ack)a.path=null;
 }
 const stroke=(color,width,alpha=1)=>{g.globalAlpha=clamp(alpha);g.lineWidth=width;g.strokeStyle=color;g.stroke()};
 function glow(pic,x,y,size,a,sy=size){if(a<.006)return;g.globalAlpha=clamp(a);g.drawImage(pic,x-size,y-sy,2*size,2*sy)}
 function wave(x,y,rx,ry,c,a,l=1,from=0,to=TAU){if(rx<=0||ry<=0||a<=0)return;g.beginPath();g.ellipse(x,y,rx,ry,0,from,to);stroke(c,l,a)}
 function tick(x,y,u,v,c,a=1,l=1){g.beginPath();g.moveTo(x,y);g.lineTo(u,v);stroke(c,l,a)}
 function env(t){
   const bins=new Map();
   function tick(x,y,u,v,c,a=1,l=1){
    if(a<.021)return;
    const bin=Math.floor(clamp(a)*18);
    const id=c+bin;
    let out=bins.get(id);
    if(!out){out={a:(bin+.5)/18,l,c,path:new Path2D()};bins.set(id,out)}
    out.path.moveTo(x,y);out.path.lineTo(u,v);
   }
   const sceneNow=scene(),weather=forecast.enabled()?sceneNow.environment.weather:'clear';
   const dim=/fog|cloud|rain|snow|storm/.test(weather), rough=/storm|typhoon/.test(weather);
   const period=field.parentElement.dataset.period;
   const evening=period==='dusk'||period==='dawn',night=period==='night';
   const glare=(dim?.36:1.28)*amp, surf=rough?1.28:1;
   const c=evening?'#ffdcad':night?'#8ccded':'#abe6fe';
   const swell=sin(t*.88);
   // Groups of slivers follow the local sun path rather than screen coordinates.
   for(const p of sea){
    const band=sin(p.a+t*.37)+.6*cos(p.ym*.071-t*.51);
    const shine=clamp(.64+.4*band),flicker=.54+.46*sin(p.phase+t*1.95+band);
    const side=(period==='dawn'?1:-1)*(p.xm-p.ym)*.008;
    const strength=evening?(.33+1.1*exp(-((side-.76)**2)*5)):night?.63:1;
    const energy=glare*strength*(.14+.86*shine**3)*flicker;
    const d=min(2,k*.34),x=p.x+sin(p.phase+t*.68)*d*1.9,y=p.y+cos(p.a+1.42*t)*d*.88;
    if(energy<.015)continue;
    if(p.i%2===0)glow(evening?sand:aqua,x,y,22*d,.069*energy,4*d);
    const length=(3+9*shine)*d;
    tick(x-length*.5,y,x+length*.5,y-.35,c,.31*energy,1.13);
    if(!low&&energy>.12){
     tick(x+4*d,y+3*d,x+(8+3*flicker)*d,y+2.65*d,c,.21*energy);
     tick(x-6*d,y+6*d,x-2*d,y+5.65*d,c,.16*energy);
    }
   }
   for(const p of edge){
    const wob=sin(p.phase+t*.97*surf);
    const crest=.5+.5*wob,brightness=amp*(.07+crest**2*.36);
    const {x,y}=p.a;
    tick(x,y,p.b.x,p.b.y,'#a9e1e9',brightness,1.25);
    if(crest>.41)glow(aqua,x,y,s*(6+7*crest),brightness*.10,s*8);
    for(let j=0;j<(low?1:2);j++){
     const pos=f(t*.213*surf+p.phase*.053+j*.5),n=1-pos;
     const pad=2+k*(.7+4.8*n)*surf;
     const alpha=sin(Math.PI*pos)*(.13+.33*crest)*amp;
     const dx=pad*p.a.nx,dy=pad*p.a.ny;
     tick(x+dx,y+dy,p.b.x+pad*p.b.nx,p.b.y+pad*p.b.ny,'#b3dfef',alpha*.77,1.06);
    }
   }
   for(const item of bins.values()){
     g.globalAlpha=min(1,item.a);g.strokeStyle=item.c;g.lineWidth=item.l;g.stroke(item.path);
   }
   for(const p of clouds){
    const shift=t*.22+p.i*.78;
    glow(haze,p.x+sin(shift)*52,p.y+cos(shift)*12,105*s,(.08+.052*cos(shift))*(dim?1.52:.76)*amp,44*s);
   }
 }
 function gather(){
   const z=scene();
   units=[];unitMap.clear();
   const focus=viewport.querySelector('.attack-plan-overlay');
   const primary=focus?.chartPrimary;
   if(primary&&focus.style.opacity!=='0'){
     const key=JSON.stringify([primary.actorId,primary.to.x,primary.to.y,primary.to.z]);
     if(lastAttack!==key||(!hadFocus&&now()-lastAttackT>8)){
       lastAttack=key;lastAttackT=now();
       ack=ack.filter(a=>!a.hostile);
       ack.push({owner:primary.actorId,t:lastAttackT,hostile:true});
     }
   }
   hadFocus=!!primary;
   for(const id of effectTargets(ack,flashes,shadowIds,wakes,performance.now()-4800)){
    const marker=markers.get(id),u=marker?.chartUnit;
    if(!u||u.instanceId!==id||u.observationLevel!=='identified'||u.aviationStored)continue;
    const kind=u.branch==='navy'?u.snapshot?.naval?.kind:u.branch;
    if(marker.classList.contains('ml-off')||marker.style.display==='none'||marker.classList.contains('ml-hidden'))continue;
    const pt=P(u.x,u.y,marker.chartHeight||0);
    const itm={...pt,u,kind,id};
    unitMap.set(id,itm);
    if(shadowIds.has(id)&&units.length<(low?50:132)&&on(pt,80))units.push(P(u.x,u.y,0));
   }
   activeWakes=[];
   for(const [id,record] of wakes){
    if(activeWakes.length>=(low?18:q==='high'?84:44))break;
    const u=unitMap.get(id);if(!u?.u.observationOwn||!on(u,240))continue;
    const pts=(record.route?.length>=2?record.route:[record.old,u.u]).map(p=>P(p.x,p.y,unitHeight({...u.u,x:p.x,y:p.y},z.terrain)));
    activeWakes.push({path:arclength(pts),kind:u.kind,t0:record.time/1000});
   }
   const movement=new Map();
   if(ack.some(x=>!x.hostile))for(const node of viewport.querySelectorAll('#movementFeatureLayer polyline[data-owner]')){
     const owner=node.dataset.owner;
     if(activeIds.has(owner))movement.set(owner,node);
   }
   ack=ack.filter(a=>{
      if(!unitMap.get(a.owner)?.u.observationOwn)return false;
      if(a.hostile){
        if(!primary||primary.actorId!==a.owner||focus.style.opacity==='0')return false;
        a.opacity=Number(focus.style.opacity||1);
        a.path=arclength(Array.from({length:17},(_,i)=>{
          const t=primary.start+(primary.end-primary.start)*i/16;
          return M(primary.x(t),primary.y(t));
        }));
      }else{
        const line=movement.get(a.owner);
        if(!line||line.classList.contains('ml-off')||line.style.opacity==='0'||line.points.length<2)return false;
        a.opacity=Number(line.style.opacity||1);
        const count=min(96,line.points.length);
        a.path=arclength(Array.from({length:count},(_,i)=>{
          const p=line.points.getItem(Math.round((line.points.length-1)*i/(count-1)));
          return M(p.x,p.y);
        }));
      }
      return true;
   });
   dirtyUnits=false;
 }
 // Unit emphasis and targeting belong exclusively to the native glass map.
 // Only the airship's projected shadow is part of this environment layer.
 function shadows(){
   for(const foot of units)glow(haze,foot.x,foot.y,21*s,.38*amp,7*s);
 }
 function tail(p,upto,alpha,kind){
   const len=p.at(-1).s;if(len<1||upto<=0||alpha<=.01)return;
   const air=kind==='air',track=kind==='army'||kind==='land',sub=kind==='submarine'||kind==='underwater';
   const n=min(low?15:34,Math.ceil(len/5)),dist=min(upto,(air?185:track?210:143)*s/len),tint=air?'#b8e9ff':track?'#dfbf8b':sub?'#bea3fc':'#81dcfd';
   const ends=air||sub?[0]:[-1,1];
   for(const sign of ends){
    let prev;
    for(let i=0;i<=n;i++){
     const q=i/n,pt=at(p,upto-q*dist);
     const offset=sign*s*(track?3.1:1.5+q*5*dist*len/115);
     const x=pt.x-offset*sin(pt.a),y=pt.y+offset*cos(pt.a);
     if(prev&&!(track&&i%4===0||sub&&i%2===0)){
      tick(prev.x,prev.y,x,y,tint,alpha*(1-q)*.78,(1.4-q*.48)*s);
      if(!low&&i%3===0)glow(track?sand:aqua,x,y,(4+q*6)*s,alpha*(1-q)*(air?.25:.13),3*s)
     }
     prev={x,y}
    }
   }
 }
 function pulse(path,start,t,color,duration,opacity){
   const phase=(t-start)/duration;
   if(phase<0||phase>1.65||!path?.length||path.length<2)return;
   const q=1-(1-clamp(phase))**1.45,end=path.at(-1),pt=at(path,q),a=opacity*fade(phase,1.15,.15);
   if(a>0){
    for(let i=1;i<18;i++){
     const x=at(path,q-i/68),y=at(path,q-(i-1)/68);
     tick(x.x,x.y,y.x,y.y,C,a*(1-i/18),2*s)
    }
    glow(color===G?sand:aqua,pt.x,pt.y,17*s,a*.9);
    glow(pearl,pt.x,pt.y,3.6*s,a)
   }
   if(color!==G&&phase>.82){
    const r=1-ease((phase-.82)/.68);
    wave(end.x,end.y,(5+19*r)*s,(3+12*r)*s,color,opacity*fade(phase-.82,.83,.2),1.35*s)
   }
 }
 function wakeBurst(p,t,water=true,hit=true){
   if(t<=0||t>4)return;
   const x=p.x,y=p.y;
   if(hit){
     glow(sand,x,y,57*s,(1-clamp(t/.48))**2);
     glow(pearl,x,y,18*s,1-clamp(t/.22));
     glow(sand,x,y,102*s,clamp(1-t/.45),1.2*s);
   }
   for(let i=0;i<(low?9:25);i++){
    const n=t*(1.05+f(i*.397)*1.4),side=sin(i*7.41);
    if(n>1)continue;
    const dx=side*n*s*(water?18:23),dy=-n*(1-n)*(water?107:46)*s*(.4+f(i*.7));
    const a=(1-n)*.7;
    tick(x+dx*.8,y+dy*.86,x+dx,y+dy,water?C:G,a,1.2*s);
    glow(water?pearl:sand,x+dx,y+dy,3*s,a*.55);
   }
   for(let i=0;i<3;i++){
    const p=(t-i*.23)/(2.4+i*.3);
    if(p<0||p>1)continue;
    const r=(9+56*sqrt(p))*s;
    wave(x,y,r,r*.35,water?L:G,(1-p)**2*.66,1.3*s);
   }
   for(let j=0;j<6;j++){
    const n=(t-j*.09)/2.6;if(n<=0||n>1)continue;
    glow(hit?haze:pearl,x+n*s*32+7*sin(j),y-s*n*(35+j*6),s*(8+28*n),fade(n,1,.22)*(hit?.21:.12)*(1-.45*n))
   }
 }
 let side=null,plans=new Map(),lastAttack='',lastAttackT=-1,hadFocus=false;
 function updatePlans(){
   const z=scene(),next=new Map();
   if(side!==z.controls.observationSide){
     canvas.hidden=seaCanvas.hidden=true;dirty=true;
     side=z.controls.observationSide;plans.clear();ack=[];flashes=[];lastAttack='';wakes.clear();
   }
   if(level)planLimit:for(const plan of z.movementPlans??[])for(const d of plan.destinations){
     if(next.size>=96)break planLimit;
     const previous=plans.get(d.instanceId),coords=d.route;
     const key=[d.fromX,d.fromY,d.x,d.y,coords?.length,coords?.[1]?.x,coords?.[1]?.y].join('/');
     next.set(d.instanceId,key);
     if(previous!==key&&ack.length<24)ack.push({key,t:now(),owner:d.instanceId});
   }
   plans=next;ack=ack.filter(a=>a.hostile||next.get(a.owner)===a.key);
   dirtyUnits=true;
 }
 const offHits=store.subscribeChartHits(hits=>{
   if(!level||document.hidden)return;
   const t=now();
   for(const id of hits){
     if(flashes.length>=18)break;
     flashes.push({id,t});
   }
   dirtyUnits=true;
 });
 function orders(t){
   for(const w of activeWakes)if(t-w.t0>=0&&t-w.t0<4.8)tail(w.path,1,1-ease((t-w.t0)/4.8),w.kind);
   if(ack.length)ack=ack.filter(a=>{
     if(t-a.t>1.91)return false;
     pulse(a.path,a.t,t,a.hostile?G:L,a.hostile?1.05:1.12,a.opacity);
     return true;
   });
   if(flashes.length)flashes=flashes.filter(a=>{
    const unit=unitMap.get(a.id);if(!unit||t-a.t>4)return false;
    wakeBurst(unit,t-a.t,unit.kind==='surface');return true;
   });
 }
 let seaAt=-1,hadInk=false,battle,frame=0,lastFrame=0,slow=0;
 const offScene=store.subscribe(updatePlans);
 const pause=()=>{cancelAnimationFrame(frame);frame=0;canvas.hidden=seaCanvas.hidden=true;dirty=true;lastFrame=0};
 // A film or satellite view can cover the chart for minutes. Sleep
 // until its actual visibility changes, without polling or sampling at 60 Hz.
 const covered=()=>battle?.open||document.body.classList.contains('gaze-only');
 const visible=()=>{
   if(!level||document.hidden||covered()){if(frame)pause();return}
   if(!frame)frame=requestAnimationFrame(draw);
 };
 const coverWatch=new MutationObserver(visible);
 coverWatch.observe(document.body,{attributes:true,attributeFilter:['class']});
 function observeFilm(){
   if(battle?.isConnected)return;
   battle=document.querySelector('dialog.battle-replay');
   if(battle)coverWatch.observe(battle,{attributes:true,attributeFilter:['open']});
 }
 function configure(){
   pause();level=reduce.matches||!+strength.value?0:Number(mode.value);
   document.body.classList.toggle('tides-on',!!level);
   amp=clamp(intensity()*1.22)*(level===1?1:1.82);
   if(!level){ack=[];flashes=[];activeWakes=[];wakes.clear();plans.clear();unitMap.clear();units=[];sea=[];clouds=[];edge=[]}
   observeFilm();visible();
 }
 function draw(ms){
   frame=requestAnimationFrame(draw);
   if(lastFrame&&ms-lastFrame<155)slow=slow*.92+(ms-lastFrame)*.08;
   lastFrame=ms;
   const t=ms/1000;
   const fresh=ack.length||flashes.length||activeWakes.length;
   if(t-last<(fresh?(low?.031:.015):low?.078:slow>28?.064:.040))return;
   last=t;
   observeFilm();
   if(covered()){pause();return}
   if(svg.classList.contains('camera-moving')||
      plane.classList.contains('in-flight')||plane.style.transform){
     if(!canvas.hidden||!seaCanvas.hidden)seaCanvas.hidden=canvas.hidden=true;
     dirty=true;return;
   }
   const quality=document.documentElement.dataset.stationQuality;
   if(dirty||(quality&&q!==quality)){refresh();seaAt=-1}
   if(dirty)return;
   if(dirtyUnits)gather();
   if(activeWakes.length&&activeWakes.some(w=>t-w.t0>=4.8))
     activeWakes=activeWakes.filter(w=>t-w.t0<4.8);
   const hasInk=!!(activeWakes.length||ack.length||flashes.length);
   if(hadInk||hasInk)g.clearRect(0,0,w,h);
   if(canvas.hidden===hasInk)canvas.hidden=!hasInk;
   hadInk=hasInk;
   if(t-seaAt>(low?.078:slow>28?.064:.040)){
    const dpr=min(devicePixelRatio,1.12,sqrt((low?900000:1550000)/(w*h)));
    if(seaCanvas.width!==Math.round(w*dpr)||seaCanvas.height!==Math.round(h*dpr)){
      seaCanvas.width=Math.round(w*dpr);seaCanvas.height=Math.round(h*dpr);
    }
    seaCtx.setTransform(dpr,0,0,dpr,0,0);
    seaAt=t;g=seaCtx;g.clearRect(0,0,w,h);
    const hide=!terrainOpacity||!(sea.length||edge.length||clouds.length||units.length);
    if(seaCanvas.hidden!==hide)seaCanvas.hidden=hide;
    if(!hide){const a=amp;amp*=terrainOpacity;env(t);shadows();amp=a}
    g=inkCtx;
   }
   if(hasInk)orders(t);
 }
 try{
   const value=localStorage.getItem('ama.chartMotion');
   if(['0','1','2'].includes(value))mode.value=value;
 }catch{}
 listen(mode,'change',()=>{
   try{localStorage.setItem('ama.chartMotion',mode.value)}catch{}
   configure();
 });
 listen(document,'visibilitychange',configure);
 listen(strength,'input',configure);
 listen(reduce,'change',configure);
 configure();updatePlans();
 return ()=>{
   coverWatch.disconnect();pause();offScene();offHits();events.abort();resize.disconnect();watch.disconnect();
   document.body.classList.remove('tides-on');canvas.remove();seaCanvas.remove();
 };
}
