import {source,ship} from '../../tests/fixtures.mjs';
import {createSimulation} from '../../tactical-map/simulation-store.js?v=595';
import {sampleTerrain,createDemoTerrain,gridPosition} from '../../tactical-map/terrain-data.js';
import {navalPlacement} from '../../tactical-map/naval-kind.js';
import {weapon,host,aircraft} from '../../tests/scenarios/carrier-air-strike.mjs';
import {supportEquipmentSeed} from '../../tactical-map/support-equipment.js';
const start=document.getElementById('trialLaunch');
start.onclick=async()=>{
 start.disabled=true;
 try{
  const s=source();s.terrain=createDemoTerrain();s.name='汐見海峡 ／ 表示演習';
  const t=s.terrain;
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
  s.environment.time='19:15';
  s.instances=[
   ['汐風','ally',-48,29,35,2,'DD'],['朝霧','ally',-10,49,30,4,'BB'],
   ['天城','ally',-20,85,28,4,'CV'],['水無月','ally',-3,-12,46,2,'DD'],
   ['夕鶴','enemy',40,-31,216,3,'CA'],['千鳥','enemy',26,2,204,2,'DD'],
   ['磯波','enemy',67,5,201,2,'DD'],['灯台船','neutral',-62,-54,150,2,'DD']
  ].map(([name,side,x,y,heading,sizeLevel,type])=>{
   const u=type==='CV'?host(name,side,x,{templates:[aircraft('飛燕隊')],counts:[6],runways:1}):ship(name,side,x);
   Object.assign(u,{y,heading,sizeLevel});u.snapshot.sizeLevel=sizeLevel;u.snapshot.naval.type=type;
   if(type==='CV'){
    u.snapshot.naval.speedKnots=22;
    u.snapshot.maxHp=u.currentHp=16;
    const station=supportEquipmentSeed().find(e=>e.supportEffect==='supply-station');
    u.snapshot.equipmentSnapshots.push(station);
    u.snapshot.mounts.push({equipmentId:station.id,position:'後部',count:1});
   }else if(side!=='neutral'){
    const gun=weapon(type==='BB'?'演習主砲':'演習速射砲',1,1,5,{guidance:type==='DD'?'平射':'抛射',range:150,penetration:'F'});
    gun.barrelCount=type==='BB'?2:1;
    u.snapshot.equipmentSnapshots=[gun];u.snapshot.mounts=[{position:'前部',equipmentId:gun.id,count:2},{position:'後部',equipmentId:gun.id,count:1}];
   }
   return u;
  });
  const id=await createSimulation(s,u=>navalPlacement(u,sampleTerrain(t,u.x,u.y)));
  window.exerciseId=id;window.amaStart(id);
 }catch(e){document.querySelector('#menuIssue').textContent=e.message}
 finally{start.disabled=false}
};
