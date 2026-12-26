import {test} from 'node:test';
import assert from 'node:assert/strict';
import {replayStage} from './replay-stage.js';

function fixture(){
 const stages=[];
 function create(view,cpu){
  const base={
   canvas:{parentNode:view},renderer:cpu?{}:{getContext:()=>({isContextLost:()=>base.lost})},
   resets:0,disposals:0,
   resetReplay(){this.resets++},
   dispose(){this.disposals++;this.canvas.parentNode=null}
  };
  stages.push(base);return base;
 }
 function open(pool,view,q='standard',cpu=false,fail=false){
  return replayStage(pool,view,q,cpu,create,base=>{
   if(fail)throw Error('bad replay');
   assert.equal(base.active,undefined);
   const state={closed:0};
   base.active=state;
   return {base,state,dispose(){state.closed++;delete base.active}};
  });
 }
 return {stages,open};
}

for(const cpu of [true,false]){
 test('one context per receiver, independent cameras, CPU='+cpu,()=>{
  const {open,stages}=fixture(),panel={},pool={};
  const first=open(pool,panel,'standard',cpu);
  first.dispose();first.dispose();
  assert.equal(first.state.closed,1);
  assert.equal(first.base.resets,1);
  for(let i=0;i<24;i++){
   const current=open(pool,panel,'standard',cpu);
   assert.equal(current.base,first.base);
   first.dispose();
   assert.equal(current.state.closed,0);
  }
  assert.equal(stages.length,1);
  assert.equal(first.base.disposals,0);
  const shutdown=pool.dispose;
  shutdown();shutdown();
  assert.equal(first.base.disposals,1);
  assert.equal(first.base.active,undefined);
  assert.equal(pool.dispose,undefined);
 });
}
test('changed quality, receiver, backend, context loss and detached surface evict the stage',()=>{
 const {open,stages}=fixture(),a={},b={},pool={};
 const first=open(pool,a);
 first.base.lost=true;
 open(pool,a);
 open(pool,a,'high');
 open(pool,b,'high');
 const current=open(pool,b,'high',true);
 current.base.canvas.parentNode=null;
 open(pool,b,'high',true);
 assert.equal(stages.length,6);
 assert.deepEqual(stages.map(s=>s.disposals),[1,1,1,1,1,0]);
 assert.throws(()=>open(pool,b,'high',true,true),/bad replay/);
 assert.ok(stages.every(s=>s.disposals===1&&!s.active));
 assert.equal(pool.dispose,undefined);
});
test('unpooled play and separate dialogs keep their original lifetime',()=>{
 const {open,stages}=fixture(),a={},b={},view={};
 const first=open(null,view),second=open(a,view),third=open(b,view);
 assert.equal(stages.length,3);
 first.dispose();first.dispose();
 a.dispose();second.dispose();
 assert.deepEqual(stages.map(s=>s.disposals),[1,1,0]);
 third.dispose();b.dispose();
 assert.ok(stages.every(s=>s.disposals===1));
});
