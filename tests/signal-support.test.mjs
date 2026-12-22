import {ensureShipRuntime} from '../tactical-map/ship-runtime.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import {resetDatabase} from './save-test-environment.mjs';
import {source} from './fixtures.mjs';
import {createSimulation,openSimulation} from '../tactical-map/simulation-store.js?v=visual-support-bridge-1';
import {readSave} from '../js/save-database.js';
import {getVisibility,getObserverVisibility,updateReconMemory} from '../tactical-map/simulation-features.js';
import {supportEquipmentSeed} from '../tactical-map/support-equipment.js';
import {activeCurtains,insideCurtain,screened} from '../tactical-map/signal-support.js';
import {prepareAttackBatchResources,resolveAttackBatchHitStep} from '../tactical-map/simulation-attack-batch.js';
function setup(){
 const s=source(),a=s.instances[0];
 const gear=['bubble-launcher','signal-listener'].map(k=>supportEquipmentSeed().find(e=>e.supportEffect===k));
 a.snapshot.equipmentSnapshots=gear;
 a.snapshot.mounts=gear.map(e=>({equipmentId:e.id,position:'前部',count:1}));
 s.turn={number:1,phaseId:'start'};s.controls={observationSide:'ally'};
 s.instances.forEach(u=>ensureShipRuntime(u));return s;
}
test('listener 1500 range, no upgrading via passive intercept, suppression and stronger detection',()=>{
 const s=setup(),[a,b]=s.instances;
 b.x=1500;updateReconMemory(s);
 assert.equal(s.reconMemory.ally[0].level,'shadow');
 s.turn.number++;updateReconMemory(s);assert.equal(s.reconMemory.ally[0].level,'shadow');
 b.x=1501;assert.equal(getVisibility(s).get('b'),undefined);
 b.x=250;a.electronicState={reconDisabled:true};assert.equal(getVisibility(s).get('b'),undefined);
 delete a.electronicState;b.x=50;assert.equal(getVisibility(s).get('b'),'identified');
});
test('curtain caps ASW for both sides at 150, expires, only screens underwater shots',()=>{
 const s=setup(),[a,b]=s.instances;
 a.snapshot.naval.aswRecon='U';b.snapshot.naval.detection='B';b.underwater=true;b.depth=1;
 assert.equal(getObserverVisibility(s,a,b),'shadow');
 b.bubbleCurtain={turn:1,points:[{x:150,y:0}]};
 assert.equal(getObserverVisibility(s,a,b),null);
 assert.equal(insideCurtain(activeCurtains(s),a),true);
 assert.equal(screened(activeCurtains(s),{underwater:false},a,b),false);
 a.x=-1;assert.equal(getObserverVisibility(s,a,b),'shadow');
 a.x=0;s.turn.number++;assert.equal(getObserverVisibility(s,a,b),'shadow');
});
async function save(s){
 await resetDatabase();globalThis.localStorage={getItem:()=>null,setItem(){}};
 delete s.turn;delete s.controls;
 const id=await createSimulation(s,()=>({valid:true}));
 return {store:await openSimulation(id),id};
}
test('consumption and active field persist across saves',async()=>{
 const {store,id}=await save(setup());
 const fire={unitId:'a',action:'bubble'};
 assert.equal(store.getFieldSupportOptions()[0].bubbles,1);
 await store.operateFieldSupport(fire);
 const reopened=await openSimulation(id);
 assert.equal(reopened.getFieldSupportOptions()[0].bubbles,0);
 assert.ok(reopened.getFieldSupportOptions()[0].active);
 await assert.rejects(()=>reopened.operateFieldSupport(fire));
});
for(const guidance of ['雷达（水下）','数控（水下）','雷达'])test('batch modifiers '+guidance,async()=>{
 const s=setup(),a=s.instances[0];s.instances[1].x=60;
 a.snapshot.mounts.push({equipmentId:'gun',position:'中部①',count:1});
 a.snapshot.equipmentSnapshots.push({id:'gun',name:'Test gun',kind:'weapon',ammo:50,projectionCoefficient:1,barrelCount:1,projectionSuffix:'R',guidance,maxOrder:5,range:125,ceilingU:100,powerRule:'1',penetration:'F',targetScope:'单体'});
 const {store,id}=await save(s);
 await store.beginMovement();await store.resolveMovement();
 await store.operateFieldSupport({unitId:'a',action:'bubble'});
 const scene=JSON.parse(await readSave('junqi-simulation-v1:'+id));
 scene.attackRuntime.commands.push({id:'check',status:'planned',turnNumber:1,phaseId:'order-5',unitId:'a',groupId:scene.instances[0].equipmentState.groups.find(g=>g.equipmentId==='gun').id,targetId:'b',createdAt:scene.updatedAt,boundaries:[]});
 const batch=prepareAttackBatchResources(scene);
 let rolls=0;const report=resolveAttackBatchHitStep(scene,batch,(_,entry)=>({allowed:true,commandId:entry.commandId,bonuses:2,penalties:0}),()=>++rolls===1).reports[0];
 assert.equal(report.modifiers.bonuses,guidance==='雷达'?2:0);
 assert.equal(report.hit.hitCount>0,guidance==='雷达');
});
test('two launchers spend independent groups and expire next round',async()=>{
 const input=setup();input.instances[0].snapshot.mounts[0].count=2;
 const {store,id}=await save(input);
 for(let i=0;i<2;i++)await store.operateFieldSupport({unitId:'a',action:'bubble'});
 const read=async()=>JSON.parse(await readSave('junqi-simulation-v1:'+id));
 assert.equal(activeCurtains(await read()).length,2);
 await store.beginMovement();await store.resolveMovement();
 for(let i=0;i<6;i++)await store.settleAttackPhase(store.getSceneSnapshot().revision);
 await store.finishSpecialPhase(store.getSceneSnapshot().revision);
 await store.finishTurn(store.getSceneSnapshot().revision);
 assert.equal(activeCurtains(await read()).length,0);
 assert.equal(store.getFieldSupportOptions()[0].bubbles,0);
});
