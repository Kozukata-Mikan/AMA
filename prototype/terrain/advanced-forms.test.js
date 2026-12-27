import test from 'node:test';
import assert from 'node:assert/strict';
import {Group} from 'three';
import {gazeForm} from '../../tactical-map/unit-icon-renderer.js';
import {weaponAppearance} from '../../tactical-map/weapon-appearance.js';
import {formGeometry,silhouetteKind} from './forms.js';
import {unitLayer} from './unit-marker.js';
import {layoutMesh} from './study-model.js';
import {roles} from './concept-kit.js';

function ship(guidance='平射',penetration='C--',barrelCount=1,detection='A',kind='surface',iconType='combat'){
 return {branch:'navy',sizeLevel:3,observationLevel:'identified',snapshot:{
  naval:{detection,kind,iconType,seaRecon:'U',airRecon:'S'},
  equipmentSnapshots:[{id:'weapon',kind:'weapon',guidance,penetration,barrelCount}],
  mounts:[{position:'前部',equipmentId:'weapon',count:1}]
 }};
}
function plane(maneuverability,engines=2,sizeLevel=2,type='land'){
 return {branch:'air',sizeLevel,observationLevel:'identified',snapshot:{
  aircraft:{type,maneuverability,engines},mounts:[],equipmentSnapshots:[]
 }};
}
function check(u){
 const {plan,model}=layoutMesh(u);
 assert.deepEqual(gazeForm(u).layout.plan,{branch:u.branch,...plan});
 assert.ok(model.positions.length===9*model.materials.length);
 assert.ok(model.positions.every(Number.isFinite)&&model.materials.every(m=>roles.includes(m)));
 return {plan,model};
}

test('the angular turret matches the replay threshold and never overrides torpedo tubes',()=>{
 for(const value of ['0','D++','C--',' c−− ','B+','S','U','',null,'invalid']){
  const u=ship('平射',value);
  const {plan}=check(u);
  const expected=['C--',' c−− ','B+','S','U'].includes(value);
  assert.equal(!!plan.fore[0].railgun,expected);
  assert.equal(!!weaponAppearance(u.snapshot.equipmentSnapshots[0]).railgun,expected);
 }
 for(const guidance of ['平射（水下）','抛射','惯性','射線','雷达','数控','']){
  const {plan}=check(ship(guidance,'U'));
  assert.ok(!plan.fore[0].railgun);
 }
 const normal=check(ship('平射','D++',2)),rail=check(ship('平射','C--',2));
 assert.notDeepEqual(rail.model.positions,normal.model.positions);
 assert.equal(rail.plan.fore[0].barrels,2);
});

test('vertical hatch grids remain low, unlike radar canisters, including dense packs',()=>{
 for(const barrels of [1,4,8,9,36,1000]){
  const plain=ship();plain.snapshot.mounts=[];
  const base=layoutMesh(plain).model.positions.length;
  const height=guidance=>{
   const {model,plan}=check(ship(guidance,'U',barrels));
   assert.equal(plan.fore[0].barrels,barrels);
   return Math.max(...model.positions.slice(base+1).filter((_,i)=>i%3===0));
  };
  assert.ok(height('雷达')>height('数控')+.2);
  assert.equal(height('レーダー'),height('雷达'));
  assert.equal(height('数控誘導'),height('数控'));
 }
 for(const guidance of ['数控（水下）','レーダー（水下）']){
  const {plan}=check(ship(guidance,'U',4,'S','submarine'));
  assert.equal(plan.fore[0].kind,'underwater');
 }
 for(const guidance of ['数控','雷达','平射']){
  const u=ship(guidance,'C--',1000,'U','surface','carrier');
  u.snapshot.mounts=['前部','後部','両舷'].map(position=>({position,equipmentId:'weapon',count:10000}));
  const {model,plan}=check(u);
  assert.equal(plan.beam[0].count,10000);
  assert.ok(model.materials.length<5000);
 }
});

test('A/S/U detection changes the naval design independently of reconnaissance, hull and domain',()=>{
 for(const detection of ['F','B','A','S','U',' a ','','AA']){
  const {plan}=check(ship('抛射','D',2,detection));
  assert.equal(!!plan.modern,['A','S','U',' a '].includes(detection));
 }
 for(const kind of ['surface','submarine','land','air']){
  for(const icon of ['combat','carrier','armored','recon','auxiliary']){
   const old=check(ship('平射','D',1,'B',kind,icon));
   const current=check(ship('平射','D',1,'A',kind,icon));
   assert.equal(current.plan.domain,kind);
   assert.equal(current.plan.hull,icon);
   assert.notDeepEqual(current.model.positions,old.model.positions);
  }
 }
});

