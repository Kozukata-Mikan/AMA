import test from 'node:test';
import assert from 'node:assert/strict';
import {createDemoTerrain,resizeTerrain,applyBrush,sampleTerrain,freezeTerrainSnapshot,terrainMaximumHeight} from '../tactical-map/terrain-data.js';
import {beginTerrainEdit,applyTerrainFrame} from '../tactical-map/terrain-edit-history.js';
import {strokePath} from '../tactical-map/terrain-stroke-path.js';
import {flatTerrain} from './fixtures.mjs';

const brush={mode:'shallow',radius:30,strength:5,target:20};
test('demo shore paints all 476 wet locations, keeps heights, survives history and contour edits',()=>{
 const before=freezeTerrainSnapshot(createDemoTerrain()),edit=beginTerrainEdit(before);
 const shore=[];
 for(let y=90;y<180;y++)for(let x=-170;x<130;x++){
  const {height}=sampleTerrain(before,x,y);
  if(height<=0&&height>-1)shore.push({x,y,height});
 }
 assert.equal(shore.length,476);
 for(const p of shore)applyBrush(edit.working,p,brush);
 const patch=edit.frame(),saved=freezeTerrainSnapshot(edit.working);
 const restored=applyTerrainFrame(saved,patch,false);
 const again=applyTerrainFrame(restored,patch,true);
 for(const s of [saved,again,resizeTerrain(again,{...again,contourInterval:8})]){
  for(const p of shore){
   assert.equal(sampleTerrain(s,p.x,p.y).kind,'shallow');
   assert.equal(sampleTerrain(s,p.x,p.y).height,p.height);
   assert.equal(sampleTerrain(restored,p.x,p.y).kind,'sea');
  }
  assert.equal(sampleTerrain(s,0,0).kind,'land');
 }
});

test('shoreline painting changes only the eligible part of mixed marker tiles',()=>{
 const t=flatTerrain();
 for(let r=0;r<t.rows;r++)for(let c=40;c<t.cols;c++)t.heights[r*t.cols+c]=1;
 const p={x:-1,y:0};
 for(const mode of ['river','shallow','road'])applyBrush(t,p,{...brush,mode});
 assert.equal(sampleTerrain(t,0,0).kind,'river');
 assert.equal(sampleTerrain(t,0,0).road,true);
 assert.equal(sampleTerrain(t,-1,0).kind,'shallow');
 assert.equal(sampleTerrain(t,-1,0).road,undefined);
 applyBrush(t,p,{...brush,mode:'eraseShallow'});
 assert.equal(sampleTerrain(t,-1,0).kind,'sea');
 assert.equal(sampleTerrain(t,0,0).kind,'river');
 assert.equal(sampleTerrain(t,0,0).road,true);
 assert.equal(sampleTerrain(t,15,0).height,1);
});
test('tiny dab between coarse vertices and sparse 14401 edge both persist',()=>{
 const t=flatTerrain();
 applyBrush(t,{x:3.75,y:3.75},{...brush,radius:5});
 assert.equal(sampleTerrain(t,3.75,3.75).kind,'shallow');
 const settings={width:14401,height:14401,cols:14402,rows:14402,contourInterval:6};
 const edit=beginTerrainEdit(freezeTerrainSnapshot(resizeTerrain(t,settings)));
 assert.equal(terrainMaximumHeight(edit.working),0);
 const point={x:7200.5,y:-7200.5};
 applyBrush(edit.working,point,{...brush,mode:'land',radius:5});
 assert.equal(terrainMaximumHeight(edit.working),1);
 assert.equal(sampleTerrain(freezeTerrainSnapshot(edit.working),point.x,point.y).kind,'land');
 assert.ok(edit.changes.size<35);
});
test('path spacing is independent of event rate, splits at map exits, and keeps the last point',()=>{
 const points=n=>{
  const s=strokePath(brush), result=[];
  for(let x=0;x<=100;x+=n)s.add({x,y:0},result);
  s.add({x:102,y:0},result);
  s.add(null,result);
  s.add({x:260,y:0},result);
  s.flush(result);
  return result.map(p=>p.x);
 };
 assert.deepEqual(points(1),points(100));
 assert.deepEqual(points(10),[0,10,20,30,40,50,60,70,80,90,100,102,260]);
});
