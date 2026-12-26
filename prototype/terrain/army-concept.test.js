import {test} from 'node:test';
import assert from 'node:assert/strict';
import {armyPlan,drawArmy} from './army-concept.js';
import {conceptKit} from './concept-kit.js';
import {detailedGeometry} from './parametric.js';
import {formGeometry,silhouetteKind} from './forms.js';
import {ARMY_TYPES,SECTIONS,armySections} from '../../js/army.js';
const unit=type=>({branch:'army',snapshot:{army:{type},mounts:SECTIONS.map(position=>({position,count:100})),maxHp:24}});
function mesh(p){
 const b=conceptKit();drawArmy(b,p);assert.ok(b.positions.every(Number.isFinite));return b.materials.length;
}
test('all army types use the six real sections, with no per-weapon mesh inflation',()=>{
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

test('marine and engineer leads match the catalogue in the field and pre-plan recordings',()=>{
 for(const type of ['marine','engineer']){
  const plan={branch:'army',type,rank:1,sections:[true,false,false,false,false,false]};
  const b=conceptKit();drawArmy(b,plan);
  const field=detailedGeometry('column',{plan});
  const legacy=detailedGeometry('column',{type,rank:1});
  const p=field.attributes.position;
  assert.deepEqual(p.array,Float32Array.from(b.positions,v=>Math.fround(v)*.57));
  assert.deepEqual(legacy.attributes.position.array,p.array);
  assert.ok(field.attributes.paintRole&&!legacy.attributes.paintRole);
  if(type==='marine'){
   const {min,max}=field.boundingBox;
   assert.ok(max.z-min.z>2*(max.x-min.x));
   // The boat bow projects ahead of the track contact patches.
   const ground=[];
   for(let i=0;i<p.count;i++)if(p.getY(i)<.02)ground.push(p.getZ(i));
   assert.ok(ground.length&&Math.min(...ground)>min.z+.17);
  }else{
   assert.ok(b.materials.includes('deck'));
   assert.ok(b.materials.includes('light'));
  }
  field.dispose();legacy.dispose();
 }
});

test('amphibious hulls retain their own folded silhouette across zoom levels',()=>{
 const kind=silhouetteKind('column',{branch:'army',type:'marine'});
 assert.notEqual(kind,'column');
 for(const far of [false,true]){
  const g=formGeometry(kind,far),p=g.attributes.position;
  assert.ok(p.count&&p.count<=3*(far?16:190));
  assert.ok(p.array.every(Number.isFinite));g.dispose();
 }
});
