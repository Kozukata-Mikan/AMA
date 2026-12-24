// Run against the static game with AMA_URL, CHROME_PATH and CHROME_ARGS.
import assert from "node:assert/strict";
import puppeteer from "puppeteer-core";

const home = (process.env.AMA_URL ?? "http://127.0.0.1:8927").replace(/\/$/, "") + "/";
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH,
  args: JSON.parse(process.env.CHROME_ARGS ?? "[]"),
});
const words = {
  en: {
    edit: "Edit Mode", title: "Operation Editor", slots: "Map library & save slots",
    empty: "This slot is empty.", save: "Save to slot", search: "Search tools…",
    tabs: ["Operation", "Terrain", "Units", "Formations", "Catalog", "Simulation"],
    phases: ["Start", "Move", "Order 5"],
  },
  zh: {
    edit: "编辑模式", title: "作战编辑器", slots: "地图库与存档槽",
    empty: "该存档槽为空。", save: "存入此槽", search: "搜索功能…",
    tabs: ["作战", "地形", "部队", "编队", "图鉴", "推演"],
    phases: ["开始", "移动", "次序5"],
  },
};
const keys = ["operation", "terrain", "units", "formations", "catalog", "simulation"];
const editorButton = '[data-view="tactical-map"]';
const slotPanel = 'details.editor-disclosure:has(option[value="slot-1"])';
const tab = key => "#tool-tab-custom-" + key;
const text = (scope, selector) => scope.$eval(selector, el => el.textContent.trim());
function checkText(value, lang, where) {
  const residual = lang === "en" ? /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u
    : /[\p{Script=Hiragana}\p{Script=Katakana}]/u;
  const lines = value.split("\n").filter(s => residual.test(s));
  assert.deepEqual([...new Set(lines)], [], lang + " untranslated text in " + where);
}
async function checkVisible(scope, lang, where) {
  const rendered = await scope.evaluate(() => {
    const values = [document.body.innerText];
    for (const node of document.querySelectorAll("[title],[placeholder],[aria-label]")) {
      if (!node.getClientRects().length || getComputedStyle(node).visibility === "hidden") continue;
      for (const attr of ["title", "placeholder", "aria-label"]) {
        if (node.hasAttribute(attr)) values.push(node.getAttribute(attr));
      }
    }
    return values.join("\n");
  });
  checkText(rendered, lang, where);
  return rendered;
}
async function editor(page, lang) {
  await page.click(editorButton);
  const shell = await page.waitForSelector("#map-frame", {visible: true});
  const frame = await shell.contentFrame();
  await frame.waitForSelector("[data-home-link]", {visible: true});
  await frame.waitForSelector(".wb-tools", {visible: true});
  await frame.waitForFunction(title => document.body.innerText.includes(title), {}, words[lang].title);
  assert.deepEqual(await Promise.all(keys.map(key => text(frame, tab(key)))), words[lang].tabs);
  // Labels can all be present in the DOM even if they stack into six rows.
  const layout = await frame.$$eval('.tool-tabs [role=tab]', tabs => ({
    count: tabs.length,
    rows: new Set(tabs.map(el => el.offsetTop)).size,
    clipped: tabs.filter(el => el.scrollWidth > el.clientWidth + 1).map(el => el.textContent)
  }));
  assert.equal(layout.count, 6);
  assert(layout.rows <= 2, 'tab rows: ' + layout.rows);
  assert.deepEqual(layout.clipped, []);
  return frame;
}
async function checkSlots(frame, lang) {
  await frame.click(tab("operation"));
  await frame.waitForSelector(slotPanel + " summary", {visible: true});
  if (!await frame.$(slotPanel + "[open]")) await frame.click(slotPanel + " summary");
  await frame.waitForFunction((selector, empty) => document.querySelector(selector).innerText.includes(empty),
    {}, slotPanel, words[lang].empty);
  const rendered = await checkVisible(frame, lang, "operation and save slots");
  for (const key of ["slots", "save", "search"]) assert(rendered.includes(words[lang][key]), key);
  await frame.select(slotPanel + " select", "slot-2");
  assert.equal(await frame.$eval(slotPanel + " select", el => el.value), "slot-2");
}
async function run(lang) {
  // Fresh saves avoid testing against a previous exercise or user-provided names.
  const context = await browser.createBrowserContext();
  try {
    const page = await context.newPage();
    const errors = [], prompts = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("dialog", async dialog => { prompts.push(dialog.message()); await dialog.accept(); });
    await page.setViewport({width: 1500, height: 900});
    await page.emulateMediaFeatures([{name: "prefers-reduced-motion", value: "reduce"}]);
    await page.goto(home + "?lang=" + lang);
    await page.waitForFunction(() => !!document.querySelector("#enterEdit").onclick);
    assert.equal(await text(page, "#enterEdit"), words[lang].edit);
    await page.click("#enterEdit");
    const frame = await editor(page, lang);
    await checkSlots(frame, lang);
    for (const key of keys.slice(1)) {
      await frame.click(tab(key));
      await frame.waitForSelector(tab(key) + '[aria-selected="true"]');
      await checkVisible(frame, lang, key);
    }
    // Revisiting the mounted editor should update labels, not rebuild the form.
    await frame.click(tab("terrain"));
    const field = ".terrain-generator textarea";
    const custom = "A 35 km mountain range — custom";
    await frame.$eval(field, (el, value) => {
      el.value = value;
      el.dispatchEvent(new Event("input", {bubbles: true}));
    }, custom);
    await frame.click("[data-home-link]");
    await page.click("#backHome");
    await page.click("#openSettings");
    const other = lang === "en" ? "zh" : "en";
    await page.select("#language", other);
    await page.click("#settings .dismiss");
    assert.equal(await text(page, "#enterEdit"), words[other].edit);
    await page.click("#enterEdit");
    const reopened = await editor(page, other);
    assert.equal(await reopened.$eval(field, el => el.value), custom);
    await checkVisible(reopened, other, "reopened editor");
    await checkSlots(reopened, other);

    await page.goto(home + "?lang=" + lang);
    await page.waitForFunction(() => !!document.querySelector("#enterEdit").onclick);
    await page.click("#enterEdit");
    await page.click("#resume");
    await page.waitForSelector(".strait-exercise", {visible: true});
    await page.click(".strait-exercise");
    await page.waitForSelector(".cd-round", {visible: true});
    assert.match(await text(page, ".cd-round"), /R\s*1/);
    const panels = ["progress", "movement", "attack", "units", "formations", "aviation", "support", "reference"];
    for (const [index, panel] of panels.entries()) {
      const control = ".cd-rail button:nth-child(" + (index + 1) + ")";
      const dialog = panel === "aviation" || panel === "support";
      await page.click(control);
      const opened = dialog ? "dialog.aviation-board[open]" : control + '[aria-pressed="true"]';
      await page.waitForSelector(opened, {visible: true, timeout: 4000});
      await checkVisible(page, lang, panel);
      await page.keyboard.press("Escape");
      await page.waitForSelector(opened, {hidden: true, timeout: 4000});
    }
    for (const [index, phase] of words[lang].phases.entries()) {
      if (index) await page.click(".cd-next");
      await page.waitForSelector('.cd-steps button:nth-child(' + (index+1) + ')[aria-current="step"]');
      assert.equal(await text(page, '.cd-steps [aria-current="step"]'), phase);
      await checkVisible(page, lang, "exercise " + phase);
    }
    checkText(prompts.join("\n"), lang, "confirmation prompts");
    assert.deepEqual(errors, []);
    console.log("PASS", lang, "editor tabs and slots, live language switch, eight command panels, exercise through Order 5");
  } finally { await context.close(); }
}
try {
  for (const lang of ["en", "zh"]) await run(lang);
} finally { await browser.close(); }
