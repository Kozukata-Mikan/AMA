import test from 'node:test';
import assert from 'node:assert/strict';
import {source,ship} from './fixtures.mjs';
import {weapon} from './scenarios/carrier-air-strike.mjs';
import {resetDatabase} from './save-test-environment.mjs';
import {createSimulation,openSimulation} from '../tactical-map/simulation-store.js';
import {ensureUnitCombatRuntime} from '../tactical-map/equipment-runtime.js';
import {ensureShipRuntime} from '../tactical-map/ship-runtime.js';
import {planAutonomousSupports} from '../tactical-map/simulation-support.js';
import {selectContact} from '../tactical-map/autonomous-decisions.js';
function arm(u,count=1,scope='単体'){
 u.snapshot.equipmentSnapshots=[weapon('gun',1,4,5,{range:120,guidance:'数控',scope,penetration:'S'})];
 u.snapshot.mounts=[{equipmentId:'gun',position:'中部①',count}];return u;
}
async function run(units,ground=false,rounds=0){
 await resetDatabase();globalThis.localStorage={getItem:()=>null,setItem(){}};
 const s=source();s.instances=units;if(ground)s.terrain.heights.fill(3);
 const id=await createSimulation(s,()=>({valid:true})),store=await openSimulation(id);
 await store.setEnemyAutonomy(true);
 for(let n=0;n<Math.max(rounds,1);n++){
  await store.beginMovement();await store.resolveMovement();
  for(let j=0;j<(rounds?6:1);j++)await store.settleAttackPhase(store.getSceneSnapshot().revision);
  if(rounds){
   await store.finishSpecialPhase(store.getSceneSnapshot().revision);
   await store.finishTurn(store.getSceneSnapshot().revision);
  }
 }
 return JSON.parse(await (await openSimulation(id)).exportSaveJSON()).simulation;
}
test('fire reservations split simultaneous batteries without changing hull damage rules',async()=>{
 const a=ship('a');a.currentHp=a.snapshot.maxHp=1;
 const b=arm(ship('b','enemy',50),2),c=ship('c','ally',-7);
 const s=await run([a,b,c]);
 const hits=s.settlementRuntime.attackRecords[0].hitReports;
 assert.deepEqual(new Set(hits.map(h=>h.targetId)),new Set(['a','c']));
});
test('blast planner avoids friendly splash and uses a safe known point',async()=>{
 const a=ship('a'),b=arm(ship('b','enemy',50),1,'範囲（全体）'),c=ship('c','ally',-10),friend=ship('f','enemy',2);
 const s=await run([a,b,c,friend]);
 assert.deepEqual(s.settlementRuntime.attackRecords[0].hitReports.map(h=>h.targetId),['c']);
});
test('distant neutral holds, close neutral evades, neither initiates fire',async()=>{
 for(const x of [50,160]){
  const n=arm(ship('n','neutral',x));n.snapshot.naval.seaRecon='A';
  const s=await run([ship('a'),n]);assert.equal(s.settlementRuntime.attackRecords[0].hitReports.length,0);
  const end=s.instances[1].x;assert.ok(x===50?end>x:end===x);
 }
});
test('carrier withdraws from close danger, while a classified contact cannot be fired on',async()=>{
 const b=arm(ship('b','enemy',50));b.snapshot.naval.iconType='carrier';
 assert.ok((await run([ship('a'),b])).instances[1].x>50);
 b.x=110;b.snapshot.naval.seaRecon='B';b.snapshot.naval.iconType='combat';b.snapshot.naval.speedKnots=1;
 const s=await run([ship('a'),b]);assert.equal(s.settlementRuntime.attackRecords[0].hitReports.length,0);
});
test('army uses real movement and settlement and stays out of water',async()=>{
 const a=ship('a'),b=arm(ship('b','enemy',90));
 for(const u of [a,b]){u.branch=u.snapshot.branch='army';u.snapshot.army={type:'infantry',morale:100}}
 b.snapshot.mounts[0].position='戦闘';
 const s=await run([a,b],true,2);assert.ok(s.instances[1].x<90);assert.equal(s.turn.number,3);
 assert.ok(s.settlementRuntime.attackRecords.some(r=>r.hitReports.some(h=>h.unitId==='b')));
});
test('supply prioritizes empty ammunition over list order and skips minor expenditure',()=>{
 const station=ship('s','enemy',0);station.snapshot.equipmentSnapshots=[{kind:'support',id:'sup',supportEffect:'supply-station'}];
 station.snapshot.mounts=[{position:'前部',equipmentId:'sup',count:1}];
 const a=arm(ship('a','enemy',1)),b=arm(ship('b','enemy',4));
 const instances=[station,a,b];for(const u of instances){ensureUnitCombatRuntime(u);ensureShipRuntime(u)}
 a.equipmentState.groups[0].remainingAmmo=350;b.equipmentState.groups[0].remainingAmmo=0;
 const scene={instances,controls:{enemyAutonomy:true},turn:{number:1,phaseId:'special'}};
 planAutonomousSupports(scene);assert.equal(scene.supportRuntime.tasks[0].targetId,'b');
});
test('switch only for meaningful distance improvement',()=>{
 const a=ship('a'),b=ship('b','enemy',90),c=ship('c','enemy',100);
 assert.equal(selectContact(a,[b,c],'c'),c);b.x=60;assert.equal(selectContact(a,[b,c],'c'),b);
});
test('two autonomous ships close to support range without crossing and resupply after movement',async()=>{
 const provider=ship('tender','enemy',0),client=arm(ship('empty','enemy',40));
 provider.snapshot.equipmentSnapshots=[{id:'supply',kind:'support',name:'補給所',supportEffect:'supply-station'}];
 provider.snapshot.mounts=[{equipmentId:'supply',position:'前部',count:1}];
 ensureUnitCombatRuntime(client);client.equipmentState.groups[0].remainingAmmo=0;
 const s=await run([ship('distant','ally',-250),provider,client],false,1);
 const [,a,b]=s.instances;
 assert.ok(a.x<b.x&&b.x-a.x<=12.5,JSON.stringify([a.x,b.x]));
 assert.equal(b.equipmentState.groups[0].remainingAmmo,150);
});
