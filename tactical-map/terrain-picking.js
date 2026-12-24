import {unprojectDisplayPoint} from './relief-display.js';
import {sampleTerrain, terrainMaximumHeight} from './terrain-data.js';

// Follow the viewing ray through the same triangular height field used for
// deployment. Flattening each vertex before interpolation creates phantom
// slopes at sea level. Instead, intersect the land and water planes separately.
export function pickProjectedTerrainPoint(terrain, point) {
  const from = unprojectDisplayPoint(point);
  const high = terrainMaximumHeight(terrain);
  const to = unprojectDisplayPoint(point, high);
  const dx = to.x - from.x, dy = to.y - from.y;
  const w = terrain.width / 2, h = terrain.height / 2;
  const eps = 1e-8;
  let enter = 0, exit = 1;
  for (const [origin, step, limit] of [[from.x, dx, w], [from.y, dy, h]]) {
    if (Math.abs(step) < eps) {
      if (Math.abs(origin) > limit + eps) return null;
    } else {
      const a = (-limit - origin) / step, b = (limit - origin) / step;
      enter = Math.max(enter, Math.min(a, b));
      exit = Math.min(exit, Math.max(a, b));
    }
  }
  if (enter > exit + eps) return null;
  const at = t => ({
    x: Math.max(-w, Math.min(w, from.x + dx * t)),
    y: Math.max(-h, Math.min(h, from.y + dy * t))
  });
  if (!high) return at(0);
  const times = [enter, exit];
  function crossings(origin, delta) {
    if (Math.abs(delta) < eps) return;
    const a = origin + delta * enter, b = origin + delta * exit;
    for (let i = Math.ceil(Math.min(a,b)); i < Math.max(a,b); i++) {
      const t = (i - origin) / delta;
      if (t > enter && t < exit) times.push(t);
    }
  }
  const sx = (terrain.cols - 1) / terrain.width, sy = (terrain.rows - 1) / terrain.height;
  const x = (from.x + w) * sx, y = (from.y + h) * sy;
  crossings(x, dx * sx);
  crossings(y, dy * sy);
  // Within each quad the a-c diagonal is the line gx - gy = integer.
  crossings(x - y, dx * sx - dy * sy);
  times.sort((a,b) => b - a);
  let previous, gap;
  for (const t of times) {
    const p = at(t), d = sampleTerrain(terrain,p.x,p.y).height - high * t;
    if (Math.abs(d) < eps) return p;
    if (d * gap < 0) return at(t + (previous - t) * d / (d - gap));
    if (t === 0 && d < 0) return p;
    previous = t;
    gap = d;
  }
  return null;
}
