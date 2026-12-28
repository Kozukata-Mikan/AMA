import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {attackEffects} from './combat-fx.js';
import {profiles} from './quality.js';
import {replayCurve,flightProgress} from './replay-flight.js';
import {replayMs,salvoTime,stagger} from '../../tactical-map/salvo-clock.js';

const ships=[{instanceId:'A',x:0,y:0},{instanceId:'B',x:40,y:0}];
const lanes=[0,1,2,0,1].map((slot,i)=>({actorId:'A',targetId:'B',slot,kind:i<3?'lobbed':'radar',hits:i===0?2:i===3?4:0}));
const single=stagger(lanes,ships);

test('representatives reach the target one at a time, keeping the disclosed result',()=>{
 const copies=structuredClone(lanes);
 assert.deepEqual(stagger(lanes,ships),single);
 assert.deepEqual(lanes,copies);
 assert.deepEqual(single.map(s=>s.hits),[2,0,0,4,0]);
 const arrivals=single.map(s=>s.timing.arrival);
 assert.deepEqual(arrivals,[1080,1243,1481,1659,1886]);
 assert.equal(new Set(single.map(s=>s.timing.arrival-s.timing.start)).size,5);
 for(const shot of single){
   const {start,arrival}=shot.timing;
   assert.equal(flightProgress(salvoTime(start-2,shot),shot),0);
   assert.ok(flightProgress(salvoTime(arrival-1,shot),shot)<1);
   assert.equal(flightProgress(salvoTime(arrival,shot),shot),1);
 }
 assert.equal(single.filter(s=>salvoTime(1350,s)<.7).length,3);
 assert.equal(single.filter(s=>salvoTime(1800,s)<.7).length,1);
});

test('six ships have separate arrival times inside one compact replay window',()=>{
 const fleet=Array.from({length:6},(_,i)=>({instanceId:'S'+i,x:-30+i%2,y:i*14}));
 const salvo=fleet.flatMap(u=>[lanes[0],lanes[1],lanes[3]].map(l=>({...l,actorId:u.instanceId})));
 const items=stagger(salvo,[...fleet,ships[1]]);
 assert.equal(items.length,18);
 const times=items.map(s=>s.timing.arrival).sort((a,b)=>a-b);
 assert.ok(times[17]<=2060&&times[0]>=1000);
 for(let i=1;i<18;i++)assert.ok(times[i]-times[i-1]>=43);
 assert.equal(new Set(items.map(s=>s.timing.start)).size,18);
});

test('same endpoint re-ignites after the first flash while remaining lanes stay in flight',()=>{
 const root=new T.Group(), fx=attackEffects(root,profiles.standard,5,1);
 const geo=root.children[0].geometry,{origin,style}=geo.attributes;
 const a=new T.Vector3(),b=new T.Vector3(40,0,0);
 const shots=single.map((shot,i)=>{
   const end=shot.hits?b:new T.Vector3(40,0,i*8);
   return {i,shot,a,b:end,curve:replayCurve(a,end,shot)};
 });
 function frame(ms){
  const t=ms<=1242?ms*.7/1242:.7+Math.min(1058,ms-1242)*.3/1058;
  const tail=Math.max(0,(ms-2300)/1000);
  for(const c of shots)c.time=salvoTime(replayMs(t,tail),c.shot);
  fx.paint(shots,t,1,()=>true,false,tail);
  assert.ok(fx.count<=profiles.standard.trails);
  const get=(x,j)=>Array.from({length:fx.count},(_,i)=>i).filter(i=>style.getY(i)===j&&x(i));
  const hot=get(i=>origin.getX(i)===40&&origin.getZ(i)===0,1).length;
  const flying=get(i=>origin.getX(i)<40,1).length;
  const jets=get(i=>origin.getZ(i)>7&&origin.getZ(i)<9,5).length;
  return {hot,flying,jets,hash:Array.from(origin.array.slice(0,fx.count*3))};
 }
 assert.equal(frame(1079).hot,0);assert.equal(frame(1080).hot,1);
 const first=frame(1100);
 assert.equal(first.hot,1);assert.equal(first.flying,4);
 // The heavy 02 core fades over 0.26 × 1.07 seconds after contact.
 const mid=frame(1320);
 assert.equal(mid.hot,1);assert.equal(mid.flying,3);assert.ok(mid.jets>0);
 const gap=frame(1380);
 assert.equal(gap.hot,0);assert.equal(gap.flying,3);assert.ok(gap.jets>0);
 assert.equal(frame(1658).hot,0);assert.equal(frame(1659).hot,1);
 const next=frame(1680);
 assert.equal(next.hot,1);assert.equal(next.flying,1);
 assert.equal(frame(1980).flying,0);
 assert.ok(frame(2650).hash.length>0);
 assert.equal(frame(5050).hash.length,0);
 assert.deepEqual(frame(1380),gap);
 assert.deepEqual(frame(1320),mid);
});
