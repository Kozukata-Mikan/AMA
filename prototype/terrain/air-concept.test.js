import test from 'node:test';
import assert from 'node:assert/strict';
import {airPlan,drawAir} from './air-concept.js';
import {conceptKit,roles} from './concept-kit.js';

function sample(type='carrier',engines=1,sizeLevel=2,count=2){
 const aircraft={type,engines,loadouts:[{id:'strike',mounts:[{equipmentId:'bomb',count}]}]};
 const mounts=[
  {position:'主動武器',equipmentId:'gun',count:2},
  {position:'自衛武器',equipmentId:'gun',count:1},
  {position:'ポッド',equipmentId:'tank',count:1},
  {position:'ポッド',equipmentId:'ew',count:1}
 ];
 const equipmentSnapshots=[
  {id:'gun',barrelCount:2},{id:'tank',kind:'support',supportEffect:'drop-tank'},
  {id:'ew',kind:'support'},{id:'bomb',guidance:'惯性'}
 ];
 return {branch:'air',observationLevel:'identified',sizeLevel,snapshot:{aircraft,mounts,equipmentSnapshots},aircraftState:{activeLoadoutId:'strike'}};
}
function mesh(u){
 const b=conceptKit();drawAir(b,airPlan(u));return b;
}
test('aircraft read only their observed equipment and active sortie',()=>{
 const u=sample();
 const plan=airPlan(u);
 assert.deepEqual(plan.active,[2,2]);assert.deepEqual(plan.defense,[2]);
 assert.deepEqual(plan.stores,['bomb','bomb']);assert.deepEqual(plan.pods,['tank','pod']);
 u.equipmentState={groups:[{mountIndex:2,consumed:true},{mountIndex:4,remainingAmmo:0}]};
 assert.deepEqual(airPlan(u).pods,['pod']);assert.deepEqual(airPlan(u).stores,['bomb']);
 u.aircraftState.activeLoadoutId=null;
 assert.equal(airPlan(u).payload,0);
 for(const observationLevel of ['classified','shadow','unknown']){
  const concealed={...u,observationLevel};
  assert.equal(airPlan(concealed),null);assert.equal(mesh(concealed).positions.length,0);
 }
 assert.equal(airPlan({...u,branch:'special'}),null);
});
test('large airframes or more than four engines use a flying wing, with ten discrete nacelles',()=>{
 for(const [size,engines,wing] of [[3,4,false],[4,1,true],[5,4,true],[3,5,true],[5,10,true]]){
  assert.equal(airPlan(sample('land',engines,size)).wing,wing);
 }
 const b=conceptKit();let exhausts=0;
 const box=b.box;
 b.box=(...args)=>{if(args[6]==='tip')exhausts++;box(...args)};
 drawAir(b,airPlan(sample('land',10,5)));
 assert.equal(exhausts,10);
});
test('dense stores remain internal when partly used, and doors respond to the actual rack',()=>{
 const u=sample('land',10,5,12);
 const closed=mesh(u);
 assert.equal(airPlan(u).bay,'closed');
 assert.equal(airPlan(u).stores.length,0);
 u.equipmentState={groups:[{mountIndex:0,remainingAmmo:0}]};
 assert.equal(airPlan(u).bay,'closed');
 u.equipmentState.groups.push({mountIndex:4,remainingAmmo:0});
 const after=airPlan(u);
 assert.equal(after.bay,'open');assert.equal(after.remaining,11);
 assert.equal(after.stores.length,0);assert.deepEqual(after.pods,['tank','pod']);
 assert.notDeepEqual(mesh(u).positions,closed.positions);
 u.equipmentState.groups.push(...Array.from({length:11},()=>({mountIndex:4,remainingAmmo:0})));
 assert.equal(airPlan(u).remaining,0);assert.equal(airPlan(u).bay,'open');
});
test('aircraft family silhouettes differ and malformed large counts have a finite geometry budget',()=>{
 const set=new Set();
 for(const type of ['carrier','land','seaplane','rotorcraft','drone','land-drone']){
  const b=mesh(sample(type));set.add(JSON.stringify(b.positions));
  assert.ok(b.materials.every(role=>roles.includes(role)));
 }
 assert.equal(set.size,6);
 const u=sample('land',100000,5,100000);
 for(const m of u.snapshot.mounts)m.count=1e7;
 const b=mesh(u);
 assert.ok(b.positions.every(Number.isFinite));
 assert.ok(b.materials.length<3000);
});
