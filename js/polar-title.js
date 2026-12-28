import {polarField, polarGlow, polarLight} from './polar-field.js';
import {qualityTier} from '../tactical-map/visual-settings.js?v=5930r3s';

import {iceFlight} from './ice-flight.js?v=5926c';
import {drawStrait} from './polar-strait.js?v=5926c';

// Original exposures from the title study, plus the high sun at noon.
// The current title and the camera flight keep the original polar defaults.
const morning={offset:0,source:[972,377],zenith:[27,47,68],haze:[221,225,213],
  sun:[255,233,190],deep:[11,25,41],water:[121,146,159]};
const evening={offset:1,source:[877,419],zenith:[45,33,51],haze:[245,169,135],
  sun:[255,180,102],deep:[19,18,33],water:[178,106,87]};
const polar={...polarLight,offset:2,source:[1025,305]};
const noon={offset:3,source:[945,173],zenith:[35,64,88],haze:[209,230,238],
  sun:[240,247,249],deep:[14,33,51],water:[113,149,166]};
const exposures={awakening:morning,silence:evening,relay:polar,title:polar,day:noon,
  convoy:noon,afterglow:evening};

// Draw once in short slices. The title never accesses the current battle or save data.
export async function drawHorizon(c, openSea=false, signal, key='title') {
  const light=exposures[key],sunset=light===evening;
  const [sunX,sunY]=light.source;
  const oldForeground=key!=='title' && key!=='day';
  const W = 1600, H = 900, sea = 442;
  const pause = () => new Promise((resolve) => setTimeout(resolve, 0));
  const pow = Math.pow, pi = Math.PI, min = Math.min, max = Math.max, abs = Math.abs, cl = (t) => min(1, max(t, 0)), lerp = (a, b, f) => a + (b - a) * f;
  const {rand, noise, fbm, cloud, reseed} = polarField();
  function grad(x, y, a, b, col) {
    let g = c.createLinearGradient(x, y, a, b);
    for (let [f, v] of col) g.addColorStop(f, v);
    return g;
  }
  function box(x, y, w, h, col) {
    c.fillStyle = col;
    c.fillRect(x, y, w, h);
  }
  function path(p, col, w = 1, d = []) {
    c.beginPath();
    c.moveTo(p[0], p[1]);
    for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
    if (col) {
      c.strokeStyle = col;
      c.lineWidth = w;
      c.setLineDash(d);
      c.stroke();
      c.setLineDash([]);
    }
  }
  function ln(x, y, X, Y, col, w = 1, d = []) {
    path([x, y, X, Y], col, w, d);
  }
  function poly(p, col) {
    path(p);
    c.closePath();
    c.fillStyle = col;
    c.fill();
  }
  function circle(x, y, r, col, w = 0) {
    c.beginPath();
    c.arc(x, y, r, 0, 2 * pi);
    if (w) {
      c.strokeStyle = col;
      c.lineWidth = w;
      c.stroke();
    } else {
      c.fillStyle = col;
      c.fill();
    }
  }
  const glow = (x,y,r,col,stretch) => polarGlow(c,x,y,r,col,stretch);
  const skyGlow = light.sun;
  async function sky() {
    let img = c.createImageData(W, sea + 2), pix = img.data, sx=sunX, sy=sunY, t=light.zenith, b=light.haze, g = skyGlow;
    for (let y = 0; y <= sea + 1; y++) {
      if (y % 24 === 0) {await pause();signal?.throwIfAborted()}
      let f = y / sea, h = cl(f), q = pow(h, 1.45);
      for (let x = 0; x < W; x++) {
        let a = x - sx, v = y - sy, T = (x + y * 0.37) * 2e-3 + light.offset*11, V = y * 5e-3 + light.offset*17, {shade,d,fibre} = cloud(T, V);
        let br = cl(q + shade * (1.18 - 0.65 * q)), halo = Math.exp(-a * a / 248e3 - v * v / 78e3), haze = pow(h, 6), nn = rand() * 5 - 2.5;
        let i = (y * W + x) * 4;
        for (let j = 0; j < 3; j++) {
          let z = lerp(t[j], b[j], br);
          z = lerp(z, g[j], halo * cl(0.24 + (d - 0.25) * 0.6)) + haze * 12;
          pix[i + j] = z + nn + halo * 27 + pow(h, 8) * (fibre - 0.5) * 45;
        }
        pix[i + 3] = 255;
      }
    }
    c.putImageData(img, 0, 0);
    glow(sx, sy, 257, sunset?"#ffb47b80":"#fff5e675");
    glow(sx, sy, 87, "#fffcecb3");
    circle(sx, sy, light===polar?27:18, "#ffffedc9");
    glow(sx, sy, 128, "#fffadba6", 0.09);
    for (let i = 0; i < 280; i++) {
      let x = rand() * W, y = sea - rand() ** 2 * 240;
      glow(x, y, rand() * 225 + 5, rand() > 0.31 ? "#fff7e915" : "#3644640e", 6e-3 + rand() * 0.066);
    }
  }
  function coast(ix, freq, amp, baseY, color, snow, offset = 0) {
    let p = [-10, sea + 3], pts = [];
    for (let x = -10; x < 1615; x += 2) {
      let h = (0.19 + fbm(x * freq, ix + 10, 7) - 0.35) * amp * (0.27 + 1.4 * abs(x - 935) / 850), y = baseY - h + offset;
      p.push(x, y);
      pts.push(y);
    }
    poly([...p, 1615, sea + 3], color);
    for (let i = 1; i < pts.length - 1; i++) {
      let x = i * 2 - 10, dy = pts[i] - pts[i - 1], len = (0.3 + fbm(x / 120, ix + 9.3, 5)) * (sea - pts[i]) * 0.64;
      if (len > 0 && rand() < 0.55 - dy * 0.22) poly([x, pts[i], x + 3, pts[i + 1], x - 9 - rand() * 30, pts[i] + len * rand()], snow);
    }
  }
  async function seaBase() {
    let im = c.createImageData(W, H - sea), p = im.data, sx = sunX, end = light.deep, start = light.water;
    for (let y = 0; y < H - sea; y++) {
      if (y % 24 === 0) {await pause();signal?.throwIfAborted()}
      let h = y / (H - sea), hp = pow(h, 0.48), sY = Math.log(y + 14) * 54;
      for (let x = 0; x < W; x++) {
        let raw = fbm(x / (63 + 110 * h), sY, 4), q = noise(x / (9 + 32 * h), sY * 4), wp = fbm(x * 3e-3, y * 0.03, 4), wave = (raw - 0.5) * 0.5 + (q - 0.5) * 0.17 + (wp - 0.5) * 0.56;
        let w = cl(hp - wave), k = Math.exp(-((x - sx) ** 2) / (14e3 + 35500 * hp)), lt = cl(k * ((raw + 0.55 * q - 0.5) * 1.9)) * pow(1 - h, 2), j = (y * W + x) * 4;
        let glare = lt * lt * (0.7 + rand() * 0.45);
        for (let m = 0; m < 3; m++) p[j + m] = lerp(start[m], end[m], w) + glare * skyGlow[m] * 0.68 + wave * 18;
        p[j + 3] = 255;
      }
    }
    c.putImageData(im, 0, sea);
    for (let i = 0; i < 9600; i++) {
      let y = rand() ** 2 * 450, x = rand() * W, w = (6 + y * 0.13) * rand(), a = rand() * 0.2;
      box(x, y + sea, w, 0.25 + rand() * (0.5 + y / 350), rand() < 0.45 ? "rgba(10,22,36," + a + ")" : "rgba(212,229,243," + a * 0.56 + ")");
    }
    for (let i = 0; i < 510; i++) {
      let y = rand() ** 2 * 255 + 1, x = sx + (rand() + rand() + rand() - 1.5) * (80 + y);
      box(x, sea + y, rand() * (15 + y * 0.06), rand() * 1.4 + 0.1, "rgba(" + skyGlow.join(",") + "," + 0.86 * rand() * cl(1 - y / 240) + ")");
    }
  }
  function ice(x, y, w, alpha) {
    let d = w * (0.04 + rand() * 0.09), p = [x - w * 0.56, y, x - w * 0.4, y - d * 0.57, x + w * 0.26, y - d, x + w * 0.49, y - d * 0.53, x + w * 0.27, y + d * 0.18, x - w * 0.35, y + d * 0.46];
    poly(p.map((t, i) => i % 2 ? t + d * 0.38 : t), "rgba(8,19,31," + alpha + ")");
    poly(p, (sunset?"rgba(155,122,115,":"rgba(169,191,205,") + alpha + ")");
    path(p.slice(0, 8), "rgba(239,246,252," + alpha + ")", 0.8 + rand());
    ln(x - w * 0.62, y + d, x + w * 0.4, y + d * 0.75, "#7ea3b450", 0.8);
  }
  function grain() {
    let img = c.getImageData(0, 0, W, H), a = img.data;
    for (let i = 0; i < a.length; i += 4) {
      let g = (rand() + rand() - 1) * 12;
      a[i] += g;
      a[i + 1] += g;
      a[i + 2] += g;
    }
    c.putImageData(img, 0, 0);
  }
  reseed(71);
  await sky();
  if(key==='day')iceFlight(c,noise);
  coast(6, 3e-3, 200, 438, sunset?"#65536277":"#596d8170", "#faf8e914");
  coast(15, 56e-4, 115, 451, sunset?"#4e4459aa":"#435769aa", "#f7f8ff16");
  box(0, 356, W, 98, grad(0, 356, 0, 455, [[0, "#ffffef00"], [1, sunset?"#feb99784":"#fff6dfb0"]]));
  await seaBase();
  if (oldForeground) {
    drawStrait(key,{c,rand,fbm,lerp,cl,pi,box,ln,poly,circle,glow,ice});
  } else {
    for (let i = 0; i < 6; i++) {
      let x = 1060 + i * 99, h = 22 + rand() * 106;
      poly([x, 444, x + 31, 443 - h * 0.5, x + 106, 452 - h, x + 160, 467 - h * 0.6, x + 156, 458, x, 458], "#75859db0");
      poly([x + 31, 443 - h * 0.5, x + 106, 452 - h, x + 165, 467 - h * 0.6, x + 121, 465 - h * 0.55], "#eeeef8a2");
    }
    if(openSea){grain();return}
    poly([966, 448, 970, 426, 972, 413, 974, 400, 976, 415, 982, 448], "#484a5e");
    for (const [y, w] of [[440, 17], [431, 13], [420, 9], [412, 7]]) box(974 - w / 2, y, w, 1.6, "#575364");
    glow(974, 399, 28, "#ece6ffb5");
    circle(974, 399, 1.6, "#fff");
    for (let n = 0; n < 880; n++) {
      const h = rand() ** 2;
      ice(rand() * W, sea + 27 + h * 447, (0.08 + h ** 1.7) * rand() ** 3 * 360 + 2, 0.12 + rand() * 0.36);
    }
    for (let i = 0; i < 65; i++) ice(1220 + rand() * 265, 549 + rand() * 33, 3 + rand() * 49, rand() * 0.5);
  }
  box(0, 0, W, H, grad(0, 0, 0, H, [[0, "#06101e49"], [0.26, "#06101e00"], [0.6, "#06101e00"], [0.95, "#060e1bbb"], [1, "#050911eb"]]));
  box(0, 0, W, H, grad(0, 0, 825, 0, [[0, "#07101ef3"], [0.25, "#081323dd"], [0.56, "#0b16269a"], [0.82, "#101b2b39"], [1, "#101b2b00"]]));
  grain();
}

