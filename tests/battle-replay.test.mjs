import test from 'node:test';
import assert from 'node:assert/strict';
import {splitEngagements,buildPhaseReplay} from '../tactical-map/battle-replay-data.js';
import {source,ship} from './fixtures.mjs';
import {resetDatabase} from './save-test-environment.mjs';
import {createSimulation,openSimulation} from '../tactical-map/simulation-store.js?v=visual-support-bridge-1';
import {readSave} from '../js/save-database.js';

test('connected attacks merge transitively, including a passive target, independently of event order',()=>{
 const events=[['d','e'],['b','c'],['a','b'],['c','a']].map(([actorId,targetId])=>({actorId,targetId}));
 const result=splitEngagements(events);
 assert.deepEqual(result.map(b=>b.unitIds.length),[2,3]);
 assert.equal(result[1].events.length,3);
 assert.deepEqual(splitEngagements([]),[]);
});
test('replay respects visible contacts and includes both air-combat directions without changing state',()=>{
 const a=ship('a'),b=ship('b','enemy'),hidden=ship('secret','enemy');
 const before={turn:{number:1,phaseId:'order-3'},instances:[a,b],groups:[]};
 const state={instances:[a,b,hidden],settlementRuntime:{attackRecords:[{turnNumber:1,phaseId:'order-3',hitReports:[{unitId:'secret',targetId:'a',hit:{hitCount:2}}]}]},airCombatRuntime:{records:[{turnNumber:1,phaseId:'order-3',duels:[{shots:[{actorId:'a',targetId:'b',hitCount:1},{actorId:'b',targetId:'a',hitCount:0}]}]}]}};
 const text=JSON.stringify(state),result=buildPhaseReplay(state,before,before);
 assert.equal(JSON.stringify(state),text);assert.equal(result.battles.length,1);
 assert.equal(result.battles[0].events.length,2);assert.ok(!JSON.stringify(result).includes('secret'));
});
test('normal settlement returns read-only replay with exact committed phase and resources, empty next phase remains empty',async()=>{
 await resetDatabase();globalThis.localStorage={getItem:()=>null,setItem(){}};
 const input=source();input.instances[1].x=60;
 const a=input.instances[0];a.snapshot.mounts=[{equipmentId:'gun',position:'前部',count:1}];
 a.snapshot.equipmentSnapshots=[{id:'gun',name:'Gun',kind:'weapon',ammo:50,projectionCoefficient:1,barrelCount:1,projectionSuffix:'R',guidance:'平射',maxOrder:5,range:125,ceilingU:100,powerRule:'1',penetration:'F',targetScope:'单体'}];
 const id=await createSimulation(input,()=>({valid:true})),store=await openSimulation(id);
 await store.beginMovement();await store.resolveMovement();
 await store.saveAttackCommands({unitId:'a',assignments:[{groupId:'mount-0-group-0',targetId:'b'}]},store.getSceneSnapshot().revision);
 const result=await store.settleAttackPhase(store.getSceneSnapshot().revision);
 assert.equal(result.replay.phaseId,'order-5');assert.equal(result.replay.battles.length,1);
 assert.equal(result.replay.battles[0].events[0].weapon,'Gun');
 const saved=await readSave('junqi-simulation-v1:'+id);
 result.replay.units[0].name='mutated';
 assert.equal(await readSave('junqi-simulation-v1:'+id),saved);
 const empty=await store.settleAttackPhase(store.getSceneSnapshot().revision);
 assert.deepEqual(empty.replay.battles,[]);assert.equal(empty.replay.phaseId,'order-4');
});

import {journalEntries} from '../tactical-map/replay-journal.js';
test('journal orders attacks, incoming notifications and real outcomes for each observer',()=>{
 const units=new Map([['a',ship('a')],['b',ship('b','enemy')]]);
 const events=[{actorId:'a',targetId:'b',hits:2,weapon:'A'},{actorId:'b',targetId:'a',hits:0,weapon:'B'}];
 const rows=journalEntries(events,units,'ally');
 assert.deepEqual(rows.filter(r=>r.own).map(r=>r.title),['A','被攻撃 · a','命中 2','未命中']);
 assert.deepEqual(rows.filter(r=>!r.own).map(r=>r.title),['B','被攻撃 · b','命中 2','未命中']);
 assert.ok(rows.every((e,i)=>!i||e.t>=rows[i-1].t));
 assert.equal(journalEntries([{...events[0],pendingImpact:true}],units,'ally').length,1);
});

test('identified aircraft removed after settlement retain the crash cue without private data',()=>{
 const a={...ship('a'),observationLevel:'identified',shipState:{status:'heavy'},observedEffects:{fire:true}};
 const plane={instanceId:'b',branch:'air',name:'b',observationLevel:'identified',altitude:12,x:1,y:2,side:'enemy',currentHp:1};
 const before={turn:{number:1,phaseId:'order-3'},instances:[a,plane],groups:[]};
 const after={...before,instances:[{...a,shipState:{status:'sunk'},observedEffects:{fire:false}}]};
 const state={instances:[a,{...plane,aircraftState:{status:'destroyed',privateData:'hidden'}}],
 settlementRuntime:{attackRecords:[{turnNumber:1,phaseId:'order-3',hitReports:[{unitId:'a',targetId:'b',hit:{hitCount:1}}]}]}};
 const result=buildPhaseReplay(state,before,after);
 assert.equal(result.units[0].beforeFire,true);
 assert.equal(result.units[0].status,'sunk');
 assert.equal(result.units[1].status,'destroyed');
 assert.equal(result.units[1].altitude,12);
 assert.ok(!JSON.stringify(result).includes('hidden'));
});
