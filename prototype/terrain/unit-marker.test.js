import test from 'node:test';
import assert from 'node:assert/strict';
import {Matrix4,Vector3,Scene} from 'three';
import {unitGeometry,setUnitMatrix} from './unit-marker.js';
import {spatialSymbol} from '../../tactical-map/unit-icon-renderer.js';
import {effects} from './effects.js';
import {NAVAL_SYMBOL_OPTIONS} from '../../js/naval-symbols.js';

test('map silhouettes extrude for ships, aircraft, facilities and unidentified contacts',()=>{
  const signatures=new Set();
  for(const [iconType] of NAVAL_SYMBOL_OPTIONS){
    const geometry=unitGeometry(spatialSymbol({branch:'navy',snapshot:{naval:{iconType}},sizeLevel:3}));
    signatures.add(JSON.stringify(geometry.attributes.position.array));
    geometry.dispose();
  }
  assert.equal(signatures.size,5);
  for(const u of [{branch:'air'},{branch:'air',snapshot:{aircraft:{type:'rotorcraft'}}},{branch:'army',sizeLevel:4},
    {branch:'special'},{branch:'building',snapshot:{building:{kind:'port'}}},{branch:'building',snapshot:{building:{runways:3}}},
    {observationLevel:'shadow'},{projectileState:{}}]){
    const g=unitGeometry(spatialSymbol(u));
    g.computeBoundingSphere();
    assert.ok(g.boundingSphere.radius>0&&Number.isFinite(g.boundingSphere.radius));
    g.dispose();
  }
});
test('replay and observation follow map headings at the supplied height',()=>{
  const center=new Vector3(7,-8,3);
  for(const [heading,dx,dz] of [[0,0,-1],[90,1,0],[180,0,1],[270,-1,0]]){
    const matrix=setUnitMatrix(new Matrix4(),center,heading,2);
    const tip=new Vector3(0,0,-2.5).applyMatrix4(matrix);
    assert.ok(tip.distanceTo(center.clone().add(new Vector3(dx*5,0,dz*5)))<1e-6);
  }
});
test('water emits bubbles only, and replay effects reset on seek',()=>{
  const root=new Scene(),fx=effects(root,64),p=new Vector3();
  fx.begin();fx.launch(p,1,.02,true);fx.finish();
  const m=root.children[0];
  assert.equal(m.count,10);
  for(let i=0;i<m.count;i++)assert.ok(m.instanceColor.getZ(i)>m.instanceColor.getX(i));
  fx.begin();fx.launch(p,1,.02,false);fx.finish();
  assert.equal(m.count,11);
  fx.begin();fx.damage(p,1,4,true,true);fx.finish();
  assert.equal(m.count,14);
  fx.begin();fx.finish();assert.equal(m.count,0);
  fx.dispose();assert.equal(root.children.length,0);
});

test('size 4 and size 1 ships retain the map length ratio and common beam',()=>{
  const dimensions=[4,1].map(sizeLevel=>{
    const geometry=unitGeometry(spatialSymbol({branch:'navy',sizeLevel}));
    geometry.computeBoundingBox();
    const size=geometry.boundingBox.getSize(new Vector3());
    geometry.dispose();
    return size;
  });
  const [large,small]=dimensions;
  assert.ok(Math.abs(large.z/small.z-2.5)<1e-5);
  assert.ok(Math.abs(large.x-small.x)<1e-5);
});
test('new army and city emblems remain distinct in 3D',()=>{
 for(const [branch,key,ids] of [['army','type',['infantry','engineer','signal','medic','transport','sof','shortDrone','ssm','sam']],['building','cityType',['town','metro','fortress']]]){
  const shapes=new Set();
  for(const id of ids){
   const g=unitGeometry(spatialSymbol({branch,sizeLevel:1,snapshot:{[branch]:{kind:'city',[key]:id}}}));
   const a=g.attributes.position.array;
   assert.ok(a.length&&a.every(Number.isFinite));shapes.add(JSON.stringify(a));g.dispose();
  }
  assert.equal(shapes.size,ids.length);
 }
});
