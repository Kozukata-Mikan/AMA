import test from 'node:test';
import assert from 'node:assert/strict';
import {radiantBurst} from '../tactical-map/impact-burst.js';

const at=(age,cold=false,wet=false)=>{
 const out=[];
 radiantBurst(0,age,cold,wet,60,(...s)=>out.push(s));
 return out;
};

test('a bright lance moves along one ray, contracts at the tail and expires in flight',()=>{
 const [first]=at(.06),[later]=at(.18);
 const tip=p=>Math.hypot(p[3],p[4],p[5]);
 const ratio=p=>Math.hypot(p[0],p[1],p[2])/tip(p);
 assert.ok(tip(later)>tip(first)+1&&ratio(later)>ratio(first));
 for(let n=3;n<6;n++)assert.ok(Math.abs(first[n]/tip(first)-later[n]/tip(later))<1e-6);
 assert.ok(later[8]<first[8]);
 assert.ok(at(.51).every(p=>p[6]<.5));
 assert.ok(at(.84).length&&at(.84).length<=10);
 assert.deepEqual(at(.98),[]);
 assert.deepEqual(at(.06),at(.06));
});

test('late embers keep escaping instead of starting a downward arc',()=>{
 for(const cold of [false,true]){
  const a=at(.7,cold),b=at(.8,cold);
  assert.equal(a.length,b.length);
  assert.ok(a.length>0);
  b.forEach((e,i)=>{
   assert.ok(Math.hypot(...e.slice(3,6))>Math.hypot(...a[i].slice(3,6)));
   assert.ok(e[8]<a[i][8]);
  });
 }
});
