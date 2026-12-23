import test from 'node:test';
import assert from 'node:assert/strict';
import {source,ship} from './fixtures.mjs';
import {weapon} from './scenarios/carrier-air-strike.mjs';
import {resetDatabase} from './save-test-environment.mjs';
import {readSave} from '../js/save-database.js';
import {createSimulation,openSimulation} from '../tactical-map/simulation-store.js';
import {buildPhaseReplay,replayShots} from '../tactical-map/battle-replay-data.js';
import {ensureUnitCombatRuntime} from '../tactical-map/equipment-runtime.js';
import {captureAttackPhaseStart} from '../tactical-map/simulation-attack-batch.js';
import {settleAttackPhase} from '../tactical-map/simulation-settlement.js';
import {getObservedScene} from '../tactical-map/simulation-features.js';

const eventsOf=replay=>replay.battles.flatMap(b=>b.events);
const settle=store=>store.settleAttackPhase(store.getSceneSnapshot().revision);

async function dueAttack(x,penetration='A'){
  await resetDatabase();
  globalThis.localStorage={getItem:()=>null,setItem(){}};
  const scene=source(),[a,b]=scene.instances;
  b.x=40;
  const w=weapon('ballistic',2,1,3,{guidance:'惯性（大型）',range:1000,penetration});
  a.snapshot.equipmentSnapshots=[w];
  a.snapshot.mounts=[{equipmentId:w.id,position:'中部①',count:1}];
  const id=await createSimulation(scene,()=>({valid:true}));
  let store=await openSimulation(id);
  await store.beginMovement();
  await store.resolveMovement();
  await settle(store);
  await settle(store);
  const groupId=store.getAttackGroupReport('a').groups[0].groupId;
  const targetRef={kind:'point',x,y:0,z:0};
  await store.saveAttackCommands({unitId:'a',assignments:[{groupId,targetRef}]},store.getSceneSnapshot().revision);
  const {replay}=await settle(store);
  assert.equal(replay.turnNumber,1);
  assert.equal(replay.phaseId,'order-3');
  const events=eventsOf(replay);
  assert.equal(events.length,1,'launch selection must not create an immediate empty blast');
  const [launch]=events;
  assert.equal(launch.actorId,'a');
  assert.equal(launch.guidance,'慣性（大型）');
  assert.equal(launch.pendingImpact,true);
  assert.equal(launch.blast,undefined);
  assert.equal(launch.reentry,undefined);
  const missile=replay.units.find(u=>u.instanceId===launch.targetId);
  assert.equal(missile.observationLevel,'identified');
  assert.deepEqual(missile.projectileState,{visible:true});
  assert.ok(missile.altitude>=200&&missile.altitude<=300);

  store=await openSimulation(id);
  for(let i=0;i<3;i++)assert.deepEqual((await settle(store)).replay.battles,[]);
  await store.finishSpecialPhase(store.getSceneSnapshot().revision);
  await store.finishTurn(store.getSceneSnapshot().revision);
  await store.beginMovement();
  await store.resolveMovement();
  for(let i=0;i<2;i++)assert.deepEqual((await settle(store)).replay.battles,[]);
  const read=async()=>JSON.parse(await readSave('junqi-simulation-v1:'+id));
  return {store,read,projectileId:missile.instanceId};
}

for(const x of [42,80]){
  test('saved launch reenters next turn at the committed point '+(x===42?'near a ship':'over empty water'),async()=>{
    const {store,read,projectileId}=await dueAttack(x);
    const {replay}=await settle(store);
    assert.equal(replay.turnNumber,2);
    assert.equal(replay.phaseId,'order-3');
    const record=(await read()).settlementRuntime.attackRecords.at(-1);
    assert.deepEqual(record.ballisticImpactIds,[projectileId]);
    const events=eventsOf(replay);
    assert.equal(events.length,1);
    const [impact]=events;
    assert.equal(impact.actorId,projectileId);
    assert.equal(impact.targetId,x===42?'b':null);
    assert.equal(impact.hits,record.hitReports[0]?.hit.hitCount??0);
    assert.equal(impact.guidance,'慣性（大型）');
    assert.equal(impact.reentry,true);
    assert.equal(impact.pendingImpact,undefined);
    assert.deepEqual(impact.blast,{center:{x,y:0,z:0},radius:4,index:0});
    const missile=replay.units.find(u=>u.instanceId===projectileId);
    assert.deepEqual(missile.projectileState,{visible:true});
    assert.equal(missile.status,'impacted');
    assert.equal(missile.afterHp,0);
    assert.ok(!replay.units.some(u=>u.instanceId==='a'));
  });
}

