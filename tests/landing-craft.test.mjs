import test from 'node:test';
import assert from 'node:assert/strict';
import {resetDatabase} from './save-test-environment.mjs';
import {ship,source} from './fixtures.mjs';
import {createSimulation,openSimulation} from '../tactical-map/simulation-store.js';
import {supportEquipmentSeed} from '../tactical-map/support-equipment.js';
import {initializeCatalog} from '../js/catalog-store.js';
import {landingCost,readyBoats,suggestShore} from '../tactical-map/landing-craft.js';
import {operateTransport} from '../tactical-map/transport-hold.js';
import {ensureEquipmentRuntime} from '../tactical-map/equipment-runtime.js';
function fixture(){
 const scene=source(),host=ship('transport','ally',-5),t=scene.terrain;
 for(let i=0;i<t.heights.length;i++)t.heights[i]=(i%t.cols)<(t.cols-1)/2?-3:3;
 for(const [type,count] of [['transport-hold',85],['boat',2],['dock-boat',1]]){
   const gear=supportEquipmentSeed().find(e=>e.supportEffect===type);
   host.snapshot.mounts.push({equipmentId:gear.id,position:'尾部',count});
   host.snapshot.equipmentSnapshots.push(gear);
 }
 const troops=[['a',2,4],['b',4,15],['c',5,3]].map(([id,size,hp])=>{
   const u=ship(id,'ally',1);
   u.branch=u.snapshot.branch='army';u.snapshot.army={type:'infantry',morale:100};
   u.sizeLevel=u.snapshot.sizeLevel=size;u.currentHp=u.snapshot.maxHp=hp;
   return u;
 });
 scene.instances=[host,...troops,ship('e','enemy',-90)];return scene;
}
const req=(operation,unitIds,point={x:7.5,y:0})=>({hostId:'transport',operation,unitIds,point});
function loaded(){
 const s=fixture();s.turn={phaseId:'special',number:1};s.controls={observationSide:'ally'};
 ensureEquipmentRuntime(s.instances[0]);operateTransport(s,req('load',['a','b','c']));return s;
}
test('dock craft cost exactly one for size 1–4; standard boats use current HP, not hold space',()=>{
 for(const sizeLevel of [1,2,3,4])for(const currentHp of [1,3,4,15]){
  assert.equal(landingCost('dock-boat',{currentHp,sizeLevel}),1);
  assert.equal(landingCost('boat',{currentHp,sizeLevel}),Math.ceil(currentHp/2));
 }
 assert.equal(landingCost('dock-boat',{currentHp:1,sizeLevel:5}),Infinity);
});
test('atomic refusal on invalid landing or unavailable group, independent cooldown',()=>{
 const s=loaded(),[h,a,b,c]=s.instances;
 assert.ok(suggestShore(s.terrain,h));
 for(const request of [req('dock-boat',['c']),req('boat',['a','b']),req('boat',['a'],{x:7.51,y:0}),req('boat',['a'],{x:-5,y:0})]){
  assert.throws(()=>operateTransport(s,request));
  assert.equal(readyBoats(h,'boat',1).length,2);assert.equal(a.x,null);
 }
 const g=readyBoats(h,'boat',1)[0];g.damaged=true;
 assert.throws(()=>operateTransport(s,req('boat',['a'])));g.damaged=false;
 operateTransport(s,req('boat',['a']));assert.equal(a.x,7.5);
 assert.throws(()=>operateTransport(s,req('boat',['c'])));
 operateTransport(s,req('dock-boat',['b']));assert.equal(b.currentHp,15);assert.equal(b.x,7.5);
 assert.equal(readyBoats(h,'dock-boat',1).length,0);
 s.turn.number++;operateTransport(s,req('boat',['c']));assert.equal(c.x,7.5);
});
test('submerged carrier and destroyed hold cannot land troops',()=>{
 const s=loaded(),h=s.instances[0];h.underwater=true;h.depth=1;
 assert.throws(()=>operateTransport(s,req('boat',['a'])));
 h.underwater=false;h.depth=0;
 for(const g of h.equipmentState.groups)if(g.mountIndex===0)g.destroyed=true;
 assert.throws(()=>operateTransport(s,req('boat',['a'])));
});
async function special(st){
 await st.beginMovement();await st.resolveMovement();
 for(let i=0;i<6;i++)await st.settleAttackPhase(st.getSceneSnapshot().revision);
}
test('real transport, reload, landing, turn reset and shore placement',async()=>{
 await resetDatabase();globalThis.localStorage={getItem:()=>null,setItem(){}};
 const id=await createSimulation(fixture(),()=>({valid:true}));let st=await openSimulation(id);
 await special(st);await st.operateTransport(req('load',['a','b','c']));
 const get=id=>st.getSceneSnapshot().instances.find(u=>u.instanceId===id);
 assert.equal(get('transport').transportManifest[1].space,60);
 await st.operateTransport(req('dock-boat',['b']));await st.operateTransport(req('boat',['a']));
 st=await openSimulation(id);assert.equal(get('b').x,7.5);assert.equal(get('a').currentHp,4);
 await assert.rejects(st.operateTransport(req('boat',['c'])));
 await st.finishSpecialPhase(st.getSceneSnapshot().revision);await st.finishTurn(st.getSceneSnapshot().revision);
 await special(st);await st.operateTransport(req('boat',['c']));assert.equal(get('c').x,7.5);
});
test('catalog migration preserves mount counts, includes one standard catapult and dock craft',()=>{
 globalThis.localStorage={getItem:()=>null,setItem(){}};
 const cat=initializeCatalog([]),data=cat.getData();data.supportStationsVersion=12;
 data.equipment=data.equipment.filter(e=>e.supportEffect!=='dock-boat');
 const gun=data.equipment.find(e=>e.supportEffect==='catapult');
 const old={...gun,id:'eq-seaplane-catapult',name:'水上飞机弹射器'};
 data.equipment.push(old);
 const m=data.units.find(u=>u.id==='navy-yamato-class-1941').mounts.at(-1);
 m.equipmentId=old.id;m.count=3;cat.importJSON(JSON.stringify(data));
 const next=cat.getData();
 for(const effect of ['catapult','boat','dock-boat'])assert.equal(next.equipment.filter(e=>e.supportEffect===effect).length,1);
 assert.deepEqual(next.units.find(u=>u.id==='navy-yamato-class-1941').mounts.at(-1),{...m,equipmentId:gun.id});
});
