import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {framePacer,profiles,qualitySettings,visibleChart,sampleGrid,windowCache} from './quality.js';
import {unitLayer} from './unit-marker.js';
import {effects} from './effects.js';
import {blastWaves} from './wave.js';
import {atmosphere} from './weather.js';
import {setTacticalCamera,tacticalCamera,setVerticalExaggeration,projectDisplayPoint} from '../../tactical-map/relief-display.js';

const basis={s:0,c:1,up:.8,down:.6,k:1};
const view={center:{x:0,y:0},width:400,height:300,basis,zoom:2,vertical:2};
const item={x:0,y:0,z:0,size:4,side:'ally',form:{kind:'combat',ship:true,length:2,layout:{}}};

test('3D projection follows tactical rotation, altitude and depth, including wrecks',()=>{
 try{
  setTacticalCamera(-38,52);setVerticalExaggeration(3);
  const options={...view,basis:tacticalCamera(),center:{x:19,y:-12},vertical:3};
  const origin=projectDisplayPoint(19,-12);
  const {visible,culled}=visibleChart([{...item,x:12,y:4,z:7},{...item,x:9,y:-16,z:-9,wreck:true},{...item,z:600}],options,profiles.high);
  assert.equal(culled,1);assert.equal(visible.length,2);
  for(const u of visible){
   const p=projectDisplayPoint(u.x,u.y,u.z);
   assert.ok(Math.abs(u.px-2*(p.x-origin.x))<1e-8);
   assert.ok(Math.abs(u.py-2*(p.y-origin.y))<1e-8);
   assert.equal(u.worldY,3*u.z);
  }
 }finally{setTacticalCamera(null);setVerticalExaggeration(1)}
});

test('5000-unit mixed visibility preserves selected layouts, three detail levels and bounded ruins',()=>{
 const items=Array.from({length:5000},(_,id)=>({...item,id,x:id<1500?0:5000,selected:id===1499}));
 for(const profile of Object.values(profiles)){
  const {visible,detailed,medium,culled}=visibleChart(items,view,profile);
  assert.equal(visible.length,1500);assert.equal(culled,3500);
  assert.equal(detailed,profile.detail);assert.equal(medium,profile.medium);
  assert.equal(visible.at(-1).lod,profile.detail?'near':'medium');
  assert.equal(visible[1498].lod,'far');
  assert.ok(!('lod' in items[0]));
 }
 const dead=items.map(u=>({...u,wreck:true}));
 assert.equal(visibleChart(dead,view,profiles.high).wrecks,1);
 assert.equal(visibleChart(dead,view,profiles.high).visible[0].id,1499);
 const city={...item,form:{...item.form,kind:'city'}};
 assert.deepEqual(['low','standard','high'].map(name=>visibleChart([city],view,profiles[name]).visible[0].lod),['far','medium','near']);
 assert.equal(qualitySettings('__proto__'),profiles.standard);
});

test('both edges of a sampled window survive and GPU entries evict on source replacement',()=>{
 const grid=Array.from({length:423},(_,r)=>Array.from({length:329},(_,c)=>[r,c]));
 const small=sampleGrid(grid,96);
 assert.equal(small.length,97);assert.equal(small[0].length,97);
 assert.deepEqual(small[0][0],[0,0]);assert.deepEqual(small[96][96],[422,328]);
 const cache=windowCache(),source={};let disposed=0;
 function make(){return [{dispose(){disposed++}}]}
 const a=cache.get(source,'a',2,make);
 cache.get(source,'b',2,make);
 assert.equal(cache.get(source,'a',2,make),a);
 cache.get(source,'c',2,make);
 assert.equal(disposed,1);assert.equal(cache.hits,1);
 cache.get({},'a',2,make);assert.equal(disposed,3);
 cache.clear();assert.equal(disposed,4);
});

