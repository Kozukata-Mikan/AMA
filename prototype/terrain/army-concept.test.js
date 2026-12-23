import {test} from 'node:test';
import assert from 'node:assert/strict';
import {armyPlan,drawArmy} from './army-concept.js';
import {conceptKit} from './concept-kit.js';
import {ARMY_TYPES,SECTIONS,armySections} from '../../js/army.js';
const unit=type=>({branch:'army',snapshot:{army:{type},mounts:SECTIONS.map(position=>({position,count:100})),maxHp:24}});
function mesh(p){
 const b=conceptKit();drawArmy(b,p);assert.ok(b.positions.every(Number.isFinite));return b.materials.length;
}
test('all 19 branches use the six real sections, with no per-weapon mesh inflation',()=>{
 for(const [type] of ARMY_TYPES){
  const u=unit(type);u.armyState={sections:armySections(u.snapshot)};
  const p=armyPlan(u);assert.deepEqual(p.sections,Array(6).fill(true));
  const count=mesh(p);assert.ok(count>0&&count<3200);
  for(const row of u.snapshot.mounts)row.count=1;
  assert.equal(mesh(armyPlan(u)),count);
  for(const s of u.armyState.sections){s.hp=0;assert.ok(mesh(armyPlan(u))<count);s.hp=s.max}
  u.currentHp=8;assert.equal(armyPlan(u).rank,1);
  u.currentHp=0;assert.equal(mesh(armyPlan(u)),0);
  for(const observationLevel of ['classified','shadow'])assert.equal(armyPlan({...u,observationLevel}),null);
 }
});
