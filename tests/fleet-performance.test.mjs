import test from 'node:test';
import assert from 'node:assert/strict';
import {encodeFleet,decodeFleet} from '../tactical-map/fleet-codec.js';
import {archiveRounds,restoreRounds} from '../tactical-map/round-archive.js';

const fleet = () => Array.from({length:128},(_,id)=>({
  id, branch:id<2?'air':'navy', snapshot:{model:{name:'測試'}}, equipmentState:{slots:[1]}
}));
test('large fleet dictionaries preserve deployment, current and phase isolation',()=>{
  const scene = {instances:fleet(),initialScene:{instances:fleet()},attackBatchRuntime:{snapshot:{instances:fleet()}}};
  const packed = JSON.parse(JSON.stringify(encodeFleet(scene)));
  assert.equal(packed.fleetEncoding.table.length,2);
  const saved = decodeFleet(packed);
  assert.deepEqual(saved,scene);
  saved.instances[0].equipmentState.slots[0]=0;
  saved.instances[2].snapshot.model.name='edited';
  assert.equal(saved.instances[3].snapshot.model.name,'測試');
  assert.equal(saved.instances[1].equipmentState.slots[0],1);
  assert.deepEqual(saved.initialScene,scene.initialScene);
  assert.deepEqual(saved.attackBatchRuntime,scene.attackBatchRuntime);
  assert.throws(()=>saved.instances[0].snapshot.model.name='edited');
  packed.instances[0].snapshot=-1;
  assert.throws(()=>decodeFleet(packed));
});
test('small fleets retain the original representation',()=>{
  const scene={instances:fleet().slice(1)};
  assert.equal(encodeFleet(scene),scene);
  assert.equal(decodeFleet(scene),scene);
});
test('history archives preserve reports across blocks and reject incorrect lengths',async()=>{
  const records=Array.from({length:17},(_,turn)=>({turn,shipReports:[{
    beforeEquipmentState:{value:1},afterEquipmentState:{value:turn}
  }]}));
  const scene={instances:fleet(),specialRuntime:{records},observedRoundReports:records.map(({turn})=>({turn,label:'記録'}))};
  const packed=JSON.parse(JSON.stringify(await archiveRounds(scene)));
  assert.equal(packed.roundArchive.blocks.length,2);
  assert.equal(packed.specialRuntime.records.length,1);
  const restored=await restoreRounds(packed);
  assert.deepEqual(restored,scene);
  assert.deepEqual(await restoreRounds(await archiveRounds(restored)),scene);
  packed.roundArchive.blocks[0].bytes--;
  await assert.rejects(restoreRounds(packed));
});
