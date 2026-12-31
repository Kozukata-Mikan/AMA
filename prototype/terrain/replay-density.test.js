import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {salvoTime} from '../../tactical-map/salvo-clock.js';
import {prepareImpacts,crowdLight,labelBudget,shotWindows} from './replay-density.js';
import {mountReplay} from './replay.js';
import {formatReplayLevel} from '../../tactical-map/battle-replay-ui.js';

test('clusters join only adjacent matching observed impacts, without daisy chains',()=>{
 const make=(arrival,other={},x=0)=>({b:new T.Vector3(x,0,0),
   shot:{kind:'lobbed',timing:{arrival,mass:true},hits:1,...other}});
 const first=make(1000),near=make(1080,{},1),late=make(1140),far=make(1080,{},4);
 const exceptions=[{underwater:true},{hits:0},{pendingImpact:true},{large:true},
   {kind:'ray'},{kind:'inertial'},{cue:'equipment'},{skipFlash:true},{blast:{}},{ram:true}].map(s=>make(1060,s));
 prepareImpacts([near,late,far,...exceptions,first],1);
 assert.equal(near.sharedImpact,first);
 for(const c of [first,late,far,...exceptions])assert.equal(c.sharedImpact,undefined);
});
test('bloom sharing stays local, is reversible on seek and never changes a lone impact',()=>{
 const light=crowdLight(),project={tile:p=>p.x};
 const shot={timing:{mass:true}};
 const [a,b,c]=[1,1,20].map(x=>({time:.72,shot,b:{x}}));
 light([a,b,c],project,1);
 assert.ok(a.overlap<1);assert.equal(a.overlap,b.overlap);assert.equal(c.overlap,1);
 light([a,b],project,0);assert.equal(a.overlap,1);
 light([a],project,1);assert.equal(a.overlap,1);
});
test('overview caption count is viewport-aware and depth values do not leak long fractions',()=>{
 assert.equal(labelBudget(300,30,1280,720,1),11);
 assert.equal(labelBudget(300,30,1280,720,.28),30);
 assert.equal(labelBudget(2,30,1280,720,1),30);
 assert.equal(formatReplayLevel(2.30000004768),'高度 +2.3');
 assert.equal(formatReplayLevel(-24),'深度 24');
 assert.equal(formatReplayLevel(-0.00001),'海面 0');
});

test('a late volley retains its muzzle, white core, shock, fragments and plume through a reverse seek',()=>{
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(42,1,.1,1e4);
 const controls={target:new T.Vector3(),update(){camera.lookAt(this.target)},dispose(){}};
 const units=['a','b'].map((id,i)=>({x:i*40,y:0,z:0,id,branch:'navy',name:id,side:i?'enemy':'ally',surface:0,
  observationLevel:'identified',symbol:{},heading:0,form:{kind:'combat',ship:true,length:2,layout:{plan:{}}}}));
 const shots=[{actorId:'a',targetId:'b',hits:1,kind:'lobbed',timing:{start:2100,arrival:2900,mass:true}}];
 const replay=mountReplay({scene,camera,controls,view:{clientWidth:800,clientHeight:420},schedule(){},units,shots});
 const batch=scene.getObjectByName('replay-attack-batch').geometry;
 function sample(ms){
  replay.paint(Math.min(1,.7+(ms-1242)*.3/1058),false,Math.max(0,ms-2300)/1000);
  return Array.from({length:batch.instanceCount},(_,i)=>batch.attributes.style.getY(i));
 }
 assert.equal(sample(1940).length,0);
 assert.ok(sample(2100).length>0);
 // 02 retires the flight segment at contact. Outward shafts precede the
 // detached sparks, leaving only the plume on the extended replay clock.
 assert.ok(sample(2890).includes(0));
 const hit=sample(2950);
 for(const mode of [1,2,3,4,5])assert.ok(hit.includes(mode),'effect mode '+mode);
 assert.ok(!hit.includes(0)&&!hit.includes(10));
 assert.ok(sample(3030).includes(10));
 assert.deepEqual([...new Set(sample(4150))],[4]);
 assert.deepEqual(sample(5550),[]);
 assert.deepEqual(sample(2950),hit);
 assert.equal(sample(1940).length,0);
 replay.dispose();
});

test('large salvo windows preserve all live lanes in original order during jumps and reverse seek',()=>{
 const curves=Array.from({length:240},(_,i)=>{
  const start=(i*1879)%27100;
  return {shot:{timing:{mass:true,start,arrival:start+1023+(i%7)*209}}};
 });
 const eligible=shotWindows(curves);
 function check(ms){
  const live=({shot})=>{const t=salvoTime(ms,shot);return t>=.04&&t<=1.57};
  const bucket=eligible(ms);
  assert.ok(bucket.length<curves.length/2);
  assert.deepEqual(bucket.filter(live),curves.filter(live));
 }
 for(const c of curves){
  const {start,arrival}=c.shot.timing;
  for(const t of [arrival+3068.2,start-79.84,arrival,start])check(t);
 }
 for(const t of [501,10000,500,0,27000,499.999,32116])check(t);
 for(const timing of [null,{start:100,arrival:1e30},{start:0,arrival:NaN}]){
  const legacy=curves.concat({shot:{timing}});
  assert.equal(shotWindows(legacy)(0),legacy);
 }
});
