import test from 'node:test';
import assert from 'node:assert/strict';
import {chartGrid} from '../prototype/terrain/chart-grid.js';
import {labelIndex,placeLabel} from '../tactical-map/map-levels.js';
import {ownShipTemplates,copyWithTemplates} from '../tactical-map/read-only-snapshot.js';
import {terrainRenderWindow} from '../tactical-map/terrain-render-grid.js';

test('coast boundary preserves shallow-water and land elevations and triangle winding',()=>{
 const grid=[[{x:0,y:0,z:0,kind:'shallow'},{x:1,y:0,z:3}],[{x:0,y:1,z:0},{x:1,y:1,z:0}]];
 const [a,b]=chartGrid(grid,true,{set(){},r:1,g:1,b:1});
 assert.deepEqual([...a.position],[0,0,0,1,0,1,1,3,0]);
 assert.deepEqual([...b.position],[0,Math.fround(.02),0,0,0,1,1,0,1]);
 grid[0][1].z=0;
 const [,sea]=chartGrid(grid,true);
 assert.equal(sea.position.length,12);
 assert.deepEqual([...sea.indices],[0,1,2,0,3,1]);
 assert.equal(chartGrid([])[0].position.length,0);
});
test('label bins match linear collision search for dense and distant units',()=>{
 const rects=Array.from({length:900},(_,i)=>({a:(i%40)*47-800,b:Math.floor(i/40)*42-500,w:20,h:20}));
 const index=labelIndex(rects);
 for(let i=0;i<700;i++){
  const args=[(i*179)%2100-1000,(i*361)%1300-640,i%29===0?1700:73+i%80,21];
  assert.deepEqual(placeLabel(...args,index,i%7===0),placeLabel(...args,rects,i%7===0));
 }
});
test('small pans reuse the sampled window without losing visible grid points',()=>{
 const terrain={width:14400,height:14400,cols:14401,rows:14401,heights:[0]};
 const box={x:0,y:0,width:1000,height:680};
 const keys=new Set();
 for(let i=0;i<80;i++){
  const view={x:-8000+i*16,y:-5440,scale:16};
  const win=terrainRenderWindow(terrain,view,box,190,16);
  const exact=terrainRenderWindow(terrain,view,box,190);
  assert(exact.cols.every(x=>win.cols.includes(x)));
  keys.add(win.key);
 }
 assert(keys.size<18);
});
test('large ship copies share immutable definitions but isolate group state and extensions',()=>{
 const instances=Array.from({length:128},()=>({branch:'navy',snapshot:{naval:{kind:'surface'}},
  equipmentState:{groups:[{remainingAmmo:2},{extra:[1]}]}}));
 ownShipTemplates(instances);
 const u=copyWithTemplates({instances}).instances[0];
 assert.equal(u.snapshot,instances[0].snapshot);
 assert.throws(()=>u.snapshot.naval.kind='air');
 u.equipmentState.groups[0].remainingAmmo=0;
 u.equipmentState.groups[1].extra.push(2);
 assert.deepEqual(instances[0].equipmentState.groups,[{remainingAmmo:2},{extra:[1]}]);
});
