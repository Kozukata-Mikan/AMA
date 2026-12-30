import {t as localized,locale as uiLanguage} from '../js/locale.js';
import {projectDisplayPoint as project} from './relief-display.js';
import {terrainMaximumHeight} from './terrain-data.js';
import {makeTerrainRenderGrid,terrainRenderWindow} from './terrain-render-grid.js';
import {drawSimulationCartography} from './simulation-cartography.js?v=5930r49';
import {getUnitScale,spatialSymbol} from './unit-icon-renderer.js?v=5910';
import {buildingPartPresentation} from './building-runtime.js?v=facility-rules-1';
import {counterState} from './formation-board.js?v=343';
import {qualityTier,tiers} from './visual-settings.js?v=5930r49';
import {polarField,polarGlow} from '../js/polar-field.js';

const colors={ally:'#8fdaff',enemy:'#ffa476',neutral:'#ffe179',unknown:'#c2c6d3'};
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
const distance=(a,b)=>Math.hypot(b.x-a.x,b.y-a.y);
function extent(points){
 let l=Infinity,r=-Infinity,t=Infinity,b=-Infinity;
 for(const {x,y} of points){l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y)}
 return {x:(l+r)/2,y:(t+b)/2,w:Math.max(1,r-l),h:Math.max(1,b-t)};
}
function corners(terrain){
 const pts=[];
 const z=terrainMaximumHeight(terrain);
 for(const x of [-terrain.width/2,terrain.width/2])for(const y of [-terrain.height/2,terrain.height/2])pts.push(project(x,y),project(x,y,z));
 return pts;
}

// Preserve the chart's depth classes. A seeded texture, shared by both
// cached scales, gives the water fine silver crests without introducing
// positions, tracks or other apparent observations on the map.
const depthTones={'#060d19':'#080f20','#0a1726':'#0c172b','#0e2332':'#101f35','#163445':'#14283b'};
function chartGrain(){
 const {noise}=polarField(),w=512,h=384;
 function layer(u,v,s,t,a,b){
   const x=u*a,y=v*b,n=noise(x,y);
   if(!s&&!t)return n;
   return (1-t)*((1-s)*n+s*noise(x-a,y))+
     t*((1-s)*noise(x,y-b)+s*noise(x-a,y-b));
 }
 function tile(water){
   const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
   const ctx=canvas.getContext('2d',{willReadFrequently:true}),image=ctx.createImageData(w,h),p=image.data;
   for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i+=4){
     // Cross-fade the field only at tile edges so the middle keeps its contrast.
     const u=x/w,v=y/h,s=Math.max(0,u*12-11),t=Math.max(0,v*12-11);
     const broad=layer(u,v,s,t,7,water?24:8);
     const middle=layer(u,v,s,t,20,water?96:24),fine=layer(u,v,s,t,82,water?384:96);
     const value=water?broad*.22+middle*.29+fine*.49:broad*.44+middle*.32+fine*.24;
     const light=value>.5;
     p[i]=light?158:1;p[i+1]=light?201:5;p[i+2]=light?234:19;
     p[i+3]=light?(value-.5)*(water?22:44)+Math.max(0,value-.71)*(water?85:18):(.5-value)*(water?98:115);
   }
   ctx.putImageData(image,0,0);return canvas;
 }
 return {wave:tile(true),stone:tile(false)};
}

// Interpolate two hairlines between existing contour levels, on the same
// triangles as the main chart. Do not let steep or very rough slopes turn
// into a bright solid band. All work is per bake, never per pointer event.
function minorLines(g,grid,interval,k){
 let peak=0;
 for(const row of grid)for(const v of row)peak=Math.max(peak,v.z);
 const dz=interval*Math.max(1,Math.ceil(peak/interval/12))/3;
 if(peak<dz)return;
 const lines=new Path2D();
 function triangle(a,b,c){
   if(a.z>b.z)[a,b]=[b,a];
   if(b.z>c.z)[b,c]=[c,b];
   if(a.z>b.z)[a,b]=[b,a];
   if(c.z<dz||c.z-a.z>12*dz)return;
   function edge(p,q,z){
     const t=(z-p.z)/(q.z-p.z);
     return project(p.x+t*(q.x-p.x),p.y+t*(q.y-p.y),z);
   }
   for(let i=Math.max(1,Math.floor(a.z/dz)+1);i*dz<=c.z;i++){
     if(i%3===0)continue;
     const z=i*dz;
     const p=edge(a,c,z),q=b.z<z?edge(b,c,z):edge(a,b,z);
     lines.moveTo(p.x,p.y);lines.lineTo(q.x,q.y);
   }
 }
 for(let y=1;y<grid.length;y++)for(let x=1;x<grid[y].length;x++){
   const a=grid[y-1][x-1],e=grid[y][x];
   triangle(a,grid[y-1][x],e);triangle(a,e,grid[y][x-1]);
 }
 g.strokeStyle='#9ec5d933';g.lineWidth=.72/k;g.stroke(lines);
}

