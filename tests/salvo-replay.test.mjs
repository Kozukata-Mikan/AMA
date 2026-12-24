import assert from 'node:assert/strict';
import test from 'node:test';
import {source} from './fixtures.mjs';
import {resetDatabase} from './save-test-environment.mjs';
import {createSimulation,openSimulation} from '../tactical-map/simulation-store.js';
import {readSave} from '../js/save-database.js';
import {buildPhaseReplay,replayShots} from '../tactical-map/battle-replay-data.js';
import {getGuidanceKind} from '../tactical-map/weapon-profile-runtime.js';
import {planSalvo} from '../tactical-map/representative-salvo.js';
import {journalEntries} from '../tactical-map/replay-journal.js';

test('one disclosed ship with two actual weapon groups pays 16 once, journals two, and displays five',async()=>{
 await resetDatabase();
 globalThis.localStorage={getItem:()=>null,setItem(){}};
 const input=source(),[a,b]=input.instances;
 b.x=40;b.currentHp=b.snapshot.maxHp=100;
 for(const [i,guidance] of ['抛射','雷达'].entries()){
   const id='g'+i;
   a.snapshot.mounts.push({equipmentId:id,position:'前部',count:1});
   a.snapshot.equipmentSnapshots.push({id,name:id,kind:'weapon',ammo:50,
     projectionCoefficient:1,barrelCount:i?6:10,projectionSuffix:'R',
     guidance,maxOrder:5,range:125,ceilingU:100,powerRule:'1',penetration:'F',targetScope:'单体'});
 }
 const id=await createSimulation(input,()=>({valid:true})),store=await openSimulation(id);
 await store.beginMovement();await store.resolveMovement();
 const assignments=store.getAttackGroupReport('a').groups.map(g=>({groupId:g.groupId,targetId:'b'}));
 await store.saveAttackCommands({unitId:'a',assignments},store.getSceneSnapshot().revision);
 const {replay}=await store.settleAttackPhase(store.getSceneSnapshot().revision);
 const initial=await readSave('junqi-simulation-v1:'+id);
 const events=replay.battles[0].events;
 assert.deepEqual(events.map(e=>e.ammoCost),[10,6]);
 const plan=planSalvo(replayShots(events).map(s=>({...s,kind:getGuidanceKind(s.guidance).id})),replay.units);
 assert.equal(plan.staggered,true);
 assert.deepEqual(plan.shots.map(s=>s.timing.arrival),[1080,1243,1481,1659,1886]);
 assert.equal(plan.shots.reduce((n,s)=>n+s.hits,0),events[0].hits+events[1].hits);
 const journal=journalEntries(events,new Map(replay.units.map(u=>[u.instanceId,u])),'ally',plan.resultClock);
 const results=journal.filter(r=>r.own&&r.hit!==undefined);
 assert.equal(results.length,2);
 assert.equal(results[1].t,plan.resultClock(events[1]));
 assert.equal(await readSave('junqi-simulation-v1:'+id),initial);
});

test('a hidden weapon group or area result never reveals its ammo through replay geometry',()=>{
 const scene=source(),[a,b]=scene.instances;
 scene.turn={number:1,phaseId:'order-5'};
 a.observationOwn=true;a.observationLevel=b.observationLevel='identified';
 const hit={commandId:'c',unitId:'a',groupId:'g',targetId:'b',hit:{hitCount:1}};
 const r={...hit,ammoCost:10};
 const record={turnNumber:1,phaseId:'order-5',hitReports:[hit],resourceReports:[r]};
 const replay=()=>buildPhaseReplay({...scene,settlementRuntime:{attackRecords:[record]}},scene,scene).battles[0].events[0];
 assert.equal(replay().ammoCost,10);
 for(const level of ['shadow','classified']){
  b.observationLevel=level;assert.ok(!('ammoCost' in replay()));
 }
 b.observationLevel='identified';a.observationOwn=false;
 assert.ok(!('ammoCost' in replay()));
 a.observationOwn=true;r.groupId='other';assert.ok(!('ammoCost' in replay()));
 r.groupId='g';record.rangeSelections=[{commandId:'c'}];assert.ok(!('ammoCost' in replay()));
});
