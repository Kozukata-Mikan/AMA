import test from 'node:test';
import assert from 'node:assert/strict';
import {Matrix4,Vector3} from 'three';
import {unitGeometry,setUnitMatrix} from './unit-marker.js';

test('observation and replay markers point along map headings at the supplied height',()=>{
  const geometry=unitGeometry();
  assert.equal(geometry.parameters.radialSegments,4);
  const center=new Vector3(7,-8,3);
  for(const [heading,dx,dz] of [[0,0,-1],[90,1,0],[180,0,1],[270,-1,0]]){
    const matrix=setUnitMatrix(new Matrix4(),center,heading,2);
    const tip=new Vector3().fromBufferAttribute(geometry.attributes.position,0).applyMatrix4(matrix);
    assert.ok(tip.distanceTo(center.clone().add(new Vector3(dx*5,0,dz*5)))<1e-6);
  }
  geometry.dispose();
});
