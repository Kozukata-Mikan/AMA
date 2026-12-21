import test from 'node:test';
import assert from 'node:assert/strict';
import {resetDatabase,IDBObjectStore} from './save-test-environment.mjs';
import {readSave,writeSave,closeSaveDatabase,SaveConflictError} from '../js/save-database.js';
import {packWire,unpackWire} from '../tactical-map/settlement-wire.js';
import {source,ship} from './fixtures.mjs';
import {createSimulation,openSimulation} from '../tactical-map/simulation-store.js';
import {shutdownBackground} from '../tactical-map/background-client.js?v=visual-support-bridge-1';
import {Worker} from 'node:worker_threads';

test('large save changes one block, rejects stale writers and rolls back a failed manifest',async()=>{
 await resetDatabase();
 const key='junqi-simulation-v1:large',a=JSON.stringify({name:'abc',data:'海'.repeat(340000)});
 const b=a.replace('abc','def'),c=b.replace('def','ghi');
 await writeSave(key,a);await closeSaveDatabase();
 assert.equal(await readSave(key),a);
 const original=IDBObjectStore.prototype.put;
 let blocks=0,fail=false;
 IDBObjectStore.prototype.put=function(row,...args){
  if(Array.isArray(row.key))blocks++;
  if(fail&&row.blockVersion)throw new Error('full');
  return original.call(this,row,...args);
 };
 try{
  await writeSave(key,b,{expectedRaw:a});
  assert.equal(blocks,1);
  await assert.rejects(writeSave(key,c,{expectedRaw:a}),SaveConflictError);
  fail=true;await assert.rejects(writeSave(key,c,{expectedRaw:b}),/full/);
 }finally{IDBObjectStore.prototype.put=original}
 await closeSaveDatabase();
 assert.equal(await readSave(key),b);
 await writeSave(key,'small',{expectedRaw:b});await closeSaveDatabase();
 assert.equal(await readSave(key),'small');
});
test('request and reply reference only matching records, including terrain at index zero',()=>{
 const instances=[{id:1,x:0},{id:2,x:20}];
 const s={terrain:{width:8},instances,fleetEncoding:{version:1,table:['abc']},attackBatchRuntime:{snapshot:{instances}}};
 const a=packWire(s),b=unpackWire(a.wire);
 assert.deepEqual(b.scene,s);
 b.scene.instances[0].x=5;
 assert.equal(b.scene.attackBatchRuntime.snapshot.instances[0].x,0);
 const delta=packWire(b.scene,b.parts);
 assert.equal(delta.wire.data.terrain,0);
 assert.deepEqual(unpackWire(delta.wire,a.parts).scene,b.scene);
 assert.throws(()=>unpackWire(delta.wire));
});
test('large fleet survives worker restart, persisted attack phases and fresh database read',async()=>{
 await resetDatabase();globalThis.localStorage={getItem:()=>null,setItem(){}};
 globalThis.Worker=class{
  constructor(){this.w=new Worker(new URL('./worker-thread-adapter.mjs',import.meta.url));
   this.w.on('message',data=>this.onmessage({data}));this.w.on('error',error=>this.onerror(error))}
  postMessage(data){this.w.postMessage(data)}
  terminate(){this.w.terminate()}
 };
 try{
  const s=source();s.instances=Array.from({length:130},(_,i)=>ship(String(i),'ally',i-65));
  const id=await createSimulation(s,()=>({valid:true})),store=await openSimulation(id);
  await store.beginMovement();await store.resolveMovement();
  for(let i=0;i<3;i++){
   if(i===2)shutdownBackground();
   await store.settleAttackPhase(store.getSceneSnapshot().revision);
  }
  await closeSaveDatabase();
  const loaded=await openSimulation(id);
  assert.equal(loaded.getSceneSnapshot().turn.phaseId,'order-2');
  assert.equal(loaded.getSceneSnapshot().instances.length,130);
 }finally{shutdownBackground();delete globalThis.Worker}
});
