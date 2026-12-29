import assert from 'node:assert/strict';
import test from 'node:test';
import * as T from 'three';
import {mountReplay} from './replay.js';
import {profiles} from './quality.js';
import {beamStart} from './replay-flight.js';

function setup(shots,unknown){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(42,1,.1,1e4);
 const controls={target:new T.Vector3(),update(){camera.lookAt(this.target)},dispose(){}};
 const units=['a','b'].map((id,i)=>({
  x:i*40,y:0,z:0,id,branch:'navy',name:id,side:i?'enemy':'ally',surface:0,
  observationLevel:unknown===id?'classified':'identified',symbol:{},heading:0,
  form:{kind:'combat',ship:true,length:2,layout:{plan:{}}}
 }));
 const viewer=mountReplay({scene,camera,controls,view:{clientWidth:800,clientHeight:420},schedule(){},units,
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