// Reuse chart geometry in two bounded rasters. Fetch finer cells only after
// the pointer stops. No replay data or full-size terrain copy is needed.
function bake(terrain,region,bounds,limit,grain){
 const group=document.createElementNS('http://www.w3.org/2000/svg','g');
 const mesh=makeTerrainRenderGrid(terrain,region);
 drawSimulationCartography(group,terrain,mesh);
 const canvas=document.createElement('canvas');
 const {x,y,w,h}=bounds,k=limit/Math.max(w,h);
 canvas.width=Math.ceil(w*k);canvas.height=Math.ceil(h*k);
 // Rasterize the densely hatched terrain cache once in CPU memory. This
 // avoids sharing the GPU queue with the title's one-shot 3D exposure.
 // Pan, zoom and markers still composite on the normal display canvas.
 const g=canvas.getContext('2d',{willReadFrequently:true}),left=x-w/2,top=y-h/2;
 g.setTransform(k,0,0,k,-left*k,-top*k);g.lineJoin=g.lineCap='round';
 const strokes={'chart-contour':['#b3d7e941',.82],'chart-contour-major':['#c1ddf473',1.08],
  'chart-river':['#709eb4',1.35],'chart-road':['#bca47e',1.2],'chart-coast':['#c9edf8dc',1.15],'chart-coast-halo':['#80cff94d',3.25]};
 function pattern(tile){
   const p=g.createPattern(tile,'repeat');
   p.setTransform(new DOMMatrix().scale(1/k));return p;
 }
 const wave=pattern(grain.wave),stone=pattern(grain.stone);
 const tints=new Map();
 // Pull neighbouring slope colours closer to soften triangular facets.
 function land(color){
   if(!tints.has(color)){
     const value=parseInt(color.slice(3,5),16)-53;
     tints.set(color,'rgb('+(30+value*.43)+','+(46+value*.35)+','+(61+value*.44)+')');
   }
   return tints.get(color);
 }
 let shaded=false;
 for(const p of group.children){
   const path=new Path2D(p.getAttribute('d'));
   if(p.classList.contains('chart-face')){
     const color=p.getAttribute('fill');
     g.fillStyle=g.strokeStyle=depthTones[color]??land(color);g.lineWidth=.9/k;
     g.fill(path);g.stroke(path);
     g.fillStyle=depthTones[color]?wave:stone;g.fill(path);
   }else{
     if(!shaded){minorLines(g,mesh,terrain.contourInterval,k);shaded=true}
     if(p.classList.contains('chart-coast-halo')){
       for(const [r,tint] of [[26,'#529be314'],[12,'#6dc4f71a'],[6,'#77ceff21']]){
         g.lineWidth=r/k;g.strokeStyle=tint;g.stroke(path);
       }
     }
     const stroke=strokes[p.classList[p.classList.length-1]];
     if(stroke){g.strokeStyle=stroke[0];g.lineWidth=stroke[1]/k;g.stroke(path)}
   }
 }
 if(!shaded)minorLines(g,mesh,terrain.contourInterval,k);
 return {canvas,left,top,w:canvas.width/k,h:canvas.height/k,key:region.key};
}
function pathsFor(unit,cache){
 const {parts}=spatialSymbol(unit),scale=getUnitScale(unit);
 const angle=(unit.heading||0)*Math.PI/180,c=Math.cos(angle)*scale,s=Math.sin(angle)*scale;
 const o=project(0,0),a=project(c,s),b=project(-s,c);
 const matrix=new DOMMatrix([a.x-o.x,a.y-o.y,b.x-o.x,b.y-o.y,0,0]);
 return parts.map(part=>{
   const presentation=part.role&&buildingPartPresentation(part);
   const transform=presentation?.plane==='upright'?
    new DOMMatrix().translate(0,-presentation.lift).scale(presentation.scale):matrix;
   const key=part.d;
   if(!cache.has(key))cache.set(key,new Path2D(key));
   const path=new Path2D();
   path.addPath(cache.get(key),transform);
   return {path,fill:part.role&&part.fill==='currentColor',stroke:part.role!=='runway'};
 });
}
function contacts(scene,height){
 const out=[],cache=new Map();
 for(const u of scene.instances){
   if(!Number.isFinite(u.x)||!Number.isFinite(u.y)||u.aviationStored||u.transportHostId||u.projectileState)continue;
   const known=u.observationLevel==='identified';
   if(!known&&!['classified','shadow'].includes(u.observationLevel))continue;
   const z=known?height(u,scene.terrain):0;
   if(!Number.isFinite(z))continue;
   const point=project(u.x,u.y,z),lost=known&&counterState(u)==='lost';
   out.push({...point,ground:project(u.x,u.y).y,altitude:known&&(u.branch==='air'||u.branch==='navy'&&z!==0),
     name:u.observationLevel==='shadow'?'未識別':u.name,known,lost,building:u.branch==='building',
     color:known?colors[u.side]:colors.unknown,parts:known&&!lost?pathsFor(u,cache):[]});
 }
 return out;
}
function grid(g,terrain,zoom){
 const step=10**Math.ceil(Math.log10(34/zoom));
 const size=step*zoom>160?step/5:step*zoom>85?step/2:step;
 const a=terrain.width/2,b=terrain.height/2;
 g.lineWidth=.72/zoom;g.strokeStyle='#c1d7ef13';g.beginPath();
 function segment(p,q){g.moveTo(p.x,p.y);g.lineTo(q.x,q.y)}
 for(let x=0;x<=a;x+=size){segment(project(x,-b),project(x,b));if(x)segment(project(-x,-b),project(-x,b))}
 for(let y=0;y<=b;y+=size){segment(project(-a,y),project(a,y));if(y)segment(project(-a,-y),project(a,-y))}
 g.stroke();
}
function drawContact(g,r,x,y,size,tiny,highlight){
 g.save();g.translate(x,y);g.strokeStyle=g.fillStyle=r.color;g.lineWidth=1.65;
 if(highlight&&r.known){
   polarGlow(g,0,0,30*size,r.color+(r.lost?'19':'25'),.65);
   g.shadowColor=r.color+'82';g.shadowBlur=5;
 }
 if(tiny){
   g.fillRect(-1.5,-1.5,3,3);
 }else if(r.lost){
   const a=7*size;
   g.beginPath();g.moveTo(-a,-a);g.lineTo(a,a);g.moveTo(-a,a);g.lineTo(a,-a);g.stroke();
   g.lineWidth=1;g.globalAlpha=.55;g.setLineDash([3,4]);g.beginPath();g.arc(0,0,a*2,0,2*Math.PI);g.stroke();
 }else if(!r.known){
   g.beginPath();g.arc(0,0,2.5,0,2*Math.PI);g.fill();g.setLineDash([7,6]);
   g.beginPath();g.arc(0,0,9,0,2*Math.PI);g.stroke();
 }else{
   const k=(r.building ? .7 : 2.85)*size;
   g.scale(k,k);g.lineWidth=(r.building?1.3:1.8)/k;
   for(const part of r.parts){
     if(part.fill)g.fill(part.path);
     if(part.stroke)g.stroke(part.path);
   }
 }
 g.restore();
}
// Screen-space culling, with fixed-cost occupancy tests for labels.
function drawUnits(g,items,v,w,h){
 const visible=[];
 for(const r of items){
   const x=v.x+r.x*v.scale,y=v.y+r.y*v.scale;
   if(x>-40&&x<w+40&&y>-40&&y<h+40)visible.push({r,x,y});
 }
 const density=visible.length/(w*h),sparse=density<.00015;
 const compact=w<540||h<410,step=compact?8:14;
 const size=clamp(Math.sqrt(.00014/Math.max(density,.00001)),.44,compact ? .78 : 1.08);
 const cells=new Set(),fast=density>.001,unitCells=new Set();
 const key=(x,y)=>(Math.floor(y/step)+512)*65536+Math.floor(x/step);
 const font=clamp(Math.round(w*.018),13,19);
 g.font='500 '+font+'px "Yu Gothic UI","Hiragino Sans","Noto Sans CJK JP",sans-serif';
 g.lineJoin=g.lineCap='round';g.textBaseline='middle';
 for(const {r,x,y} of visible){
   const cell=key(x,y);
   if(fast&&unitCells.has(cell)){drawContact(g,r,x,y,size,true);continue}
   if(sparse&&r.altitude){
     g.strokeStyle=r.color+'69';g.lineWidth=1;
     g.beginPath();g.moveTo(x,y);g.lineTo(x,v.y+r.ground*v.scale);g.stroke();
   }
   drawContact(g,r,x,y,size,false,sparse&&visible.length<=64);
   unitCells.add(cell);
   for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)cells.add(key(x,y)+i*65536+j);
 }
 if(fast)return;
 const limit=Math.floor(w*h/7000);
 let labels=0;
 for(const {r,x,y} of visible){
   if(labels>=limit)break;
   if(x<0||x>w||y<0||y>h||!r.name)continue;
   const label=localized(r.name),name=label.length>20?label.slice(0,19)+'…':label;
   const width=Math.min(w*.43,g.measureText(name).width),dy=compact?clamp(h*.1,25,31):sparse?42:26;
   const sign=x>w*.76?-1:1;
   const vert=r.lost||y<h*.2?1:-1;
   const anchors=[[sign,vert],[-sign,vert],[sign,-vert],[-sign,-vert]];
   if(compact&&sparse)anchors.push([sign,vert*1.8],[sign,-vert*1.8]);
   for(const [sx,sy] of anchors){
     const tx=x+sx*(compact?20:sparse?31:23),ty=y+sy*dy,left=sx===1?tx:tx-width;
     if(left<10||left+width>w-10||ty<(compact&&left>172?22:66)||ty>h-(h<410?40:65))continue;
     const space=[key(tx-12*sx,ty)];
     for(let iy=Math.floor((ty-font*.65)/step)*step;iy<=ty+font*.65;iy+=step)
       for(let ix=Math.floor((left-2)/step)*step;ix<=left+width+2;ix+=step)space.push(key(ix,iy));
     if(space.some(k=>cells.has(k)))continue;
     cells.add(key((tx-12*sx+x)/2,(ty+y)/2));
     space.forEach(k=>cells.add(k));
     g.beginPath();g.moveTo(x+sx*4,y+sy*6);g.lineTo(tx-12*sx,ty);g.lineTo(tx-5*sx,ty);
     g.lineWidth=1;g.strokeStyle=r.color+'8a';g.stroke();
     g.textAlign=sx===1?'left':'right';g.fillStyle=r.color;g.strokeStyle='#071122db';g.lineWidth=3.2;
     g.strokeText(name,tx,ty,width);g.fillText(name,tx,ty,width);labels++;break;
   }
 }
}
export function mountResultChart(canvas,scene,height,bar){
 const terrain=scene.terrain,items=contacts(scene,height),edges=corners(terrain);
 const full=extent([...edges,...items]),center=items.length?extent(items):full;
 const tier=qualityTier(),cap=tier==='low'?1024:tier==='high'?2048:1536;
 const grain=chartGrain();
 const overview=bake(terrain,terrainRenderWindow(terrain,null,null,96),full,cap,grain);
 const g=canvas.getContext('2d'),v={x:0,y:0,scale:1};
 let w=0,h=0,dpr=1,frame=0,timer,detail,mode='units',min,max;
 function draw(){
   frame=0;
   g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,w,h);
   g.save();g.translate(v.x,v.y);g.scale(v.scale,v.scale);
   for(const map of [overview,detail])if(map)g.drawImage(map.canvas,map.left,map.top,map.w,map.h);
   grid(g,terrain,v.scale);g.restore();
   polarGlow(g,w*.46,h*.22,Math.max(w,h)*.68,'#8fafd32d',.83);
   polarGlow(g,w*.61,h*.06,Math.max(w,h)*.32,'#c0d9ed27',1.54);
   drawUnits(g,items,v,w,h);
   const px=5*.95*Math.SQRT2*v.scale,km=10**Math.floor(Math.log10(clamp(w*.155,70,175)/px));
   const amount=km*([5,2,1].find(m=>m*km*px<=clamp(w*.155,70,175))||1);
   const label=Number(amount.toPrecision(4))+' km';
   if(bar.textContent!==label)bar.textContent=label;
   bar.style.setProperty('--length',amount*px+'px');
 }
 function refine(){
   if(v.scale*Math.max(full.w,full.h)<cap*1.8){if(detail){detail=null;draw()}return}
   const bounds={x:(w/2-v.x)/v.scale,y:(h/2-v.y)/v.scale,w:1.4*w/v.scale,h:1.4*h/v.scale};
   const region=terrainRenderWindow(terrain,v,{x:-w*.2,y:-h*.2,width:1.4*w,height:1.4*h},112,8);
   if(!region.cols.length||!region.rows.length)return;
   const old=detail?.bounds;
   if(old&&detail.key===region.key&&Math.abs(old.x-bounds.x)+w*.5/v.scale<=old.w*.5&&Math.abs(old.y-bounds.y)+h*.5/v.scale<=old.h*.5&&old.w<bounds.w*1.8)return;
   detail=bake(terrain,region,bounds,cap,grain);detail.bounds=bounds;
   draw();
 }
 function update(){
   v.x=clamp(v.x,w/2-(full.x+full.w/2)*v.scale,w/2-(full.x-full.w/2)*v.scale);
   v.y=clamp(v.y,h/2-(full.y+full.h/2)*v.scale,h/2-(full.y-full.h/2)*v.scale);
   if(!frame)frame=requestAnimationFrame(draw);
   clearTimeout(timer);timer=setTimeout(refine,180);
 }
 function fit(whole=false){
   mode=whole?'all':'units';
   const b=whole?full:center;
   v.scale=whole||!items.length?min:clamp(Math.min(w*.74/b.w,h*.57/b.h),min,Math.min(8,max));
   v.x=w/2-b.x*v.scale;v.y=h/2-b.y*v.scale;
   update();
 }
 function resize(){
   const oldW=w,oldH=h;
   w=Math.max(1,canvas.clientWidth);h=Math.max(1,canvas.clientHeight);
   dpr=Math.min(devicePixelRatio||1,Math.sqrt(tiers[tier].pixels/(w*h)));
   canvas.width=Math.ceil(w*dpr);canvas.height=Math.ceil(h*dpr);
   min=Math.min(8,w*.91/full.w,h*.81/full.h);max=Math.max(18,min*2);
   if(mode==='pan'){v.x+=(w-oldW)/2;v.y+=(h-oldH)/2;zoom(1)}
   else fit(mode==='all');
 }
 function zoom(factor,x=w/2,y=h/2){
   const next=clamp(v.scale*factor,min,max),ratio=next/v.scale;
   v.x=x+(v.x-x)*ratio;v.y=y+(v.y-y)*ratio;v.scale=next;mode='pan';update();
 }
 const pointers=new Map(),ac=new AbortController();
 function on(event,fn){canvas.addEventListener(event,fn,{passive:false,signal:ac.signal})}
 function local(e){const rect=canvas.getBoundingClientRect();return {x:e.clientX-rect.left,y:e.clientY-rect.top}}
 on('wheel',e=>{e.preventDefault();const p=local(e);zoom(Math.exp(-clamp(e.deltaY*(e.deltaMode?16:1),-400,400)*.002),p.x,p.y)});
 on('pointerdown',e=>{
   if(e.button!==0||pointers.size>=2)return;
   canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,local(e));
 });
 on('pointermove',e=>{
   const p=pointers.get(e.pointerId);if(!p)return;
   const q=local(e);pointers.set(e.pointerId,q);
   const other=[...pointers.values()].find(o=>o!==q);
   const n=other?2:1;
   v.x+=(q.x-p.x)/n;v.y+=(q.y-p.y)/n;mode='pan';
   if(other)zoom(distance(q,other)/Math.max(1,distance(p,other)),(q.x+other.x)/2,(q.y+other.y)/2);
   else update();
 });
 for(const event of ['pointerup','pointercancel','lostpointercapture'])on(event,e=>pointers.delete(e.pointerId));
 on('dblclick',()=>fit());
 on('keydown',e=>{
   const move={ArrowRight:[-48,0],ArrowLeft:[48,0],ArrowDown:[0,-48],ArrowUp:[0,48]}[e.key];
   if(move){v.x+=move[0];v.y+=move[1];mode='pan';update()}
   else if(['+','='].includes(e.key))zoom(1.4);
   else if(e.key==='-')zoom(1/1.4);
   else if(e.key==='Home')fit(true);
   else return;
   e.stopPropagation();e.preventDefault();
 });
 const observer=new ResizeObserver(resize);
 resize();observer.observe(canvas);
 return {zoom,all:()=>fit(true),reset:()=>fit(),destroy(){
   observer.disconnect();ac.abort();cancelAnimationFrame(frame);clearTimeout(timer);
   canvas.width=overview.canvas.width=grain.wave.width=grain.stone.width=0;if(detail)detail.canvas.width=0;
 }};
}