test('last-order interception ends the missile without a replay explosion at its planned point',async()=>{
  const {read,projectileId}=await dueAttack(40,'D');
  const scene=await read(),b=scene.instances[1];
  const gun=weapon('interceptor',1,1,3,{guidance:'数控',range:1000,penetration:'U'});
  gun.barrelCount=null;
  gun.projectionCoefficient=null;
  gun.ceilingU=300;
  b.snapshot.equipmentSnapshots=[gun];
  b.snapshot.mounts=[{equipmentId:gun.id,position:'中部①',count:1}];
  delete b.equipmentState;
  ensureUnitCombatRuntime(b);
  scene.attackRuntime.commands=[{
    id:'intercept',status:'planned',createdAt:new Date().toISOString(),boundaries:[],
    unitId:'b',groupId:b.equipmentState.groups[0].id,targetRef:{kind:'unit',id:projectileId},
    specifiedTargetIds:[],turnNumber:2,phaseId:'order-3'
  }];
  scene.attackBatchRuntime=undefined;
  captureAttackPhaseStart(scene);
  const before=getObservedScene(scene);
  settleAttackPhase(scene,()=>true);
  const replay=buildPhaseReplay(scene,before,getObservedScene(scene));
  assert.deepEqual(eventsOf(replay).map(e=>[e.actorId,e.targetId,e.reentry,e.blast]),[['b',projectileId,undefined,undefined]]);
  assert.equal(replay.units.find(u=>u.instanceId===projectileId).status,'destroyed');
});

test('multiple outcomes share one blast, and unrevealed contacts never expose a target or warhead data',()=>{
  const unit=id=>({...ship(id),observationLevel:'identified'});
  const m={...unit('missile'),observationOwn:true,projectileState:{visible:true}};
  const a=unit('a'),b=unit('b');
  const commandId='missile:impact',unitId='missile';
  const before={turn:{number:2,phaseId:'order-3'},groups:[],instances:[m,a,b]};
  const record={
    turnNumber:2,phaseId:'order-3',ballisticImpactIds:[unitId],
    rangeSelections:[{commandId,blast:{center:{x:15,y:7,z:0,private:'secret'},radius:4}}],
    hitReports:[a,b].map(u=>({commandId,unitId,targetId:u.instanceId,hit:{hitCount:1}})),
    resourceReports:[{commandId,unitId}]
  };
  const state={instances:[{...m,projectileState:{status:'impacted',sourceId:'secret'}},a,b],
    settlementRuntime:{attackRecords:[record]}};
  const original=JSON.stringify(state);
  const play=()=>buildPhaseReplay(state,before,{...before,instances:before.instances.filter(u=>u!==m)});
  const result=play();
  assert.equal(eventsOf(result).length,2);
  const shots=replayShots(eventsOf(result));
  assert.equal(shots.length,1);
  assert.equal(shots[0].hits,2);
  assert.equal(JSON.stringify(result).includes('secret'),false);
  assert.equal(JSON.stringify(state),original);
  before.instances=[m,{...b,observationLevel:'classified'}];
  assert.deepEqual(eventsOf(play()).map(e=>[e.targetId,e.hits]),[[null,0]]);
  m.observationOwn=false;
  assert.deepEqual(eventsOf(play()),[]);
  before.instances=[m,a];
  const [foreign]=eventsOf(play());
  assert.equal(foreign.reentry,true);
  assert.equal(foreign.blast,undefined);
  m.observationLevel='shadow';
  assert.deepEqual(eventsOf(play()),[]);
});

test('the focus map projects both quadratic nose curves of an identified missile after a launch',async t=>{
  const {drawUnitIcon,spatialSymbol}=await import('../tactical-map/unit-icon-renderer.js');
  const {projectMap}=await import('../tactical-map/map-display.js');
  const paths=[];
  const element=()=>({appendChild(){},setAttribute(key,value){if(key==='d')paths.push(value)}});
  const previous=globalThis.document;
  t.after(()=>{if(previous)globalThis.document=previous;else delete globalThis.document});
  globalThis.document={createElementNS:element};
  for(const heading of [0,90,241]){
    const missile={branch:'navy',observationLevel:'identified',heading,projectileState:{visible:true}};
    const scale=drawUnitIcon(missile,element());
    const theta=heading*Math.PI/180,c=Math.cos(theta),s=Math.sin(theta);
    const origin=projectMap(0,0);
    const xy=(x,y)=>{
      const p=projectMap((x*c-y*s)*scale,(x*s+y*c)*scale);
      return [(p.x-origin.x).toFixed(3),(p.y-origin.y).toFixed(3)].join(' ');
    };
    const path=paths[0];
    assert.equal(path.split('Q').length,3);
    assert.ok(path.includes('Q '+xy(6,-16)+' '+xy(6,-8)));
    assert.ok(path.includes('Q '+xy(-6,-16)+' '+xy(0,-22)+' Z'));
    assert.ok(!/NaN|undefined/.test(path));
    assert.deepEqual(spatialSymbol({...missile,observationLevel:'shadow'}),{shadow:true});
    paths.length=0;
  }
});
