import test from 'node:test';
import assert from 'node:assert/strict';
import {frameStats} from '../tactical-map/frame-test.js';
test('cadence counts stalls in elapsed time and keeps raw frame order',()=>{
  const data=[120,...Array(18).fill(16),50],stats=frameStats(data);
  assert.equal(stats.fps,20000/458);
  assert.equal(stats.p95Ms,50);
  assert.equal(stats.p99Ms,120);
  assert.equal(stats.maxMs,120);
  assert.equal(stats.over50,1);
  assert.equal(stats.over100,1);
  assert.equal(data[0],120);
});
test('frame metrics reject empty or corrupt samples',()=>{
  for(const data of [[],[0],[-1],[NaN],[Infinity]])assert.throws(()=>frameStats(data));
  assert.ok(Math.abs(frameStats(Array(600).fill(1000/144)).fps-144)<1e-6);
});
