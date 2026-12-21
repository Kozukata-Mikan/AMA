import test from 'node:test';
import assert from 'node:assert/strict';
import {source} from './fixtures.mjs';
import {ensureShipRuntime, previewShipControl} from '../tactical-map/ship-runtime.js';
import {ensureEquipmentItemRuntime} from '../tactical-map/equipment-item-runtime.js';
import {finishSpecialPhase} from '../tactical-map/simulation-phase-finish.js';
import {applyFireFloodingSpecialStep} from '../tactical-map/simulation-special-runtime.js';

function battle(){
  const scene=source();
  scene.turn={number:1,elapsedMinutes:0,phaseId:'special'};
  for(const u of scene.instances){
    ensureShipRuntime(u);
    ensureEquipmentItemRuntime(u);
  }
  const u=scene.instances[1];
  for(const [type,level] of [['fire','small'],['flooding','light']])
    u.shipState.effects[type]={level,acquiredTurn:1,failedControls:0};
  Object.assign(u.equipmentState.itemDamage.items.bridge,{damaged:true,damagedTurn:1});
  return scene;
}

test('both disaster and repair previews leave the source intact',()=>{
  const s=battle(), before=structuredClone(s);
  for(const heads of [true,false]){
    let coins=0;
    previewShipControl(s.instances[1],{turnNumber:1,phaseId:'special'},
      ()=>{coins++;return heads},()=>0);
    assert.equal(coins,3);
    assert.deepEqual(s,before);
  }
});

test('standalone damage control rolls back failure and separates report, history and state',()=>{
  const s=battle(), before=structuredClone(s);
  assert.throws(()=>applyFireFloodingSpecialStep(s,()=>{throw Error('abort')},()=>0),/abort/);
  assert.deepEqual(s,before);
  const report=applyFireFloodingSpecialStep(s,()=>true,()=>0);
  assert.deepEqual(report.shipReports.map(r=>r.rolls.length),[0,3]);
  const history=structuredClone(s.specialRuntime.records);
  report.shipReports.length=0;
  s.instances[1].equipmentState.itemDamage.items.bridge.damaged=true;
  assert.deepEqual(s.specialRuntime.records,history);
});

test('healthy ships still reject duplicate damage control before phase commit',()=>{
  const s=battle();
  s.instances[0].shipState.effects.lastResolvedTurn=1;
  const before=structuredClone(s);
  assert.throws(()=>finishSpecialPhase(s),/火災・浸水はすでに処理済み/);
  assert.deepEqual(s,before);
});

test('full transaction commits one report for every healthy ship and rejects a repeat',()=>{
  const s=battle();
  s.instances.pop();
  finishSpecialPhase(s);
  const reports=s.specialRuntime.records[0].shipReports;
  assert.equal(reports.length,1);
  assert.deepEqual(reports[0].rolls,[]);
  assert.equal(s.instances[0].shipState.effects.lastResolvedTurn,1);
  assert.equal(s.rescueRuntime.records.length,1);
  const before=structuredClone(s);
  assert.throws(()=>finishSpecialPhase(s));
  assert.deepEqual(s,before);
});