// The menu and the debrief expose one frame of the same 3D passage.
// Only an actual menu may publish the unobstructed sky to the entrance flight.
export async function exposeTitle(ctx,{key='title',progress=0,signal,saveSea,tier=qualityTier()}={}){
  const plate=ctx.canvas;
  let scene;
  try{
    const [sky,engine]=await Promise.allSettled([
      drawHorizon(ctx,true,signal,key),import('../tactical-map/tactical-gl.js?v=5930r44')
    ]);
    if(sky.status==='rejected')throw sky.reason;
    signal?.throwIfAborted();
    saveSea?.(plate);
    if(engine.status!=='fulfilled')throw engine.reason;
    scene=engine.value.makePassage(tier);
    scene.resize(1600);
    const light=scene.draw(progress,0);
    ctx.drawImage(scene.canvas,0,0,1600,900);
    plate.dataset.backend=scene.canvas.dataset.backend;
    const shade=ctx.createLinearGradient(0,0,800,0);
    shade.addColorStop(0,'#06101ee8');shade.addColorStop(1,'#0a132100');
    ctx.fillStyle=shade;ctx.fillRect(0,0,800,900);
    const foot=ctx.createLinearGradient(0,554,0,900);
    foot.addColorStop(0,'#070c1700');foot.addColorStop(1,'#060a15ad');
    ctx.fillStyle=foot;ctx.fillRect(0,554,1600,346);
    return light;
  }catch{
    signal?.throwIfAborted();
    plate.dataset.backend='canvas';
    await drawHorizon(ctx,false,signal,key);
    return {x:974/1600,y:399/900};
  }finally{
    scene?.dispose();
  }
}

