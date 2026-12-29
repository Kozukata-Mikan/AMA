import test from 'node:test';
import assert from 'node:assert/strict';
import {filmClock} from '../tactical-map/replay-clock.js';

test('film rate limit retains the phase of 30, 60 and 120 Hz on a 144 Hz monitor',()=>{
 for(const hz of [30,60,120,'auto','display']){
  const timer=filmClock(hz);
  const draws=[];
  for(let i=0;i<=144;i++){
   const ms=timer.step(i*1000/144);
   if(ms>0)draws.push(ms);
  }
  assert.equal(draws.length,typeof hz==='number'?hz:144);
  assert.ok(Math.abs(draws.reduce((a,b)=>a+b,0)-1000)<1e-6);
 }
});
test('film clock ignores pause time, bounds a long stall, and does not replay queued frames',()=>{
 const t=filmClock(60);
 assert.equal(t.step(0),0);
 assert.equal(t.step(10),0);
 assert.equal(t.step(17),17);
 assert.equal(t.step(1200),150);
 assert.equal(t.step(1201),0);
 assert.equal(t.step(1217),17);
 t.reset();
 assert.equal(t.step(4400),0);
 assert.equal(t.step(4417),17);
});
