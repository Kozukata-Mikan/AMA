import {roadPath} from './roads.js?v=5930r3';
import {projectDisplayPoint as projectMap} from './relief-display.js';

const NS = 'http://www.w3.org/2000/svg';
const LAND = ['#243538','#304043','#3c454d','#4a4b59','#5b5665','#71697b'];
const LIGHT=['#2b3c3f','#37494d','#474f58','#545464','#655e72','#80758b'];
const DARK=['#1e3034','#263639','#313b45','#403f50','#504959','#62596c'];
// Slope lighting only changes the projected ink. Quantise the palette to keep
// per-row batching bounded on large maps. Do not resample coast or collision heights.
const HILLS=LAND.map((c,i)=>Array.from({length:7},(_,a)=>{
 const other=a<3?DARK[i]:LIGHT[i],f=Math.abs(a-3)/3*1.28;
 return '#'+[1,3,5].map(j=>{
   const b=parseInt(c.slice(j,j+2),16),d=parseInt(other.slice(j,j+2),16);
   return Math.round(b+(d-b)*f).toString(16).padStart(2,'0')
 }).join('');
}));
function illumination(v){
 const [a,b,c]=v;
 if(a.z===b.z && b.z===c.z)return 3;
 const ux=b.x-a.x,uy=b.y-a.y,uz=b.z-a.z,vx=c.x-a.x,vy=c.y-a.y,vz=c.z-a.z;
 const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;
 const light=(-.9*nx-.37*ny)*Math.sign(nz)/Math.sqrt(nx*nx+ny*ny+nz*nz+.00001);
 return 3+Math.round(3*Math.tanh(2.4*light));
}
const LEVELS = [10, 30, 60, 120, 240];
const pathPoint = p => `${p.x.toFixed(3)},${p.y.toFixed(3)}`;

export function paintChartPaths(layer, paths) {
  const fragment = document.createDocumentFragment();
  for (const attributes of paths) {
    const element = document.createElementNS(NS, 'path');
    for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
    fragment.append(element);
  }
  layer.replaceChildren(fragment);
}

export function drawSimulationCartography(layer, terrain, grid, options) {
  const chart = chartPaths(terrain, grid, options);
  paintChartPaths(layer, chart.paths);
  return chart;
}

// This is display geometry only. Never write interpolated/coarser values to terrain.
function clipAtHeight(vertices, level, above) {
  const result = [];
  for (let i = 0; i < vertices.length; i++) {
    const a = vertices[i], b = vertices[(i + 1) % vertices.length];
    const insideA = above ? a.z > level : a.z <= level;
    const insideB = above ? b.z > level : b.z <= level;
    if (insideA) result.push(a);
    if (insideA !== insideB) {
      const t = (level - a.z) / (b.z - a.z);
      result.push({x: a.x + (b.x-a.x)*t, y: a.y + (b.y-a.y)*t, z: level});
    }
  }
  return result;
}

function contourSegment(triangle, level) {
  const points = [];
  for (let i = 0; i < 3; i++) {
    const a = triangle[i], b = triangle[(i + 1) % 3];
    if ((a.z < level) === (b.z < level)) continue;
    const t = (level - a.z) / (b.z - a.z);
    points.push(projectMap(a.x + (b.x-a.x)*t, a.y + (b.y-a.y)*t, Math.max(0, level)));
  }
  return points.length === 2 ? `M${pathPoint(points[0])}L${pathPoint(points[1])}` : '';
}

