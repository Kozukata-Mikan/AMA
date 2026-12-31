import test from 'node:test';
import assert from 'node:assert/strict';
import {source} from './fixtures.mjs';
import {resetDatabase} from './save-test-environment.mjs';
import {createSimulation,openSimulation} from '../tactical-map/simulation-store.js?v=visual-support-bridge-1';
import {seaSamples,effectTargets} from '../tactical-map/tides.js';

test('glints stay world anchored through a pan and sample only the visible area on large charts',()=>{
 const terrain={width:14401,height:14401};
 function samples(x,limit=1050){
  const pts=new Map();
  seaSamples(terrain,{x,y:283},95,65,limit,(px,py,i)=>{
   assert.ok(Math.abs(px-x)<=95 && Math.abs(py-283)<=65);
   assert.ok(Math.abs(px)<=terrain.width/2);
   pts.set(i,[px,py]);
  });
  assert.ok(pts.size<=limit*2);
  return pts;
 }
 const a=samples(1265),b=samples(1267);
 assert.ok(a.size>300);
 assert.ok([...a].filter(([id])=>b.has(id)).length>a.size*.9);
 for(const [id,pt] of a)if(b.has(id))assert.deepEqual(pt,b.get(id));
 assert.equal(samples(9000).size,0);
 assert.ok(samples(7180).size>0);
 let total=0;
 seaSamples(terrain,{x:0,y:0},10000,10000,2300,()=>total++);
 assert.equal(total,2300);
});

test('wake history is own-side, detached, and available only after the movement is resolved',async()=>{
 await resetDatabase();
 globalThis.localStorage={getItem:()=>null,setItem(){}};
 const store=await openSimulation(await createSimulation(source(),()=>({valid:true})));
 await store.beginMovement();
 const turn=store.getSceneSnapshot().turn.number;
 await store.planMovement({kind:'unit',id:'a'},5,0);
 assert.equal(store.getOwnWakeRoutes(turn,10).size,0);
 await store.resolveMovement();
 const routes=store.getOwnWakeRoutes(turn,10);
 assert.equal(routes.has('b'),false);
 assert.deepEqual(routes.get('a').at(-1),{x:5,y:0});
 routes.get('a').at(-1).x=0;
 assert.equal(store.getOwnWakeRoutes(turn,1).get('a').at(-1).x,5);
 assert.equal(store.getOwnWakeRoutes(turn-1,10).size,0);
 assert.equal(store.getOwnWakeRoutes(turn,0).size,0);
});

test('effect projection uses only live wakes, contacts and airship shadows',()=>{
 const shadows=new Set(['ship','shared']);
 const wakes=new Map([['expired',{time:2}],['shared',{time:1}],['wake',{time:3}]]);
 const next=effectTargets([{owner:'active'},{owner:'wake'}],[{id:'flash'}],shadows,wakes,2);
 assert.deepEqual(next,new Set(['active','ship','shared','wake','flash']));
 assert.deepEqual([...wakes.keys()],['wake']);
 assert.equal(shadows.size,2);
 assert.equal(effectTargets([],[],new Set(),wakes,3).size,0);
});
