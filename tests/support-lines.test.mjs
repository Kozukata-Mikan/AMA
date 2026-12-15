import test from 'node:test';
import assert from 'node:assert/strict';
import {supportLinks} from '../tactical-map/support-map-display.js';

test('support lines keep direction, prefer active tasks and hide unavailable contacts',()=>{
  const instances=['a','b','c'].map(instanceId=>({instanceId,side:'friendly',observationOwn:true,observationLevel:'identified',x:0,y:0}));
  const task={providerId:'a',targetId:'b',status:'active'};
  const scene={instances,supportRuntime:{tasks:[task,task,{...task,status:'done',targetId:'c'}]},
    rescuePlans:[{rescuerId:'a',targetId:'b'},{rescuerId:'b',targetId:'c'}]};
  assert.deepEqual(supportLinks(scene).map(({a,b,planned})=>[a.instanceId,b.instanceId,planned]),[['a','b',false],['b','c',true]]);
  instances[1].observationLevel='shadow';
  assert.equal(supportLinks(scene).length,0);
});
