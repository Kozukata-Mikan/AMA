import {test} from 'node:test';
import assert from 'node:assert/strict';
import {orbitFrame} from '../tactical-map/orbit-clock.js';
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
