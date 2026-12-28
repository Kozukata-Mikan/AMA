import test from 'node:test';
import assert from 'node:assert/strict';
import {rosterChecks} from '../tactical-map/formation-board.js';
import {formationChoices} from '../tactical-map/formation-attack-ui.js';
import {formationMembers} from '../tactical-map/formation-layout.js';

test('a check updates the member, its stack and ancestors without repainting unrelated rows',()=>{
  const selected=new Set(), checks=rosterChecks(selected);
  const units=['a','b','c'].map(instanceId=>({instanceId}));
  const [a,b,c]=units, parent={}, stack={}, first={}, other={};
  checks.track(parent,units);
  checks.track(stack,[a,b]);
  checks.track(first,[a]);
  checks.track(other,[c]);
  Object.freeze(other); // catch redundant writes to a sibling checkbox
  checks.set(['a'],true);
  assert.equal(first.checked,true);
  assert.equal(stack.indeterminate,true);
  assert.equal(parent.indeterminate,true);
  checks.set(['a','b'],true);
  assert.equal(stack.checked,true);
  assert.equal(stack.indeterminate,false);
  assert.equal(parent.indeterminate,true);
  checks.replace(['b']);
  assert.deepEqual([...selected],['b']);
  assert.equal(first.checked,false);
  const second={};
  checks.track(second,[b]); // expand an initially collapsed branch
  assert.equal(second.checked,true);
  checks.reset(); // switch observer or filter, detached nodes are no longer touched
  checks.replace(['c']);
  assert.equal(second.checked,true);
  const fresh={};
  checks.track(fresh,units);
  assert.equal(fresh.indeterminate,true);
  checks.replace([]);
  assert.deepEqual(fresh,{checked:false,indeterminate:false});
});

test('indexed formation options follow observed eligibility and scenario order for nested groups',()=>{
  const groups=Array.from({length:83},(_,i)=>({
    id:'g'+i,parentId:i>1?'g'+Math.floor(i/3):null,name:'unit '+i,observationForeign:i%5===0
  })).reverse();
  const instances=Array.from({length:1200},(_,i)=>({
    name:'n'+i,instanceId:'u'+i,groupId:i%13?'g'+(i%83):null,branch:i%4?'navy':'air',
    observationOwn:i%3===0,side:i%3===0?'ally':'enemy',observationLevel:i%7?'identified':'shadow',
    shipState:{status:i%11?'intact':'sunk'}
  }));
  const scene={groups,instances,controls:{observationSide:'ally'}};
  const eligible=instances.filter(u=>u.side!=='ally'&&u.branch==='navy'&&
    u.observationLevel==='identified'&&u.shipState.status!=='sunk');
  const options=g=>[g.name,g.id];
  assert.deepEqual(formationChoices(scene),{
    actors:groups.filter(g=>!g.observationForeign&&formationMembers(scene,g.id)
      .some(u=>u.observationOwn&&u.branch==='navy')).map(options),
    units:eligible.map(u=>[u.name,u.instanceId]),
    targets:groups.filter(g=>formationMembers(scene,g.id).some(u=>eligible.includes(u))).map(options)
  });
});
