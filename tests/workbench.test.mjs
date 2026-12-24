import test from 'node:test';
import assert from 'node:assert/strict';
import {resetDatabase} from './save-test-environment.mjs';
import {ship,source} from './fixtures.mjs';
import {createBattleStore} from '../js/battle-state.js';
import {offsets,inspectScene,groupUnits} from '../tactical-map/workbench.js';
import {initializeCatalog} from '../js/catalog-store.js';
import {prepareSimulationAmmoSource} from '../tactical-map/equipment-runtime.js';
import {flags} from '../tactical-map/unit-cards.js';
async function setup(){
 await resetDatabase();globalThis.localStorage={getItem:()=>null,setItem(){}};
 return createBattleStore([ship('a').snapshot]);
}
test('batch is atomic, history follows committed edits and survives camera changes',async()=>{
 const st=await setup(),batch=Array.from({length:50},(_,i)=>({unitId:'a',name:'A'+i}));
 await assert.rejects(st.addUnits([...batch,{unitId:'missing'}]));
 assert.equal(st.historyState().undo,0);
 await st.addUnits(batch);await st.updateView({x:100});await st.undo();
 assert.equal(st.getAll().length,0);assert.equal(st.getSceneSnapshot().view.x,100);
 await st.redo();assert.equal(st.getAll().length,50);
 await st.undo();await st.addUnit('a');assert.equal(st.historyState().redo,0);
 await st.newScene();assert.equal(st.historyState().undo,0);st.destroy();
});
test('duplicate nested formations with fresh ids, detach deployment, undo deletion',async()=>{
 const st=await setup(),a=await st.addGroup('root',null,'ally'),b=await st.addGroup('child',a.id,'ally');
 const u=await st.addUnit('a',{groupId:b.id});await st.updateUnit(u.instanceId,{x:2,y:3});
 await st.duplicateGroup(a.id,'copy');
 const scene=st.getSceneSnapshot(),id=scene.groups.find(g=>g.name==='copy').id;
 const [v]=groupUnits(scene,id);assert.notEqual(v.groupId,b.id);assert.notEqual(v.instanceId,u.instanceId);
 assert.equal(v.x,null);assert.equal(groupUnits(scene,a.id)[0].x,2);
 await st.removeGroupBranch(id,true);assert.equal(st.getAll().length,1);await st.undo();assert.equal(st.getAll().length,2);st.destroy();
});
test('deployment previews preserve spacing, rotation and centered origin',()=>{
 for(const k of ['単縦陣','複縦陣','梯形陣','輪形陣','横陣']){
  const points=offsets(7,k,8,53);assert.ok(Math.abs(points.reduce((a,p)=>a+p.x,0))<1e-6);
  for(const a of points)for(const b of points)if(a!==b)assert.ok(Math.hypot(a.x-b.x,a.y-b.y)>7.99);
 }
 assert.equal(offsets(3,'単縦陣',8,90)[0].x,8);
});
test('review distinguishes warnings and invalid placements and flags shortages',()=>{
 const scene=source(),[a,b]=scene.instances;b.side=a.side;b.name=a.name;b.x=null;
 const issues=inspectScene(scene,[a.snapshot,b.snapshot],()=>({valid:true}));
 assert.equal(issues.filter(m=>m.block).length,1);assert.ok(issues.some(m=>m.message.includes('重複')&&!m.block));
 assert.deepEqual(flags(b),['未配置']);
 a.equipmentState={groups:[{initialAmmo:1,remainingAmmo:0,damaged:true}]};
 assert.deepEqual(flags(a),['設備故障','残弾なし']);
});

import {groupLabel,layoutSections,hazardCount} from '../tactical-map/card-layout.js';
test('catalog quantities stay distinct from instantiated weapon groups',()=>{
 assert.equal(groupLabel({count:null}),'数量未定');
 assert.equal(groupLabel({count:1}),'×1');
 assert.equal(groupLabel({count:4}),'×4');
 assert.equal(groupLabel({groupIndex:0}),'第1組');
 const u=ship('CL');
 u.snapshot.mounts=[{position:'尾部',count:null},{position:'前部',count:2}];
 const parts=layoutSections(u,false);
 assert.equal(parts.length,7);
 assert.equal(parts.find(p=>p.label==='尾部').equipment[0].count,null);
 assert.equal(parts.find(p=>p.label==='前部').equipment[0].count,2);
 assert.equal(hazardCount(u,'fire'),0);
 u.shipState={effects:{fire:{zones:['front','rear']}}};
 assert.equal(hazardCount(u,'fire'),2);
});


test('deployment review flags each missing weapon once and accepts catalog fixes without replacing ships',async()=>{
 await resetDatabase();
 globalThis.localStorage={getItem:()=>null,setItem(){}};
 const catalog=initializeCatalog([]),store=await createBattleStore(catalog.units);
 try{
  const unitId='navy-yamato-class-1941';
  await store.addUnits([{unitId,name:'A'},{unitId,name:'B',side:'enemy'}]);
  const scene=store.getScene();
  scene.instances.forEach((u,i)=>{u.x=i*20;u.y=0});
  const original=structuredClone(scene);
  const issues=()=>inspectScene(scene,catalog.units,()=>({valid:true})).filter(i=>i.block);
  const missing=issues();
  assert.equal(missing.length,5);
  assert.equal(new Set(missing.map(i=>i.equipmentId)).size,5);
  assert.throws(()=>prepareSimulationAmmoSource(scene,catalog.units),{code:'MISSING_DEPLOYMENT_AMMO'});
  const data=catalog.getData();
  for(const [index,{equipmentId}] of missing.entries()){
   const item=data.equipment.find(e=>e.id===equipmentId);
   catalog.saveEquipment({...item,ammo:index});
   assert.equal(issues().length,missing.length-index-1);
  }
  const ready=prepareSimulationAmmoSource(scene,catalog.units);
  for(const u of ready.instances){
   const weapon=u.snapshot.equipmentSnapshots.find(e=>e.id===missing[0].equipmentId);
   assert.equal(weapon.ammo,0);
  }
  assert.deepEqual(scene,original);
 }finally{await store.destroy()}
});

test('deployment review respects explicit zero, inactive weapons and non-firing facilities',()=>{
 const scene=source(),[a,b]=scene.instances;
 for(const unit of [a,b]){
  unit.snapshot.mounts=[{equipmentId:'gun'}];
  unit.snapshot.equipmentSnapshots=[
   {id:'gun',kind:'weapon',ammo:unit===a?0:null},
   {id:'not-mounted',kind:'weapon',ammo:null}
  ];
 }
 b.branch=b.snapshot.branch='building';
 const catalog=scene.instances.map(u=>({id:u.unitId,equipmentSnapshots:[]}));
 assert.deepEqual(inspectScene(scene,catalog,()=>({valid:true})),[]);
 const ready=prepareSimulationAmmoSource(scene,catalog);
 assert.equal(ready.instances[0].snapshot.equipmentSnapshots[0].ammo,0);
 assert.equal(ready.instances[1].snapshot.equipmentSnapshots[0].ammo,null);
});
