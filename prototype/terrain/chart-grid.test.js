import test from 'node:test';
import assert from 'node:assert/strict';
import {Color} from 'three';
import {chartGrid} from './chart-grid.js';
import {sampleTerrain} from '../../tactical-map/terrain-data.js';

function cell(heights){
 return [0,1].map(r=>[0,1].map(i=>({x:i-.5,y:r-.5,z:heights[2*r+i],kind:heights[2*r+i]>0?'land':'shallow'})));
}

test('directed coast clipping matches both signed sampleTerrain triangles including exact-zero corners',()=>{
 const terrain={version:1,width:1,height:1,rows:2,cols:2,rivers:[0,0,0,0],shallows:[0,0,0,0]};
 // Check every combination of signs. The area sum additionally detects
 // missing or double-covered water and triangles with inverted winding.
 for(let n=0;n<81;n++){
  terrain.heights=Array.from({length:4},(_,i)=>[-7,0,3][Math.floor(n/3**i)%3]);
  const meshes=chartGrid(cell(terrain.heights),true,new Color(),true);
  let area=0;
  for(const [ocean,{position:p,indices,colors}] of meshes.entries()){
   assert.equal(colors.length,ocean?0:p.length);
   for(let i=0;i<indices.length;i+=3){
    const a=indices[i]*3,b=indices[i+1]*3,c=indices[i+2]*3;
    const cross=(p[b+2]-p[a+2])*(p[c]-p[a])-(p[c+2]-p[a+2])*(p[b]-p[a]);
    assert.ok(cross>0);area+=cross/2;
    const x=(p[a]+p[b]+p[c])/3,y=(p[a+2]+p[b+2]+p[c+2])/3;
    const actual=(p[a+1]+p[b+1]+p[c+1])/3;
    const sample=sampleTerrain(terrain,x,y);
    assert.equal(!!ocean,sample.height<=0);
    assert.ok(Math.abs(actual-sample.surface)<1e-6);
   }
  }
  assert.ok(Math.abs(area-1)<1e-6);
 }
});

test('the ordinary chart retains its raised shallow shelf and original unsplit faces',()=>{
 const [land,water]=chartGrid(cell([0,2,-2,-1]),false,new Color());
 assert.equal(land.indices.length,3);
 assert.equal(water.indices.length,3);
 assert.equal(water.position[1],Math.fround(.02));
});

test('a dense clipped coast upgrades indices when new shoreline vertices exceed 16 bits',()=>{
 const grid=Array.from({length:190},(_,y)=>Array.from({length:190},(_,x)=>({x,y,z:(x+y)%2?1:-1})));
 for(const {indices,position} of chartGrid(grid,false,new Color(),true)){
  assert.ok(position.length>65535*3);
  assert.ok(indices instanceof Uint32Array);
  assert.ok(indices.some(i=>i>65535));
 }
});
