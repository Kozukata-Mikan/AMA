import {test} from 'node:test';
import assert from 'node:assert/strict';
import {navalPlan,drawNavy} from './naval-concept.js';
import {conceptKit,roles} from './concept-kit.js';

const unit=(iconType='combat',sizeLevel=4,kind='surface')=>({
 branch:'navy',sizeLevel,observationLevel:'identified',snapshot:{naval:{type:'BB',iconType,kind},
 equipmentSnapshots:[
  {id:'a',kind:'weapon',guidance:'抛射',barrelCount:2},
  {id:'b',kind:'weapon',guidance:'平射（水下）',barrelCount:4},
  {id:'c',kind:'support',supportEffect:'searchlight'},
  {id:'d',kind:'weapon',guidance:'レーダー',barrelCount:6}
 ],
 mounts:[{position:'前部',equipmentId:'a',count:2},{position:'中部②',equipmentId:'b',count:1},
   {position:'艦橋',equipmentId:'c',count:1},{position:'尾部',equipmentId:'eq-support-catapult',count:1},
   {position:'両舷',equipmentId:'d',count:30}]}});
function geometry(p){
 const b=conceptKit();drawNavy(b,p);
 assert.ok(b.positions.every(Number.isFinite));
 assert.equal(b.positions.length,b.materials.length*9);
 assert.ok(b.materials.every(mark=>roles.includes(mark)));
 return b;
}
test('naval preview reads only disclosed templates and normalises the real seven positions',()=>{
 const u=unit(),prior=structuredClone(u);
 const p=navalPlan(u);
 assert.equal(p.hull,'combat');assert.equal(p.size,4);
 assert.deepEqual(p.fore,[{kind:'lobbed',count:2,barrels:2,support:false}]);
 assert.equal(p.mid2[0].kind,'underwater');
 assert.equal(p.beam[0].kind,'radar');
 assert.equal(p.bridge[0].kind,'searchlight');
 assert.equal(p.tail[0].kind,'catapult');
 assert.deepEqual(u,prior);
 for(const observationLevel of ['classified','shadow','unknown'])
  assert.equal(navalPlan({...u,observationLevel}),null);
 assert.equal(navalPlan({...u,branch:'air'}),null);
 assert.equal(navalPlan({...u,projectileState:{}}),null);
 assert.equal(navalPlan({...u,snapshot:{...u.snapshot,special:{star:5}}}),null);
});
test('a forward pair of twins produces two angular turrets with four distinct muzzles',()=>{
 const p=navalPlan(unit('armored')),b=conceptKit(),rings=[];
 const tube=b.tube;
 b.tube=(a,c,r,k,n)=>{
  if(a[2]<-1.55&&c[2]<a[2]&&k==='white')rings.push(a);
  tube(a,c,r,k,n);
 };
 drawNavy(b,p);
 assert.equal(rings.length,4);
 assert.equal(new Set(rings.map(p=>p[2])).size,2);
 assert.equal(new Set(rings.map(p=>p[0])).size,2);
 assert.ok(rings.every(([x,y,z])=>y>0&&z<0));
});
test('all hulls, sizes, and ship domains generate finite meshes, including dense broadsides',()=>{
 const signatures=new Set();
 for(const hull of ['combat','recon','carrier','armored','auxiliary']){
  for(const size of [1,2,3,4,5]){
   const p=navalPlan(unit(hull,size),4),b=geometry(p);
   signatures.add(b.positions.slice(0,360).join(' '));
   assert.ok(b.materials.length>100&&b.materials.length<5000);
  }
 }
 assert.equal(signatures.size,25);
 for(const domain of ['air','submarine','land'])assert.ok(geometry(navalPlan(unit('carrier',3,domain))).materials.length>0);
 const u=unit(),before=geometry(navalPlan(u)).materials.length;
 u.snapshot.mounts.at(-1).count=10000;
 assert.equal(geometry(navalPlan(u)).materials.length,before);
});

test('fleet paint stays on the two bow stencils, independent of stores or air group',()=>{
 for(const domain of ['surface','air','submarine','land']){
  const u=unit('carrier',4,domain),b=geometry(navalPlan(u,6));
  assert.equal(b.materials.includes('tip'),false);
  const signs=new Set();let count=0;
  for(const [i,k] of b.materials.entries())if(k==='mark'){
   count++;
   const xyz=b.positions.slice(9*i,9*i+9);
   for(let j=0;j<9;j+=3){
    signs.add(Math.sign(xyz[j]));
    assert.ok(xyz[j+2]<-1);
   }
  }
  assert.deepEqual(signs,new Set([-1,1]));
  assert.ok(count<=16);
  const empty=geometry(navalPlan({...u,snapshot:{...u.snapshot,mounts:[]}}));
  assert.equal(empty.materials.filter(k=>k==='mark').length,count);
 }
});

test('torpedo tubes move into the submarine hull and remain capped on dense mounts',()=>{
 const u=unit('combat',2,'submarine');
 u.snapshot.mounts=[{position:'前部',equipmentId:'b',count:2}];
 const tubes=()=>{
  const b=conceptKit(),rows=[];
  const tube=b.tube;
  b.tube=(a,c,r,k,n)=>{if(k==='ink'&&c[2]<-4)rows.push(c);tube(a,c,r,k,n)};
  drawNavy(b,navalPlan(u));
  return rows;
 };
 const doors=tubes();
 assert.equal(doors.length,8);
 assert.equal(new Set(doors.map(p=>p.join(','))).size,8);
 u.snapshot.mounts[0].count=1000;
 assert.deepEqual(tubes(),doors);
 u.snapshot.mounts=[];
 assert.equal(tubes().length,0);
});
