import {enterGaze,leaveGaze,checkCamera} from "../baseline/gaze-check.mjs";
import {checkReplay} from "../baseline/replay-check.mjs";
import {checkLoad} from "../baseline/integration-load.mjs";
// Supply the executable path. For an unpackaged Electron runtime also supply the app directory.
// Uses an isolated user profile and checks two independent desktop process launches.
import assert from "node:assert/strict";
import { mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import {pathToFileURL} from "node:url";
import { createRequire } from "node:module";
import { source, ship } from "../../tests/fixtures.mjs";
const require = createRequire(
  new URL("../baseline/package.json", import.meta.url),
);
const { default: puppeteer } = await import(pathToFileURL(require.resolve("puppeteer-core")).href);
const rendererErrors=[];
const [exe, appDir] = process.argv.slice(2);
const profile = await mkdtemp(path.join(tmpdir(), "ama-desktop-"));
async function start() {
  const browser = await puppeteer.launch({
    executablePath: exe,
    ignoreDefaultArgs: true,
    headless: false,
    userDataDir: profile,
    args: [
      ...(process.env.AMA_TEST_ARGS
        ? JSON.parse(process.env.AMA_TEST_ARGS)
        : []),
      "--remote-debugging-port=0",
      "--user-data-dir=" + profile,
      ...(appDir ? [appDir] : []),
    ],
    timeout: 45000,
  });
  const target = await browser.waitForTarget(
    (t) => t.url() === "ama://game/",
  );
  const page = await target.page();
  page.on("pageerror", (e) => rendererErrors.push(e.message));
  await page.waitForFunction(()=>document.readyState==='complete' && typeof document.querySelector('#manual')?.onclick==='function');
  return { browser, page };
}
// Check the exact camera states used by the two renderers without
// changing the saved scene or assuming a particular map scale.
async function checkGlass(page, panel, camera, moving, defaultPigment = "#fff2dbd6") {
  const result = await page.$eval(panel, (el, selector, state) => {
    const surface = getComputedStyle(el);
    const target = document.querySelector(selector);
    const before = surface.backdropFilter;
    const ink = surface.getPropertyValue("--pigment").trim();
    const tone = surface.getPropertyValue("--tone").trim();
    const active = target.classList.contains(state);
    let during;
    try {
      target.classList.add(state);
      during = surface.backdropFilter;
    } finally {
      target.classList.toggle(state, active);
    }
    return {before, during, after:surface.backdropFilter, ink, tone,
      border:surface.borderTopWidth, clip:surface.clipPath,
      reduced:matchMedia("(prefers-reduced-transparency: reduce)").matches ||
        document.documentElement.dataset.stationQuality==="low"};
  }, camera, moving);
  assert.equal(result.border, "0px");
  assert.equal(result.clip, "none");
  assert.equal(result.ink, result.tone || defaultPigment);
  if (!result.reduced) assert.match(result.before, /^blur\(/);
  assert.equal(result.during, "none");
  assert.equal(result.after, result.before);
}
async function checkDesktopSettings(page) {
  const open = async () => {
    await page.click("#openSettings");
    await page.waitForSelector("#settings[open] #qualityTier", {visible:true});
  };
  const list = () => page.evaluate(async () => {
    const {listSimulationSaves} = await import("./tactical-map/simulation-store.js?v=5930r32");
    return listSimulationSaves();
  });
  const slots = await list();
  const build = await page.evaluate(() => window.amaDesktop.build);
  assert.equal(build, "R4.13");
  assert.equal(await page.$eval(".edition", el=>el.dataset.channel), "Beta " + build);
  await open();
  for (const tier of ["low", "high", "standard"]) {
    await page.select("#qualityTier", tier);
    assert.equal(await page.evaluate(()=>localStorage.getItem("ama.quality")), tier);
  }
  await page.click("#startTest");
  await page.waitForSelector("#benchmarkFrame", {visible:true});
  await page.click("#testStop");
  await page.waitForSelector("#benchmarkFrame", {hidden:true});
  await page.click("#startTest");
  await page.waitForSelector("#testSummary", {visible:true, timeout:90000});
  const rows = await page.$$eval("#testRows tr", rows =>
    rows.map(row=>Number(row.cells[1].textContent)));
  assert.equal(rows.length, 3, await page.$eval("#testInfo", el=>el.textContent));
  assert.ok(rows.every(fps=>fps>0));
  assert.equal(await page.$("#benchmarkFrame"), null);
  assert.deepEqual(await list(), slots);
  await page.click("#testReturn");
  await page.click("#settings .dismiss");
  console.log("PASS settings, isolated benchmark, cancel, three measured phases", rows);
}

async function checkWindowType(page, selector) {
  // Verify the packaged font files using the desktop scheme, including the
  // non-default locales. Mixed text must not replace the original pixel digits.
  const popupFonts = await page.$eval(selector, async el => {
    const family = getComputedStyle(el).fontFamily;
    const requests = [
      ['AMA Han SD', '支援', 400], ['AMA Han SD', '攻击', 600], ['AMA Han SD', '编队', 700],
      ['AMA Kana SD', 'センター', 400], ['AMA Kana SD', '航空機', 700],
      ['AMA Latin SD', 'Support', 400], ['AMA Latin SD', 'Actions', 600],
    ];
    const loaded = await Promise.all(requests.map(async ([name,text,weight]) => {
      const faces = await document.fonts.load(weight+' 16px "'+name+'"',text);
      return faces.length > 0 && faces.every(face=>face.status==='loaded');
    }));
    const digits = await document.fonts.load('400 16px '+family,'0123456789');
    return {family, loaded:loaded.every(Boolean),
      digits:digits.map(face=>face.family.replace(/"/g,''))};
  });
  assert.match(popupFonts.family,/AMA Latin SD/);
  assert.ok(popupFonts.loaded);
  assert.deepEqual(popupFonts.digits,['AMA Signal']);
}
let browser, page, id;
try {
  ({ browser, page } = await start());
  // Home shares the editor instance with the catalog. Exercise both launchers
  // under the real app protocol before testing the direct editor menu URL.
  assert.ok(await page.evaluate(()=>typeof window.amaDesktop?.quit==='function'));
  assert.ok(await page.$eval('#story',b=>b.disabled));
  await checkDesktopSettings(page);
  await page.click('#openQuit');
  await page.waitForSelector('#quit[open]');
  await page.click('#quit .dismiss');
  await page.click('#enterEdit');
  await page.waitForSelector('#editMenu:not([hidden]):not(.signal-in)');
  await page.click('#manual');
  await page.waitForSelector('.sim-rulebook[open] .sim-rule-diagram');
  await page.click('.sim-rulebook-header button');
  await page.click('button[data-view="catalog"]');
  const editor=await (await page.$('#map-frame')).contentFrame();
  await editor.waitForSelector('.catalog-dialog[open] .catalog-model canvas',{visible:true});
  await checkWindowType(editor, '.catalog-dialog[open] .catalog-header h2');
  await editor.click('.catalog-header button:last-child');
  await editor.click('.topbar small a');
  await page.click('button[data-view="tactical-map"]');
  await editor.waitForSelector('.wb-tools',{visible:true});
  await page.goto('ama://game/tactical-map/');
  await page.waitForSelector('#editor button');
  await page.waitForSelector('.wb-tools',{visible:true});
  await checkGlass(page, "#editor", "#map", "dragging", "#6db9efcf");
  await checkWindowType(page, '#editor .tool-tabs button');
  await page.click('.map-view-settings summary');
  await page.waitForSelector('.ml-panel',{visible:true});
  await page.select('[data-layer="level"]','1');
  await page.waitForFunction(()=>document.querySelector('.ml-level')?.textContent==='戦役');
  await page.select('[data-layer="level"]','auto');
  await page.click('.ml-panel header button:last-child');
  await page.click('.wb-tools button:nth-child(2)');
  await page.waitForSelector('.assembly-right',{visible:true});
  await page.click('.wb-tools button:first-child');
  // Exercise the actual geographic form, including Chromium number input normalization.
  await page.waitForSelector(".terrain-generator",{visible:false});
  await page.evaluate(()=>{
    const panel=document.querySelector(".terrain-generator");
    const mode=panel.querySelector("select");mode.value="geographic";mode.dispatchEvent(new Event("change"));
    panel.querySelector("textarea").value="+73-45";
    const press=text=>[...panel.querySelectorAll("button")].find(b=>b.textContent.includes(text)).click();
    press("地名・座標を検索");
  });
  await page.waitForFunction(()=>!document.querySelector(".terrain-generator select").disabled);
  await page.evaluate(()=>{
    const buttons=[...document.querySelectorAll(".terrain-generator button")];
    buttons.find(b=>b.textContent.includes("最大範囲")).click();
    buttons.find(b=>b.textContent.includes("地形プレビューを生成")).click();
  });
  await page.waitForFunction(()=>{
    const text=document.querySelector(".terrain-generation-preview p")?.textContent??"";
    return text.includes("14401×14401格")&&text.includes("南緯 73.0000°")&&text.includes("西経 45.0000°");
  },{timeout:60000});
  const scenario = source();
  const damaged = ship("damaged", "ally", 20);
  damaged.currentHp = 0;
  scenario.instances.push(damaged);
  id = await page.evaluate(async (scene) => {
    const { createSimulation, openSimulation } =
      await import("./simulation-store.js?v=visual-support-bridge-1");
    const id = await createSimulation(scene, () => ({ valid: true }));
    const sim = await openSimulation(id);
    await sim.beginMovement();
    await sim.planMovement({ kind: "unit", id: "a" }, 1, 0);
    await sim.resolveMovement();
    return id;
  }, scenario);
  await browser.close();
  ({ browser, page } = await start());
  assert.equal(await page.$eval("#qualityTier", el=>el.value), "standard");
  assert.equal(await page.evaluate(()=>localStorage.getItem("ama.quality")), "standard");
  await page.click('#enterEdit');
  await page.waitForSelector('#editMenu:not([hidden]):not(.signal-in)');
  await page.click('#resume');
  await page.waitForSelector('.simulation-save-dialog[open] .simulation-save-list a',{visible:true});
  const href=await page.$eval('.simulation-save-list a',a=>a.href);
  assert.equal(new URL(href).searchParams.get('id'),id);
  await Promise.all([page.waitForNavigation(),page.click('.simulation-save-list a')]);
  await page.waitForFunction(() =>
    document
      .querySelector("#title")
      ?.textContent.includes("Performance regression"),
  );
  const skip = await page.$('#arrival[open] #skipArrival');
  if (skip) await page.keyboard.press('Escape');
  await page.waitForFunction(()=>!document.querySelector('#arrival'));
  // Both overlays use the original film controls, even when the rest of
  // the window is running with the command deck's solid button treatment.
  const skipStyles=await page.evaluate(()=>['arrival','orbitTransit'].map(id=>{
    const film=document.createElement('dialog'),button=document.createElement('button');
    film.id=id;
    if(id==='arrival')button.id='skipArrival';
    film.append(button);
    document.body.append(film);
    try{
      const style=getComputedStyle(button);
      return [style.backgroundColor,style.borderTopWidth];
    }finally{film.remove()}
  }));
  for(const [background,border] of skipStyles){
    assert.match(background,/^rgba\(.*?, 0\.[0-5]\d*\)$/);
    assert.equal(border,'0px');
  }
  const state = await page.evaluate(async (id) => {
    const { openSimulation } =
      await import("./simulation-store.js?v=visual-support-bridge-1");
    const sim = await openSimulation(id),
      scene = sim.getSceneSnapshot();
    return [
      scene.turn.phaseId,
      scene.instances.find((u) => u.instanceId === "a").x,
    ];
  }, id);
  assert.deepEqual(state, ["order-5", 1]);
  // The chart now draws compact badges on a screen-space overlay, separate
  // from the projected hull. Only this fixture's damaged ship should smoke.
  await page.waitForFunction(()=>document.querySelector('.unit[data-instance-id="damaged"]')?.chartUnit?.shipState?.status==='heavy');
  await page.waitForSelector('.ml-harm[data-effect="smoke"] path');
  assert.equal(await page.$$eval('.ml-harm[data-effect="smoke"]', nodes=>nodes.length),1);
  console.log('PASS restored damage state and map smoke badge');
  await page.waitForSelector(".cd-footer .cd-next", {visible:true});
  assert.match(await page.$eval(".cd-next", node => node.textContent), /次序5/);
  await page.$eval('.unit[data-instance-id="a"]',node=>node.dispatchEvent(new MouseEvent('dblclick',{bubbles:true})));
  await page.waitForSelector('.uc-card .uc-pos',{visible:true});
  await checkGlass(page, ".uc-card.uc-current", "#cameraPlane", "in-flight");
  assert.match(await page.$eval('.uc-pos',n=>n.textContent),/X 1.*Y 0.*Z 0/);
  await page.waitForSelector(".uc-foot button",{visible:true});
  assert.ok(await page.$$eval(".uc-track i", bars=>bars.length>0));
  await page.click('.uc-card nav button:nth-child(3)');
  await page.waitForSelector('.uc-parts button',{visible:true});
  await page.click('.uc-handle button:last-child');
  console.log('PASS unit card, coordinates, condition and parts');
  await page.click("#openFormationBoard");
  await page.waitForSelector('.formation-board[open] .fb-tile.heavy[data-unit-id="damaged"]');
  await page.click('.fb-tile[data-unit-id="damaged"] input');
  await page.waitForSelector('.unit.roster-selected[data-instance-id="damaged"]');
  await page.click('.fb-tile[data-unit-id="damaged"] .fb-face');
  assert.match(await page.$eval('.fb-detail', node => node.textContent), /damaged.*大破/);
  await checkWindowType(page, '.formation-board[open] .fb-detail');
  await page.click('.formation-board header button');
  console.log("PASS formation board, selection and heavy damage status");
  // Exercise Chromium's filter and native event targeting, not just the
  // transformation functions. Use a temporary, asymmetric off-axis marker.
  await page.waitForFunction(()=>document.querySelector('#chartField')?.style.filter);
  const probe=await page.evaluate(async()=>{
    const {chartInput,chartOutput}=await import('./chart-surface.js?v=5930r46');
    const svg=document.querySelector('#map'),field=document.querySelector('#chartField');
    const r=field.getBoundingClientRect();
    const x=Math.round(r.left+.762*r.width),y=Math.round(r.top+.276*r.height);
    const curve=document.querySelector('#glassCurve'),original=curve.value;
    const set=value=>{curve.value=value;curve.dispatchEvent(new Event('input',{bubbles:true}))};
    set(0);
    const neutral=chartInput(svg,{clientX:x,clientY:y});
    if(neutral.x!==x||neutral.y!==y||field.style.filter)throw Error('Flat chart must use native coordinates');
    set(original);
    const flat=chartInput(svg,{clientX:x,clientY:y}),anchor=chartOutput(svg,flat.x,flat.y);
    const matrix=svg.getScreenCTM(),p=DOMPoint.fromPoint(flat).matrixTransform(matrix.inverse());
    const mark=document.createElementNS(svg.namespaceURI,'circle');
    mark.id='chart-test-point';
    for(const [name,value] of Object.entries({cx:p.x,cy:p.y,r:6/matrix.a,role:'button'}))mark.setAttribute(name,value);
    mark.style.cssText='fill:#ff00ff!important;stroke:none;pointer-events:all';
    mark.onpointerdown=e=>{mark.dataset.down='yes';e.stopPropagation()};
    mark.onclick=e=>{mark.dataset.clicked='yes';e.stopPropagation()};
    svg.append(mark);
    await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())));
    return {x,y,flat,anchor,version:original};
  });
  const png=await page.screenshot({type:'png',encoding:'base64'});
  const pixels=await page.evaluate(async ({png,probe})=>{
    const img=new Image();img.src='data:image/png;base64,'+png;
    await img.decode();
    const c=document.createElement('canvas');c.width=innerWidth;c.height=innerHeight;
    const ctx=c.getContext('2d');
    ctx.drawImage(img,0,0,c.width,c.height);
    const data=ctx.getImageData(0,0,c.width,c.height).data;
    let n=0,x=0,y=0;
    for(let j=0;j<c.height;j++)for(let i=0;i<c.width;i++){
      const k=(j*c.width+i)*4;
      if(data[k]>155&&data[k+1]<95&&data[k+2]>155&&Math.hypot(i-probe.x,j-probe.y)<120){
        x+=i+.5;y+=j+.5;n++;
      }
    }
    return {n,x:x/(n||1),y:y/(n||1)};
  },{png,probe});
  await page.mouse.click(probe.x,probe.y);
  const picked=await page.$eval('#chart-test-point',el=>{
    const result=[el.dataset.down,el.dataset.clicked];el.remove();return result;
  });
  console.log('Chart sample',JSON.stringify({probe,pixels,picked}));
  assert.ok(Math.hypot(probe.x-probe.flat.x,probe.y-probe.flat.y)>10);
  assert.ok(Math.hypot(probe.x-probe.anchor.x,probe.y-probe.anchor.y)<.01);
  assert.ok(pixels.n>12&&Math.hypot(probe.x-pixels.x,probe.y-pixels.y)<4,'Visible chart must agree with the pointer projection');
  assert.deepEqual(picked,['yes','yes']);
  console.log('PASS curved map pixels, external anchor and native picking');
  const cameraBefore = await page.$eval("#map", svg => {
    const bounds = svg.getBoundingClientRect(), plane = svg.parentElement;
    const viewport = document.querySelector("#viewport");
    const geometry = document.querySelector("#terrainLayer").firstElementChild;
    const anchor = new DOMPoint(Math.round(bounds.x+bounds.width/2),Math.round(bounds.y+bounds.height/2));
    const world = anchor.matrixTransform(viewport.getScreenCTM().inverse());
    const before = viewport.getAttribute("transform");
    for (let i = 0; i < 8; i++) svg.dispatchEvent(new WheelEvent("wheel", {
      clientX: anchor.x, clientY: anchor.y, deltaY: -80, cancelable: true
    }));
    // The transform is applied on the next animation frame. Only the
    // in-flight marker is synchronous while wheel events are coalesced.
    if (!plane.classList.contains("in-flight"))
      throw Error("Camera preview did not start");
    if (geometry !== document.querySelector("#terrainLayer").firstElementChild ||
        before !== viewport.getAttribute("transform"))
      throw Error("Camera input rebuilt detailed chart geometry");
    return {before,x:world.x,y:world.y,sx:anchor.x,sy:anchor.y};
  });
  await page.waitForFunction(({before,x,y,sx,sy}) => {
    const plane=document.querySelector("#cameraPlane"), viewport=document.querySelector("#viewport");
    const p=new DOMPoint(x,y).matrixTransform(viewport.getScreenCTM());
    return !plane.classList.contains("in-flight") && !plane.style.transform &&
      viewport.getAttribute("transform") !== before && Math.hypot(p.x-sx,p.y-sy)<.1;
  }, {}, cameraBefore);
  console.log("PASS anchored chart zoom");
  await page.click("#fit");
  const urlBefore=page.url();
  await enterGaze(page);
  await page.waitForFunction(()=>document.querySelector('#tacticalSurface canvas[data-backend]')?.dataset.smoke==='1');
  assert.equal(page.url(),urlBefore);
  assert.equal(await page.$('#terrainFrame'),null);
  await checkCamera(page);
  await leaveGaze(page);
  console.log('PASS 3D damage smoke and viewport control');
  await page.evaluate(()=>{document.querySelector('#axesToggle').click();document.querySelector('#gridToggle').click()});
  await page.waitForFunction(()=>document.querySelector('#gridReadout').textContent.includes('km'));
  assert.equal(page.url(),urlBefore);
  await page.$eval('#attackExecuteBatch',button=>button.click());
  const confirmAttack='#field-ask[open] button[value="ok"]';
  await page.waitForSelector(confirmAttack,{visible:true});
  await page.click(confirmAttack);
  // Empty orders acknowledge on the chart and never open a replay window.
  await page.waitForFunction(()=>!document.body.classList.contains('engagement-busy') &&
    document.querySelector('#phaseCommandFeedback')?.dataset.received==='true' &&
    document.querySelector('.cd-next')?.textContent.includes('4'));
  assert.equal(await page.$('.battle-replay[open]'),null);
  assert.ok(await page.$('.engagement-nav[hidden]'));
  assert.equal(await page.$eval('.engagement-none:not(.has-combat)',el=>el.textContent),'NONE');
  console.log('PASS empty order acknowledgement and transition from 5 to 4');
  await checkLoad(page);
  await checkReplay(page);
  assert.deepEqual(rendererErrors,[]);
  console.log(
    "PASS desktop menu, catalog, guide, editor, simulation movement, exit, cold restart, persisted position/phase and 3D view",
  );
} finally {
  if (browser?.connected) await browser.close();
}
