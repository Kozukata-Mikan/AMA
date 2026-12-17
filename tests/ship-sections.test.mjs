import test from 'node:test';
import assert from 'node:assert/strict';
import {ship} from './fixtures.mjs';
import {ensureShipRuntime,applyShipDamageAttack,applyShipEffectAcquisition,applyShipFireFloodingPhase,applyShipMineDamage} from '../tactical-map/ship-runtime.js';
import {getFloodingMovementFactor} from '../tactical-map/ship-effects-runtime.js';
import {ensureEquipmentItemRuntime,getEquipmentControlCandidates,applyExternalEquipmentRepairResult,applyEquipmentAttack} from '../tactical-map/equipment-item-runtime.js';
import {supportEquipmentSeed,supportCapacity} from '../tactical-map/support-equipment.js';
import {supportCompartments} from '../tactical-map/support-condition.js';
import {impactSections,numericSections,sectionHazards} from '../tactical-map/ship-sections.js';
const context={turnNumber:1,phaseId:'order-3'};
function vessel(hp=18){
 const u=ship('a');
 u.currentHp=u.snapshot.maxHp=hp;
 const e=supportEquipmentSeed().find(e=>e.supportEffect==='supply-station');
 u.snapshot.equipmentSnapshots=[e];
 u.snapshot.mounts=[{equipmentId:e.id,position:'前部',count:2}];
 ensureShipRuntime(u);ensureEquipmentItemRuntime(u);
 return u;
}
function hit(u,credits,id='front'){
 const total=credits+u.shipState.normalHitRemainder;
 return applyShipDamageAttack(u,{attackId:'a',kind:'batch',hpDamage:Math.floor(total/3),
  hasDamageEffect:credits>0,normalHitRemainder:total%3,sectionHits:[{id,credits}]},context);
}
function acquire(u,type,position='front'){
 applyShipEffectAcquisition(u,{attackId:'a',type,position},context,()=>false);
}
function control(u,turnNumber,success,externalSupport=false){
 return applyShipFireFloodingPhase(u,{turnNumber,phaseId:'special',externalSupport},()=>success,()=>0);
}
test('18 HP ship: section repair never restores hull or structure, zero permanently locks all groups',()=>{
 const u=vessel();
 hit(u,9);
 assert.equal(u.currentHp,15);
 assert.equal(u.shipState.sections.front,9);
 assert.deepEqual(getEquipmentControlCandidates(u),['front']);
 control(u,1,true);
 assert.equal(supportCapacity(u,'supply-station'),2);
 assert.equal(u.shipState.sections.front,9);
 hit(u,3);
 assert.deepEqual(getEquipmentControlCandidates(u),[]);
 hit(u,6);
 assert.equal(u.currentHp,12);
 assert.equal(u.shipState.sections.front,0);
 assert.equal(supportCapacity(u,'supply-station'),0);
 const saved=JSON.parse(JSON.stringify(u));
 ensureShipRuntime(saved);ensureEquipmentItemRuntime(saved);
 assert.ok(saved.equipmentState.groups.every(g=>g.damaged&&g.destroyed));
 assert.throws(()=>applyExternalEquipmentRepairResult(saved,'front',true));
 hit(saved,9);
 assert.equal(saved.currentHp,9);
 assert.equal(saved.shipState.sections.rear,18);
 const card=supportCompartments(saved)[0];
 assert.equal(card.condition.label,'損壊');
 assert.equal(card.hp,undefined);
 assert.equal(card.maxHp,undefined);
});
test('normal hits accumulate globally across sections, no inflation for one HP ships',()=>{
 const u=vessel(1);
 hit(u,1);hit(u,1,'rear');
 assert.equal(u.currentHp,1);
 assert.equal(u.shipState.sections.front,0);
 hit(u,1,'tail');
 assert.equal(u.currentHp,0);
 assert.equal(u.shipState.status,'heavy');
 assert.deepEqual(impactSections([{position:{id:'sides'},normalCredits:0}]),[{id:'both-sides',credits:0}]);
 assert.deepEqual(numericSections({hitCount:2,protectedHitCount:1,damagePerUnprotectedHit:4},['front','rear']),[{id:'front',credits:3},{id:'rear',credits:12}]);
});
test('fire spreads after damage, severe existing fires, one hull HP per failed roll, including external roll',()=>{
 const u=vessel();
 acquire(u,'fire');
 control(u,1,false);
 assert.deepEqual(u.shipState.effects.fire.zones,['front','middle-1']);
 assert.equal(u.shipState.sections.front,17);
 assert.equal(u.shipState.sections['middle-1'],18);
 control(u,1,false,true);
 assert.equal(u.currentHp,16);
 assert.equal(u.shipState.sections.front,16);
 assert.equal(u.shipState.sections['middle-1'],17);
 const next=u.shipState.effects.fire.zones[2];
 assert.equal(u.shipState.sections[next],18);
 assert.deepEqual(sectionHazards(u,next),['火災']);
 assert.deepEqual(sectionHazards(u,'middle-1'),['深刻な火災']);
 control(u,2,false);
 assert.equal(u.shipState.status,'sinking');
 assert.equal(u.currentHp,15);
});
test('destroyed compartments still spread fire, flooding spreads without HP loss, success clears both',()=>{
 const u=vessel();
 hit(u,18);acquire(u,'fire');acquire(u,'flooding');
 control(u,1,false);
 assert.equal(u.shipState.sections.front,0);
 assert.equal(u.currentHp,11);
 assert.equal(getFloodingMovementFactor(u.shipState.effects),0.75);
 assert.deepEqual(u.shipState.effects.flooding.zones,['front','middle-1']);
 control(u,2,false);
 assert.equal(getFloodingMovementFactor(u.shipState.effects),0.5);
 assert.ok(!u.shipState.effects.flooding.zones.includes('bridge'));
 assert.equal(u.shipState.sections['middle-1'],17);
 control(u,3,true);
 assert.equal(getFloodingMovementFactor(u.shipState.effects),1);
 assert.deepEqual(sectionHazards(u,'front'),[]);
 assert.equal(u.currentHp,10);
 assert.equal(supportCapacity(u,'supply-station'),0);
});
test('equipment power draws without replacement per hit and restarts after seven; both HP pools unchanged',()=>{
 const u=vessel();hit(u,3);
 const before=structuredClone(u.shipState);
 const report=applyEquipmentAttack({turn:{number:1},instances:[u]},u,{powerRule:'8（設備）',hitCount:2},{selectIndex:()=>0,observeBeforeDamage:()=>null});
 for(const offset of [0,8]){
  assert.equal(new Set(report.draws.slice(offset,offset+7).map(d=>d.itemId)).size,7);
  assert.equal(report.draws[offset+7].itemId,'front');
 }
 assert.deepEqual(u.shipState,before);
 assert.equal(u.currentHp,17);
});
test('mine flooding starts where the mine hit and invalid save data fails closed',()=>{
 const u=vessel();
 applyShipMineDamage(u,'mine',{turnNumber:1,phaseId:'movement'},()=>false);
 const [id]=u.shipState.effects.flooding.zones;
 assert.equal(u.shipState.sections[id],15);
 u.shipState.sections[id]=-1;
 assert.throws(()=>ensureShipRuntime(u),/区画/);
});
test('fire crossing half strength does not change the current preflight repair list',()=>{
 const u=vessel(4);
 hit(u,1);acquire(u,'fire');
 const report=applyShipFireFloodingPhase(u,{turnNumber:1,phaseId:'special'},()=>false,()=>assert.fail());
 assert.ok(report.equipmentControl.skipped);
 assert.deepEqual(getEquipmentControlCandidates(u),['front']);
 control(u,1,true,true);
 assert.equal(u.shipState.sections.front,2);
 assert.equal(supportCapacity(u,'supply-station'),2);
});
