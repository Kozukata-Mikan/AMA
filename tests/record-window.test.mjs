import test from 'node:test';
import assert from 'node:assert/strict';
import {Worker as NodeWorker} from 'node:worker_threads';
import {encodeFleet} from '../tactical-map/fleet-codec.js?v=5919';
import {freezeSpecialHistory} from '../tactical-map/special-history-snapshot.js';
import {encodeSpecialHistory} from '../tactical-map/special-history-codec.js';
import {recordWindow,sealRecords,stringifySimulation,createPhaseSerializer} from '../tactical-map/record-window.js';
import {initializeSimulationFeatures,getVisibility} from '../tactical-map/simulation-features.js';
import {shutdownBackground} from '../tactical-map/background-client.js?v=visual-support-bridge-1';
import {createSimulation,openSimulation} from '../tactical-map/simulation-store.js';
import {resetDatabase} from './save-test-environment.mjs';
import {readSave} from '../js/save-database.js';
import {source} from './fixtures.mjs';

function history(){
  const record = turnNumber => ({turnNumber,phaseId:'order-5',report:{name:'氷\\山"'}});
  return {
    turn:{number:5}, none:undefined, extension:[false, null, {}, 'a,b'],
    movementRuntime:{version:1,records:[1,2,3,4].map(record)},
    settlementRuntime:{version:1,attackRecords:[1,2,3,4,5].map(record),'他"':3}
  };
}

test('only sealed logs are shared, preserving the complete save byte for byte',()=>{
  const scene=history();
  assert.equal(recordWindow(scene,true).current.movementRuntime.records.length,4);
  sealRecords(scene);
  assert.throws(()=>scene.movementRuntime.records[1].report.name='bad');
  for (let i=0;i<3;i++){
    scene.turn.phaseId='order-'+i;
    assert.equal(stringifySimulation(scene),JSON.stringify(scene));
  }
  const local=recordWindow(scene,false);
  const copy=local.restore(structuredClone(local.current));
  assert.equal(copy.movementRuntime.records,scene.movementRuntime.records);
  assert.notEqual(copy.movementRuntime,scene.movementRuntime);
  const outgoing=recordWindow(copy,true);
  const fields=structuredClone(outgoing.current);
  assert.deepEqual(fields.movementRuntime.records,[]);
  assert.deepEqual(fields.settlementRuntime.attackRecords.map(r=>r.turnNumber),[4,5]);
  const attack={turnNumber:5,phaseId:'order-4'};
  fields.settlementRuntime.attackRecords.push(attack);
  const restored=outgoing.restore(fields,'attack');
  assert.deepEqual(restored.settlementRuntime.attackRecords,[...scene.settlementRuntime.attackRecords,attack]);
  sealRecords(restored);
  assert.equal(stringifySimulation(restored),JSON.stringify(restored));
  assert.equal(scene.settlementRuntime.attackRecords.length,5);
});

test('legacy order is preserved and incomplete or reordered replies cannot replace the archive',()=>{
  const scene=history();
  scene.settlementRuntime.attackRecords.reverse();
  scene.movementRuntime.records=[];
  sealRecords(scene);
  const outgoing=recordWindow(scene,true);
  outgoing.current.movementRuntime.records.push({turnNumber:5});
  assert.equal(scene.movementRuntime.records.length,0);
  const broken=structuredClone(outgoing.current);
  broken.settlementRuntime.attackRecords.pop();
  assert.throws(()=>outgoing.restore(broken,'movement'),/件数/);
  const changed=structuredClone(outgoing.current);
  changed.settlementRuntime.attackRecords.reverse();
  assert.throws(()=>outgoing.restore(changed,'movement'),/順序/);
  const restored=outgoing.restore(outgoing.current,'movement');
  assert.equal(restored.settlementRuntime.attackRecords,scene.settlementRuntime.attackRecords);
  assert.equal(restored.movementRuntime.records.length,1);
});

