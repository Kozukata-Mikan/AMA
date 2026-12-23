import test from 'node:test';
import assert from 'node:assert/strict';
import {advanceReplay} from '../tactical-map/replay-clock.js';
test('playback protects launch, hit and aftermath on a stalled device',()=>{
 for(const gaze of [false,true]){
  let t=0;const frames=[];
  while(t<2300&&frames.length<5)frames.push(t=advanceReplay(t,5000,gaze));
  assert.deepEqual(frames,gaze?[170,1280,1370,1580,2300]:[303,1260,1370,1580,2300]);
 }
});
test('regular 2x and 4x frames, pauses and reduced motion keep the original clock',()=>{
 for(const dt of [0,33,67])for(let t=0;t<=2300;t+=20)
  assert.equal(advanceReplay(t,dt),Math.min(t+dt,2300));
 assert.equal(advanceReplay(100,4000,true,true),2300);
 assert.equal(advanceReplay(100,-2),100);
});
