import test from 'node:test';
import assert from 'node:assert/strict';
import {residue,residueKind,residueTail} from '../tactical-map/combat-residue.js';
test('visible salvos share a bounded presentation tail and ignore unreported impacts',()=>{
 const heights=new Map([['a',-4],['b',0],['c',5]]);
 const hit={targetId:'b',hits:1};
 assert.equal(residueTail([hit],heights),2000);
 assert.equal(residueTail([{...hit,pendingImpact:true}],heights),0);
 assert.equal(residueTail([{...hit,cue:'shatter'}],heights),0);
 assert.ok(residueTail([{...hit,hits:0}],heights)<1000);
 assert.equal(residueKind(hit,-1),'bubbles');
 assert.equal(residueKind({hits:0},2),'dust');
 assert.equal(residueKind({hits:0},0),'spray');
 assert.equal(residueKind({hits:0,blast:{center:{z:0}}},0),'smoke');
});
test('soot rolls rise and cool with reproducible, budgeted positions',()=>{
 function draw(t,limit=18){
  const cells=[];
  residue('smoke',t,20,limit,(...p)=>cells.push(p));
  return cells;
 }
 assert.deepEqual(draw(0),[]);
 const early=draw(.43);
 const rising=draw(1.5);
 assert.deepEqual(draw(.43),early);
 assert.equal(draw(1.5,3).length,3);
 assert.ok(early.every(p=>p.every(Number.isFinite)));
 assert.ok(rising[0][1]>early[0][1]);
 assert.ok(rising[0][0]>early[0][0]);
 assert.deepEqual(draw(3.02),[]);
});
