import test from 'node:test';
import assert from 'node:assert/strict';
import { drawEditorSurfaces } from '../tactical-map/terrain-surfaces.js';
import { forkTerrainForEditing, resizeTerrain, sampleTerrain } from '../tactical-map/terrain-data.js';
import { makeTerrainRenderGrid } from '../tactical-map/terrain-render-grid.js';
import { projectDisplayPoint } from '../tactical-map/relief-display.js';
import { flatTerrain } from './fixtures.mjs';

function draw(terrain, grid, colored = false) {
  const paths = [];
  globalThis.document = {
    createElementNS: () => ({setAttribute(key,value) { this[key] = value; }})
  };
  drawEditorSurfaces({layer:{append:path => paths.push(path)}, terrain, grid, colored});
  assert(paths.length <= (colored ? 6 : 2));
  for (const path of paths) {
    assert(!/NaN|Infinity|undefined/.test(path.d));
    path.polygons = path.d.split('Z').slice(0,-1).map(part =>
      part.slice(1).split('L').map(pair => pair.split(',').map(Number)));
  }
  return paths;
}

// Check geometry from the actual SVG output, including the elevation projection.
function covers(path, {x,y}) {
  return path.polygons.some(points => {
    let [ax,ay] = points.at(-1), inside = false;
    for (const [bx,by] of points) {
      if ((ay>y) !== (by>y) && x < ax + (y-ay)*(bx-ax)/(by-ay)) inside = !inside;
      ax = bx;
      ay = by;
    }
    return inside;
  });
}

for (const colored of [false,true]) test(`coastal masks agree with interpolated heights and the nearest marker, colored=${colored}`, () => {
  const source = flatTerrain();
  const [a,b,c,d] = [0,1,source.cols+1,source.cols];
  // Two crossing slopes. The cell contains both a sea area belonging to a
  // positive vertex and dry ground whose nearest vertex is below the sea.
  source.heights[a] = 0.4;
  source.heights[b] = -1.8;
  source.heights[c] = 1.6;
  source.heights[d] = -0.3;
  source.shallows[a] = source.shallows[b] = 1;
  source.rivers[c] = source.rivers[d] = 5; // road and river
  const terrain = forkTerrainForEditing(source);
  const grid = makeTerrainRenderGrid(terrain, {cols:[0,1], rows:[0,1]});
  const before = JSON.stringify({terrain, grid});
  const paths = draw(terrain, grid, colored);
  const kinds = new Set();
  for (let i=0; i<24; i++) for (let j=0; j<24; j++) {
    const x = -300 + 7.5*(i+0.33)/24, y = -300 + 7.5*(j+0.72)/24;
    const {kind,surface,height} = sampleTerrain(terrain,x,y);
    if (Math.abs(height) < 0.005) continue;
    const point = projectDisplayPoint(x,y,surface);
    const covered = paths.filter(path => covers(path,point));
    const marker = covered.find(path => path.class)?.class;
    kinds.add(kind);
    assert.equal(marker, {shallow:'shallow-surface',river:'river-surface'}[kind], `${kind} at ${x},${y}`);
    if (colored) {
      const fills = covered.filter(p => p.fill).map(p => p.fill);
      assert.deepEqual(fills, [{sea:'#0a263e', land:'#193a30', river:'#267fa1', shallow:'#286a71'}[kind]]);
    }
  }
  assert.equal(kinds.size,4);
  assert.equal(JSON.stringify({terrain,grid}), before);
});

test('overview uses the displayed spacing, including the last partial cell, with no gaps', () => {
  const terrain = flatTerrain();
  terrain.shallows.fill(1);
  const grid = makeTerrainRenderGrid(terrain, {cols:[0,32,64,80], rows:[0,64,80]});
  const paths = draw(terrain,grid);
  assert.equal(paths.length,1);
  assert.equal(paths[0].class,'shallow-surface');
  for (let x=-299; x<300; x+=7) for (let y=-299; y<300; y+=11) {
    assert(covers(paths[0], projectDisplayPoint(x,y,0)));
  }
  assert(!covers(paths[0], projectDisplayPoint(301,15,0)));
});

test('isolated shallow vertices meet at the true half-cell even on a short last column', () => {
  const terrain = flatTerrain();
  const cols = [0, 32, 64, 80], rows = [0, 64, 80];
  terrain.shallows[64 * terrain.cols + 64] = 1;
  terrain.shallows[80] = 1;
  const grid = makeTerrainRenderGrid(terrain,{cols, rows});
  const [mask] = draw(terrain,grid);
  assert.equal(mask.class,'shallow-surface');
  for (let x=-299; x<300; x+=13) for (let y=-299; y<300; y+=17) {
    const nearest = (n, values) => values.reduce((a,b) =>
      Math.abs(n-a) < Math.abs(n-b) ? a : b);
    const col = nearest((x+300)/7.5, cols), row = nearest((y+300)/7.5,rows);
    assert.equal(covers(mask,projectDisplayPoint(x,y)), !!terrain.shallows[row*terrain.cols+col]);
  }
});

test('zero-height sea edges stay wet while a road alone never counts as a river', () => {
  const terrain = flatTerrain();
  terrain.heights.fill(0);
  terrain.shallows.fill(1);
  terrain.rivers.fill(4);
  terrain.heights[0] = 1;
  const grid = makeTerrainRenderGrid(terrain,{cols:[0,1,2],rows:[0,1]});
  const paths = draw(terrain,grid);
  assert.equal(paths.length,1);
  assert.equal(paths[0].class,'shallow-surface');
  assert(!covers(paths[0], projectDisplayPoint(-299,-299,1)));
  assert(covers(paths[0], projectDisplayPoint(-290,-299,0)));
});

test('offscreen and maximum-resolution ocean overviews have bounded SVG output', () => {
  const terrain = resizeTerrain(flatTerrain(),{width:14401,height:14401,cols:14402,rows:14402,contourInterval:6});
  assert.deepEqual(draw(terrain,[],true),[]);
  const grid = makeTerrainRenderGrid(terrain);
  assert.deepEqual(draw(terrain,grid),[]);
  const [path] = draw(terrain,grid,true);
  assert.equal(path.polygons.length,grid.length-1);
  assert.deepEqual(terrain.vertices,{});
});