// Keep the same painter order for browser SVG, charts and worker rasterisation.
export function chartPaths(terrain, grid, {colored = true} = {}) {
  const paths = [];
  let xMin = Infinity, xMax = -Infinity, yMin = Infinity, yMax = -Infinity;
  let faces = new Map();
  const coast = [], contours = new Map(), rivers = [];
  let maximum = 0;
  for (const row of grid) for (const vertex of row) maximum = Math.max(maximum, vertex.z);
  // At most about twelve visible contour levels, independent of saved precision.
  const interval = terrain.contourInterval * Math.max(1, Math.ceil(maximum / terrain.contourInterval / 12));

  function flush() {
    for (const [color, polygons] of faces) for (let i = 0; i < polygons.length; i += 256) {
      // Matching half-pixel edges cover SVG anti-alias cracks between batches.
      paths.push({d: polygons.slice(i,i+256).join(''), fill: color, stroke: color,
        'stroke-width': '.55', 'stroke-linejoin': 'round',
        'vector-effect': 'non-scaling-stroke', class: 'chart-face'});
    }
    faces = new Map();
  }
  function face(vertices, nextColor) {
    if (vertices.length < 3) return;
    const points = vertices.map(v => projectMap(v.x, v.y, Math.max(0, v.z)));
    // Uniform winding keeps overlapping subpaths from cutting holes in a batch.
    const area = points.reduce((sum, a, i) => {
      xMin = Math.min(xMin, a.x); xMax = Math.max(xMax, a.x);
      yMin = Math.min(yMin, a.y); yMax = Math.max(yMax, a.y);
      const b = points[(i+1)%points.length]; return sum + a.x*b.y - b.x*a.y;
    }, 0);
    if (area < 0) points.reverse();
    if (!faces.has(nextColor)) faces.set(nextColor, []);
    faces.get(nextColor).push(`M${points.map(pathPoint).join('L')}Z`);
  }

  for (let r = 0; r < grid.length-1; r++) {
   for (let c = 0; c < grid[r].length-1; c++) {
    const a = grid[r][c], b = grid[r][c+1], d = grid[r+1][c], e = grid[r+1][c+1];
    for (const triangle of [[a,b,e], [a,e,d]]) {
      const low = Math.min(triangle[0].z,triangle[1].z,triangle[2].z);
      const high = Math.max(triangle[0].z,triangle[1].z,triangle[2].z);
      // Skip clipping entirely on the much more common all-sea and all-land faces.
      const water = low>0 ? null : high<=0 ? triangle : clipAtHeight(triangle, 0, false);
      const land = high<=0 ? null : low>0 ? triangle : clipAtHeight(triangle, 0, true);
      if(!colored && water)face(water,'#102735');
      else if(water){
        const shallow=triangle.some(v=>v.kind==='shallow');
        const min=low, max=Math.min(high,0);
        // Interpolate the bathymetric boundaries, not whole triangle colours.
        if(min<=-35)face(max<=-35?water:clipAtHeight(water,-35,false),'#060d19');
        if(max>-35&&min<=-8){
          const mid=min<=-35?clipAtHeight(water,-35,true):water;
          face(max>-8?clipAtHeight(mid,-8,false):mid,'#0a1726');
        }
        if(max>-8){
          const shelf=min<=-8?clipAtHeight(water,-8,true):water;
          if(shallow)face(shelf,'#163445');
          else if(max<=-3)face(shelf,'#0e2332');
          else{
            if(min<=-3)face(clipAtHeight(shelf,-3,false),'#0e2332');
            face(min<=-3?clipAtHeight(shelf,-3,true):shelf,'#142f3d')
          }
        }
        else if(shallow&&max===min)face(water,'#163445');
      }
      if (!colored && land) face(land, '#233e42');
      else if (land) {
        const shade = illumination(triangle);
        for (let band = 0; band < LAND.length; band++) {
          const floor = band === 0 ? 0 : LEVELS[band-1], ceiling = LEVELS[band] ?? Infinity;
          if (high <= floor || low > ceiling) continue;
          let part = low <= floor ? clipAtHeight(land, floor, true) : land;
          if (high > ceiling) part = clipAtHeight(part, ceiling, false);
          face(part,HILLS[band][shade]);
        }
      }
      if (low < 0 && high >= 0) {
        const shoreline = contourSegment(triangle, 0);
        if (shoreline) coast.push(shoreline);
      }
      if (high < interval || high === low) continue;
      for (let level = Math.max(interval, (Math.floor(low / interval)+1)*interval); level <= high; level += interval) {
        const segment = contourSegment(triangle, level);
        if (!segment) continue;
        if (!contours.has(level)) contours.set(level, []);
        contours.get(level).push(segment);
      }
    }
   }
   // Batch equal colors within a row, keeping foreground rows in painter order.
   flush();
  }
  flush();
  // Include isolated and edge vertices, not only rivers spanning a full triangle.
  for (let r = 0; r < grid.length; r++) for (let c = 0; c < grid[r].length; c++) {
    const vertex = grid[r][c];
    if (vertex.kind !== 'river') continue;
    const point = projectMap(vertex.x,vertex.y,Math.max(0,vertex.z));
    rivers.push(`M${pathPoint(point)}l0.01,0`);
    for (const neighbor of [grid[r][c+1], grid[r+1]?.[c]]) if (neighbor?.kind === 'river') {
      rivers.push(`M${pathPoint(point)}L${pathPoint(projectMap(neighbor.x,neighbor.y,Math.max(0,neighbor.z)))}`);
    }
  }
  for (const [level, segments] of contours) paths.push({
    d: segments.join(''), fill: 'none', class: level % (interval*3) === 0 ? 'chart-contour chart-contour-major' : 'chart-contour'
  });
  const road = roadPath(grid);
  if (road) paths.push(road);
  if (rivers.length) paths.push({d:rivers.join(''), fill:'none', class:'chart-river'});
  if (coast.length) {
    const d = coast.join('');
    paths.push({d, fill:'none', class:'chart-coast-halo'});
    paths.push({d, fill:'none', class:'chart-coast'});
  }
  // Match pathPoint's precision. Roads and river markers can extend beyond
  // the solid mesh, and an isolated vertex can have a marker but no faces.
  const bounds = {x:0, y:0, width:0, height:0};
  if (Number.isFinite(xMin)) {
    bounds.x = Number(xMin.toFixed(3));
    bounds.y = Number(yMin.toFixed(3));
    bounds.width = Number(xMax.toFixed(3)) - bounds.x;
    bounds.height = Number(yMax.toFixed(3)) - bounds.y;
  }
  return {paths, bounds};
}