// Snow, short ripples in the sun's reflection and the answering waveform.
// Skip frames entirely while the map, a dialog or the offline exercise covers the title.
export function startReception(home) {
  const plate = home.querySelector('#horizon');
  const flakes = home.querySelector('#snow').getContext('2d');
  const voice = home.querySelector('#voice').getContext('2d');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let lightX=972,lightY=395;
  const flurry = Array.from({ length: 260 }, () => {
    const scale = Math.random() ** 2;
    return [Math.random()*1600, Math.random()*900, scale, 10+scale*30];
  });
  const reflections = Array.from({ length: 92 }, () =>
    [900+Math.random()*250,442+Math.random()**2*192,2+Math.random()*14]);
  function draw(t) {
    flakes.clearRect(0,0,1600,900);
    flakes.fillStyle = '#eff4ff';
    for (const [x,y,size,speed] of flurry) {
      const left = (x + t*speed/2)%1600;
      if (left < 310) continue;
      flakes.globalAlpha = (.15+.38*size)*Math.min(1,(left-310)/380);
      flakes.fillRect(left,(y+t*speed)%900,.45+size*1.55,.6+size*2.5);
    }
    flakes.fillStyle = '#fff5e4';
    for (const [x,y,w] of reflections) {
      flakes.globalAlpha = .4*Math.max(0,Math.sin(x+y+t*1.43))**3;
      flakes.fillRect(x,y,w,1);
    }
    flakes.globalAlpha = .5+.5*Math.max(0,Math.cos(t*2.25))**6;
    flakes.fillRect(lightX,lightY,4,4);
    voice.clearRect(0,0,136,56);
    voice.fillStyle = '#efe6ff';
    for (let j=0;j<31;j++) {
      const pulse=(.5+.5*Math.cos(j*1.73+t*2.3))*(.5+.5*Math.cos(j*.38-t*1.5));
      const h = 1.5+pulse*24*Math.sin(Math.PI*j/30);
      voice.fillRect(4.4*j,28-h,2.1,2*h);
    }
  }
  let timer,exposed,exposing=false;
  function schedule() {
    clearInterval(timer);
    if (document.hidden || home.hidden || document.querySelector('#trial:not([hidden]),dialog[open]')) return;
    // Coalesce tier changes until the menu is visible, away from benchmark frames.
    const tier=qualityTier();
    if(!exposing&&tier!==exposed)expose(tier);
    draw(1.7);
    if (!reduced.matches) timer=setInterval(()=>draw(performance.now()/1000),65);
  }
  // One exposure, no live 3D context left behind while the menu is idle.
  // Keep a procedural 2D fallback for devices without the renderer.
  const ctx=plate.getContext('2d',{willReadFrequently:true});
  async function expose(tier){
    exposing=true;
    try{
      // Keep the last complete image visible while the new sky is being drawn.
      const next=exposed?plate.cloneNode(false).getContext('2d',{willReadFrequently:true}):ctx;
      const saveSea=document.getElementById('trial')?
        canvas=>canvas.toBlob(blob=>{window.amaHorizon=blob},'image/jpeg',.94):null;
      const light=await exposeTitle(next,{saveSea,tier});
      if(next!==ctx){
        ctx.drawImage(next.canvas,0,0);
        plate.dataset.backend=next.canvas.dataset.backend;
      }
      lightX=light.x*1600-2;lightY=light.y*900-2;
    }finally{
      exposed=tier;exposing=false;
      plate.parentElement.classList.add('visible');
      schedule();
    }
  }
  expose(qualityTier());
  document.addEventListener('visibilitychange',schedule);
  reduced.addEventListener('change',schedule);
  const observer = new MutationObserver(schedule);
  observer.observe(document.body,{subtree:true,attributes:true,attributeFilter:['hidden','open']});
  return schedule;
}