test('reusing instance slots does not draw stale markers when offscreen or after losing sight',()=>{
 const root=new T.Group(),near={...item,lod:'near'},layer=unitLayer(root,[near,near]),p=new T.Vector3(3,4,5);
 layer.configure([near,near],2);layer.begin();layer.set(0,p,2);layer.finish();
 const first=root.children.find(m=>m.visible);
 assert.equal(first.count,1);assert.equal(first.castShadow,true);
 layer.configure([near],1);layer.begin();layer.set(0,p,1);layer.finish();
 assert.equal(root.children.find(m=>m.visible),first);assert.equal(first.castShadow,false);
 layer.configure([]);layer.begin();layer.finish();
 assert.ok(root.children.every(m=>!m.visible));
 layer.dispose();assert.equal(root.children.length,0);
});

test('rain, smoke, launches and offscreen blasts stay within their tier budgets',()=>{
 const root=new T.Group(),p=new T.Vector3(),sky=atmosphere(root);
 sky.configure({base:'typhoon',fronts:[],width:100,height:100},100);
 sky.paint(.1,{x:0,y:0},20);assert.ok(sky.count>0&&sky.count<=100);
 assert.equal(root.children[0].geometry.drawRange.count,sky.count*2);
 sky.dispose();
 const fx=effects(root,200);
 fx.begin(1.5,15);fx.launch(p,1,.1,false);fx.damage(p,1,.3,true,true);
 assert.equal(fx.count,15);assert.ok(fx.full);fx.finish();
 fx.begin();fx.finish();assert.equal(fx.count,0);fx.dispose();
 const shot={blast:{center:{z:0},radius:1}};
 const impacts=Array.from({length:300},(_,i)=>({shot,b:new T.Vector3(i<299?500:0,0,0)}));
 const waves=blastWaves(root,impacts,10,5);
 const frustum=new T.Frustum().setFromProjectionMatrix(new T.Matrix4());
 waves(.25,frustum);assert.equal(root.children[0].count,1);
 waves(.3);assert.equal(root.children[0].count,5);
 waves(1);assert.equal(root.children[0].count,0);
});

import {mountReplay} from './replay.js';
test('replay culls after camera motion and puts crash markers at the saved ground point',()=>{
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(42,1,.1,1000);
 const controls={target:new T.Vector3(),update(){camera.lookAt(this.target)},dispose(){}};
 const view={clientWidth:600,clientHeight:600};
 const units=[{...item,id:'air',x:25,y:14,z:82,branch:'navy',navalKind:'air',name:'A',surface:4,status:'sunk'},
  {...item,id:'ground',x:-8,y:2,z:3,branch:'army',name:'B',surface:3,status:'destroyed'}];
 const replay=mountReplay({scene,camera,controls,view,schedule(){},units,shots:[],profile:profiles.high});
 replay.paint(1);
 const root=scene.children[0];
 const wrecks=root.children.find(m=>m.isInstancedMesh&&m.count===2&&m.visible);
 const matrix=new T.Matrix4();wrecks.getMatrixAt(0,matrix);
 assert.deepEqual(new T.Vector3().setFromMatrixPosition(matrix).toArray(),[25,4,14]);
 wrecks.getMatrixAt(1,matrix);
 assert.deepEqual(new T.Vector3().setFromMatrixPosition(matrix).toArray(),[-8,3,2]);
 camera.lookAt(10000,10000,10000);replay.refresh();
 assert.equal(wrecks.count,0);
 replay.home();replay.paint(0);assert.equal(wrecks.count,0);
 replay.dispose();assert.equal(scene.children.length,0);
});

test('gaze cadence tracks the requested refresh across uneven displays, quality levels and stalls',()=>{
 const clock=framePacer();
 for(const hz of [60,90,120,144,165]){
  for(const rate of ['auto',undefined,'display','30',60,120]){
   clock.reset(rate,0);
   let frames=0;
   for(let i=1;i<=hz*5;i++)if(clock.due(i*1000/hz))frames++;
   assert.equal(frames,5*Math.min(hz,rate==='display'?hz:+rate||60));
  }
 }
 clock.reset(60,17);
 assert.equal(clock.due(1017),true);
 assert.equal(clock.due(1018),false);
 assert.equal(clock.due(1033.5),true);
});
