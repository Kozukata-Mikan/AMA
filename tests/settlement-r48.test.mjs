import test from 'node:test';
import assert from 'node:assert/strict';
import {source,ship} from './fixtures.mjs';
import {ensureShipRuntime} from '../tactical-map/ship-runtime.js';
import {ensureUnitCombatRuntime} from '../tactical-map/equipment-runtime.js';
import {getObservedScene} from '../tactical-map/simulation-features.js?v=5920';
import {assertPlannedBroadsideQuotas,createBroadsideReservations} from '../tactical-map/weapon-firing-arc.js?v=blast-area-1';

const outcome = fn => {
  try { fn(); return 'accepted'; }
  catch (e) { return e.code ?? e.message; }
};

test('R4.8 incremental reservations match full rechecks across actors, prior fire, range draws and rejected commands',()=>{
  const actors=['a','b','c'].map(instanceId=>({
    instanceId,branch:'navy',x:0,y:0,heading:0,
    equipmentState:{groups:Array.from({length:5},(_,i)=>({id:'g'+i,position:'両舷',mountIndex:0}))}
  }));
  const scene={turn:{number:3},instances:[...actors,{instanceId:'L',x:-10,y:0},{instanceId:'R',x:10,y:0}]};
  const records=[
    {turnNumber:2,resourceReports:[{unitId:'stale'}]},
    {turnNumber:3,resourceReports:[{unitId:'a',groupId:'g0',firingSides:['left']}]},
    {turnNumber:3,resourceReports:[{unitId:'b',groupId:'g0',firingSides:['right']}]}
  ];
  const single={kind:'single'};
  const range={kind:'range',range:{scope:{mode:'random',maximumTargets:1},eligibleIds:['L','R']}};
  const initial={unitId:'a',commandId:'a1',groupId:'g1',targetId:'L'};
  const entries=[initial],checks=[single];
  const reserve=createBroadsideReservations(scene,records,entries,checks);
  const step=(unitId,groupId,targetId,check=single,commandId=unitId+groupId)=>{
    const entry={unitId,commandId,groupId:'g'+groupId,targetId};
    const expected=outcome(()=>assertPlannedBroadsideQuotas(scene,[...entries,entry],[...checks,check],records));
    assert.equal(outcome(()=>reserve(scene,entry,check)),expected);
    if(expected==='accepted'){entries.push(entry);checks.push(check)}
    return expected;
  };
  assert.equal(step('b',1,'R',single,'a1'),'射界の投射対象記録が不正です。');
  assert.equal(step('b',99,'R',range,'a1'),'射界の装備組を確認できません。');
  step('b',1,'R'); step('a',2,'L'); step('c',0,'L',range);
  assert.equal(step('a',3,'L',range),'BROADSIDE_QUOTA');
  assert.equal(step('a',3,'R'),'accepted');
  step('b',2,'R',range); step('c',1,'L',range);
  assert.equal(step('b',3,'R'),'BROADSIDE_QUOTA');
  assert.equal(step('b',3,'L'),'accepted');
  assert.throws(()=>createBroadsideReservations(scene,[{turnNumber:3,resourceReports:[{unitId:'c',groupId:'g1'}]}]),/側別記録/);
});

test('R4.8 appending one attack never rescans previously checked unrelated actors',()=>{
  let reads=0;
  const actors=Array.from({length:240},(_,i)=>({
    instanceId:'a'+i,branch:'navy',x:0,y:0,heading:0,
    equipmentState:{groups:[{id:'g',mountIndex:0,get position(){reads++;return '前部'}}]}
  }));
  const scene={turn:{number:1},instances:[...actors,{instanceId:'t',x:0,y:-1}]};
  const reserve=createBroadsideReservations(scene);
  for (const {instanceId:id} of actors)
    reserve(scene,{commandId:id,unitId:id,groupId:'g',targetId:'t'},{kind:'single'});
  assert.ok(reads <= actors.length*3, String(reads));
});

test('R4.8 observed trees keep hidden parents private, filter tasks and preserve order after contact',()=>{
  const s=source();
  s.controls={enemyAutonomy:false,observationSide:'ally'};
  s.turn={number:1,phaseId:'order-5',elapsedMinutes:0};
  s.groups=['outer','mine','foreign','child','empty'].map((id,i)=>({
    id,name:id,kind:'formation',parentId:[null,'outer','outer','foreign',null][i],
    formation:{version:1,overview:'public',positions:[{private:id}]}
  }));
  const [a,b]=s.instances;
  a.groupId='mine';b.groupId='child';
  s.instances.push(ship('escort','ally',10));
  for(const u of s.instances){ensureShipRuntime(u);ensureUnitCombatRuntime(u)}
  s.movementPlans=[{memberIds:['a','escort']},{memberIds:['a','b']}];
  s.rescueTasks=[{rescuerId:'a',targetId:'b',itemId:'foreignSecret'},
    {rescuerId:'b',targetId:'a',itemId:'own'},{rescuerId:'b',targetId:'b'}];
  let v=getObservedScene(s);
  assert.deepEqual(v.groups.map(g=>g.id),['mine']);
  assert.equal(v.groups[0].parentId,null);
  assert.deepEqual(v.movementPlans,[s.movementPlans[0]]);
  assert.deepEqual(v.rescueTasks.map(r=>r.itemId),[null,'own']);
  assert.equal(v.rescueTasks[0].targetId,null);
  b.x=30;v=getObservedScene(s);
  assert.deepEqual(v.groups.map(g=>g.id),['mine','outer','foreign','child']);
  assert.equal(v.groups[0].parentId,'outer');
  for(const g of v.groups.slice(1)){
    assert.ok(g.observationForeign);
    assert.deepEqual(g.formation.positions,[]);
  }
  s.groups[0].parentId='child';
  assert.deepEqual(getObservedScene(s).groups.map(g=>g.id),['mine','outer','foreign','child']);
});
