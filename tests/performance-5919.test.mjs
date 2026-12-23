import test from 'node:test';
import assert from 'node:assert/strict';
import {source,ship} from './fixtures.mjs';
import {migrateAirshipCeiling,normalizeNavalPosition} from '../tactical-map/naval-kind.js';
import {encodeFleet,decodeFleet,sealDeployment} from '../tactical-map/fleet-codec.js';
import {ownShipTemplates,copyWithTemplates,freezeSnapshot} from '../tactical-map/read-only-snapshot.js';
import {ensureUnitCombatRuntime,validatePhaseEquipment} from '../tactical-map/equipment-runtime.js';
import {observersByReach} from '../tactical-map/phase-spatial.js';
import {getVisibility} from '../tactical-map/simulation-features.js';

test('private dictionaries share migrated catalogs only, never equipment or editor input',()=>{
  const instances=Array.from({length:128},(_,i)=>{
    const u=ship('a');
    if(i>1)u.snapshot.naval.kind='surface';
    if(i>3){u.branch='army';u.snapshot={army:{type:'infantry'}}}
    if(i===6)u.projectileState={};
    u.equipmentState={groups:[{remainingAmmo:2}]};
    return u;
  });
  const initialScene=structuredClone({instances});
  sealDeployment(initialScene);
  const packed=encodeFleet({instances,initialScene});
  const scene=decodeFleet(packed,true);
  assert.notEqual(scene.instances[0].snapshot,scene.instances[1].snapshot);
  assert.equal(scene.instances[2].snapshot,scene.instances[3].snapshot);
  assert.equal(scene.instances[4].snapshot,scene.instances[5].snapshot);
  assert.notEqual(scene.instances[5].snapshot,scene.instances[6].snapshot);
  assert.throws(()=>scene.instances[4].snapshot.army.type='other');
  const editable=decodeFleet(packed);
  editable.instances[2].snapshot.naval.kind='other';
  assert.equal(editable.instances[3].snapshot.naval.kind,'surface');
  ownShipTemplates(scene.instances);
  scene.instances[4].extension={data:[undefined,NaN,-0,{nested:true}],skip:undefined};
  const copy=copyWithTemplates(scene);
  assert.deepEqual(copy.instances[4].extension,{data:[null,null,0,{nested:true}]});
  copy.instances[4].extension.data[3].nested=false;
  assert.equal(scene.instances[4].extension.data[3].nested,true);
  assert.equal(copy.instances[4].snapshot,scene.instances[4].snapshot);
  copy.instances[4].equipmentState.groups[0].remainingAmmo=0;
  assert.equal(scene.instances[4].equipmentState.groups[0].remainingAmmo,2);
  assert.equal(copy.instances[5].equipmentState.groups[0].remainingAmmo,2);
  const saved=decodeFleet(encodeFleet(copy));
  assert.equal(saved.instances[4].equipmentState.groups[0].remainingAmmo,0);
  assert.deepEqual(saved.initialScene,initialScene);
});

test('phase validation accepts reordered equipment without migrating incomplete groups',()=>{
  const u=ship('a');
  u.snapshot.mounts=[{position:'front',equipmentId:'w',count:2}];
  ensureUnitCombatRuntime(u);
  u.equipmentState.groups.reverse();
  validatePhaseEquipment(freezeSnapshot(u));
  const legacy=structuredClone(u);
  delete legacy.equipmentState.groups[1].destroyed;
  assert.throws(()=>validatePhaseEquipment(legacy));
  assert.equal(Object.hasOwn(legacy.equipmentState.groups[1],'destroyed'),false);
  ensureUnitCombatRuntime(legacy);
  assert.equal(legacy.equipmentState.groups[1].destroyed,false);
  legacy.equipmentState.groups[0].id=legacy.equipmentState.groups[1].id;
  assert.throws(()=>validatePhaseEquipment(legacy));
});

test('reach lookup preserves source order, unlimited witnesses and exact range boundaries',()=>{
  const rows=Array.from({length:512},(_,id)=>({id,x:(id%24-12)*256,y:(id%11-5)*256,
    reach:[100,400,600,1000,Infinity][id%5]}));
  const near=observersByReach(rows,u=>u.reach);
  for(const row of rows){
    const target={x:row.x+(Number.isFinite(row.reach)?row.reach:0),y:row.y};
    const applies=u=>Math.hypot(u.x-target.x,u.y-target.y)<=u.reach;
    assert.deepEqual(near(target).filter(applies),rows.filter(applies));
  }
});

test('large-fleet visibility matches individual contact queries including electronics and night penalties',()=>{
  const s=source();
  s.terrain.width=s.terrain.height=14401;
  s.instances=Array.from({length:150},(_,id)=>{
    const u=ship(String(id),id<80?'ally':'enemy',(id*673)%13000-6500);
    u.shipState={status:'normal',rescueTaskId:null};
    u.snapshot.naval.seaRecon=['F','E','B','S'][id%4];
    if(id%13===0)u.electronicState={seaAirGradeE:true};
    return u;
  });
  for(const time of ['12:00','23:00']){
    s.environment.time=time;
    const all=getVisibility(s);
    for(const {instanceId:id} of s.instances.slice(80)){
      assert.equal(all.get(id),getVisibility(s,new Set([id])).get(id));
    }
  }
});

test('private decoding leaves ship migrations independent for each live and initial instance',()=>{
  const instances=Array.from({length:128},(_,i)=>{
    const u=ship('legacy');
    if(i<2){u.snapshot.naval.kind='air';u.altitude=i?180:120}
    else if(i<4)Object.assign(u.snapshot.naval,{kind:'surface',surfaceSpeedKnots:15});
    return u;
  });
  const saved=encodeFleet({instances,initialScene:{instances}});
  const scene=decodeFleet(saved,true);
  for(const u of scene.instances){
    migrateAirshipCeiling(u);
    normalizeNavalPosition(u);
  }
  assert.deepEqual(scene.instances.slice(0,2).map(u=>u.snapshot.naval.ceiling),[120,180]);
  assert.equal(scene.instances[2].snapshot.naval.speedKnots,15);
  assert.equal(scene.instances[4].snapshot.naval.kind,'surface');
  assert.deepEqual(scene.initialScene.instances,instances);
});
