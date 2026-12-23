import {conceptKit} from './concept-kit.js';
import {navalPlan,drawNavy} from './naval-concept.js';
import {airPlan,drawAir} from './air-concept.js';
import {armyPlan,drawArmy} from './army-concept.js';
import {ARMY_TYPES,SECTIONS} from '../../js/army.js';
export {SECTIONS};
export const labels={
 navy:[['armored','装甲艦'],['combat','戦闘艦'],['carrier','航空艦'],['recon','偵察艦'],['auxiliary','補助艦']],
 air:[['land','陸上機'],['carrier','艦載機'],['seaplane','水上機'],['rotorcraft','回転翼機'],['drone','無人機'],['land-drone','陸上無人機']],
 army:ARMY_TYPES
};
export const defaults={
 navy:{type:'armored',domain:'surface',size:4,fore:2,barrels:2,beam:18,stern:1,gun:'抛射',support:true},
 air:{type:'land',size:5,engines:10,guns:2,self:1,load:12,kind:'慣性',pods:true,expended:false},
 army:{type:'heavy',size:4,ratio:100,zones:SECTIONS.map(()=>true)}
};
export const angles={navy:[2.10,.419],air:[-2.7,.59],army:[2.16,.599]};
export function specimen(branch,d){
 const snapshot={branch,sizeLevel:d.size,mounts:[],equipmentSnapshots:[]};
 const u={branch,snapshot,sizeLevel:d.size,observationLevel:'identified'};
 function item(position,count,guidance,barrelCount=1,supportEffect){
  if(!count)return;
  const id='sample-'+snapshot.equipmentSnapshots.length;
  snapshot.equipmentSnapshots.push({id,kind:supportEffect?'support':'weapon',guidance,barrelCount,supportEffect});
  snapshot.mounts.push({position,equipmentId:id,count});
 }
 if(branch==='navy'){
  snapshot.naval={iconType:d.type,kind:d.domain};
  item('前部',d.fore,d.gun,d.barrels);item('後部',d.stern,d.gun,d.barrels);
  item('両舷',d.beam,'平射',2);
  if(d.support){
   item('艦橋',1,null,0,'searchlight');item('艦橋',1,null,0,'smoke-generator');
   item('尾部',1,null,0,d.type==='auxiliary'?'repair-station':'catapult');
  }
  u.deck=d.type==='carrier'?5:0;
 }else if(branch==='air'){
  snapshot.aircraft={engines:d.engines,type:d.type,loadouts:[]};
  item('主動武器',d.guns,'平射',1);item('自衛武器',d.self,'平射',2);
  if(d.pods)item('ポッド',2,null,0,'electronic-warfare');
  if(d.load){
   const mountIndex=snapshot.mounts.length;
   item('掛載',d.load,d.kind);
   snapshot.aircraft.loadouts=[{id:'load',mounts:[snapshot.mounts.pop()]}];
   u.aircraftState={activeLoadoutId:'load'};
   u.equipmentState={groups:Array.from({length:d.load},()=>({mountIndex,initialAmmo:1,remainingAmmo:d.expended?0:1}))};
  }
 }else{
  snapshot.army={type:d.type};snapshot.maxHp=100;u.currentHp=d.ratio;
  u.armyState={sections:SECTIONS.map((name,i)=>({name,hp:+d.zones[i]}))};
 }
 return u;
}
export function layoutMesh(u){
 const plan=u.branch==='navy'?navalPlan(u,u.deck):u.branch==='air'?airPlan(u):armyPlan(u);
 if(!plan)throw Error('未識別の部隊は立体表示できません。');
 const model=conceptKit();
 ({navy:drawNavy,air:drawAir,army:drawArmy})[u.branch](model,plan);
 return {plan,model};
}
export function catalogueSample(catalogue,index,load,expended=false){
 const unit=catalogue.units[index],branch=unit.branch;
 const snapshot={...unit,equipmentSnapshots:catalogue.equipment};
 const u={branch,sizeLevel:unit.sizeLevel,snapshot,observationLevel:'identified'};
 if(branch==='navy')u.deck=(unit.aviationComplement??[]).reduce((a,b)=>a+(Number(b.count)||0),0);
 if(branch==='air'){
  const stores=unit.aircraft.loadouts?.[load];
  if(stores){
   u.aircraftState={activeLoadoutId:stores.id};
   if(expended)u.equipmentState={groups:stores.mounts.flatMap((m,i)=>Array.from({length:Math.min(300,m.count)},()=>({mountIndex:(unit.mounts?.length??0)+i,initialAmmo:1,remainingAmmo:0})))};
  }
 }
 return u;
}
