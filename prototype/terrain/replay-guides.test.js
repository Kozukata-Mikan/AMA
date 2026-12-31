import assert from 'node:assert/strict';
import test from 'node:test';
import * as T from 'three';
import {mountReplay} from './replay.js';
import {profiles} from './quality.js';
import {beamStart} from './replay-flight.js';

function setup(shots,unknown,{directed=false,target,grid}={}){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(42,1,.1,1e4);
 const controls={target:new T.Vector3(),update(){camera.lookAt(this.target)},dispose(){}};
 const units=['a','b'].map((id,i)=>({
  x:i*40,y:0,z:0,id,branch:'navy',name:id,side:i?'enemy':'ally',surface:0,
  observationLevel:unknown===id?'classified':'identified',symbol:{},heading:0,
  form:{kind:'combat',ship:true,length:2,layout:{plan:{}}}
 }));
 Object.assign(units[1],target);
 const view={clientWidth:800,clientHeight:420,dataset:{directed:directed?'1':'0'}};
 const viewer=mountReplay({scene,camera,controls,view,grid,schedule(){},units,
   shots:shots.map(s=>({actorId:'a',targetId:'b',hits:1,...s})),profile:profiles.standard});
 return {scene,viewer,camera};
}
test('the camera fits each flight without attaching a trajectory or enabling a guide layer',()=>{
 for(const list of [
  [{kind:'lobbed',deflection:.5}], [{kind:'ray'},{kind:'direct',railgun:true}],
  [{kind:'inertial',large:true,pendingImpact:true}], [{kind:'computer',underwater:true}],
  Array.from({length:300},(_,i)=>({kind:i%2?'radar':'lobbed'}))
 ]){
  const {scene,camera,viewer}=setup(list);
  function check(){
   assert.equal(scene.getObjectByName('replay-flight-guides'),undefined);
   assert.equal(camera.layers.isEnabled(1),false);
   assert.ok(camera.position.toArray().every(Number.isFinite));
  }
  for(const t of [0,.07,.43,beamStart,.69,.78,1,.49,0]){viewer.paint(t);check()}
  viewer.inspect('a');check();
  viewer.home();check();
  viewer.dispose();
  assert.equal(scene.children.length,0);
 }
});

test('an undisclosed endpoint cannot acquire a guide on scrub or close-up',()=>{
 for(const id of ['a','b']){
  const {viewer,scene}=setup([{kind:'radar'}],id);
  for(const t of [.5,.77,.08,0]){
   viewer.paint(t);
   assert.equal(scene.getObjectByName('replay-flight-guides'),undefined);
  }
  viewer.dispose();
 }
});

test('directed surface near misses and torpedo contacts use spray, never shore, air or concealed contacts',()=>{
 const timing={mass:true,start:300,arrival:1700};
 const land=[[{x:40,y:0,z:0,kind:'land'}]];
 const sea=[[{x:40,y:0,z:-1,kind:'sea'}]];
 for(const [shot,target,grid,unknown,expected] of [
  [{hits:0},{},sea,null,true],
  [{hits:0},{},land,null,false],
  [{hits:0},{branch:'army'},sea,null,false],
  [{hits:0},{branch:'air',z:3},sea,null,false],
  [{hits:0},{},sea,'b',false],
  [{hits:1},{},sea,null,false],
  [{hits:1,underwater:true},{},sea,null,true],
  [{hits:1,underwater:true},{z:-2},sea,null,false]
 ]){
  const {viewer,scene}=setup([{kind:'lobbed',timing,...shot}],unknown,{directed:true,target,grid});
  const geometry=scene.getObjectByName('replay-attack-batch').geometry;
  const pose=new T.Vector3(),original=new T.Vector3(40,target.z??0,0);
  for(const tail of [0,.98,0]){
   viewer.paint(1,false,tail);
   const modes=Array.from({length:geometry.instanceCount},(_,i)=>geometry.attributes.style.getY(i));
   const expectSheet=expected&&tail===0;
   assert.equal(modes.includes(11),expectSheet);
   if(expectSheet)assert.ok(modes.includes(12));
   const expectedPose=target.branch==='air'?viewer.airPosition('b',new T.Vector3(),2300+tail*1000):original;
   assert.deepEqual(viewer.modelPosition('b',pose),expectedPose);
  }
  viewer.dispose();
 }
});

test('directed tracking resolves the real flight at the requested clock, independent of the last paint',()=>{
 const timing={mass:true,start:300,arrival:1700};
 for(const shot of [{kind:'lobbed'},{kind:'computer',underwater:true},{kind:'inertial',large:true,pendingImpact:true}]){
  const {viewer,camera}=setup([{...shot,timing,featured:true}],undefined,{directed:true,target:{z:shot.large?25:0}});
  const at=ms=>viewer.trackShot(0,new T.Vector3(),ms);
  const mid=at(1000),cameraBefore=camera.position.clone();
  assert.ok(mid.x>0&&mid.x<40);
  assert.equal(mid.y<0,!!shot.underwater);
  viewer.paint(1,false,.2);
  assert.deepEqual(at(1000),mid);
  assert.deepEqual(at(300),new T.Vector3(0,0,0));
  assert.deepEqual(camera.position,cameraBefore);
  viewer.dispose();
 }
});

test('a cinematic sink removes the wreck marker and label but reverse seek restores the ship',()=>{
 const timing={mass:true,start:350,arrival:1350};
 const {viewer}=setup([{kind:'direct',timing}],undefined,{directed:true,target:{beforeStatus:'healthy',status:'sunk'}});
 const label=new T.Vector3();
 viewer.paint(1,false,.45);
 assert.ok(viewer.modelPosition('b',label)&&label.y<0);
 viewer.paint(1,false,1);
 assert.ok(!viewer.modelPosition('b',label));
 viewer.paint(.38,false,0);
 assert.deepEqual(viewer.modelPosition('b',label),new T.Vector3(40,0,0));
 viewer.dispose();
});
