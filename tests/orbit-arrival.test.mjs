import {test} from 'node:test';
import assert from 'node:assert/strict';
import {orbitFrame} from '../tactical-map/orbit-clock.js';
import {orbitCaption} from '../tactical-map/orbit-captions.js';
import {consumeArrival} from '../tactical-map/arrival.js';
import {enterSimulation} from '../tactical-map/simulation-save-ui.js';

test('standard pullback, hold, approach and TV cut take 3.58 seconds at minimum',()=>{
 const states=[0,1369,1370,2349,2350,3409,3410,3579,3580].map(ms=>orbitFrame(ms,0));
 assert.deepEqual(states.map(s=>s.phase),['pull','pull','hold','hold','approach','approach','exit','exit','done']);
 assert.equal(states[0].pull,0);
 assert.equal(states[2].pull,1);
 assert.equal(states[3].push,0);
 assert.equal(states[6].push,1);
 assert.equal(states[6].flash,1);
});
test('long loads keep rotating until the real ready signal, including short mode',()=>{
 for(const short of [false,true]){
  const s=orbitFrame(40000,Infinity,short),t=orbitFrame(109000,Infinity,short);
  assert.equal(s.phase,'hold');assert.equal(t.phase,'hold');assert.equal(t.push,0);
  assert.equal(t.t-s.t,69);
  assert.equal(orbitFrame(110003,110000,short).phase,'approach');
  assert.equal(orbitFrame(111500,110000,short).phase,'done');
 }
});
test('the route is independent of the simulation ID and never replays the polar sequence on a transfer',()=>{
 const urls=[];
 globalThis.window={};globalThis.location={assign:href=>urls.push(new URL(href))};
 for(const route of ['arrival','orbit',''])enterSimulation('a#b ?c',route);
 assert.deepEqual(urls.map(u=>u.hash),['#arrival','#orbit','']);
 assert.ok(urls.every(u=>u.searchParams.get('id')==='a#b ?c'));
 window.trialId='abc';
 for(const route of ['orbit','']){
  window.amaArrivalKind=route;
  assert.equal(consumeArrival(),null);
 }
});

test('orbital titles contain only the operation name and scene clock, including resumed days',()=>{
 const scene={name:'  白令海峡  作戦  ',instances:[{name:'undisclosed'}],environment:{day:102,time:'00:03',weather:'clear'}};
 assert.deepEqual(orbitCaption(scene),{name:'白令海峡 作戦',day:102,time:'00:03'});
 assert.deepEqual(orbitCaption({name:'旧記録',updatedAt:1234}),{name:'旧記録',day:1,time:''});
 assert.equal(orbitCaption({environment:{time:'24:00'}}).time,'');
 assert.equal(orbitCaption({environment:{time:'09:30'}}).day,1);
});
