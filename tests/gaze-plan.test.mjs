import test from 'node:test';
import assert from 'node:assert/strict';
import {layoutOf,deckCounts} from '../tactical-map/gaze-layout.js';
import {airPlan,armyPlan,navalPlan} from '../tactical-map/gaze-plan.js';
import {gazeForm} from '../tactical-map/unit-icon-renderer.js';
import {buildPhaseReplay} from '../tactical-map/battle-replay-data.js';
import {aircraft} from './scenarios/carrier-air-strike.mjs';
import {ensureEquipmentRuntime} from '../tactical-map/equipment-runtime.js';

const visible={observationLevel:'identified',observationOwn:true,side:'ally'};
const ship={...visible,instanceId:'ship',branch:'navy',snapshot:{naval:{iconType:'carrier',kind:'surface'}}};
const army={...visible,instanceId:'army',branch:'army',currentHp:4,snapshot:{army:{type:'tank'},maxHp:8,
 mounts:[{position:'打撃',count:5}]},armyState:{sections:[{name:'指揮',hp:3},{name:'打撃',hp:1}]}};
function wing(count){
 const snapshot=aircraft('試験機',{engines:10});
 snapshot.aircraft.loadouts[0].mounts[0].count=count;
 const u={...visible,instanceId:'wing',branch:'air',sizeLevel:5,snapshot,aircraftState:{activeLoadoutId:'strike'}};
 ensureEquipmentRuntime(u);
 return u;
}
test('observed layouts keep their original fields and embed the same pure model plans as the catalogue',()=>{
 const plane=wing(12);
 for(const [u,plan] of [[ship,navalPlan(ship)],[army,armyPlan(army)],[plane,airPlan(plane)]]){
  const layout=layoutOf(u);
  assert.deepEqual(layout.plan,{branch:u.branch,...plan});
  assert.deepEqual(gazeForm(u).layout,layout);
 }
 assert.equal(layoutOf(plane).engines,8);
 assert.equal(layoutOf(plane).plan.engines,10);
 assert.equal(layoutOf(army).rear,3);
 assert.equal(layoutOf({branch:'navy'}).plan,undefined);
 assert.deepEqual(layoutOf({branch:'special',snapshot:{special:{star:7}}}),{star:7});
 assert.equal(layoutOf({branch:'building',snapshot:{building:{kind:'airport'}}}).plan,undefined);
});
test('classified, shadow, projectile and foreign runtime state cannot request private geometry',()=>{
 for(const u of [ship,army,wing(12)]){
  for(const observationLevel of ['classified','shadow','unknown'])assert.equal(layoutOf({...u,observationLevel}),undefined);
  assert.equal(layoutOf({...u,projectileState:{}}),undefined);
 }
 const foreign={...wing(12),observationOwn:false};
 assert.equal(layoutOf(foreign).plan.bay,null);
 assert.deepEqual(layoutOf(foreign).stores,[]);
 assert.equal(layoutOf({...ship,observationOwn:false},4).plan.deck,0);
 assert.equal(deckCounts([{...foreign,aircraftState:{hostId:'ship',mission:'ready'}}]).size,0);
 const hiddenLoss={...army,observationOwn:false,armyState:{sections:[{name:'打撃',hp:0}]}};
 assert.equal(layoutOf(hiddenLoss).plan.sections[2],true);
});
function replay(before,after){
 const hitReports=before.slice(1,3).map(u=>({unitId:'wing',targetId:u.instanceId,hit:{hitCount:1}}));
 const record={turnNumber:3,phaseId:'order-2',hitReports};
 const state={instances:after,settlementRuntime:{attackRecords:[record]}};
 const scene={groups:[],turn:{number:3,phaseId:'order-2'}};
 return buildPhaseReplay(state,{...scene,instances:before},{...scene,instances:after}).units;
}
test('replay preserves distinct observed before and after plans for release, deck loss and army damage',()=>{
 for(const count of [2,12]){
  const before=[wing(count),ship,army,{...visible,instanceId:'ready',aircraftState:{hostId:'ship',mission:'ready'}}];
  const after=structuredClone(before.slice(0,3));
  after[0].equipmentState.groups.find(g=>g.position==='掛載').remainingAmmo=0;
  after[2].armyState.sections[1].hp=0;
  const [plane,host,unit]=replay(before,after);
  const pre=plane.beforeLayout.plan,post=gazeForm(plane).layout.plan;
  assert.equal(pre.remaining,count);assert.equal(post.remaining,count-1);
  if(count===2){assert.equal(pre.stores.length,2);assert.equal(post.stores.length,1)}
  else {assert.equal(pre.bay,'closed');assert.equal(post.bay,'open')}
  assert.equal(host.beforeLayout.plan.deck,1);assert.equal(host.gazeLayout.plan.deck,0);
  assert.equal(unit.beforeLayout.plan.sections[2],true);assert.equal(unit.gazeLayout.plan.sections[2],false);
  const hidden={...after[2],observationLevel:'classified',observationOwn:false,snapshot:{}};
  const target=replay(before,[after[0],after[1],hidden])[2];
  assert.equal(target.gazeLayout,undefined);assert.equal(target.beforeLayout,undefined);
 }
});
