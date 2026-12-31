import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {flightPose} from './replay-aircraft.js';
import {mountReplay} from './replay.js';

const vec=()=>new T.Vector3();
const origin=new T.Vector3(4,8,-16);
const wing={id:'w',heading:90,branch:'air',observationLevel:'identified',surface:0};
const same=(a,b)=>assert.ok(a&&b&&a.distanceTo(b)<1e-7,JSON.stringify([a,b]));
const msToClock=ms=>ms<1242?ms*.7/1242:Math.min(1,.7+.3*(ms-1242)/1058);
function scene(shot={},target={},directed=true){
 const root=new T.Scene(),camera=new T.PerspectiveCamera(42,1.8,.1,1e4);
 const controls={target:vec(),update(){camera.lookAt(this.target)},dispose(){}};
 const view={clientWidth:1024,clientHeight:576,dataset:{directed:directed?'1':'0'}};
 const units=['a','b'].map((id,i)=>Object.freeze({...wing,id,name:id,symbol:{},form:{kind:'wing',length:1},
   x:i*42,y:0,z:8,side:i?'enemy':'ally',heading:i?270:90,...(i?target:{})}));
 const shots=[{actorId:'a',targetId:'b',hits:1,kind:'direct',timing:{start:960,arrival:2240,mass:true},...shot}];
 const viewer=mountReplay({scene:root,camera,controls,view,schedule(){},units,shots});
 const pose=(id,ms)=>{
   viewer.paint(msToClock(ms),false,Math.max(0,(ms-2300)/1000));
   return viewer.modelPosition(id,vec());
 };
 return {pose,view,viewer,shotAt:ms=>viewer.trackShot(0,vec(),ms)};
}
test('bounded aircraft motion follows heading and keeps deterministic per-airframe roll and hover',()=>{
 const fly=flightPose(wing,origin,1), angles={};
 const hover=flightPose({...wing,form:{kind:'rotor'}},origin,1);
 for(const ms of [0,500])same(fly(ms,vec()),origin);
 const late=fly(4200,vec(),angles);
 assert.ok(late.x>origin.x+1&&Math.abs(angles.bank)>.001);
 assert.ok(hover(4200,vec()).distanceTo(origin)<.35);
 for(let ms=0;ms<30000;ms+=110){
   const p=fly(ms,vec());
   assert.ok(p.distanceTo(origin)<1.9&&p.x>=origin.x);
 }
 same(late,fly(4200,vec()));
 assert.ok(late.distanceTo(flightPose({...wing,id:'x'},origin,1)(4200,vec()))>.005);
 for(const traits of [{branch:'navy'},{parked:true},{projectileState:{}},{heading:null},{symbol:{shadow:true}},
   {observationLevel:'shadow'},{observationLevel:'classified'},{surface:8},{beforeStatus:'destroyed'}]){
   assert.equal(flightPose({...wing,...traits},origin,1),undefined);
 }
 const ridge=flightPose(wing,origin,1,()=>10);
 assert.equal(ridge(10000,vec()).x,4);
});
test('weapon release, hit, pause, chart and repeated seek share the same clock',()=>{
 for(const kind of ['direct','computer','lobbed','radar','inertial']){
   const {pose,shotAt,view,viewer}=scene({kind});
   try{
     const a=pose('a',0),b=pose('b',0);
     const source=pose('a',960),hit=pose('b',2240);
     assert.ok(source.x>a.x&&hit.x<b.x);
     same(shotAt(960),source);same(shotAt(2240),hit);
     const mid=shotAt(1640);
     pose('b',4300);
     same(hit,pose('b',2240));same(mid,shotAt(1640));
     view.dataset.chartLocked='1';
     same(a,pose('a',960));same(b,pose('b',2240));
     same(shotAt(960),a);same(shotAt(2240),b);
     view.dataset.chartLocked='0';
     same(hit,pose('b',2240));same(mid,shotAt(1640));
   }finally{viewer.dispose()}
 }
});
test('beam connects a moving pair and a destroyed aircraft falls from the impact without jumping to its anchor',()=>{
 const {pose,shotAt,viewer}=scene({kind:'ray'},{status:'destroyed'});
 try{
   same(shotAt(1160),pose('a',1160));
   same(shotAt(1760),pose('b',1760));
   const contact=shotAt(2240),fall=pose('b',2600);
   same(contact,pose('b',2240));
   // The victim's 270° heading carries the falling wreck westward.
   assert.ok(fall.y<contact.y&&fall.x<contact.x);
   assert.ok(Math.abs(fall.z-contact.z)<1e-7);
   assert.ok(!pose('b',3550));
   same(fall,pose('b',2600));same(shotAt(1760),pose('b',1760));
 }finally{viewer.dispose()}
});
test('preview and reduced motion retain true positions and blast centres do not follow a plane',()=>{
 const original=globalThis.matchMedia;
 const {viewer,pose}=scene({}, {}, false);
 try{
   same(pose('a',1760),pose('a',0));
   globalThis.matchMedia=()=>({matches:true});
   const second=scene({blast:{center:{x:40,y:1,z:0},radius:3}});
   try{
     same(second.pose('b',2240),second.pose('b',0));
     second.view.dataset.allowFx='1';
     assert.ok(second.pose('b',2240).x<42);
     same(second.shotAt(2240),new T.Vector3(40,0,1));
   }finally{second.viewer.dispose()}
 }finally{
   viewer.dispose();
   if(original===undefined)delete globalThis.matchMedia;else globalThis.matchMedia=original;
 }
});
