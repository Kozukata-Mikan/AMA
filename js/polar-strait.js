// Original AMA title study, 覚醒 / 途絶 / 再受信. The foreground uses
// the horizon pass's own drawing operations and seeded random stream.
// All ships are scenery. No scenario state is accessible to this module.
export function drawStrait(key, tools) {
  const { c, rand, fbm, lerp, cl, pi, box, ln, poly, circle, glow, ice } = tools;
  const W = 1600, sea = 442, sin = Math.sin;
  function wire(x, y, a2, b, sag, col, w = 1) {
    c.beginPath();
    c.moveTo(x, y);
    c.quadraticCurveTo((x + a2) / 2, (y + b) / 2 + sag, a2, b);
    c.lineWidth = w;
    c.strokeStyle = col;
    c.stroke();
  }
  function ship(x, y, k, col) {
    c.save();
    c.translate(x, y);
    c.scale(k, k);
    poly([-135, -12, -39, -9, -14, -7, 117, -8, 114, -1, 80, 2, -120, 2], col);
    for (let i = 0; i < 60; i++) {
      let j = rand() * 173 - 91, a2 = rand() * 8 + 4;
      box(j, -8 - a2, rand() * 14 + 1, a2 + 3, col);
    }
    for (let i = 0; i < 2; i++) {
      let j = i * 49;
      box(j, -30, 14, 16, col);
      box(j - 1, -31, 16, 3, col);
    }
    for (let i of [-37, 36]) {
      box(i - 7, -34, 14, 26, col);
      box(i - 8, -38, 17, 5, col);
      box(i, -61, 2, 37, col);
      ln(i - 9, -27, i, -52, col, 1.3);
      box(i - 11, -48, 20, 1.6, col);
      box(i - 4, -56, 9, 2, col);
      ln(i, -50, i - 36, -18, col, 0.9);
    }
    wire(-37, -52, 37, -53, 10, col, 0.85);
    ln(-101, -16, -122, -19, col, 1.3);
    box(-21, -21, 3, 1.4, "#f5d598");
    c.restore();
  }
  function pier(x, y, k, col, fallen = false, lit = true) {
    c.save();
    c.translate(x, y);
    c.scale(k, k);
    if (fallen) c.rotate(0.34);
    const B = (a2, b, w, h) => box(a2, b, w, h, col), L = (a2, b, u, v, w) => ln(a2, b, u, v, col, w);
    function deck(y2, w, b) {
      B(-w / 2, y2, w, b);
      for (let i = -w / 2; i < w / 2; i += 5) B(i, y2 - 6, 0.7, 6);
      B(-w / 2, y2 - 6, w, 0.85);
      for (let i = 0; i < w / 2 - 9; i += 9) {
        L(i, y2 + b, i + 6, y2 + b + 9, 1.4);
        L(-i, y2 + b, -i - 6, y2 + b + 9, 1.4);
      }
    }
    function girder(y2, a2, u, b, n) {
      for (let sign of [-1, 1]) L(sign * a2, y2, sign * b, u, 4.4);
      for (let i = 0; i < n; i++) {
        let v = i / n, r = lerp(a2, b, v), h = lerp(y2, u, v), nr = lerp(a2, b, (i + 1) / n), nh = lerp(y2, u, (i + 1) / n);
        L(-r, h, r, h, 2.6);
        L(-r, h, nr, nh, 1.8);
        L(r, h, -nr, nh, 1.8);
      }
    }
    girder(3, 55, -134, 30, 4);
    B(-14, -162, 20, 145);
    B(-61, -24, 120, 27);
    deck(-34, 146, 8);
    for (let i = -68; i < 70; i += 17) B(i, -35, 7, 42);
    deck(-106, 111, 6);
    B(-36, -142, 80, 32);
    B(-29, -161, 44, 30);
    B(17, -148, 24, 13);
    B(33, -169, 1.4, 27);
    for (let i = -25; i < 37; i += 6) box(i, -135, 3.5, 3, i % 4 === 1 && lit ? "#ffcf8b" : "#66798b");
    deck(-151, 96, 4);
    girder(-160, 28, -299, 10, 6);
    B(-8, -289, 10, 120);
    B(11, -261, 3, 48);
    for (let j = 0; j < 6; j++) L(8, -249 + j * 10, 27, -246 + j * 10, 1.5);
    deck(-219, 67, 4);
    deck(-296, 53, 4);
    girder(-299, 10, -370, 4, 5);
    B(-3, -408, 4, 85);
    B(8, -382, 2, 70);
    for (let y2 of [-315, -343, -366, -389]) {
      let w = rand() * 23 + 12;
      B(-w / 2, y2, w, 2);
      B(-w / 2, y2 - 7, 1, 8);
      B(w / 2, y2 - 8, 1, 9);
    }
    B(-10, -334, 20, 9);
    B(22, -317, 1.3, 21);
    B(21, -320, 4, 8);
    B(-23, -320, 1.5, 25);
    for (let v of [-1, 1]) {
      L(v * 4, -347, v * 36, -152, 1.2);
      L(v * 14, -280, v * 64, -32, 1);
      L(v * 3, -399, v * 24, -296, 0.66);
    }
    for (let [dx, dy, k2, rt] of [[-39, -265, 1.16, -0.77], [37, -196, 0.72, 0.64], [-44, -156, 0.41, -1.04]]) {
      c.save();
      c.translate(dx, dy);
      c.scale(k2, k2);
      c.rotate(rt);
      c.fillStyle = col;
      c.beginPath();
      c.arc(0, -34, 44, 0.82, pi - 0.82);
      c.fill();
      c.strokeStyle = col;
      c.lineWidth = 1.4;
      c.beginPath();
      c.ellipse(0, -4, 30, 4, 0, 0, pi * 2);
      c.stroke();
      L(-28, -3, 0, -28, 1);
      L(28, -3, 0, -28, 1);
      L(0, -28, 0, 5, 1.9);
      B(-2, -29, 4, 5);
      B(-6, 5, 11, 19);
      L(0, 13, 11, 26, 5);
      c.restore();
    }
    if (lit) {
      circle(0, -407, 2.2, "#ffe6b4");
      glow(0, -407, 14, "#ff6c45be");
      box(28, -224, 2, 2, "#ffd38d");
    }
    c.restore();
  }
  const m = key === "silence";
  let fg = m ? "#171723" : "#152536", dist = m ? "#48323c" : "#536578";
  let a = key === "relay";
  // The distant relay line recedes into the sea mist.
  for (let i = 0; i < 7; i++) {
    let x = 1360 + i * 43;
    let k = 0.17 + i % 3 * 0.07;
    pier(x, 446, k, dist + "96", false, false);
  }
  if (!a) {
    for (let [x, y, k] of [[588, 445, 0.3], [714, 454, 0.44], [883, 452, 0.27], [1010, 447, 0.2], [1150, 462, 0.53], [1540, 469, 0.5]]) {
      if (m && x !== 714 && x !== 1540) continue;
      ship(x, y, k, dist);
      for (let j = 0; j < 60; j++) box(x + (rand() - 0.6) * k * 191, y + rand() * k * 38, k * rand() * 48, rand() * 1.4, dist + "55");
    }
    if (m) {
      for (let i = 0; i < 445; i++) {
        let r = rand() ** 1.22, d = (rand() + rand() - 1) * r;
        glow(731 + 154 * r + 126 * r * r + d * 110 + sin(20 * r) * 19 * r, 448 - 236 * r + 73 * r * r + 91 * (rand() - 0.5) * r, 6 + r * 58, "#33233824", 0.84);
      }
      glow(733, 447, 33, "#ff6935c8");
      glow(733, 446, 11, "#ffcf83");
    }
    for (let [x, y, k] of [[798, 444, 0.107], [846, 449, 0.16], [947, 467, 0.31], [1084, 498, 0.528]]) pier(x, y, k, k < 0.18 ? dist + "8a" : k < 0.32 ? dist : fg + "c2", false, !m);
    if (!m) {
      for (let i = 0; i < 2; i++) {
        for (let [x, y, u, v] of [[797, 413, 846, 402], [846, 402, 947, 377], [947, 377, 1084, 345], [1084, 345, 1298, 268]]) wire(x, y + i * 3, u, v + i * 4, (u - x) * 0.29, fg + "a8", 0.78);
        wire(1298, 268 + i * 5, 1716, 89 + i * 11, 147, fg, 1.25);
        wire(1296, 372 + i * 6, 1785, 266 + i * 9, 109, fg, 1.05);
      }
      wire(1298, 270, 1585, 547, 256, fg + "b2", 0.9);
      wire(1298, 271, 1180, 558, 104, fg, 1);
    } else {
      wire(1086, 347, 1132, 508, 40, fg, 1);
      wire(1394, 268, 1700, 258, 232, fg, 1.3);
    }
    pier(1298, 567, 1, fg, m, !m);
    for (let [x, y, k] of [[1086, 496, 0.5], [1298, 562, 1], [947, 468, 0.32]]) {
      for (let i = 0; i < 880; i++) {
        let r = rand();
        box(x + (rand() + rand() - 1) * 86 * k + (m ? -r * 61 : 0), y + r * k * 240, rand() * 44 * k, rand() * 4 * k, fg + "67");
      }
    }
  }
  if (a) {
    for (let i = 0; i < 6; i++) {
      let x = 1060 + i * 99, h = 22 + rand() * 106;
      poly([x, 444, x + 31, 443 - h * 0.5, x + 106, 452 - h, x + 160, 467 - h * 0.6, x + 156, 458, x, 458], "#75859db0");
      poly([x + 31, 443 - h * 0.5, x + 106, 452 - h, x + 165, 467 - h * 0.6, x + 121, 465 - h * 0.55], "#eeeef8a2");
    }
    pier(974, 448, 0.12, "#46445a", false, false);
    glow(974, 399, 28, "#ece6ffb5");
    circle(974, 399, 1.6, "#fff");
  }
  for (let n = 0; n < (a ? 880 : 380); n++) {
    let h = rand() ** 2, y = sea + 27 + h * 447, x = rand() * W;
    if (!a && x > 790 && x < 1050 && rand() > 0.2) continue;
    ice(x, y, (0.08 + h ** 1.7) * rand() ** 3 * (a ? 360 : 146) + 2, 0.12 + rand() * 0.36);
  }
  for (let i = 0; i < 65; i++) ice(1220 + rand() * 265, 549 + rand() * 33, 3 + rand() * 49, rand() * 0.5);
  if (!a) {
    for (let layer = 0; layer < 2; layer++) {
      let y = 562, p = [1171, 572];
      for (let x = 1174; x < W + 7; x += 4) {
        let h = cl((x - 1170) / 100) * 26 + cl((x - 1310) / 300) * 110;
        let j = y + (layer ? 7 : 0) - h * (0.15 + fbm(x * 0.02, layer + 12, 5));
        p.push(x, j);
        if (rand() > 0.7) box(x, j - rand() * 13, rand() * 7, 17, fg);
      }
      poly([...p, W, 589], layer ? "#091424" : fg);
      for (let i = 0; i < 120; i++) {
        let x = 1230 + rand() * 400;
        box(x, 577 + rand() * 53, (x - 1200) * rand() * 0.29, rand() * 7, fg + "66");
      }
    }
    for (let x of [1395, 1474, 1550]) {
      let y = 531 - (x - 1400) * 0.2;
      box(x, y - 53, 3, 62, fg);
      box(x - 12, y - 51, 24, 2, fg);
      wire(x, y - 48, x + 78, y - 64, 24, fg);
      wire(x, y - 50, x + 78, y - 66, 24, fg);
    }
    if (!m) ship(822, 540, 1.04, "#203244");
    else ship(816, 525, 0.77, "#231d2a");
    let k = m ? 525 : 540;
    for (let j = 0; j < 570; j++) {
      let p = rand();
      box(689 + rand() * 230, k + rand() * p * 73, p * rand() * 53, rand() * 2, fg + "85");
    }
    for (let j = 0; j < 150; j++) box(677 + rand() * 367, k + rand() * 5, rand() * 34, 1, "#e2dfd249");
  }
}
