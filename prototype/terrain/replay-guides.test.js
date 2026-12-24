import assert from 'node:assert/strict';
import test from 'node:test';
import * as T from 'three';
import {mountReplay} from './replay.js';
import {profiles} from './quality.js';
import {beamStart,replayCurve} from './replay-flight.js';
import {replayGuides} from './replay-guides.js';
import {artColor} from '../../tactical-map/guidance-art.js';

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

function batch(rows,undisclosed=new Set()){
 const n=profiles.standard.segments,framing=[];
 const curves=rows.map(({a,b,shot},i)=>{
  const curve=replayCurve(a,b,shot);
  for(let j=0;j<=n;j++)framing.push(...curve.getPoint(j/n).toArray());
  return {a,b,shot,i};
 });
 return replayGuides(curves,framing,n,undisclosed);
}
test('large overview groups by guidance, heading and position using real arcs, with stable zoom thresholds',()=>{
 const rows=Array.from({length:300},(_,i)=>{
  const x=i%2?100:-100,z=Math.floor(i/2);
  return {a:new T.Vector3(x,0,z),b:new T.Vector3(-x,0,z),
   shot:Object.freeze({kind:i===20?'radar':'lobbed',actorId:i,targetId:i+300})};
 });
 const shadow={...rows[0],a:new T.Vector3(-2000,0,10),shot:{kind:'computer',actorId:'unknown'}};
 const {layer,update}=batch([shadow,...rows],new Set(['unknown']));
 const {position,color}=layer.geometry.attributes,range=layer.geometry.drawRange;
 const wide=range.count,step=profiles.standard.segments*2;
 assert.ok(wide>0&&wide<=36*step&&wide%step===0);
 assert.ok(layer.material.opacity>0&&layer.material.opacity<=.12);
 const groups=new Set();
 for(let i=0;i<wide;i+=step){
  const x=position.getX(i),z=position.getZ(i);
  const {a,b,shot}=rows[2*z+Number(x>0)];
  groups.add(shot.kind);
  groups.add(Math.sign(x));
  assert.equal(a.x,x);
  assert.equal(position.getX(i+step-1),b.x);
  assert.equal(position.getZ(i+step-1),b.z);
  const curve=replayCurve(a,b,shot);
  assert.ok(new T.Vector3().fromBufferAttribute(position,i+step/2).distanceTo(curve.getPoint(.5))<.0001);
  const tint=new T.Color(artColor({id:shot.kind}));
  assert.equal(new T.Color().fromBufferAttribute(color,i).getHex(),tint.getHex());
 }
 assert.deepEqual(groups,new Set(['lobbed','radar',1,-1]));
 const full=2*rows.length*Math.floor(4000/rows.length);
 for(const [zoom,inspect,expected] of [[.6,false,wide],[.54,false,full],[.6,false,full],[.7,false,wide],[1,true,full],[1,false,wide]]){
  update(.37,inspect,zoom);
  assert.equal(range.count,expected);
  assert.equal(layer.geometry.attributes.position,position);
  assert.ok(range.start+range.count<=position.count);
 }
});
test('timed rays wait through their own charge, including the replay tail and backward seeks',()=>{
 const rows=[
  {kind:'ray',timing:{start:2000,arrival:3000}},
  {kind:'direct'},
  {kind:'ray',timing:{start:500,arrival:1500}},
  {kind:'ray',timing:{start:4000,arrival:5000}}
 ].map((shot,i)=>({a:new T.Vector3(0,0,i%3),b:new T.Vector3(60,0,i%3),shot}));
 const {layer,update}=batch(rows);
 const range=layer.geometry.drawRange;
 for(const [ms,count] of [[0,1],[1320,1],[1340,2],[2300,2],[2820,2],[2840,3],[1000,1],[5100,3]]){
  update(1,false,1,ms);
  assert.equal(range.count,2*count*profiles.standard.segments);
 }
});
