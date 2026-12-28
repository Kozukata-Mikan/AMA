import {unprojectDisplayPoint} from './relief-display.js';
import { readTerrainVertex, terrainMaximumHeight } from './terrain-data.js';

// 仅供显示：原始地形不重采样保存，规则继续读取terrain-data的完整网格。
export function terrainRenderWindow(terrain, view, box, maxCells = 128, chunk = 1, unproject = unprojectDisplayPoint) {
  let x0 = -terrain.width / 2, x1 = terrain.width / 2;
  let y0 = -terrain.height / 2, y1 = terrain.height / 2;
  if (view && box && view.scale > 0) {
    const xs = [], ys = [];
    const highest = terrainMaximumHeight(terrain);
    for (const sx of [box.x, box.x + box.width]) {
      for (const sy of [box.y, box.y + box.height]) {
        for (const z of [0, highest]) {
          const p = unproject({x:(sx-view.x)/view.scale,y:(sy-view.y)/view.scale},z);
          xs.push(p.x);ys.push(p.y);
        }
      }
    }
    x0 = Math.max(x0, Math.min(...xs)); x1 = Math.min(x1, Math.max(...xs));
    y0 = Math.max(y0, Math.min(...ys)); y1 = Math.min(y1, Math.max(...ys));
  }
  if (x0 > x1 || y0 > y1) return {cols: [], rows: [], key: 'outside'};
  const indices = (min, max, length, count) => {
    const lo = Math.max(0, Math.floor((min + length / 2) / length * (count - 1)) - 1);
    const hi = Math.min(count - 1, Math.ceil((max + length / 2) / length * (count - 1)) + 1);
    const step = 2 ** Math.max(0, Math.ceil(Math.log2(Math.max(1, (hi - lo) / maxCells))));
    const values = [];
    // Align only the window edges. Keep the sample spacing and original grid.
    const block = step * chunk;
    const start = Math.max(0, Math.floor(lo / block) * block);
    const end = Math.min(count - 1, Math.ceil(hi / block) * block);
    for (let n = start; n < end; n += step) values.push(n);
    values.push(end);
    return values;
  };
  const cols = indices(x0, x1, terrain.width, terrain.cols);
  const rows = indices(y0, y1, terrain.height, terrain.rows);
  return { cols, rows, key: `${cols[0]}:${cols.at(-1)}:${cols[1]-cols[0]}:${rows[0]}:${rows.at(-1)}:${rows[1]-rows[0]}` };
}

// Keep the same operation order as gridPosition, including the final short
// interval at a clipped edge. One object per point, no temporary positions.
function renderPoint(x,y,col,row,z,flags,shoal) {
  return {x,y,z,col,row,road:z>0&&!!(flags&4),
    kind:z<=0 ? shoal?'shallow':'sea' : (flags&1)?'river':'land'};
}
const position = (i,extent,count) => -extent/2 + i*extent/(count-1);

export function makeTerrainRenderGrid(terrain, window = terrainRenderWindow(terrain), previous) {
  const {cols,rows} = window;
  const xs = cols.map(c=>position(c,terrain.width,terrain.cols));
  // One retained window, only for the exact same immutable terrain revision.
  const reuse = previous?.terrain===terrain && Object.isFrozen(terrain);
  const oldCols = reuse && new Map(previous.window.cols.map((c,i)=>[c,i]));
  const oldRows = reuse && new Map(previous.window.rows.map((r,i)=>[r,i]));
  const lookup = reuse && cols.map(c=>oldCols.get(c));
  return rows.map(row => {
    const y = position(row,terrain.height,terrain.rows);
    const old = reuse && previous.grid[oldRows.get(row)];
    return cols.map((col,i) => {
      const hit = old && old[lookup[i]];
      if (hit) return hit;
      const v = readTerrainVertex(terrain,col,row);
      return renderPoint(xs[i],y,col,row,v[0],v[1],v[2]);
    });
  });
}

// For a moving chart, send only the sampled heights and marker bits to the
// worker. Float64 preserves the exact height and shoreline decisions. The
// buffers belong to this job, never to the scene or to an in-progress edit.
export function chartSampleBuffer(terrain, area) {
  const n = area.rows.length * area.cols.length;
  return {width:terrain.width,height:terrain.height,nx:terrain.cols,ny:terrain.rows,
    cols:area.cols,rows:area.rows,heights:new Float64Array(n),markers:new Uint8Array(n)};
}

export function sampleChartRows(terrain,buffer,from,to) {
  const {cols,rows,heights,markers}=buffer;
  let k=from*cols.length;
  for(let r=from;r<to;r++){
    for(const col of cols){
      const v=readTerrainVertex(terrain,col,rows[r]);
      heights[k]=v[0];
      markers[k++]=(v[1]&5)|(v[2]?2:0);
    }
  }
}

export function unpackChartSamples({width,height,nx,ny,cols,rows,heights,markers}) {
  const xs=cols.map(c=>position(c,width,nx));
  let k=0;
  return rows.map(row=>{
    const y=position(row,height,ny);
    return cols.map((col,i)=>{
      const flags=markers[k];
      return renderPoint(xs[i],y,col,row,heights[k++],flags,flags&2);
    });
  });
}
