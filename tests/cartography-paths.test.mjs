import test from 'node:test';
import assert from 'node:assert/strict';
import {chartPaths, drawSimulationCartography, paintChartPaths} from '../tactical-map/simulation-cartography.js';
import {drawRoads} from '../tactical-map/roads.js';
import {setVerticalExaggeration} from '../tactical-map/relief-display.js';

const terrain = {contourInterval:6};
const grid = [
  [{x:-40,y:-40,z:-40}, {x:40,y:-40,z:18,kind:'river',road:true}],
  [{x:-40,y:40,z:8}, {x:40,y:40,z:36,road:true}]
];

test('chart geometry works without a document and preserves layer order across message passing',()=>{
  const before = structuredClone(grid);
  const chart = chartPaths(terrain,grid);
  assert.deepEqual(structuredClone(chart),chart);
  assert.deepEqual(grid,before);
  const {paths} = chart;
  assert.deepEqual(paths.slice(0,3).map(p=>p.fill),['#060d19','#0a1726','#0e2332']);
  assert.deepEqual(paths.slice(-4).map(p=>p.class),['chart-road','chart-river','chart-coast-halo','chart-coast']);
  assert.equal(paths.at(-1).d,paths.at(-2).d);
  assert(paths.some(p=>p.class==='chart-contour chart-contour-major'));
  for(const path of paths.filter(p=>p.class==='chart-face')){
    assert.equal(path.fill,path.stroke);
    assert.equal(path['stroke-width'],'.55');
    assert.equal(path['vector-effect'],'non-scaling-stroke');
  }
  const plain=chartPaths(terrain,grid,{colored:false}).paths;
  assert.deepEqual(plain.slice(0,2).map(p=>p.fill),['#102735','#233e42']);
  assert.deepEqual(plain.slice(2),paths.filter(p=>p.class!=='chart-face'));
});

test('face bounds include clipped shoreline points at high relief and ignore line work',t=>{
  setVerticalExaggeration(20);
  t.after(()=>setVerticalExaggeration(1));
  const chart=chartPaths(terrain,grid);
  // High relief places the bottom edge on the clipped diagonal, not at any original vertex.
  const {x,y,width,height}=chart.bounds;
  assert.equal(x,424);
  assert.equal(x+width,576);
  assert.equal(y, -165.6);
  assert(Math.abs(y+height-341.811)<1e-9);
  const empty={x:0,y:0,width:0,height:0};
  assert.deepEqual(chartPaths(terrain,[]),{paths:[],bounds:empty});
  const marker=chartPaths(terrain,[[grid[0][1]]]);
  assert.deepEqual(marker.paths.map(p=>p.class),['chart-road','chart-river']);
  assert.deepEqual(marker.bounds,empty);
});

test('worker paths and synchronous render use identical attributes, including editor roads',t=>{
  class Layer {
    children=[];
    append(node){this.children.push(node)}
    replaceChildren(fragment){this.children=fragment.children}
  }
  globalThis.document={
    createDocumentFragment:()=>new Layer(),
    createElementNS(ns,tag){
      assert.equal(ns,'http://www.w3.org/2000/svg');
      assert.equal(tag,'path');
      return {attributes:{},setAttribute(key,value){this.attributes[key]=value}};
    }
  };
  t.after(()=>delete globalThis.document);
  const layer=new Layer(), editor=new Layer();
  const chart=drawSimulationCartography(layer,terrain,grid);
  assert.deepEqual(layer.children.map(p=>p.attributes),chart.paths);
  drawRoads(editor,grid);
  assert.deepEqual(editor.children[0].attributes,chart.paths.find(p=>p.class==='chart-road'));
  paintChartPaths(layer,[]);
  assert.equal(layer.children.length,0);
  paintChartPaths(layer,structuredClone(chart.paths));
  assert.deepEqual(layer.children.map(p=>p.attributes),chart.paths);
});
