import test from 'node:test';
import assert from 'node:assert/strict';
import {Group,Vector3} from 'three';
import {AIRPORT_TYPES,CITY_TYPES,PORT_TYPES,FACILITY_DURABILITY,normalizeBuilding} from '../../tactical-map/building-runtime.js';
import {gazeForm} from '../../tactical-map/unit-icon-renderer.js';
import {facilityGeometry,facilityVariant} from './facility-models.js';
import {detailedGeometry} from './parametric.js';
import {unitLayer} from './unit-marker.js';

const variants=FACILITY_DURABILITY.flatMap(([permanence])=>[
 ...CITY_TYPES.map(([cityType])=>({kind:'city',cityType})),
 ...PORT_TYPES.map(([portType])=>({kind:'port',portType})),
 ...AIRPORT_TYPES.flatMap(([airportType])=>(airportType==='runway'?[1,2,3]:[1])
   .map(runways=>({kind:'airport',airportType,runways})))
].map(site=>normalizeBuilding({...site,permanence})));
const unit=building=>({branch:'building',snapshot:{building},observationLevel:'identified'});

for(const lod of ['near','medium','far']){
 test('typed facility shapes and foundations stay distinct at '+lod+' range',()=>{
  const keys=new Set(),shapes=new Set();
  const forms=variants.map(b=>gazeForm(unit(b)));
  for(const {kind,layout} of forms){
   const key=facilityVariant(kind,layout);
   assert.ok(key&&!keys.has(key),key);
   keys.add(key);
   const g=lod==='near'?detailedGeometry(kind,layout):facilityGeometry(kind,layout,lod);
   const {position,color}=g.attributes;
   assert.ok(position.array.every(Number.isFinite)&&color.array.every(Number.isFinite));
   assert.equal(position.count,color.count);
   assert.ok(position.count/3<=({near:680,medium:150,far:16})[lod],key);
   const shape=Buffer.from(position.array.buffer).toString('base64');
   assert.ok(!shapes.has(shape),key);
   shapes.add(shape);
   g.computeBoundingBox();
   const {min,max}=g.boundingBox;
   assert.ok(min.y>=0&&max.y<=2.3);
   for(const k of ['x','z'])assert.ok(min[k]>=-1.8&&max[k]<=1.8,key);
   g.dispose();
  }
  // Same geometry can batch across sides, but different subtypes and foundations cannot.
  const group=new Group();
  const instances=forms.flatMap(form=>['ally','enemy'].map(side=>({form,side,lod})));
  const layer=unitLayer(group,instances);
  layer.begin();
  instances.forEach((u,i)=>layer.set(i,new Vector3(5*i,0,0),1));
  layer.finish();
  const meshes=group.children.filter(m=>m.visible);
  assert.equal(meshes.length,variants.length);
  assert.ok(meshes.every(m=>m.count===2));
  layer.dispose();
 });
}

test('legacy replay snapshots restore only identified static facility traits',()=>{
 const site=unit(normalizeBuilding({kind:'port',portType:'supply',permanence:'permanent'}));
 const recorded=Object.freeze({deck:2,repair:3,control:0,supply:1,runways:1});
 const {layout}=gazeForm({...site,gazeLayout:recorded});
 assert.equal(layout.permanence,'permanent');
 assert.equal(layout.portType,'supply');
 assert.equal(layout.repair,3);
 assert.equal(layout.deck,2);
 for(const observationLevel of ['classified','shadow']){
  assert.equal(gazeForm({...site,gazeLayout:recorded,observationLevel}),null);
 }
 assert.equal(gazeForm({...site,observationOwn:false},5).layout.deck,0);
});

test('full support verges and occupied apron fit the original base at every site',()=>{
 for(const b of variants){
  const {kind,layout}=gazeForm(unit(b),5);
  const full={...layout,repair:6,control:6,supply:6};
  const g=detailedGeometry(kind,full);
  g.computeBoundingBox();
  const {min,max}=g.boundingBox;
  assert.ok(min.x>=-1.8&&min.z>=-1.8&&max.x<=1.8&&max.z<=1.8);
  assert.ok(g.attributes.position.count<=3*1300);
  assert.equal(facilityVariant(kind,full),facilityVariant(kind,layout));
  g.dispose();
 }
});
