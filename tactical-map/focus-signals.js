// Work solely with the already filtered observation snapshot.
import {listening} from './signal-support.js';
import {supportEffectOf} from './support-equipment.js?v=visual-support-bridge-1';
import {NAVAL_SYMBOL_OPTIONS,navalSymbolPath} from '../js/naval-symbols.js?v=naval-formation-2';
const ns='http://www.w3.org/2000/svg';
function add(g,tag,attrs){
 const n=document.createElementNS(ns,tag);
 for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);
 n.setAttribute('pointer-events','none');g.append(n);return n;
}
const own=u=>u.observationOwn&&u.observationLevel==='identified'&&Number.isFinite(u.x)&&Number.isFinite(u.y);
const xy=p=>p.x+','+p.y;
export function transitions(before,after,now){
 const map=new Map();
 if(!before||before.controls.observationSide!==after.controls.observationSide)return map;
 const old=new Map(before.instances.map(u=>[u.instanceId,u]));
 for(const u of after.instances){
  const prior=old.get(u.instanceId);
  if(!u.observationOwn&&prior?.observationLevel!==u.observationLevel)
    map.set(u.instanceId,{kind:u.observationLevel,now});
  if(own(u)&&u.isOverallFlagship&&['heavy','sinking','sunk'].includes(u.shipState?.status)&&prior?.shipState?.status!==u.shipState.status)
    map.set(u.instanceId,{kind:'warning',now});
 }
 const deployed=new Map(after.instances.filter(own).map(u=>[u.instanceId,u]));
 for(const host of before.instances){
  if(!own(host)||!host.transportManifest?.length||host.branch!=='navy')continue;
  const ship=deployed.get(host.instanceId);
  if(!ship)continue;
  const gear=ship.snapshot?.equipmentSnapshots??[];
  const count=u=>(u.equipmentState?.groups??[]).filter(g=>g.lastUsedTurn===after.turn.number&&
    ['boat','dock-boat'].includes(supportEffectOf(gear.find(a=>a.id===g.equipmentId)??{}))).length;
  if(count(ship)<=count(host))continue;
  for(const item of host.transportManifest){
   const unit=deployed.get(item.id);
   if(unit?.branch==='army')map.set(item.id,{kind:'landing',from:ship,now});
  }
 }
 return map;
}
export function contactMark(group,u){
 const classified=u.observationLevel==='classified';
 const type=classified&&NAVAL_SYMBOL_OPTIONS.find(([,name])=>name===u.name)?.[0];
 const style={fill:'none',stroke:'#b7bdcf','vector-effect':'non-scaling-stroke','stroke-width':1.25,'stroke-dasharray':classified?'5 2':'3 3'};
 if(type)add(group,'path',{...style,d:navalSymbolPath(type,2),transform:'scale(.42)'});
 else if(classified)add(group,'path',{...style,d:'M0 -6L10 0L0 6L-10 0Z'});
 else{add(group,'ellipse',{...style,rx:8,ry:4});add(group,'circle',{r:1.5,fill:'#c5dcf0'})}
}
export function signalMark(group,event,pos,project,now){
 if(!event||now-event.now>1100)return;
 const wait='animation-delay:'+Math.min(0,event.now-now)+'ms';
 if(event.kind==='landing'){
  const from=project(event.from.x,event.from.y,0);
  add(group,'rect',{x:-3,y:-1.5,width:6,height:3,fill:'#b3fff0',class:'signal-boat',style:wait+';--from:translate('+(from.x-pos.x)+'px,'+(from.y-pos.y)+'px)'});
  return;
 }
 add(group,'ellipse',{class:'signal-change '+event.kind,rx:16,ry:8,style:wait,fill:'none',stroke:event.kind==='warning'?'#ff664c':'#92ecff','vector-effect':'non-scaling-stroke'});
}
export function fields(layer,scene,project){
 const eligible=new Map(scene.instances.filter(own).map(u=>[u.instanceId,u]));
 for(const u of eligible.values()){
  const draw=(x,y,r,n=64)=>Array.from({length:n},(_,i)=>xy(project(x+r*Math.cos(2*Math.PI*i/n),y+r*Math.sin(2*Math.PI*i/n),0))).join(' ');
  const edge={fill:'none',stroke:'#60edfa','vector-effect':'non-scaling-stroke',opacity:.53};
  if(u.bubbleCurtain?.turn!=null&&u.bubbleCurtain.turn===scene.turn?.number){
   for(const p of u.bubbleCurtain.points){
    add(layer,'polygon',{...edge,points:draw(p.x,p.y,150),'stroke-dasharray':'2 5'});
    let d='';
    for(let i=0;i<84;i++){
     const q=project(p.x+149*Math.cos(i*2.4),p.y+149*Math.sin(i*2.4),-i%5);
     d+='M'+xy(q)+'a1 1 0 1 1 1 1';
    }
    add(layer,'path',{...edge,d,class:'signal-bubbles'});
   }
  }
  if(u.electronicState?.reconDisabled){
    const p=project(u.x,u.y,u.altitude??0);
    add(layer,'path',{d:'M-12 -7h7m3 1h9m-19 10h13m3 1h6',transform:'translate('+xy(p)+')',stroke:'#c998ff','stroke-dasharray':'3 2',class:'signal-jam'});
  }else if(listening(u)){
    add(layer,'polygon',{...edge,points:draw(u.x,u.y,1500,128),pathLength:100,'stroke-dasharray':'6 94',class:'signal-scan'});
  }
  if(u.armyState?.bridgeTurn!=null&&u.armyState.bridgeTurn===scene.turn.number){
    const a=eligible.get(u.armyState.bridgeFrom);
    if(a)add(layer,'path',{...edge,stroke:'#e7bc80',d:'M'+xy(project(a.x,a.y,0))+'L'+xy(project(u.x,u.y,0)),'stroke-dasharray':'2 2','stroke-width':4});
  }
 }
 for(const t of scene.supportRuntime?.tasks??[]){
  if(t.kind!=='harbor-net'||t.status!=='active'||!eligible.has(t.providerId))continue;
  const u=eligible.get(t.targetId);if(!u)continue;
  for(let i=0;i<6;i++){
   const a=i*Math.PI/3;
   add(layer,'polygon',{points:Array.from({length:6},(_,j)=>xy(project(u.x+11*Math.cos(a)+5*Math.cos(j*Math.PI/3),u.y+11*Math.sin(a)+5*Math.sin(j*Math.PI/3),-1))).join(' '),fill:'none',stroke:'#79d1e8',opacity:.46,'vector-effect':'non-scaling-stroke'});
  }
 }
}
