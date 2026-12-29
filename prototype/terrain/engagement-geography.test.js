import test from 'node:test';
import assert from 'node:assert/strict';
import {PerspectiveCamera,Vector3} from 'three';
import {projectDisplayPoint,setTacticalCamera,setVerticalExaggeration} from '../../tactical-map/relief-display.js';
import {chartBasis,chartLens,replayAxis} from '../../tactical-map/engagement-geography.js';
import {directEngagement} from '../../tactical-map/engagement-director.js';

const makeView=()=>({camera:new PerspectiveCamera(42,16/9,.1,100000),controls:{target:new Vector3()},modelScale:1});
const project=(cam,p)=>new Vector3(p.x,p.z,p.y).project(cam);
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-7, a+' vs '+b);
test('chart and 3D share all 162 anchor positions up to one translation and scale at any bearing',()=>{
 const points=Array.from({length:162},(_,i)=>Object.freeze({x:4900+i%18*6,y:-3700+Math.floor(i/18)*6,z:[0,2,18,-6][i%4]}));
 try{
  for(const [yaw,pitch,exag] of [[null,null,1],[null,null,3],[35,50,1],[137,89,1],[315,36,2]]){
   setTacticalCamera(yaw,pitch);setVerticalExaggeration(exag);
   const view=makeView(),{camera}=view;
   const lens=chartLens(view,points,chartBasis());
   lens.apply();
   const m=points.map(p=>projectDisplayPoint(p.x,p.y,p.z));
   const v=points.map(p=>project(camera,p));
   const factor=((v[1].x-v[0].x)*camera.aspect)/(m[1].x-m[0].x);
   assert.ok(factor>0);
   for(let i=0;i<m.length;i++){
    assert.ok(Math.max(Math.abs(v[i].x),Math.abs(v[i].y),Math.abs(v[i].z))<1);
    close((v[i].x-v[0].x)*camera.aspect,factor*(m[i].x-m[0].x));
    close(v[i].y-v[0].y,-factor*(m[i].y-m[0].y));
   }
   lens.apply(.35);
   lens.reset();
   assert.equal(camera.projectionMatrix.elements[11],-1);
   assert.equal(camera.projectionMatrix.elements[15],0);
  }
 }finally{setTacticalCamera(null);setVerticalExaggeration(1)}
});
test('friendly units on the right stay on the right in both opening and beam exchange, despite changing sides',()=>{
 for(const side of ['enemy','ally']){
  const a={instanceId:'a',branch:'navy',x:23,y:-3,z:0,side,observationLevel:'identified'};
  const b={...a,instanceId:'b',x:-21,y:4,side:side==='enemy'?'ally':'enemy'};
  const p=directEngagement([{actorId:'a',targetId:'b',kind:'ray',guidance:'射线',hits:1}],[a,b]);
  const view=makeView();
  for(const time of [0,810,p.chapters[1].at]){
   p.aim(view,time,'auto');
   assert.ok(project(view.camera,a).x>project(view.camera,b).x);
  }
  p.aim(view,2100,'wide');
  assert.equal(view.camera.projectionMatrix.elements[15]>0,true);
  p.aim(view,2100,'manual');
  assert.equal(view.camera.projectionMatrix.elements[15],0);
 }
});
test('14,401-cell theatre retains native neighbouring samples at a coastal engagement, including the map edge',()=>{
 for(const limit of [76,96,190,288])for(const offset of [0,7120,-7199]){
  const xs=Array.from({length:162},(_,i)=>offset+i%44+.2);
  const cols=replayAxis(xs,14401,14401,limit);
  assert.equal(cols[0],0);assert.equal(cols.at(-1),14400);
  assert.ok(cols.length<=limit+1);
  assert.ok(cols.every((v,i)=>!i||v>cols[i-1]));
  for(const x of xs){
   const c=Math.floor((x/14401+.5)*14400);
   assert.ok(cols.includes(c)&&cols.includes(c+1));
  }
 }
});
