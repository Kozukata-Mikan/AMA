// One seeded sky for the title, the strait and the orbital transition.
// No DOM or battle-state dependencies: safe inside a rendering worker.
export const polarLight = {
  zenith: [34, 38, 64], haze: [227, 224, 239], sun: [255, 239, 240],
  deep: [23, 30, 52], water: [149, 158, 182]
};

export function polarField(seed = 93) {
  function rand() {
    seed = Math.imul(seed, 1664525) + 1013904223 >>> 0;
    return seed / 4294967296;
  }
  const lerp = (a,b,f) => a+(b-a)*f, sm = t => t*t*(3-2*t);
  const arr = Float32Array.from({ length: 65536 }, rand);
  function noise(x, y) {
    let a = Math.floor(x), b = Math.floor(y), k = a + 256 * b, u = sm(x - a), v = sm(y - b);
    return lerp(lerp(arr[k & 65535], arr[k + 1 & 65535], u), lerp(arr[k + 256 & 65535], arr[k + 257 & 65535], u), v);
  }
  function fbm(x, y, n = 6) {
    let z = 0, f = 0.52;
    for (let i = 0; i < n; i++) {
      z += f * noise(x, y);
      x = x * 2.04 + 3.4;
      y = y * 2.07 - 9.1;
      f *= 0.515;
    }
    return z;
  }
  function cloud(x, y) {
    const warp = fbm(x, y, 4);
    const d = fbm(x * 1.03 + warp * 1.7, y * 1.8 + warp * 0.9, 7);
    const fibre = fbm(x * 2 + 8, y * 8.2 + warp * 3, 6);
    const shade = (d - .48) * .72 + (warp - .5) * .58 + (fibre - .5) * .38;
    return {shade, d, fibre};
  }
  return {rand, noise, fbm, cloud, reseed(value) { seed = value; }};
}

export function polarGlow(c,x,y,r,col,stretch = 1) {
  c.save();
  c.translate(x,y);
  c.scale(1,stretch);
  const g = c.createRadialGradient(0,0,0,0,0,r);
  g.addColorStop(0,col);
  g.addColorStop(1,col.slice(0,7)+'00');
  c.fillStyle = g;
  c.fillRect(-r,-r,2*r,2*r);
  c.restore();
}