test('observations recheck live bridge damage, section loss and retained discoveries',()=>{
  const scene=source();
  scene.turn={number:1};
  const [own,enemy]=scene.instances;
  enemy.x=25;
  own.shipState={status:'normal',rescueTaskId:null,sections:{bridge:1}};
  initializeSimulationFeatures(scene);
  const visible=()=>getVisibility(scene).get(enemy.instanceId);
  assert.equal(visible(),'identified');
  own.shipState.sections.bridge=0;
  assert.equal(visible(),undefined);
  own.shipState.sections.bridge=1;
  const bridge=own.equipmentState.itemDamage.items.bridge;
  Object.assign(bridge,{damaged:true,damagedTurn:1,discoveries:[{targetId:enemy.instanceId,level:'shadow'}]});
  assert.equal(visible(),'shadow');
  scene.turn.number++;
  assert.equal(visible(),undefined);
});

test('worker and compatibility settlement retain all movement and attacks after reopen',async()=>{
  await resetDatabase();
  const sent=[];
  const id=await createSimulation(source(),()=>({valid:true}));
  try {
    for(let turn=1;turn<=4;turn++){
      if(turn===2)globalThis.Worker=class {
        constructor(){
          this.worker=new NodeWorker(new URL('./worker-thread-adapter.mjs',import.meta.url));
          this.worker.on('message',data=>this.onmessage?.({data}));
          this.worker.on('error',error=>this.onerror?.(error));
        }
        postMessage(data){
          const {operation,scene}=data.payload;
          if(operation==='turn-end')sent.push([scene.movementRuntime.records.length,scene.settlementRuntime.attackRecords.length]);
          this.worker.postMessage(data);
        }
        terminate(){this.worker.terminate()}
      };
      const simulation=await openSimulation(id);
      await simulation.beginMovement();
      await simulation.resolveMovement();
      for(let step=0;step<6;step++)await simulation.settleAttackPhase(simulation.getSceneSnapshot().revision);
      await simulation.finishSpecialPhase(simulation.getSceneSnapshot().revision);
      await simulation.finishTurn(simulation.getSceneSnapshot().revision);
    }
    assert.deepEqual(sent,[[1,12],[1,12],[1,12]]);
    const saved=JSON.parse(await readSave('junqi-simulation-v1:'+id));
    assert.deepEqual(saved.movementRuntime.records.map(r=>r.turnNumber),[1,2,3,4]);
    assert.equal(saved.settlementRuntime.attackRecords.length,24);
    assert.equal((await openSimulation(id)).getSceneSnapshot().turn.number,5);
  } finally {
    shutdownBackground();
    delete globalThis.Worker;
  }
});

test('phase saves reuse only identical immutable fire reports and preserve dictionary ordering',()=>{
  const serialize=createPhaseSerializer();
  const reports=[2,3].map(turnNumber=>({
    turnNumber, extension:'応答「海風」', shipReports:[{
      beforeEquipmentState:{groups:[{ammo:turnNumber}]},
      afterEquipmentState:{groups:[{ammo:turnNumber-1}]}
    }]
  }));
  const scene=freezeSpecialHistory({...history(),
    instances:Array.from({length:128},(_,i)=>({instanceId:i,snapshot:{size:2}})),
    specialRuntime:{version:1,records:reports,lastFireFloodingTurn:3}
  });
  const verify=s=>assert.equal(serialize(s),JSON.stringify(encodeFleet(encodeSpecialHistory(s))));
  sealRecords(scene);
  verify(scene);
  const runtime=scene.specialRuntime;
  runtime.records=runtime.records.slice();
  scene.instances[7].currentHp=0;
  runtime.lastFireFloodingTurn++;
  verify(scene);
  runtime.records.reverse();
  verify(scene);
  runtime.records[1]=freezeSpecialHistory({specialRuntime:{records:[{turnNumber:4,shipReports:[]}]}}).specialRuntime.records[0];
  verify(scene);
  verify({...scene,specialRuntime:{records:runtime.records.slice(1)}});
  verify({...scene,specialRuntime:{records:[]}});
  verify(scene);
  assert.throws(()=>serialize({...scene,specialHistoryEncoding:{}}));
  const external=structuredClone(scene);
  Object.freeze(external.specialRuntime.records[0]);
  verify(external);
  external.specialRuntime.records[0].shipReports[0].beforeEquipmentState.groups[0].ammo=42;
  verify(external);
});