// Title-study air pass. Keep it separate so moving snow and water never
// trigger a second landscape exposure. sec is in seconds, not a wall clock.
const airField=polarField();
export function drawAir(c,key,sec,beacon){
  const W=1600,H=900;
  const {rand,reseed}=airField;
  const ash=key==='silence',light=exposures[key];
  c.clearRect(0,0,W,H);
  reseed(221);
  for(let i=0;i<(ash?92:310);i++){
    const depth=rand()**2,speed=10+depth*30;
    const x=(rand()*W+sec*speed*.5)%W;
    const y=(H*5+rand()*H+sec*speed*(ash?-.6:1))%H;
    const opacity=(.12+.53*depth)*(.67+.33*Math.sin(i+sec))*Math.min(1,Math.max(0,(x-265)/371));
    if(ash&&x>1100)continue;
    c.beginPath();c.moveTo(x,y);c.lineTo(x+depth*1.35,y+(ash?-1:1)*depth*2.7);
    c.strokeStyle='rgba('+(ash?'252,213,173,':'239,244,255,')+opacity+')';
    c.lineWidth=.4+depth*1.4;c.stroke();
  }
  for(let j=0;j<132;j++){
    const x=light.source[0]+rand()*250-125,y=442+rand()**2*192;
    c.fillStyle='rgba(255,242,219,'+(.36*Math.pow(Math.max(0,Math.sin(j*.36+sec*1.4)),3))+')';
    c.fillRect(x,y,2+rand()*14,.8);
  }
  if(ash)return;
  const near=key==='awakening'||key==='convoy'||key==='afterglow';
  const x=beacon?beacon.x*W:near?1298:974,y=beacon?beacon.y*H:near?160:399;
  c.globalAlpha=.35+.65*Math.max(0,Math.cos(sec*2.25))**6;
  polarGlow(c,x,y,17,near?'#ff8567cd':'#eee1ffb5');
  c.beginPath();c.arc(x,y,1.7,0,Math.PI*2);c.fillStyle='#ffecd7';c.fill();
  c.globalAlpha=1;
}
