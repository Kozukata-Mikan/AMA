import {getTimePeriod,activeWeather} from './environment-data.js?v=5918';
import {projectMap} from './map-display.js?v=5918';
import {terrainMaximumHeight} from './terrain-data.js';
import {terrainRenderWindow} from './terrain-render-grid.js';
const NS='http://www.w3.org/2000/svg';
function node(tag,attrs,parent){const e=document.createElementNS(NS,tag);for(const [k,v]of Object.entries(attrs))e.setAttribute(k,v);parent.append(e);return e}
const point=p=>`${p.x.toFixed(2)},${p.y.toFixed(2)}`;
export function sceneLighting(time){
 const period=getTimePeriod(time);
 return {period:period.id,label:period.label,...{
  day:{exposure:1.30,accent:null,direction:null},
  night:{exposure:0.63,accent:'#35538b',direction:null},
  dawn:{exposure:0.96,accent:'#ec9b86',direction:'east'},
  dusk:{exposure:0.88,accent:'#e88a70',direction:'west'}
 }[period.id]};
}
let washId=0;
const lastWash=new WeakMap();
export function applySceneLighting(panel,layer,terrain,time,weather='clear',effects=true){
 const lighting=sceneLighting(time),period=lighting.period;
 const sky=effects ? activeWeather(weather,time) : "clear";
 const veiled=/rain|storm|fog|cloud|snow|blizzard|typhoon|hurricane/.test(sky);
 const dusk=period==='dusk',dawn=period==='dawn',day=period==='day',night=period==='night';
 const moon=night && sky==='full-moon';
 const fog=sky.includes('fog');
 const key=[period,veiled,fog,moon,terrain.width,terrain.height].join('/');
 const previous=lastWash.get(layer);
 if(veiled) lighting.exposure *= .93;
 if(key===previous?.key && layer.lastChild===previous.group)return lighting;
 const soften=veiled ? .52 : 1;
 const duration=previous && previous.group.parentNode===layer && typeof layer.animate==='function' && !matchMedia('(prefers-reduced-motion: reduce)').matches && !document.hidden ? 1250 : 0;
 panel.dataset.period=period;
 panel.style.setProperty('--terrain-exposure',String(lighting.exposure));
 if(!duration)layer.replaceChildren();
 const group=node('g',{'data-sun':period},layer),defs=node('defs',{},group);
 const w=terrain.width/2,h=terrain.height/2, span=Math.max(w,h);
 const corners=[[-w,-h],[w,-h],[w,h],[-w,h]].map(([x,y])=>projectMap(x,y,0));
 const points=corners.map(point).join(' ');
 function wash(x,y,r,color,k){
  const a=projectMap(w*x,h*y,0),id='sunw'+(++washId);
  const g=node('radialGradient',{id,gradientUnits:'userSpaceOnUse',cx:a.x,cy:a.y,r:r*span},defs);
  for(const [offset,alpha] of [[0,1],[.42,.64],[1,0]])
    node('stop',{offset,'stop-color':color,'stop-opacity':alpha*k},g);
  node('polygon',{points,fill:'url(#'+id+')'},group);
 }
 if(dusk){wash(-.90,.30,1.93,'#ed8a5c',.30*soften);wash(-.35,-.86,1.5,'#966282',.11*soften)}
 if(dawn){wash(.90,-.32,1.95,'#ffb7a0',.26*soften);wash(-.54,.31,1.5,'#85b8f2',.085*soften)}
 if(day)wash(.14,-.16,2.25,'#79bfd1',.095*soften);
 if(night){wash(-.17,.24,2.9,'#112d5a',.24);if(moon)wash(.72,-.65,1.7,'#8db8ee',.19)}
 if(veiled)wash(.18,.22,2.5,'#91a6bc',fog ? .14 : .045);
 lastWash.set(layer,{key,group});
 if(duration){
   for(const g of [...layer.children])if(g!==group&&g!==previous.group)g.remove();
   const old=previous.group,opacity=getComputedStyle(old).opacity;
   old.getAnimations().forEach(a=>a.cancel());
   const opt={duration,easing:'cubic-bezier(.3,0,.26,1)'};
   old.animate([{opacity},{opacity:0}],opt).onfinish=()=>old.remove();
   group.animate([{opacity:0},{opacity:1}],opt)
 }
 return lighting;
}
function niceStep(value){const values=[1,2,5,10,25,50,100,250,500,1000,2500,5000,10000];return values.find(n=>n>=value)??10000}
export function distanceGridSettings(terrain,view,box,requested='auto'){
 const window=terrainRenderWindow(terrain,view,box);
 if(!window.cols.length)return {step:1,x0:0,x1:-1,y0:0,y1:-1,zStep:1,zMax:0};
 const x0=-terrain.width/2+window.cols[0]*terrain.width/(terrain.cols-1),x1=-terrain.width/2+window.cols.at(-1)*terrain.width/(terrain.cols-1);
 const y0=-terrain.height/2+window.rows[0]*terrain.height/(terrain.rows-1),y1=-terrain.height/2+window.rows.at(-1)*terrain.height/(terrain.rows-1);
 const minimum=Math.max(1,((x1-x0)+(y1-y0))/240);
 const selected=requested==='auto'?35/Math.max(view.scale,0.001):Number(requested);
 const zMax=Math.max(10,Math.ceil(terrainMaximumHeight(terrain)/10)*10);
 return {step:niceStep(Math.max(minimum,Number.isFinite(selected)&&selected>0?selected:5)),x0,x1,y0,y1,zStep:niceStep(zMax/8),zMax};
}
export function drawDistanceGrid(layer,terrain,{visible,view,box,requested='auto',planes='xy'}){
 layer.replaceChildren();if(!visible)return null;
 const s=distanceGridSettings(terrain,view,box,requested);
 if(s.x0>s.x1||s.y0>s.y1)return s;
 const lines=[];
 const line=(a,b)=>lines.push(`M${point(projectMap(...a))}L${point(projectMap(...b))}`);
 for(let x=Math.ceil(s.x0/s.step)*s.step;x<=s.x1;x+=s.step)line([x,s.y0,0],[x,s.y1,0]);
 for(let y=Math.ceil(s.y0/s.step)*s.step;y<=s.y1;y+=s.step)line([s.x0,y,0],[s.x1,y,0]);
 node('path',{d:lines.join(''),class:'distance-grid-floor',fill:'none'},layer);
 if(planes==='xyz'){
  const vertical=[];const add=(a,b)=>vertical.push(`M${point(projectMap(...a))}L${point(projectMap(...b))}`);
  for(let z=s.zStep;z<=s.zMax;z+=s.zStep){add([s.x0,0,z],[s.x1,0,z]);add([0,s.y0,z],[0,s.y1,z])}
  for(let x=Math.ceil(s.x0/s.step)*s.step;x<=s.x1;x+=s.step)add([x,0,0],[x,0,s.zMax]);
  for(let y=Math.ceil(s.y0/s.step)*s.step;y<=s.y1;y+=s.step)add([0,y,0],[0,y,s.zMax]);
  node('path',{d:vertical.join(''),class:'distance-grid-vertical',fill:'none'},layer);
 }
 // Coordinate values at a sparse subset of intersections, independent of display terrain LOD.
 const labelEvery=s.step*5;
 for(let x=Math.ceil(s.x0/labelEvery)*labelEvery;x<=s.x1;x+=labelEvery){const p=projectMap(x,s.y1,0);node('text',{x:p.x,y:p.y+13,class:'distance-grid-label'},layer).textContent=String(x)}
 for(let y=Math.ceil(s.y0/labelEvery)*labelEvery;y<=s.y1;y+=labelEvery){const p=projectMap(s.x1,y,0);node('text',{x:p.x+5,y:p.y,class:'distance-grid-label'},layer).textContent=String(y)}
 return s;
}
