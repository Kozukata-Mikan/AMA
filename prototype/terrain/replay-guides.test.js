import assert from 'node:assert/strict';
import test from 'node:test';
import * as T from 'three';
import {mountReplay} from './replay.js';
import {profiles} from './quality.js';
import {beamStart,replayCurve} from './replay-flight.js';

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
 return {scene,viewer,camera,line:scene.getObjectByName('replay-flight-guides')};
}
test('one dim guide batch, exact projectile samples, lower close-up intensity, disposal',()=>{
 const shot={kind:'lobbed',deflection:.5};
 const {viewer,camera,line,scene}=setup(Array(1000).fill(shot));
 assert.ok(camera.layers.test(line.layers));
 assert.equal(line.material.opacity,.22);
 const points=line.geometry.attributes.position,segments=profiles.standard.segments;
 assert.equal(points.count,segments*2);
 const curve=replayCurve(new T.Vector3(),new T.Vector3(40,0,0),shot);
 for(let i=0;i<points.count;i++){
   const p=new T.Vector3().fromBufferAttribute(points,i);
   assert.ok(p.distanceTo(curve.getPoint(Math.ceil(i/2)/segments))<.00001);
 }
 viewer.inspect('a');assert.equal(line.material.opacity,.045);
 viewer.home();assert.equal(line.material.opacity,.22);
 let released=false;line.geometry.addEventListener('dispose',()=>{released=true});
 viewer.dispose();assert.ok(released);assert.equal(scene.children.length,0);
});
test('underwater paths use real gaps, beam guide waits for discharge, seek restores charge',()=>{
 const {line,viewer}=setup([{kind:'radar',underwater:true},{kind:'ray'}]);
 const p=line.geometry.attributes.position,n=line.geometry.drawRange.count;
 assert.ok(n<profiles.standard.segments*2&&p.getX(1)!==p.getX(2));
 assert.equal(p.getX(n-1),40);
 viewer.paint(beamStart);assert.equal(line.geometry.drawRange.count,p.count);
 viewer.paint(.21);assert.equal(line.geometry.drawRange.count,n);
 viewer.dispose();
});
test('no link to an undisclosed participant or inferred ballistic ground target',()=>{
 for(const id of ['a','b']){
  const {line,viewer}=setup([{kind:'radar'}],id);assert.equal(line,undefined);viewer.dispose();
 }
 const {viewer,line}=setup([{kind:'inertial',pendingImpact:true,large:true}]);
 assert.equal(line.geometry.attributes.position.getX(line.geometry.attributes.position.count-1),40);
 viewer.dispose();
});
