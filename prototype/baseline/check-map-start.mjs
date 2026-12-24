// Run against the HTTP server with AMA_URL, CHROME_PATH and CHROME_ARGS as
// in check-arrivals.mjs. Keep requests pending across real browser paints.
import assert from "node:assert/strict";
import {setTimeout as sleep} from "node:timers/promises";
import puppeteer from "puppeteer-core";
import {source} from "../../tests/fixtures.mjs";

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH,
  args: JSON.parse(process.env.CHROME_ARGS ?? "[]")
});
try {
  const page = await browser.newPage();
  const base = new URL("/tactical-map/", process.env.AMA_URL ?? "http://127.0.0.1:8908");
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.setCacheEnabled(false);
  await page.emulateMediaFeatures([{name:"prefers-reduced-motion", value:"reduce"}]);
  await page.evaluateOnNewDocument(() => {
    window.earlyFrames = [];
    function sample() {
      const header = document.querySelector("header");
      if (header && getComputedStyle(header).visibility === "visible") {
        if (!document.querySelector(".wb-tools, .cd-rail")) earlyFrames.push(performance.now());
        else return;
      }
      requestAnimationFrame(sample);
    }
    requestAnimationFrame(sample);
  });

  let pending;
  await page.setRequestInterception(true);
  page.on("request", request => {
    if (pending && new URL(request.url()).pathname.endsWith("/" + pending.file)) {
      pending.resolve(request);
      pending = null;
    } else void request.continue();
  });
  async function pause(url, file) {
    const held = new Promise(resolve => { pending = {file, resolve}; });
    const done = page.goto(new URL(url, base).href);
    const request = await held;
    return {request, done};
  }
  async function covered() {
    assert.deepEqual(await page.evaluate(() => [
      getComputedStyle(document.querySelector("header")).visibility,
      getComputedStyle(document.querySelector("#mapStart")).visibility,
      window.earlyFrames
    ]), ["hidden", "visible", []]);
  }
  async function ready(selector) {
    await page.waitForSelector(selector, {visible:true, timeout:10000});
    assert.deepEqual(await page.evaluate(() => [
      !!document.querySelector(".preparing-map, #mapStart"), window.earlyFrames
    ]), [false, []]);
  }

  const editor = await pause("./", "main.js");
  await page.waitForSelector("#mapStart", {visible:true});
  await sleep(400);
  await covered();
  await editor.request.continue();
  await editor.done;
  await ready(".wb-tools");

  const id = await page.evaluate(async scene => {
    const {createSimulation} = await import("./simulation-store.js");
    return createSimulation(scene, () => ({valid:true}));
  }, {...source(), campaignIntro:{enabled:true, title:"作戦紹介"}});
  const url = "simulation.html?id=" + encodeURIComponent(id);
  const simulation = await pause(url + "#arrival", "simulation-main.js");
  await page.waitForSelector("#mapStart", {visible:true});
  // Exercise the previous 10-second fail-open timeout on a slow load.
  await sleep(10200);
  await covered();
  await simulation.request.continue();
  await simulation.done;
  await page.waitForSelector(".campaign-intro", {visible:true});
  assert.equal(await page.$eval("header", h => getComputedStyle(h).visibility), "hidden");
  await page.click(".campaign-intro");
  await ready(".cd-rail");

  for (const [path, file] of [["./", "main.js"], ["./", "station-editor.css"], ["./", "arrival.css"], [url, "station-focus.css"]]) {
    const blocked = await pause(path, file);
    await blocked.request.abort();
    await blocked.done;
    await page.waitForSelector("#mapStart.failed", {visible:true, timeout:5000});
    await covered();
    assert.ok(await page.$eval("#mapStart a", a => {
      const {x,y,width,height}=a.getBoundingClientRect();
      return document.elementFromPoint(x+width/2,y+height/2)===a;
    }));
    await page.click("#mapStart a");
    await page.waitForSelector(".wb-tools, .campaign-intro", {visible:true});
  }
  const style = await pause("./", "station-editor.css");
  await sleep(350);
  assert.equal(await page.evaluate(() => document.documentElement.classList.contains("preparing-map")), true);
  await style.request.continue();
  await style.done;
  await ready(".wb-tools");

  await page.goto(new URL("simulation.html", base).href);
  await page.waitForSelector("#mapStart.failed", {visible:true});
  assert.match(await page.$eval("#mapStart", node => node.textContent), /自定義モード/);
  await covered();
  await page.click("#mapStart a:last-child");
  await page.waitForSelector("#enterEdit");
  assert.deepEqual(errors, []);
  console.log("PASS direct editor, slow simulation, campaign intro, missing module/style, retry and missing save");
} finally {
  await browser.close();
}
