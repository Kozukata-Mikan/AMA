import {test} from 'node:test';
import assert from 'node:assert/strict';
import {projectDisplayPoint as project,unprojectDisplayPoint as inverse,groundDelta,setTacticalCamera,setVerticalExaggeration} from '../tactical-map/relief-display.js';
import {pickProjectedTerrainPoint} from '../tactical-map/terrain-picking.js';
import {createDemoTerrain,sampleTerrain} from '../tactical-map/terrain-data.js';

test('3D rotation, zoom-independent drag deltas and signed height round-trip without changing the flat map',()=>{
 const before=project(120,-450,60);
 try{
  for(const yaw of [-450,0,45,90,177,270,361])for(const pitch of [10,32,45,89])for(const factor of [1,2,20]){
   setTacticalCamera(yaw,pitch);setVerticalExaggeration(factor);
   for(const z of [-8,0,90]){
    const p=project(-730,55,z),q=project(-723,42,z),a=inverse(p,z),b=groundDelta(q.x-p.x,q.y-p.y);
    assert.ok(Math.hypot(a.x+730,a.y-55)<1e-8);
    assert.ok(Math.hypot(b.x-7,b.y+13)<1e-8);
   }
  }
 }finally{setTacticalCamera(null);setVerticalExaggeration(1)}
 assert.deepEqual(project(120,-450,60),before);
});
test('terrain hit testing follows rotated camera on a land cell',()=>{
 const terrain=createDemoTerrain();
 try{
  for(const yaw of [45,135,210,315]){
   setTacticalCamera(yaw,85);
   const x=0,y=0,z=sampleTerrain(terrain,x,y).surface;
   const hit=pickProjectedTerrainPoint(terrain,project(x,y,z));
   assert.ok(hit&&Math.hypot(hit.x-x,hit.y-y)<.001);
  }
 }finally{setTacticalCamera(null)}
});
