import test from 'node:test';
import assert from 'node:assert/strict';
import {Scene,Vector3,Matrix4} from 'three';
import {gazeForm} from '../../tactical-map/unit-icon-renderer.js';
import {formGeometry} from './forms.js';
import {unitLayer} from './unit-marker.js';
import {lighting} from './horizon.js';
import {weatherScene} from '../../tactical-map/weather-map.js';
test('contact silhouettes never disclose a model',()=>{
 for(const observationLevel of ['shadow','classified'])assert.equal(gazeForm({branch:'navy',observationLevel,snapshot:{naval:{iconType:'carrier'}}}),null);
 assert.equal(gazeForm({branch:'navy',projectileState:{}}),null);
 assert.equal(gazeForm({branch:'navy',snapshot:{naval:{kind:'submarine',iconType:'carrier'}}}).kind,'subdeck');
});
test('folded forms have bounded triangle counts and a compact far level',()=>{
 for(const kind of ['combat','auxiliary','recon','armored','carrier','skyship','crawler','sub','subdeck','wing','rotor','column','battery','armor','city','port','airport','star5','star6','star7']){
  for(const far of [false,true]){
   const g=formGeometry(kind,far),p=g.attributes.position;
   assert.ok(p.count>0&&p.count<=3*(far?16:190),kind+': '+p.count/3);
   assert.ok(p.array.every(Number.isFinite));assert.equal(p.count,g.attributes.color.count);g.dispose();
  }
 }
});
test('1000 hulls share one instance batch, varying length but retaining beam',()=>{
 const root=new Scene(),units=Array.from({length:1000},(_,i)=>({form:gazeForm({branch:'navy',sizeLevel:i%5+1}),side:'ally'}));
 const layer=unitLayer(root,units);layer.begin();units.forEach((u,i)=>layer.set(i,new Vector3(i,0,0),1));layer.finish();
 const [mesh,wrecks]=root.children;assert.equal(mesh.count,1000);assert.equal(wrecks.count,0);assert.equal(root.children.length,2);
 const mat=new Matrix4();mesh.getMatrixAt(3,mat);assert.equal(mat.elements[0],1);assert.equal(mat.elements[10],2.5);
 layer.dispose();assert.equal(root.children.length,0);
});
test('local storm overrides clear sky and disabling particles preserves night',()=>{
 const data={base:'clear',fronts:[{x:0,y:0,radius:42,weather:'typhoon'}]};
 assert.equal(lighting(data,{x:34,y:0}).storm,true);assert.equal(lighting(data,{x:48,y:0}).storm,false);
 const s=weatherScene({time:'22:00',weather:'fog'},{width:40,height:40},false);
 assert.equal(s.period,'night');assert.equal(s.base,'clear');
});
import {detailedGeometry} from './parametric.js';
import {createCatalogSeed} from '../../js/catalog-seed.js';
import {layoutOf,deckCounts} from '../../tactical-map/gaze-layout.js';
test('seed Yamato battery, both middle positions, stern and embarked planes',()=>{
 const {units,equipment}=createCatalogSeed(),s=units.find(x=>x.id==='navy-yamato-class-1941');
 const u={branch:'navy',sizeLevel:5,snapshot:{...s,equipmentSnapshots:equipment}};
 const form=gazeForm(u,2),l=form.layout;
 assert.equal(form.kind,'armored');assert.deepEqual(l.fore,[3,3]);assert.deepEqual(l.aft,[3]);
 assert.deepEqual(l.mid,[3,3]);assert.deepEqual(l.mid2,[3,3]);assert.equal(l.catapult,2);assert.equal(l.deck,2);
 const mounts=s.mounts.map(m=>m.position==='前部'?{...m,count:1,equipmentId:'eq-type89-127-twin'}:m);
 const other=gazeForm({...u,snapshot:{...u.snapshot,mounts}},2);
 assert.equal(l.plan.branch,'navy');assert.equal(l.plan.deck,2);
 assert.deepEqual(l.plan.fore.map(r=>[r.count,r.barrels]),[[2,3]]);
 assert.deepEqual(other.layout.fore,[2]);
 assert.deepEqual(other.layout.plan.fore.map(r=>[r.count,r.barrels]),[[1,2]]);
 const root=new Scene(),layer=unitLayer(root,[{form},{form:other},{form}]);
 assert.equal(root.children[0].count,2);assert.equal(root.children[1].count,1);
 assert.notEqual(root.children[0].geometry.attributes.position.count,root.children[1].geometry.attributes.position.count);
 layer.dispose();
});
test('external stores use only active mount groups, ammunition and visible deck manifests',()=>{
 const u={branch:'air',aircraftState:{activeLoadoutId:'b'},snapshot:{
  mounts:[{position:'ポッド',equipmentId:'tank',count:2}],equipmentSnapshots:[{id:'tank',kind:'support',supportEffect:'drop-tank'},{id:'t',name:'魚雷'}],
  aircraft:{engines:2,loadouts:[{id:'a',mounts:[]},{id:'b',mounts:[{equipmentId:'t',count:1}]}]}},
  equipmentState:{groups:[{mountIndex:1,remainingAmmo:1}]}};
 assert.deepEqual(layoutOf(u).stores,['tank','tank','torpedo']);
 u.equipmentState.groups[0].remainingAmmo=0;assert.deepEqual(layoutOf(u).stores,['tank','tank']);
 const plane={observationOwn:true,aircraftState:{mission:'ready',hostId:'host'}};
 assert.equal(deckCounts([plane,{...plane,observationOwn:false}]).get('host'),1);
 assert.equal(layoutOf({...u,observationLevel:'classified'}),undefined);
});
test('surviving sections, strength and airport amenities drive layout',()=>{
 const u={branch:'army',currentHp:3,snapshot:{army:{type:'sam'},maxHp:12,mounts:[{position:'打撃',count:2}]}};
 assert.equal(layoutOf(u).rank,1);assert.equal(layoutOf(u).rear,2);
 u.armyState={sections:[{name:'打撃',hp:0}]};assert.equal(layoutOf(u).rear,0);
 const f=layoutOf({branch:'building',snapshot:{building:{kind:'airport',runways:3},mounts:[{equipmentId:'eq-support-repair-station',count:4}]}});
 assert.equal(f.repair,4);assert.equal(f.runways,3);
});
test('near geometry is finite and far models stay distinct from the airship envelope',()=>{
 for(const kind of ['skyship','armored','combat','subdeck','airport','port','city','rotor','wing','star5','star6','star7','armor','column','battery']){
  const g=detailedGeometry(kind,{engines:4,stores:['torpedo'],rank:2,runways:3,type:'sam'});
  assert.ok(g.attributes.position.array.every(Number.isFinite),kind);
  assert.ok(g.attributes.position.count>0);g.dispose();
 }
 assert.notDeepEqual(formGeometry('skyship',true).attributes.position.array,formGeometry('combat',true).attributes.position.array);
});
