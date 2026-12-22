import test from 'node:test';
import assert from 'node:assert/strict';
import {spatialCandidates} from '../tactical-map/phase-spatial.js';
import {thoughtSequence,withPhaseThoughts} from '../tactical-map/phase-thoughts.js';
import {encodeSpecialHistory,decodeSpecialHistory} from '../tactical-map/special-history-codec.js';

test('spatial queries preserve brute force order, boundary hits and unlimited contacts',()=>{
  const points=Array.from({length:1500},(_,i)=>({x:(i*239)%8000-4000,y:(i*937)%6000-3000}));
  points.push({x:-128,y:0},{x:128,y:0},{x:0,y:0},{x:9000,y:8000,always:true});
  const near=spatialCandidates(points,128,p=>p.always);
  assert.ok(near({x:0,y:0},128).length<100);
  for(const center of [{x:0,y:0},...points.slice(0,12)]){
    for(const radius of [0,11,128,400,1000,Infinity]){
      const hit=p=>p.always||Math.hypot(p.x-center.x,p.y-center.y)<=radius;
      assert.deepEqual(near(center,radius).filter(hit),points.filter(hit));
    }
  }
});

test('only equal frozen equipment histories share storage across turns',()=>{
  const record=(turnNumber,ammo)=>({turnNumber,shipReports:[{
    beforeEquipmentState:{groups:[{ammo:4}]},afterEquipmentState:{groups:[{ammo}]}
  }]});
  function load(r,prior){
    return decodeSpecialHistory(encodeSpecialHistory({specialRuntime:{records:[r]}}),prior).specialRuntime.records[0];
  }
  const a=load(record(1,4)), b=load(record(2,3),a);
  assert.equal(a.shipReports[0].afterEquipmentState,b.shipReports[0].beforeEquipmentState);
  assert.notEqual(b.shipReports[0].afterEquipmentState,b.shipReports[0].beforeEquipmentState);
  assert.throws(()=>{b.shipReports[0].beforeEquipmentState.groups[0].ammo=0},TypeError);
  assert.deepEqual(a,record(1,4));
});

test('thoughts wait two seconds, finish immediately and clean up on interruption',async t=>{
  t.mock.timers.enable({apis:['setTimeout']});
  let shown=0,hidden=0,done,fail;
  const api=withPhaseThoughts({
    beginMovement:async()=>1,
    settleAttackPhase:()=>new Promise((ok,no)=>{done=ok;fail=no})
  },()=>{shown++;return {remove(){hidden++}}});
  assert.equal(await api.beginMovement(),1);
  t.mock.timers.tick(2500);
  const result=api.settleAttackPhase();
  t.mock.timers.tick(1999);assert.equal(shown,0);
  t.mock.timers.tick(1);assert.equal(shown,1);
  done(42);assert.equal(await result,42);assert.equal(hidden,1);
  const blocked=api.settleAttackPhase();
  t.mock.timers.tick(2001);fail(Error('interrupted'));
  await assert.rejects(blocked,/interrupted/);
  assert.equal(hidden,2);
  const order=thoughtSequence(()=>.2);
  assert.equal(new Set(order).size,12);
  assert.ok(order.includes('雨水とともに、流れ去った'));
});
