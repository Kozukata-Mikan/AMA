import test from 'node:test';
import assert from 'node:assert/strict';
import {source,ship} from './fixtures.mjs';
import {resetDatabase} from './save-test-environment.mjs';
import {createSimulation,openSimulation} from '../tactical-map/simulation-store.js';
import {weapon} from './scenarios/carrier-air-strike.mjs';
import {ensureArmy,armyHits,nextArmyRound} from '../tactical-map/army-runtime.js';
import {groundRoute} from '../tactical-map/army-route.js';
import {applyBrush,sampleTerrain,validateTerrain} from '../tactical-map/terrain-data.js';
import {cargoSize,operateTransport} from '../tactical-map/transport-hold.js';
import {ARMY_TYPES,armyPath} from '../js/army.js';
import {readFiringArc} from '../tactical-map/weapon-firing-arc.js';

function army(id='a',side='ally',x=0,type='infantry'){
 const u=ship(id,side,x);
 u.branch=u.snapshot.branch='army';
 u.snapshot.army={type,morale:100};
 u.snapshot.equipmentSnapshots=[weapon('demo',3,2,5)];
 u.snapshot.mounts=[{position:'戦闘',equipmentId:'demo',count:1}];
 return u;
}
test('army game round with movement, saved order, morale on attack, load and turn end',async()=>{
 await resetDatabase();globalThis.localStorage={getItem:()=>null,setItem(){}};
 const scene=source();scene.terrain.heights.fill(3);scene.instances=[army(),army('b','enemy',60)];
 const id=await createSimulation(scene,()=>({valid:true}));
 const store=await openSimulation(id);
 await store.beginMovement();
 await store.planMovement({kind:'unit',id:'a'},10,0);
 await store.resolveMovement();
 assert.equal(store.getSceneSnapshot().instances[0].x,10);
 const group=store.getAttackGroupReport('a').groups[0];
 await store.saveAttackCommands({unitId:'a',assignments:[{groupId:group.groupId,targetId:'b'}]},store.getSceneSnapshot().revision);
 for(let i=0;i<6;i++)await store.settleAttackPhase(store.getSceneSnapshot().revision);
 const loaded=await openSimulation(id);
 const b=JSON.parse(await loaded.exportSaveJSON()).simulation.instances[1];
 assert.equal(b.armyState.morale,95-(10-b.currentHp)*5);
 await loaded.finishSpecialPhase(loaded.getSceneSnapshot().revision);
 await loaded.finishTurn(loaded.getSceneSnapshot().revision);
});
test('army layout, command transfer, morale loss and city recovery',()=>{
 const u=army();u.snapshot.maxHp=u.currentHp=11;
 u.snapshot.mounts.push(...['指揮','指揮','防空'].map(position=>({position})));
 ensureArmy(u);
 const s=u.armyState;
 assert.deepEqual(s.sections.map(p=>p.hp),[3,3,5]);
 armyHits(u,[{damage:20}],{turnNumber:1},()=>.95);
 assert.equal(u.currentHp,6);assert.equal(s.morale,70);assert.equal(s.disorder,'retreat');
 armyHits(u,[],{turnNumber:1});assert.equal(s.morale,70);
 const scene={instances:[u,{branch:'building',x:0,y:0,currentHp:1,snapshot:{building:{kind:'city'}}}],turn:{number:2}};
 nextArmyRound(scene,()=>0);assert.deepEqual(s.sections.map(p=>p.hp),[2,3,1]);assert.equal(s.disorder,null);
 scene.turn.number=3;nextArmyRound(scene);assert.equal(s.morale,70);
 scene.turn.number=4;nextArmyRound(scene);assert.equal(s.morale,80);
});
test('distinct symbols, forward sectors and cargo size',()=>{
 assert.equal(new Set(ARMY_TYPES.map(([type])=>armyPath({army:{type}}))).size,12);
 const a=army();a.sizeLevel=4;a.snapshot.maxHp=15;assert.equal(cargoSize(a),60);
 assert.throws(()=>readFiringArc(a,{position:'打撃'},{x:1,y:0}));
 readFiringArc(a,{position:'火力支援'},{x:1,y:0});
 readFiringArc(a,{position:'指揮'},{x:0,y:1});
});
test('road and river layers, real contour interval, amphibious and pontoon',()=>{
 const t=source().terrain;t.heights.fill(3);
 const a=army('a','ally',0,'tank'),route=[a,{x:30,y:0}],cost=()=>groundRoute(t,a,route,1);
 ensureArmy(a);
 const paint=(mode,radius=5)=>applyBrush(t,{x:15,y:0},{mode,radius,target:0,strength:1});
 assert.equal(cost(),60);
 t.heights[40*81+42]=8;
 assert.throws(cost,/等高線/);
 a.snapshot.army.type='mountain';assert.equal(cost(),30);
 a.snapshot.army.type='infantry';assert.equal(cost(),60);
 paint('river');assert.throws(cost,/渡河/);
 const provider=ship('p','ally',1);
 provider.snapshot.mounts=[{equipmentId:'p',count:1}];
 provider.snapshot.equipmentSnapshots=[{id:'p',kind:'support',supportEffect:'pontoon'}];
 const scene={instances:[provider,a],controls:{observationSide:'ally'},turn:{phaseId:'movement',number:1}};
 operateTransport(scene,{operation:'bridge',hostId:'p',unitIds:['a']});
 assert.equal(cost(),60);
 assert.throws(()=>groundRoute(t,a,route,2),/渡河/);
 a.snapshot.army.type='tank';paint('road',25);assert.equal(cost(),30);
 assert.equal(sampleTerrain(validateTerrain(t),15,0).road,true);
 paint('eraseRoad',25);assert.equal(sampleTerrain(t,15,0).kind,'river');
 t.heights.fill(-1);t.shallows.fill(1);
 assert.throws(cost);a.snapshot.army.type='marine';assert.equal(cost(),30);
 t.shallows.fill(0);assert.throws(cost);
});
test('60 spaces required, transfer and vertical drop on land or water',()=>{
 for(const land of [true,false]){
  const scene=source(),a=army('x','ally',1,'assault');
  a.sizeLevel=4;a.currentHp=a.snapshot.maxHp=15;ensureArmy(a);
  scene.controls={observationSide:'ally'};scene.turn={phaseId:'special',number:1};
  if(land)scene.terrain.heights.fill(2);
  const h=ship('h'),p=ship('p','ally',5);
  for(const host of [h,p]){
    host.snapshot.mounts=[{equipmentId:'hold',count:59}];
    host.snapshot.equipmentSnapshots=[{id:'hold',kind:'support',supportEffect:'transport-hold'}];
  }
  p.branch='air';p.aircraftState={status:'operational',mission:'airborne'};
  scene.instances=[a,h,p];
  const run=(operation,hostId='h')=>operateTransport(scene,{operation,hostId,unitIds:['x'],receiverId:'p'});
  assert.throws(()=>run('load'));h.snapshot.mounts[0].count=60;run('load');
  assert.throws(()=>run('transfer'));p.snapshot.mounts[0].count=60;run('transfer');
  run('drop','p');assert.equal(a.x,5);assert.equal(a.currentHp,land?15:0);
 }
});
test('broken morale blocks orders, retreats or resolves confusion automatically',async()=>{
 for(const disorder of ['retreat','confused']){
  await resetDatabase();globalThis.localStorage={getItem:()=>null,setItem(){}};
  const scene=source();scene.terrain.heights.fill(3);scene.instances=[army(),army('b','enemy',55)];
  const a=scene.instances[0];ensureArmy(a);Object.assign(a.armyState,{morale:0,lastLoss:1,disorder,status:disorder});
  const id=await createSimulation(scene,()=>({valid:true}));const store=await openSimulation(id);
  await store.beginMovement();
  await assert.rejects(store.planMovement({kind:'unit',id:'a'},2,0));
  await store.resolveMovement();
  const unit=store.getSceneSnapshot().instances.find(u=>u.instanceId==='a');
  assert.equal(Math.hypot(unit.x,unit.y)>0,disorder==='retreat');
  for(let i=0;i<6;i++)await store.settleAttackPhase(store.getSceneSnapshot().revision);
 }
});
test('disruption cancels previously queued manual commands before automatic planning',async()=>{
 const {filterUnreachableAttackCommands}=await import('../tactical-map/simulation-settlement.js');
 const scene=source(),unit=army();scene.instances=[unit];ensureArmy(unit);
 for(const disorder of ['retreat','confused']){
  unit.armyState.disorder=disorder;
  const result=filterUnreachableAttackCommands(scene,[{unitId:unit.instanceId,id:'queued'}]);
  assert.equal(result.skipped[0].commandId,'queued');
 }
});
