import {EQUIPMENT_HIT_ITEMS} from './equipment-damage-runtime.js?v=visual-support-bridge-1';
import {ensureEquipmentItemRuntime,positionItemId} from './equipment-item-runtime.js?v=visual-support-bridge-1';

const ids=EQUIPMENT_HIT_ITEMS.map(item=>item.id);
const hull=ids.filter(id=>id!=='bridge');
const links={
 front:['middle-1'],
 'middle-1':['front','middle-2','both-sides','bridge'],
 'middle-2':['middle-1','rear','both-sides','bridge'],
 'both-sides':['middle-1','middle-2'],
 rear:['middle-2','tail'],tail:['rear'],bridge:['middle-1','middle-2']
};
const stages=[['損壊','#141920'],['深刻な損傷','#ed6565'],['重損','#ffc64b'],['軽損','#61cd91'],['健全','#58afff']];
function pick(list){
 const n=list.length;
 if(n===1)return list[0];
 const v=new Uint32Array(1);
 do{crypto.getRandomValues(v);}while(v[0]>=2**32-2**32%n);
 return list[v[0]%n];
}
export function hullId(position){
 const id=position?.id??position;
 if(!id)return pick(hull);
 if(id==='sides')return 'both-sides';
 return ids.includes(id)?id:positionItemId(position.label??id);
}
export function sectionCondition(unit,id){
 const max=unit.snapshot.maxHp, hp=unit.shipState?.sections?.[id]??max;
 const [label,color]=stages[hp===0?0:hp===max?4:4*hp<=max?1:2*hp<=max?2:3];
 return {label,color};
}
// Old saves have no impact locations. Missing pools are intact, never derived from hull HP.
export function validateSections(unit){
 const {sections,effects}=unit.shipState;
 if(sections!==undefined&&(!sections||Object.keys(sections).length!==ids.length||
 ids.some(id=>!Number.isSafeInteger(sections[id])||sections[id]<0||sections[id]>unit.snapshot.maxHp)))
  throw Error('艦体区画の保存値が不正です。');
 for(const type of ['fire','flooding']){
  const zones=effects[type]?.zones;
  if(zones!==undefined&&(!Array.isArray(zones)||!zones.length||new Set(zones).size!==zones.length||
   zones.some(id=>!(type==='fire'?ids:hull).includes(id))))throw Error('被災区画の保存値が不正です。');
 }
}
// Derive extra location rolls from the existing command UUID and hit index.
// Never advance the combat RNG just to locate a numeric impact.
function keyedLocation(key,index){
 let h=2166136261;
 for(const c of key+'#'+index)h=Math.imul(h^c.charCodeAt(0),16777619);
 h=Math.imul(h^(h>>>16),0x7feb352d);
 h=Math.imul(h^(h>>>15),0x846ca68b);
 return hull[((h^(h>>>16))>>>0)%hull.length];
}
export function numericSections(damage,positions=[],key){
 return Array.from({length:damage.hitCount},(_,i)=>({
  id:!positions[i]&&key?keyedLocation(key,i):hullId(positions[i]),credits:3*(i<damage.protectedHitCount?1:damage.damagePerUnprotectedHit)
 }));
}
export function impactSections(impacts){
 return impacts.map(hit=>({id:hullId(hit.position),credits:hit.normalCredits}));
}
export function damageSections(unit,hits,turn){
 if(unit.projectileState||unit.branch!=='navy')return;
 const max=unit.snapshot.maxHp;
 let runtime;
 for(const {id,credits} of hits){
  if(!ids.includes(id)||!Number.isSafeInteger(credits)||credits<0)throw Error('区画被害が不正です。');
  if(!credits)continue;
  const hp=unit.shipState.sections??=Object.fromEntries(ids.map(k=>[k,max]));
  const before=hp[id];
  if(!before)continue;
  hp[id]=Math.max(0,before-credits);
  // Each section crosses half strength at most once, including a direct loss.
  const crossed=before*2>max&&hp[id]*2<=max;
  if((crossed||hp[id]===0)&&(unit.equipmentState||unit.snapshot.mounts)){
   runtime??=ensureEquipmentItemRuntime(unit);
   const item=runtime.items[id];
   if(crossed&&!item.damaged&&(id==='bridge'||unit.equipmentState.groups.some(g=>positionItemId(g.position)===id))){
    item.damaged=true;
    item.damagedTurn=turn;
   }
  }
 }
 if(runtime)ensureEquipmentItemRuntime(unit);
}
export function advanceDisasters(unit,previous,turn,choose=pick){
 for(const type of ['fire','flooding']){
  const effect=unit.shipState.effects[type];
  if(!effect||previous[type]?.level==='uncontrolled')continue;
  const zones=effect.zones??=['front'];
  if(type==='fire')damageSections(unit,zones.map(id=>({id,credits:1})),turn);
  if(effect.level==='uncontrolled')continue;
  const adjacent=[...new Set(zones.flatMap(id=>links[id]))].filter(id=>
   !zones.includes(id)&&(type==='fire'||id!=='bridge'));
  if(adjacent.length)zones.push(choose(adjacent));
 }
}
export function sectionHazards(unit,id){
 const labels=[];
 for(const type of ['fire','flooding']){
  const effect=unit.shipState?.effects?.[type];
  if(!effect)continue;
  const index=(effect.zones??['front']).indexOf(id);
  if(index<0)continue;
  const name=type==='fire'?'火災':'浸水';
  labels.push(effect.level==='uncontrolled'?name+'（制御不能）':
   effect.failedControls>=2&&index<effect.failedControls?'深刻な'+name:name);
 }
 return labels;
}
