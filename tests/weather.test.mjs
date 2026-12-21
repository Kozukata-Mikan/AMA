import test from 'node:test';import assert from 'node:assert/strict';
import {normalizeEnvironment,advanceEnvironment,environmentTimeLabel} from '../tactical-map/environment-data.js?v=day-catalog-pas-1';
import {source} from './fixtures.mjs';
import {createSimulation,openSimulation} from '../tactical-map/simulation-store.js?v=visual-support-bridge-1';
import {readSave} from '../js/save-database.js';
import {resetDatabase} from './save-test-environment.mjs';
const memory=()=>{globalThis.localStorage={getItem:()=>null,setItem(){}};};
async function setup(s=source()){await resetDatabase();memory();const id=await createSimulation(s,()=>({valid:true})),store=await openSimulation(id);return{id,store,raw:async()=>JSON.parse(await readSave('junqi-simulation-v1:'+id))};}
import {weatherAlong,localEnvironment,weatherFronts,seaSpeedFactor} from '../tactical-map/environment-data.js';
import {getHitModifiers} from '../tactical-map/weapon-hit-runtime.js';
import {assertAircraftLaunchTime} from '../tactical-map/aviation-time.js';
import {getObserverVisibility} from '../tactical-map/simulation-features.js';
const zone={x:0,y:0,radius:50,weather:'typhoon',bearing:90,speed:60,duration:5};
const env=(...fronts)=>normalizeEnvironment({day:1,time:'12:00',weather:'clear',climate:{fronts,slowShips:true}});
test('zone timing is based on completed rounds, persists across midnight, and expires',()=>{
 const e=env({...zone,delay:1,growth:-20});
 assert.equal(weatherFronts(e).length,0);
 assert.equal(weatherFronts(advanceEnvironment(e,29)).length,0);
 assert.deepEqual(weatherFronts(e,2),weatherFronts(advanceEnvironment(e,60)));
 const [f]=weatherFronts(e,2);
 assert.equal(f.x,60);assert.ok(Math.abs(f.y)<1e-7);assert.equal(f.radius,30);
 assert.equal(weatherFronts(e,4).length,0);
 assert.equal(weatherFronts(env(zone),5).length,0);
 assert.equal(e.climate.age,0);
 assert.equal(weatherFronts(env({...zone,bearing:0}),1)[0].y,-60);
});
test('crossing and tangency count once, including when both endpoints are clear',()=>{
 const e=env(zone,{...zone,weather:'fog'});
 const a={x:-120,y:50},b={x:120,y:50};
 assert.equal(weatherAlong(e,a),'clear');assert.equal(weatherAlong(e,a,b),'typhoon');
 assert.equal(weatherAlong(e,{...a,y:51},{...b,y:51}),'clear');
 for(const [guidance,n] of [['direct',3],['lobbed',3],['radar',0],['inertial',3]]){
  assert.equal(getHitModifiers({guidance,environment:localEnvironment(e,a,b)}).breakdown.weatherPenalties,n);
 }
 assert.equal(seaSpeedFactor(e,a),1);assert.equal(seaSpeedFactor(e,zone),.5);
 assert.throws(()=>assertAircraftLaunchTime({environment:e},{},zone),/台風/);
 assert.doesNotThrow(()=>assertAircraftLaunchTime({environment:e},{},a));
});
test('dynamic weather cannot corrupt older environment saves',()=>{
 assert.deepEqual(normalizeEnvironment({weather:'clear',time:'12:00'}),{day:1,time:'12:00',weather:'clear'});
 for(const value of [{duration:0},{delay:-1},{radius:Infinity},{weather:'???'},{speed:-1},{bearing:361}])
  assert.throws(()=>env({...zone,...value}));
 assert.throws(()=>env(...Array(25).fill(zone)));
});
test('a storm between units affects normal recon, not forced identification or unlimited range',async()=>{
 const s=source();s.environment=env({...zone,x:125,radius:40});
 s.instances[0].snapshot.naval.seaRecon='C';
 const {raw}=await setup(s),state=await raw();
 const [a,b]=state.instances;
 assert.equal(getObserverVisibility(state,a,b),null);
 assert.equal(getObserverVisibility(state,a,{...b,x:100}),'identified');
 a.snapshot.naval.seaRecon='U';assert.ok(getObserverVisibility(state,a,b));
});
test('movement limits, validation and a saved complete weather turn agree',async()=>{
 const s=source();s.environment={...env(zone),time:'23:30'};
 const {store,id,raw}=await setup(s),ref={kind:'unit',id:'a'};
 await store.beginMovement();
 assert.equal(store.getMovementInfo(ref).limit,23);
 await assert.rejects(store.planMovement(ref,25,0));
 await store.planMovement(ref,12,0);await store.resolveMovement();
 for(let i=0;i<6;i++)await store.settleAttackPhase(store.getSceneSnapshot().revision);
 await store.finishSpecialPhase(store.getSceneSnapshot().revision);
 await store.finishTurn(store.getSceneSnapshot().revision);
 const current=(await raw()).environment;
 assert.deepEqual(current,advanceEnvironment(s.environment,30));
 assert.deepEqual((await openSimulation(id)).getSceneSnapshot().environment,current);
});
