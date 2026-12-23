// Run with the same HTTP server, CHROME_PATH, CHROME_ARGS and AMA_URL as verify-entries.mjs.
import assert from "node:assert/strict";
import { setTimeout as sleep } from "node:timers/promises";
import puppeteer from "puppeteer-core";
import { source } from "../../tests/fixtures.mjs";

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH,
  args: JSON.parse(process.env.CHROME_ARGS ?? "[]"),
});

try {
  const page = await browser.newPage();
  await page.setViewport({width: 1440, height: 860});
  await page.setCacheEnabled(false);
  await page.emulateMediaFeatures([{name: "prefers-reduced-motion", value: "no-preference"}]);
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("dialog", d => d.accept());
  // Start observing before each document, including iframe navigations. This
  // catches even a brief second polar intro that a late selector would miss.
  await page.evaluateOnNewDocument(() => {
    const trace = window.entryTrace = {polar: 0, orbit: 0, phases: []};
    const sample = node => {
      if (node.id === "orbitTransit" && node.dataset.phase &&
          trace.phases.at(-1) !== node.dataset.phase) trace.phases.push(node.dataset.phase);
    };
    new MutationObserver(records => {
      for (const record of records) {
        if (record.type === "attributes") sample(record.target);
        for (const node of record.addedNodes) {
          if (node.id === "arrival") trace.polar++;
          if (node.id === "orbitTransit") trace.orbit++;
          sample(node);
        }
      }
    }).observe(document, {subtree: true, childList: true, attributeFilter: ["data-phase"]});
  });

  await page.goto(process.env.AMA_URL ?? "http://127.0.0.1:8908");
  await page.waitForSelector(".polar.visible");
  await page.click("#enterEdit");
  await page.waitForSelector("#editMenu:not([hidden]):not(.signal-in)");
  assert.equal(await page.$("#arrival"), null);
  await page.click('button[data-view="tactical-map"]');
  await page.waitForSelector("#arrival[open]");
  await page.keyboard.press("Escape");
  await page.waitForSelector("#arrival", {hidden: true});
  const editor = await (await page.waitForSelector("#map-frame:not([hidden])")).contentFrame();
  // Verify a local font actually loaded. A family string alone still passes
  // when a packaging error silently falls back to the system's font.
  await editor.waitForSelector(".wb-tools button:nth-child(2)");
  await editor.click(".wb-tools button:nth-child(2)");
  const title = ".assembly-right .assembly-scroll > .assembly-row button:nth-child(2)";
  await editor.waitForSelector(title, {visible:true});
  const coverage = await editor.evaluate(async selector => {
    const titles=[".assembly-left h2",".assembly-right h2",".assembly-left>strong",selector];
    const labels=[".assembly-counter",".assembly-right header button",".assembly-left select"];
    const type=s=>getComputedStyle(document.querySelector(s)).fontFamily;
    const fonts=await document.fonts.load('700 20px "AMA Suisen"', '編隊一覧 図鑑算子 大和級（1941）');
    return [fonts.length>0 && fonts.every(face=>face.status==="loaded"),
      titles.every(s=>type(s).includes("AMA Suisen")),
      labels.every(s=>!type(s).includes("AMA Suisen"))];
  }, title);
  assert.deepEqual(coverage,[true,true,true]);
  await editor.click(".assembly-left header button:last-child");
  await editor.click(".assembly-right header button:last-child");
  const input = await editor.waitForSelector('input[aria-label="作戦データのファイル"]');
  // Real import and launch. An empty editor cannot start a simulation.
  const scene = {...source(), terrainId: "demo-islands-v1"};
  scene.name = "白令海峡・夜間演習";
  Object.assign(scene.environment, {day: 3, time: "19:45"});
  for (const unit of scene.instances) unit.faction = "";
  await input.evaluate((element, json) => {
    const payload = new DataTransfer();
    payload.items.add(new File([json], "test.json", {type: "application/json"}));
    element.files = payload.files;
    element.dispatchEvent(new Event("change", {bubbles: true}));
  }, JSON.stringify(scene));
  await editor.waitForSelector('[data-select-instance-id="a"]');
  await editor.click("#tool-tab-custom-simulation");

  // Delay just the first simulation module, not the navigation, globe renderer,
  // or the reload. Its response is released only after at least 4.5 seconds.
  const isMain = req => new URL(req.url()).pathname.endsWith("/simulation-main.js");
  await page.setRequestInterception(true);
  let blocked;
  page.on("request", req => {
    if (!blocked && isMain(req)) blocked = req;
    else void req.continue();
  });
  const requested = page.waitForRequest(isMain);
  await editor.evaluate(() => {
    const launch = [...document.querySelectorAll("#editor button")]
      .find(b => b.textContent === "現在の配置で推演を開始");
    if (!launch) throw Error("Missing simulation launch button");
    launch.closest("details").open = true;
    launch.click();
  });
  await requested;
  await Promise.all([
    sleep(4500),
    page.waitForSelector('#orbitTransit[data-phase="hold"]', {visible: true}),
  ]);
  assert.equal(await page.$eval("#orbitTransit", node => node.dataset.phase), "hold");
  assert.equal(await page.evaluate(() => entryTrace.phases.includes("approach")), false);
  // Both labels must be readable before simulation loads, even on a slow device.
  const captions = await page.$$eval("#orbitTransit [role=img]", nodes => nodes.map(node =>
    [node.getAttribute("aria-label"), getComputedStyle(node).opacity, node.querySelectorAll("canvas").length]));
  assert.deepEqual(captions, [["DAY 03 19:45", "1", 2], [scene.name, "1", 1]]);
  assert.equal(await page.$eval(".orb-signal", node => Number(getComputedStyle(node).opacity) > 0), true);
  await blocked.continue();
  await page.waitForFunction(() => entryTrace.phases.includes("approach"));
  await page.waitForFunction(() => !document.getElementById("orbitTransit"));
  const simulation = page.frames().find(f => new URL(f.url()).pathname.endsWith("/simulation.html"));
  assert.ok(simulation, "The editor must arrive at the simulation");
  const id = new URL(simulation.url()).searchParams.get("id");
  assert.ok(id);
  async function verifyBattle() {
    await simulation.waitForSelector(".cd-rail", {visible: true});
    await simulation.evaluate(() => new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(ok))));
    const url = new URL(simulation.url());
    assert.equal(url.searchParams.get("id"), id);
    assert.equal(url.hash, "");
    assert.deepEqual(await simulation.evaluate(() => entryTrace), {polar: 0, orbit: 0, phases: []});
    const trace = await page.evaluate(() => entryTrace);
    assert.equal(trace.polar, 1);
    assert.equal(trace.orbit, 1);
    assert.deepEqual(trace.phases.filter(p => p === "hold" || p === "approach"), ["hold", "approach"]);
  }
  await verifyBattle();
  // Exercise the same command after changing curvature and crossing the
  // threshold. CSS transforms must not offset the live click target.
  const units = ".cd-rail button:nth-child(4)";
  const sidebar = ".tool-sidebar";
  await simulation.waitForSelector(units + "[data-rim-key]");
  await simulation.click(units);
  await simulation.waitForSelector(sidebar + '[data-lens-panel="left"]');
  const resize = width => simulation.$eval(sidebar, (panel, value) => {
    panel.style.width = value;
  }, width);
  const waitForLens = on => simulation.waitForFunction(active => {
    const panel = document.querySelector(".tool-sidebar");
    const area = panel.offsetWidth * panel.offsetHeight;
    return area > 0 && panel.hasAttribute("data-lens-panel") === active &&
      (getComputedStyle(panel).transform !== "none") === active;
  }, {}, on);
  await resize("80vw");
  await waitForLens(false);
  await resize("");
  await waitForLens(true);
  for (const strength of [0, 100]) {
    await simulation.$eval("#glassCurve", (slider, value) => {
      slider.value = value;
      slider.dispatchEvent(new Event("input", {bubbles: true}));
    }, strength);
    await waitForLens(strength > 0);
    assert.equal(await simulation.$eval(units, button => button.hasAttribute("data-rim-key")), strength > 0);
  }
  await simulation.click(".tool-sidebar .cd-close");
  await simulation.waitForSelector("body.cd-fold");
  await Promise.all([simulation.waitForNavigation(), simulation.evaluate(() => location.reload())]);
  await verifyBattle();
  assert.deepEqual(errors, []);
  console.log("PASS home to editor, Esc, 4.5 s delayed simulation, orbital captions, panel curvature, half-screen cutoff, reload without replay");
} finally {
  await browser.close();
}
