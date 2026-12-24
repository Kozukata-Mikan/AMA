import {fields} from './focus-signals.js';
import {balloonActive,balloonObserver} from './support-effects.js?v=visual-support-bridge-1';
import {SUPPORT_NAMES,supportCapacity,supportRadius} from './support-equipment.js?v=visual-support-bridge-1';
import {blastUnitPoint} from './blast-area.js?v=visual-support-bridge-1';
import {sampleTerrain} from './terrain-data.js';
export function drawSupportOverlay(parent,scene,project,highlightId=''){
 const ns='http://www.w3.org/2000/svg',layer=document.createElementNS(ns,'g');layer.setAttribute('class','support-overlay');layer.setAttribute('pointer-events','none');parent.append(layer);
 const add=(tag,attrs)=>{const n=document.createElementNS(ns,tag);for(const[k,v]of Object.entries(attrs))n.setAttribute(k,v);layer.append(n);return n;};
 fields(layer,scene,project);
 for(const mine of scene.fieldSupportRuntime?.mines??[]){const p=project(mine.x,mine.y,0);add('circle',{cx:p.x,cy:p.y,r:5,fill:'#eac867',stroke:'#102a35','stroke-width':1});const label=add('text',{x:p.x,y:p.y+3,'text-anchor':'middle','font-size':9,fill:'#102a35'});label.textContent='✳';}
 for(const u of scene.instances){if(!u.observationOwn||!balloonActive(u)||!Number.isFinite(u.x)||!Number.isFinite(u.y))continue;const observer=balloonObserver(scene,u),top=project(u.x,u.y,observer.reconnaissanceAltitude),bottom=project(u.x,u.y,observer.reconnaissanceAltitude-30);add('line',{x1:bottom.x,y1:bottom.y,x2:top.x,y2:top.y,stroke:'#eac867','stroke-width':1});add('ellipse',{cx:top.x,cy:top.y,rx:7,ry:5,fill:'#eac867',stroke:'#102a35','stroke-width':1});}
 const active=(scene.supportRuntime?.tasks??[]).filter(t=>t.status==='active'),participants=new Set(active.map(t=>t.providerId));

 const circle={class:'unit-support-circle',fill:'none','stroke-width':'1.3','stroke-dasharray':'4 3','vector-effect':'non-scaling-stroke'};
 function drawRange(node,unit){
  const radius=supportRadius(unit),z=sampleTerrain(scene.terrain,unit.x,unit.y).surface;
  const pts=Array.from({length:64},(_,i)=>{const a=i*Math.PI/32,p=project(unit.x+Math.cos(a)*radius,unit.y+Math.sin(a)*radius,z);return `${p.x},${p.y}`;}).join(' ');
  node.setAttribute('points',pts);
  node.setAttribute('stroke',unit.side==='enemy'?'#ff9b65':unit.side==='neutral'?'#ffe354':'#75cfff');
 }
 const permanent=new Set();
 for(const unit of scene.instances){
  if(unit.x==null||unit.y==null||unit.branch==='building'||['shadow','classified'].includes(unit.observationLevel))continue;
  if(!participants.has(unit.instanceId)&&!['repair-station','damage-control-station','supply-station'].some(role=>supportCapacity(unit,role)>0))continue;
  permanent.add(unit.instanceId);
  drawRange(add('polygon',circle),unit);
 }
 // Mutate only geometry. Keeping the same element preserves the lens layer
 // filter and doesn't invalidate unit membership, labels or camera caches.
 const highlight=add('polygon',{...circle,'data-support-highlight':''});
 function selectProvider(id){
  const unit=id&&!permanent.has(id)&&scene.instances.find(u=>u.instanceId===id);
  if(!unit?.observationOwn||unit.observationLevel!=='identified'||unit.branch==='building'||
     !Number.isFinite(unit.x)||!Number.isFinite(unit.y)){
   highlight.removeAttribute('points');
   return;
  }
  drawRange(highlight,unit);
 }
 selectProvider(highlightId);
 for(const {a,b,kind,planned} of supportLinks(scene)){
   const point=u=>{const {x,y,z}=blastUnitPoint(scene,u);return project(x,y,z);};
   const p=point(a),q=point(b),dx=q.x-p.x,dy=q.y-p.y,len=Math.hypot(dx,dy);
   const color=planned?'#b4dec9':'#50ffd0';
   const description=a.name+' → '+b.name+' · '+(SUPPORT_NAMES[kind]??'支援')+(planned?'（予定）':'');
   const attrs={fill:'none','vector-effect':'non-scaling-stroke','stroke-linejoin':'round','stroke-linecap':'round'};
   // Very close providers and recipients need a visible loop, not a zero-length segment.
   const lift=len<32?22:0;
   const d='M '+p.x+' '+p.y+' Q '+((p.x+q.x)/2+lift)+' '+((p.y+q.y)/2-2*lift)+' '+q.x+' '+q.y;
   add('path',{...attrs,d,stroke:'#062c31','stroke-width':4,opacity:.8});
   const line=add('path',{...attrs,d,class:'support-plan-line','data-owner':a.instanceId,stroke:color,'stroke-width':2,'stroke-dasharray':planned?'2 5':'8 4','aria-label':description});
   const title=document.createElementNS(ns,'title');title.textContent=description;line.append(title);
   const t=.6,x=p.x+dx*t+2*t*(1-t)*lift,y=p.y+dy*t-4*t*(1-t)*lift;
   if(!planned&&typeof matchMedia==='function'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
     const cargo=kind==='supply';
     const n=add(cargo?'rect':'circle',cargo?{x:-2,y:-2,width:4,height:4,fill:'#e0faff'}:{r:2.5,fill:'#93ffc9'});
     const motion=document.createElementNS(ns,'animateMotion');
     motion.setAttribute('path',d);motion.setAttribute('dur','1.65s');motion.setAttribute('repeatCount','indefinite');n.append(motion);
   }
   const angle=Math.atan2(dy-4*(1-2*t)*lift,dx+2*(1-2*t)*lift)*180/Math.PI;
   add('path',{class:'support-direction','data-owner':a.instanceId,d:'M -7 -6 L 6 0 L -7 6 L -4 0 Z',transform:'translate('+x+' '+y+') rotate('+angle+')',fill:color,stroke:'#073332','stroke-width':1,'vector-effect':'non-scaling-stroke'});
 }
 return selectProvider;
}

export function supportLinks(scene){
 const units=new Map(scene.instances.filter(u=>u.observationOwn&&u.observationLevel==='identified'&&Number.isFinite(u.x)&&Number.isFinite(u.y)).map(u=>[u.instanceId,u]));
 const links=new Map();
 function collect(tasks,planned=false){
   for(const task of tasks??[]){
     if(!planned&&task.status!=='active')continue;
     const a=units.get(task.providerId??task.rescuerId),b=units.get(task.targetId);
     if(!a||!b||a===b||a.side!==b.side)continue;
     const key=JSON.stringify([a.instanceId,b.instanceId]);
     if(!links.has(key))links.set(key,{a,b,kind:task.kind,planned});
   }
 }
 collect(scene.supportRuntime?.tasks);
 collect(scene.rescueTasks);
 collect(scene.rescuePlans,true);
 return [...links.values()];
}
