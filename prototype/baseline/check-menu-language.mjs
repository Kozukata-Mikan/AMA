// Run against the static game with AMA_URL, CHROME_PATH and CHROME_ARGS.
import assert from "node:assert/strict";
import puppeteer from "puppeteer-core";

const home = (process.env.AMA_URL ?? "http://127.0.0.1:8908").replace(/\/$/, "") + "/";
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH,
  args: JSON.parse(process.env.CHROME_ARGS ?? "[]"),
});
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.emulateMediaFeatures([{name:"prefers-reduced-motion",value:"reduce"}]);
  const text = selector => page.$eval(selector, el => el.textContent.trim());
  const open = async suffix => {
    await page.goto(home + suffix);
    await page.waitForFunction(() => !!document.querySelector("#openSettings").onclick);
  };
  const language = async key => {
    await page.click("#openSettings");
    await page.select("#language", key);
    await page.click("#settings .dismiss");
  };
  const records = ".simulation-save-dialog[open]";
  await open("");
  assert.equal(await text("#openSettings"), "設定");
  for (const [key,label,heading] of [["zh","设置","打开记录"],["en","Settings","Open Records"],["ja","設定","推演セーブ・再開"]]) {
    await language(key);
    assert.equal(await text("#openSettings"), label);
    await page.click("#enterEdit");
    await page.click("#resume");
    await page.waitForSelector(records+" .simulation-save-list p");
    assert.equal(await text(records+" h2"), heading);
    assert.equal(await page.$$eval(".simulation-save-dialog", nodes => nodes.length), 1);
    await page.keyboard.press("Escape");
    await page.click("#backHome");
  }
  await language("en");
  await open("");
  assert.equal(await text("#enterEdit"),"Edit Mode");
  assert.equal(await page.$eval("#story", el => el.disabled),true);
  await page.click("#openCredits");
  assert.match(await text("#sources"), /Natural Earth/);
  assert.match(await text("#sources"), /Open-Meteo/);
  await page.click("#credits .dismiss");
  await page.click("#openQuit");
  assert.equal(await text("#quitTitle"),"Exit AMA?");
  await page.click("#quit .dismiss");
  await page.click("#enterEdit");
  await page.click("#continue");
  await page.waitForSelector("#menuIssue:not(:empty)");
  assert.match(await text("#menuIssue"), /Open Records/);
  for (const [width,height] of [[1440,860],[960,540],[375,812],[320,580]]) {
    await page.setViewport({width,height});
    const clipped = await page.evaluate(() => {
      const controls = document.querySelectorAll("#editMenu button,footer a,footer button,footer .edition,#menuIssue");
      const boxes = [...controls].map(el=>el.getBoundingClientRect());
      return boxes.some((a,i)=>a.left < -1 || a.right > innerWidth+1 || a.top < -1 ||
        a.bottom > document.documentElement.scrollHeight+1 ||
        boxes.some((b,j)=> i!==j && b.left<a.right && b.right>a.left && b.top<a.bottom && b.bottom>a.top));
    });
    assert.equal(clipped,false,"clipped menu at "+width);
    await page.click("#resume");
    await page.waitForSelector(records+" .simulation-save-list p");
    assert(await page.$eval(records,el=>el.scrollWidth<=el.clientWidth+1),"wide dialog at "+width);
    await page.keyboard.press("Escape");
  }
  await page.setViewport({width:1366,height:768});
  await page.click("#resume");
  await page.waitForSelector(records+" .simulation-save-list p");
  const importFile = async data => page.$eval(".simulation-save-dialog input", (input,body) => {
    const drop=new DataTransfer();
    drop.items.add(new File([body],"test.json",{type:"application/json"}));
    input.files=drop.files;
    input.dispatchEvent(new Event("change"));
  },data);
  for(const [body,match] of [["{",/Cannot read/],['{"exportType":"observation"}',/Observation/],["{}",/full AMA/]]){
    await importFile(body);
    await page.waitForSelector(records+" input:enabled");
    assert.match(await text(records+" [role=status]"),match);
  }
  // Cancel an in-flight file read, then reopen the picker before it resolves.
  await page.evaluate(()=>{File.prototype.text=()=>new Promise(resolve=>{window.finishRead=resolve})});
  await importFile("{");
  await page.keyboard.press("Escape");
  await page.click("#resume");
  await page.evaluate(()=>window.finishRead("{"));
  await page.waitForSelector(records+" input:enabled");
  assert.equal(await text(records+" [role=status]"),"");
  await open("?lang=zh");
  assert.equal(await text("#enterEdit"),"编辑模式");
  await open("");
  assert.equal(await text("#enterEdit"),"Edit Mode");
  await open("?lang=en");
  await language("ja");
  await page.reload();
  assert.equal(await text("#enterEdit"),"編集モード");
  await open("?lang=en");
  await page.click("#enterEdit");
  await page.click("#resume");
  await page.waitForSelector(records+" .strait-exercise");
  await page.click(records+" .strait-exercise");
  await page.waitForSelector(".cd-round");
  assert.match(await text(".cd-round"),/R\s*1/);
  const first = new URL(page.url()).searchParams.get("id");
  assert(first);
  await open("");
  await page.click("#enterEdit");
  await page.click("#resume");
  await page.waitForSelector(records+" .simulation-save-list a");
  assert.match(await text(records+" .simulation-save-list strong"),/汐見海峡/);
  await page.click(records+" .strait-exercise");
  await page.waitForSelector(".cd-round");
  assert.notEqual(new URL(page.url()).searchParams.get("id"),first);
  assert.deepEqual(errors,[]);
  console.log("PASS title languages, persistence, links, dialogs, widths, invalid files interrupted import and independent exercise saves");
} finally {await browser.close()}
