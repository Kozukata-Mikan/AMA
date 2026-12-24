import {source,ship} from '../../tests/fixtures.mjs';
import {createSimulation} from '../../tactical-map/simulation-store.js?v=5926';
import {sampleTerrain,createDemoTerrain,gridPosition} from '../../tactical-map/terrain-data.js';
import {navalPlacement} from '../../tactical-map/naval-kind.js';
import {weapon,host,aircraft} from '../../tests/scenarios/carrier-air-strike.mjs';
import {supportEquipmentSeed} from '../../tactical-map/support-equipment.js';
const start=document.getElementById('trialLaunch');
const review=document.getElementById('reviewLinks');
review?.addEventListener('click',event=>{
 const pane=event.target.closest('button')?.dataset.review;
 if(!pane || start.disabled)return;
 if(pane==='editor')window.amaEditor(false);
 else if(pane==='type')window.amaEditor(false,true);
 else if(pane==='orbit'){
  window.amaMapOrbit(document.getElementById('map-frame').contentWindow,'begin');
  window.amaOrbitExercise();
 }
 else launch(pane);
});
start.onclick=()=>launch('');
window.amaOrbitExercise=()=>launch('','orbit');
async function launch(pane,entry='arrival'){
 start.disabled=true;
 try{
  const s=source();s.terrain=createDemoTerrain();s.name='汐見海峡 ／ 表示演習';
  const t=s.terrain;
  if(review)review.inert=true;
  t.width=t.height=320;
  t.cols=t.rows=99;
  t.rivers=Array(t.cols*t.rows).fill(0);
  for(let r=0;r<t.rows;r++)for(let c=0;c<t.cols;c++){
   const {x,y}=gridPosition(t,c,r);
   const bank=Math.max(-x-91+Math.sin(y/23)*22,y-118+Math.cos(x/26)*22,x-117+Math.cos(y/26)*28);
   const shore=bank*.56+Math.sin(x/25+y/21)*4+Math.cos(x/6-y/18)*1.5;
   // Keep the foreground of the exercise low so the fleet can be seen at
   // shallow viewing angles. This does not touch user terrain or deployments.
   const h=shore<=0?shore:Math.max(1,shore*(.16+.7*Math.min(1,Math.max(0,(-x-y+40)/123))));
   t.heights[r*t.cols+c]=Math.round(Math.max(-25,h));t.shallows[r*t.cols+c]=h<=0&&h>=-4?1:0;
  }
  s.environment.time=({units:'21:45',attack:'21:45',air:'13:20'})[pane]??(entry==='orbit'?'19:45':'19:15');
  if(entry==='orbit')window.amaMapOrbit(document.getElementById('map-frame').contentWindow,'caption',{name:s.name,time:s.environment.time,day:s.environment.day??1});
  s.instances=(pane==='attack'?[
   ['汐風','ally',-44,6,35,2,'DD'],['朝霧','ally',8,59,22,4,'BB'],
   ['天城','ally',21,84,28,4,'CV'],['水無月','ally',-20,32,36,2,'DD'],
   ['夕鶴','enemy',18,-33,204,3,'CA'],['千鳥','enemy',31,20,204,2,'DD'],
   ['磯波','enemy',67,25,201,2,'DD'],['灯台船','neutral',-62,-54,150,2,'DD']
  ]:[
   ['汐風','ally',-48,29,35,2,'DD'],['朝霧','ally',-10,49,30,4,'BB'],
   ['天城','ally',-20,85,28,4,'CV'],['水無月','ally',-3,-12,46,2,'DD'],
   ['夕鶴','enemy',40,-31,216,3,'CA'],['千鳥','enemy',26,2,204,2,'DD'],
   ['磯波','enemy',67,5,201,2,'DD'],['灯台船','neutral',-62,-54,150,2,'DD']
  ]).map(([name,side,x,y,heading,sizeLevel,type])=>{
   const u=type==='CV'?host(name,side,x,{templates:pane?[aircraft('飛燕隊'),aircraft('雷撃隊'),aircraft('偵察隊',{engines:1})]:[aircraft('飛燕隊')],counts:pane?[6,4,2]:[6],runways:1}):ship(name,side,x);
   Object.assign(u,{y,heading,sizeLevel});u.snapshot.sizeLevel=sizeLevel;u.snapshot.naval.type=type;
   if(type==='CV'){
    u.snapshot.naval.speedKnots=22;
    u.snapshot.maxHp=u.currentHp=16;
    for(const effect of pane?['supply-station','repair-station','damage-control-station']:['supply-station']){
     const station=supportEquipmentSeed().find(e=>e.supportEffect===effect);
     u.snapshot.equipmentSnapshots.push(station);
     u.snapshot.mounts.push({equipmentId:station.id,position:'後部',count:1});
    }
   }else if(side!=='neutral'){
    const gun=weapon(type==='BB'?'演習主砲':'演習速射砲',1,1,5,{guidance:type==='DD'?'平射':'抛射',range:150,penetration:'F'});
    gun.barrelCount=type==='BB'?2:1;
    u.snapshot.equipmentSnapshots=[gun];u.snapshot.mounts=[{position:'前部',equipmentId:gun.id,count:2},{position:'後部',equipmentId:gun.id,count:1}];
   }
   return u;
  });
  if(pane){
   s.groups=[{id:'screen',name:'第一戦隊',kind:'fleet',parentId:null,flagshipId:'朝霧'}];
   for(const u of s.instances){
    if(u.side!=='ally'||u.instanceId==='天城')continue;
    u.groupId='screen';u.isFormationFlagship=u.instanceId==='朝霧';
    if(u.instanceId==='汐風')u.currentHp=6;
   }
  }
  const id=await createSimulation(s,u=>navalPlacement(u,sampleTerrain(t,u.x,u.y)));
  window.exerciseId=id;window.amaStart(id,pane,entry);
 }catch(e){
  if(entry==='orbit')window.amaMapOrbit(document.getElementById('map-frame').contentWindow,'cancel');
  document.querySelector('#menuIssue').textContent=e.message;
 }
 finally{start.disabled=false;if(review)review.inert=false}
};
