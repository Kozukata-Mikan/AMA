import test from 'node:test';
import assert from 'node:assert/strict';
import {source,ship} from './fixtures.mjs';
import {createSimulation,openSimulation} from '../tactical-map/simulation-store.js';
import {resetDatabase} from './save-test-environment.mjs';
import {normalizeSpecial,starPath,specialDuel} from '../js/special.js';
import {aircraft,weapon} from './scenarios/carrier-air-strike.mjs';
import {airAttackModes} from '../tactical-map/air-ground-rules.js';
import {initializeCatalog} from '../js/catalog-store.js';
import {readShipProfile} from '../tactical-map/ship-runtime.js';
import {readFiringArc} from '../tactical-map/weapon-firing-arc.js';
function special(){
 const u=ship('star');u.branch=u.snapshot.branch='special';
 u.snapshot.special=normalizeSpecial({star:'7',flight:true,dive:true,maneuverability:'3R',ceiling:26});
 u.snapshot.naval.submergedSpeedKnots=4;
 u.snapshot.mounts=['主動武器','自衛武器','ポッド'].map((position,i)=>({position,equipmentId:'w'+i,count:1}));
 u.snapshot.equipmentSnapshots=u.snapshot.mounts.map(m=>weapon(m.equipmentId,1,1,5));
 return u;
}
async function start(units){
 await resetDatabase();globalThis.localStorage={getItem:()=>null,setItem(){}};
 const s=source();s.instances=units;
 const id=await createSimulation(s,()=>({valid:true}));return {store:await openSimulation(id),id};
}
test('special catalog and star options',()=>{
 globalThis.localStorage={getItem:()=>null,setItem(){}};
 const c=initializeCatalog([]),u=structuredClone(c.units.find(u=>u.branch==='navy'));
 Object.assign(u,{branch:'special',id:'newstar',special:special().snapshot.special,protected:false,defaultSide:'enemy',mounts:[]});
 c.saveUnit(u);c.importJSON(c.exportJSON());const v=c.units.find(t=>t.id===u.id);
 assert.deepEqual(v.special,u.special);assert.equal(v.defaultSide,'enemy');
 for(const star of ['5','6','7'])assert.equal(starPath({special:{star}}).split(' L ').length,2*Number(star));
 assert.throws(()=>normalizeSpecial({regular:false}));
});
test('special submerges and resurfaces under ship rules',async()=>{
 const {store,id}=await start([special()]);
 await store.beginMovement();await store.planMovement({kind:'unit',id:'star'},5,0,{depth:2});await store.resolveMovement();
 const u=(await openSimulation(id)).getSceneSnapshot().instances[0];
 assert.ok(u.underwater);assert.equal(u.depth,2);assert.equal(readShipProfile(u).movementLimit,18);assert.ok(!specialDuel(u));
 for(let i=0;i<6;i++)await store.settleAttackPhase(store.getSceneSnapshot().revision);
 await store.finishSpecialPhase(store.getSceneSnapshot().revision);await store.finishTurn(store.getSceneSnapshot().revision);
 await store.beginMovement();await store.planMovement({kind:'unit',id:'star'},10,0,{altitude:0});await store.resolveMovement();
 assert.equal(store.getSceneSnapshot().instances[0].underwater,false);
});
test('special can fly and duel without becoming an aircraft',async()=>{
 const p=ship('p','enemy',30);p.branch='air';p.snapshot=aircraft('p');p.currentHp=2;p.altitude=10;
 const {store,id}=await start([special(),p]);
 await store.beginMovement();await assert.rejects(store.planMovement({kind:'unit',id:'star'},0,0,{altitude:27}));
 await store.planMovement({kind:'unit',id:'star'},0,0,{altitude:10});await store.resolveMovement();
 const u=store.getSceneSnapshot().instances[0];assert.ok(specialDuel(u));assert.equal(airAttackModes(u).length,6);
 await store.saveAirCombat({actorIds:['star'],targetIds:['p']});await store.settleAttackPhase(store.getSceneSnapshot().revision);
 const saved=JSON.parse(await (await openSimulation(id)).exportSaveJSON()).simulation;
 assert.ok(saved.airCombatRuntime.records[0].duels.length);assert.ok(saved.instances[0].shipState);assert.ok(!saved.instances[0].aircraftState);
});
test('special airborne weapon pod can attack astern',async()=>{
 const a=special();a.altitude=5;const target=ship('b','enemy',0);target.y=10;
 const {store}=await start([a,target]);await store.beginMovement();await store.resolveMovement();
 readFiringArc(a,{position:'ポッド'},target);
 const group=store.getAttackGroupReport('star').groups[2];
 await store.saveAttackCommands({unitId:'star',assignments:[{groupId:group.groupId,targetId:'b',attackMethod:'dive'}]},store.getSceneSnapshot().revision);
 await store.settleAttackPhase(store.getSceneSnapshot().revision);
});
test('special pod support carries aircraft and supports launch',async()=>{
 const {supportEquipmentSeed}=await import('../tactical-map/support-equipment.js');
 const {dispatchAviation}=await import('../tactical-map/aviation-dispatch.js');
 const {aviationRunways,advanceAviationStart}=await import('../tactical-map/aviation-operations.js');
 const a=special();a.altitude=6;
 for(const effect of ['parking-stand','runway','preparation-area']){
  const eq=supportEquipmentSeed().find(e=>e.supportEffect===effect);
  a.snapshot.equipmentSnapshots.push(eq);a.snapshot.mounts.push({position:'ポッド',equipmentId:eq.id,count:effect==='parking-stand'?2:1});
 }
 a.snapshot.aircraftSnapshots=[aircraft('fighter')];a.snapshot.aviationComplement=[{unitId:'fighter',count:1,groupId:null}];
 const {store}=await start([a]);const s=JSON.parse(await store.exportSaveJSON()).simulation;
 const p=s.instances.find(u=>u.branch==='air');assert.ok(p);
 const run=(operation,extra={})=>dispatchAviation(s,{operation,hostId:'star',aircraftIds:[p.instanceId],...extra});
 run('stage',{zone:'preparation'});run('prepare');run('stage',{zone:'runway',runwayId:aviationRunways(s.instances[0])[0].id});
 run('takeoff');s.turn.number++;advanceAviationStart(s);
 assert.equal(p.altitude,7);assert.equal(p.aircraftState.mission,'airborne');
});
test('special flight capability alone grants no maneuver dice, 0R is valid, underwater cannot duel',()=>{
 const p=special();p.altitude=4;
 p.snapshot.special=normalizeSpecial({flight:true});assert.ok(!specialDuel(p));
 p.snapshot.special=normalizeSpecial({flight:true,maneuverability:'0R'});assert.ok(specialDuel(p));
 p.underwater=true;assert.ok(!specialDuel(p));
});
test('land counters alone use a compressed scale starting at the original size',async()=>{
 const {spatialSymbol}=await import('../tactical-map/unit-icon-renderer.js');
 const scale=(branch,sizeLevel)=>spatialSymbol({branch,sizeLevel,snapshot:{}}).mapScale;
 const army=[1,1.22,1.42,1.60,1.76];
 for(let level=1;level<=5;level++){
  const normal=0.275*(1+(level-1)*.5)/6;
  assert.equal(scale('air',level),normal);
  assert.equal(spatialSymbol({...special(),sizeLevel:level}).mapScale,normal);
  assert.equal(scale('army',level),0.275*army[level-1]/6);
 }
 assert.equal(scale('army',1),scale('air',1));
 // For the same silhouette, size 3 covers about twice the area of size 1.
 assert.ok(Math.abs((scale('army',3)/scale('army',1))**2-2)<.03);
});
test('hidden contacts reveal neither silhouette nor size',async()=>{
 const {spatialSymbol,gazeForm}=await import('../tactical-map/unit-icon-renderer.js');
 for(const observationLevel of ['shadow','classified']){
  for(const u of [special(),{branch:'army',sizeLevel:5,snapshot:{}},{branch:'air',sizeLevel:3,snapshot:{}}]){
   assert.deepEqual(spatialSymbol({...u,observationLevel}),{shadow:true});
   assert.equal(gazeForm({...u,observationLevel}),null);
  }
 }
});
test('flying and diving autonomous special units can complete all orders and reload',async()=>{
 for(const z of [5,-3]){
  const u=special();u.side='enemy';u.x=70;u.heading=270;
  if(z>0)u.altitude=z;else{u.depth=-z;u.underwater=true}
  const {store,id}=await start([ship('a'),u]);await store.setEnemyAutonomy(true);
  await store.beginMovement();await store.resolveMovement();
  for(let i=0;i<6;i++)await store.settleAttackPhase(store.getSceneSnapshot().revision);
  await store.finishSpecialPhase(store.getSceneSnapshot().revision);await store.finishTurn(store.getSceneSnapshot().revision);
  const s=JSON.parse(await (await openSimulation(id)).exportSaveJSON()).simulation;
  assert.equal(s.turn.number,2);assert.ok(s.instances[1].snapshot.special);
  if(z>0)assert.ok(s.settlementRuntime.attackRecords.some(r=>r.hitReports.some(h=>h.unitId==='star')));
 }
});
