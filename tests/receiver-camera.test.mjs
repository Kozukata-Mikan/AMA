import test from 'node:test';
import assert from 'node:assert/strict';
import {receiverCamera,frameReceiver} from '../tactical-map/receiver-camera.js';
import {terrainRenderWindow} from '../tactical-map/terrain-render-grid.js';
import {createDemoTerrain} from '../tactical-map/terrain-data.js';
import {tacticalCamera} from '../tactical-map/relief-display.js';
const terrain=createDemoTerrain();
test('a free observation lens orbits, pans and resets without changing command projection',()=>{
 const c=receiverCamera({x:9,y:13},4,terrain),start={...c.camera};
 c.pan(20,30);c.orbit(-81,42);
 assert.notDeepEqual(c.camera,start);
 const a=c.ground(91,-29);
 c.magnify(91,-29,1.64);
 const b=c.ground(91,-29);
 assert.ok(Math.hypot(a.x-b.x,a.y-b.y)<1e-9);
 assert.equal(tacticalCamera(),null);
 c.reset();assert.deepEqual(c.camera,start);
});
test('overview keeps the observed fleet inside a wide and a tall receiver with depth and altitude',()=>{
 const units=[{x:-48,y:29,z:0},{x:-20,y:85,z:-10},{x:67,y:5,z:0},{x:36,y:12,z:95}];
 for(const [w,h] of [[1536,864],[410,850]]){
  const lens=frameReceiver(units,w,h,terrain,2),{c,s,k,up,down}=lens.basis();
  for(const u of units){
   const x=u.x-lens.camera.x,y=u.y-lens.camera.y;
   assert.ok(Math.abs(c*x-s*y)*k*lens.camera.zoom<w*.395);
   assert.ok(Math.abs((s*x+c*y)*down-up*u.z*2)*k*lens.camera.zoom<h*.4);
  }
 }
});
test('the terrain window follows a rotated receiver without moving the command map',()=>{
 const lens=receiverCamera({x:20,y:30},6,terrain);
 const win=()=>terrainRenderWindow(terrain,{x:0,y:0,scale:1},{x:-280,y:-210,width:560,height:420},96,1,(p,z)=>lens.ground(p.x,p.y,z));
 const a=win();lens.orbit(90,-140);lens.pan(270,-220);
 assert.notEqual(win().key,a.key);assert.equal(tacticalCamera(),null);
});