test('5R moves the actual wingtips forward, retaining flying-wing priority and loadout geometry',()=>{
 for(const agility of ['4R','4.9R','5R',' 6 r ','12R','5','invalid']){
  const {plan,model}=check(plane(agility));
  const expected=['5R',' 6 r ','12R'].includes(agility);
  assert.equal(!!plan.forwardSwept,expected);
  const wingtip=model.positions.filter((_,i,p)=>i%3===2&&Math.abs(p[i-2])>1.74);
  assert.ok(wingtip.length);
  assert.equal(Math.max(...wingtip)<-.5,expected);
 }
 for(const [engines,size] of [[4,3],[5,3],[1,4],[10,5]]){
  const {plan}=check(plane('10R',engines,size));
  assert.equal(plan.wing,size>=4||engines>4);
  assert.equal(!!plan.forwardSwept,!plan.wing);
 }
 for(const type of ['land','carrier','seaplane','drone','land-drone','rotorcraft']){
  const u=plane('5R',1,2,type);
  u.snapshot.mounts.push({position:'掛載',equipmentId:'weapon',count:4});
  u.snapshot.equipmentSnapshots.push({id:'weapon',guidance:'数控'});
  assert.deepEqual(check(u).plan.stores,Array(4).fill('missile'));
 }
});

test('S detection gets a faceted plan across LODs without changing agility, stores or the heavy wing',()=>{
 for(const detection of ['A','S',' s ','S+','U','',undefined]){
  const u=plane('6R');u.snapshot.naval={detection,airRecon:'S'};
  const {plan}=check(u),stealth=detection==='S'||detection===' s ';
  assert.equal(!!plan.stealth,stealth);
  assert.equal(!!plan.forwardSwept,!stealth);
  assert.equal(u.snapshot.aircraft.maneuverability,'6R');
  for(const observationLevel of ['classified','shadow'])assert.equal(gazeForm({...u,observationLevel}),null);
 }
 for(const [type,engines,size,shape] of [
  ['land',2,3,'stealth-wing'],['rotorcraft',2,2,'stealth-rotor'],['carrier',1,2,'stealth-wing'],
  ['seaplane',1,2,'stealth-wing'],['drone',5,3,'stealth-flying-wing'],['land-drone',1,4,'stealth-flying-wing']
 ]){
  const u=plane('2R',engines,size,type);
  u.snapshot.mounts=[{equipmentId:'gun',position:'主動武器',count:2},{equipmentId:'w',position:'掛載',count:2}];
  u.snapshot.equipmentSnapshots=[{id:'gun',barrelCount:2},{id:'w',guidance:'雷达'}];
  const plain=check(u);u.snapshot.naval={detection:'S'};
  const {plan,model}=check(u);
  assert.deepEqual(plan,{...plain.plan,stealth:true});
  assert.notDeepEqual(model.positions,plain.model.positions);
  assert.equal(silhouetteKind(gazeForm(u).kind,plan),shape);
  for(const far of [true,false]){
   const g=formGeometry(shape,far),p=g.attributes.position;
   assert.ok(p.count>0&&p.count/3<=(far?16:190)&&p.array.every(Number.isFinite));g.dispose();
  }
 }
});

test('variant LODs have compact, separate instance groups for identified contacts only',()=>{
 const units=[plane('5R'),plane('4R'),plane('9R',6),ship(),ship('平射','C--',1,'B')];
 for(const u of units)for(const observationLevel of ['classified','shadow']){
  assert.equal(gazeForm({...u,observationLevel}),null);
 }
 const root=new Group(),layer=unitLayer(root,[]);
 for(const lod of ['far','medium','near']){
  layer.configure(units.map(u=>({form:gazeForm(u),lod,side:'ally'})));
  assert.equal(root.children.filter(m=>m.visible&&m.count).length,units.length);
 }
 layer.dispose();
 for(const kind of ['combat','armored','carrier','recon','auxiliary','crawler','skyship','sub','subdeck','rotor','wing']){
  const key=silhouetteKind(kind,['rotor','wing'].includes(kind)?{forwardSwept:true}:{modern:true});
  for(const far of [true,false]){
   const g=formGeometry(key,far),p=g.attributes.position;
   assert.ok(p.count>0&&p.count/3<=(far?16:190));
   assert.ok(p.array.every(Number.isFinite));g.dispose();
  }
 }
});
