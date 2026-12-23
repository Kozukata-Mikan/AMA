import test from 'node:test';
import assert from 'node:assert/strict';
import {counterAppearance, sameFields, commitCounters, unchangedRows} from '../tactical-map/chart-refresh.js';

const unit={instanceId:'one', observationOwn:true, observationLevel:'identified',
  side:'ally', branch:'navy', x:7, y:2, heading:90, snapshot:{naval:{iconType:'battle'}}};
const appearance=(changes={},transient=false)=>counterAppearance({...unit,...changes},0,'艦','',null,transient,1);

test('counter reuse never crosses an observer, hidden contact, cluster or transient state',()=>{
  for(const changes of [{observationOwn:false},{observationLevel:'type'},{clusterMembers:['one','two']},
    {projectileState:{}},{branch:'building'},{snapshot:{special:{}}}]){
    assert.equal(appearance(changes),null);
  }
  assert.equal(appearance({},true),null);
  assert.equal(sameFields(null,null),false);
});

test('counter and list reuse require matching visible fields and order',()=>{
  const first=appearance();
  assert.ok(sameFields(first,appearance()));
  for(const change of [{x:8},{heading:91},{shipState:{status:'damaged'}},
    {observedEffects:{fire:true}},{shipState:{effects:{flooding:true}}},
    {snapshot:{naval:{iconType:'carrier'}}},{instanceId:'two'}]){
    assert.equal(sameFields(first,appearance(change)),false);
  }
  assert.equal(unchangedRows([['a',1],['b',2]],[['b',2],['a',1]]),false);
  assert.equal(unchangedRows([['a',1]],[['a',2]]),false);
  assert.ok(unchangedRows([['a',1]],[['a',1]]));
});

test('reconciling counters preserves overlays and order without reattaching stable siblings',()=>{
  const nodes=[],layer={insertBefore(node,next){
    node.remove();
    nodes.splice(next===null?nodes.length:nodes.indexOf(next),0,node);
    node.parentNode=this;
    node.moves++;
  }};
  const marker=()=>({parentNode:layer,moves:0,
    get nextSibling(){return nodes[nodes.indexOf(this)+1]??null},
    remove(){if(nodes.includes(this))nodes.splice(nodes.indexOf(this),1);this.parentNode=null}});
  const [overlay,a,b,c,newB]=Array.from({length:5},marker);
  nodes.push(overlay,a,b,c);
  const old=new Map([[1,a],[2,b],[3,c]]);
  commitCounters(layer,old,old);
  assert.deepEqual([a.moves,b.moves,c.moves],[0,0,0]);
  const next=new Map([[3,c],[2,newB]]);
  commitCounters(layer,old,next);
  assert.equal(nodes.length,3);
  assert.ok(nodes[0]===overlay&&nodes[1]===c&&nodes[2]===newB);
  assert.equal(a.parentNode,null);
  assert.equal(b.parentNode,null);
});
