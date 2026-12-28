import { readTerrainVertex } from './terrain-data.js';
import { projectDisplayPoint } from './relief-display.js';

const RIVER = 1, SHALLOW = 2;
const middle = (a, b) => ({x:(a.x+b.x)/2, y:(a.y+b.y)/2, z:(a.z+b.z)/2});

// Clip the original slope before projecting it. Clamping its vertices to
// sea level first moves the shoreline away from the zero-height contour.
function clip(vertices, land) {
  const result = [];
  let a = vertices.at(-1);
  for (const b of vertices) {
    if (a.z * b.z < 0) {
      const t = a.z / (a.z - b.z);
      result.push({x:a.x + t*(b.x-a.x), y:a.y + t*(b.y-a.y), z:0});
    }
    if (land ? b.z >= 0 : b.z <= 0) result.push(b);
    a = b;
  }
  return result;
}

function addPolygon(batch, vertices, land) {
  if (vertices.length < 3) return;
  const points = vertices.map(v => projectDisplayPoint(v.x, v.y, land ? v.z : 0));
  // Steep, vertically exaggerated faces may reverse in projection. Keep
  // winding consistent so overlapping subpaths never cancel each other.
  let area = 0, a = points.at(-1);
  for (const b of points) {
    area += a.x*b.y - a.y*b.x;
    a = b;
  }
  if (area < 0) points.reverse();
  batch.push('M' + points.map(p => Math.round(p.x*1000)/1000 + ',' + Math.round(p.y*1000)/1000).join('L') + 'Z');
}

export function drawEditorSurfaces({layer, terrain, grid, colored}) {
  const water = [], land = [], shallow = [], river = [];

  function surface(vertices, mask) {
    let wet = false, dry = false;
    for (const {z} of vertices) {
      if (z > 0) dry = true;
      else wet = true;
    }
    if (wet && (colored || (mask & SHALLOW))) {
      const polygon = dry ? clip(vertices, false) : vertices;
      addPolygon(mask & SHALLOW ? shallow : water, polygon, false);
    }
    if (dry && (colored || (mask & RIVER))) {
      const polygon = wet ? clip(vertices, true) : vertices;
      addPolygon(mask & RIVER ? river : land, polygon, true);
    }
  }

  // Each triangle has its right angle at b. The nearest-vertex regions
  // used by sampleTerrain are cut by the two midlines, even on the last
  // short cell of a decimated grid. Keep the diagonal a-c on both sides.
  function triangle(a, b, c, ma, mb, mc) {
    if (ma === mb && mb === mc) {
      if (colored || ma) surface([a,b,c], ma);
      return;
    }
    const ab = middle(a,b), bc = middle(b,c), ac = middle(a,c);
    if (colored || ma) surface([a,ab,ac], ma);
    if (colored || mb) surface([ab,b,bc,ac], mb);
    if (colored || mc) surface([ac,bc,c], mc);
  }

  function marker(v, coastal) {
    if (!coastal) return v.kind === 'shallow' ? SHALLOW : v.kind === 'river' ? RIVER : 0;
    // The nearest vertex can lie on the other side of the coast. Its
    // own visible kind does not tell us which part of its region is marked.
    const [,flags,shoal] = readTerrainVertex(terrain, v.col, v.row);
    return (flags & RIVER) | (shoal ? SHALLOW : 0);
  }

  // Runs of submerged cells are flat and can be drawn in strips. A
  // change of marker splits each half-row at the nearest-vertex boundary.
  function waterBand(row, start, end, y0, y1) {
    let left = row[start].x;
    for (let i=start; i<=end; i++) {
      if (i !== end && row[i].kind === row[i+1].kind) continue;
      const right = i === end ? row[i].x : (row[i].x + row[i+1].x) / 2;
      if (colored || row[i].kind === 'shallow') {
        addPolygon(row[i].kind === 'shallow' ? shallow : water, [
          {x:left,y:y0}, {x:right,y:y0}, {x:right,y:y1}, {x:left,y:y1}
        ], false);
      }
      left = right;
    }
  }

  // Adjacent dry triangles share vertices. Keep at most two rows of
  // projected coordinates, scoped to this draw and its camera settings.
  function projected(v) {
    const p=projectDisplayPoint(v.x,v.y,v.z);
    p.text=Math.round(p.x*1000)/1000+','+Math.round(p.y*1000)/1000;
    return p;
  }
  function dryFace(batch,a,b,c) {
    // Same winding calculation and summation order as addPolygon.
    const area=(c.x*a.y-c.y*a.x)+(a.x*b.y-a.y*b.x)+(b.x*c.y-b.y*c.x);
    batch.push(area<0 ? 'M'+c.text+'L'+b.text+'L'+a.text+'Z'
                     : 'M'+a.text+'L'+b.text+'L'+c.text+'Z');
  }
  let below;
  for (let r = 0; r < grid.length-1; r++) {
    let above=below;
    below=undefined;
    const top = grid[r], bottom = grid[r+1];
    for (let col = 0; col < top.length-1; col++) {
      const a = top[col], b = top[col+1], c = bottom[col+1], d = bottom[col];
      if (Math.max(a.z,b.z,c.z,d.z) <= 0) {
        let end = col, uniform = a.kind === d.kind;
        while (end+1 < top.length && top[end+1].z <= 0 && bottom[end+1].z <= 0) {
          end++;
          if (top[end].kind !== a.kind || bottom[end].kind !== a.kind) uniform = false;
        }
        if (uniform) {
          if (colored || a.kind === 'shallow') {
            addPolygon(a.kind === 'shallow' ? shallow : water, [a,top[end],bottom[end],d], false);
          }
        } else {
          const midY = (a.y + d.y) / 2;
          waterBand(top, col, end, a.y, midY);
          waterBand(bottom, col, end, midY, d.y);
        }
        col = end-1;
        continue;
      }
      const coastal = Math.min(a.z,b.z,c.z,d.z) <= 0;
      const ma = marker(a,coastal), mb = marker(b,coastal);
      const mc = marker(c,coastal), md = marker(d,coastal);
      if (!coastal && ma===mb && ma===mc && ma===md) {
        if (colored || ma) {
          above??=[];below??=[];
          const pa=above[col]??=projected(a), pb=above[col+1]??=projected(b);
          const pc=below[col+1]??=projected(c), pd=below[col]??=projected(d);
          const batch=ma===RIVER ? river : land;
          dryFace(batch,pa,pb,pc);
          dryFace(batch,pc,pd,pa);
        }
        continue;
      }
      triangle(a,b,c,ma,mb,mc);
      triangle(c,d,a,mc,md,ma);
    }
  }

  function append(batch, fill, style) {
    if (!batch.length) return;
    const path = document.createElementNS('http://www.w3.org/2000/svg','path');
    path.setAttribute('d',batch.join(''));
    if (fill) path.setAttribute('fill',fill);
    if (style) path.setAttribute('class',style);
    layer.append(path);
  }
  append(water,'#0a263e');
  if (colored) append(shallow,'#286a71');
  append(shallow,null,'shallow-surface');
  append(land,'#193a30');
  if (colored) append(river,'#267fa1');
  append(river,null,'river-surface');
}
