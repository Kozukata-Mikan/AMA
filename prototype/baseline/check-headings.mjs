// Serve the repository root on AMA_URL. Run with the same Chromium as check-arrivals.
import assert from 'node:assert/strict';
import puppeteer from 'puppeteer-core';
import {source} from '../../tests/fixtures.mjs';

const browser=await puppeteer.launch({
  executablePath:process.env.CHROME_PATH, headless:true, args:JSON.parse(process.env.AMA_TEST_ARGS??'[]')
});
try {
  const page=await browser.newPage(), errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('dialog',d=>d.accept());
  await page.setViewport({width:1440,height:860});
  const url=(process.env.AMA_URL??'http://127.0.0.1:8908')+'/tactical-map/';
  const cdp=await page.createCDPSession();
  await cdp.send('DOM.enable');
  await cdp.send('CSS.enable');
  // Check what Chromium actually used. A CSS family name alone misses fallback
  // glyphs and a missing OpenType feature in a stale font.
  async function check(selector, mode='title') {
    await page.waitForSelector(selector,{visible:true});
    await page.evaluate(async()=>{await document.fonts.ready});
    const {root}=await cdp.send('DOM.getDocument');
    const {nodeId}=await cdp.send('DOM.querySelector',{nodeId:root.nodeId,selector});
    const {fonts}=await cdp.send('CSS.getPlatformFontsForNode',{nodeId});
    const text=await page.$eval(selector,el=>el.textContent.trim());
    assert.ok(fonts.length && text,selector);
    if(mode==='plain') {
      assert.ok(!fonts.some(f=>f.familyName==='AMA Suisen'),selector);
      return;
    }
    assert.deepEqual(fonts.map(x=>x.familyName),['AMA Suisen'],selector+' '+text);
    assert.equal(await page.$eval(selector,el=>getComputedStyle(el).letterSpacing),'normal',selector);
    if(mode==='joined') assert.equal(fonts[0].glyphCount,1,text);
    if(mode==='name') assert.equal(fonts[0].glyphCount,Array.from(text).length,text);
  }

  await page.goto(url);
  await page.waitForSelector('.wb-tools');
  await page.click('.wb-tools button:nth-child(2)');
  for(const side of ['left','right'])await check('.assembly-'+side+' header h2','joined');
  await check('.assembly-left > strong');
  await check('.assembly-left header button','plain');
  await page.evaluate(()=>document.querySelector('.catalog-launch').click());
  await check('#catalog-title');
  await check('.catalog-header button','plain');
  await page.keyboard.press('Escape');

  const id=await page.evaluate(async scene=>{
    const {createSimulation}=await import('./simulation-store.js');
    return createSimulation(scene,()=>({valid:true}));
  },{...source(),name:'編隊一覧'});
  await page.goto(url+'simulation.html?id='+encodeURIComponent(id));
  await page.waitForSelector('.cd-rail button');
  await page.evaluate(()=>[...document.querySelectorAll('.cd-rail button')].find(b=>b.textContent==='攻撃').click());
  await check('.tool-sidebar .station-title','joined');
  await page.click('.cd-more > summary');
  await page.click('#endSimulation');
  await check('.cr-heading','joined');
  await check('.cr-signature span','joined');
  // A user operation named like a fixed heading must never activate its ligature.
  await check('#crName','name');
  await check('.cr-cell > span:first-child');
  await check('.cr-pair b','plain');
  await check('.cr-sides button','plain');
  await page.click('.cr-report');
  await check('#battleReportTitle','joined');
  assert.deepEqual(errors,[]);
  console.log('PASS editor, catalog, focus, result, report and user-name typography');
} finally {
  await browser.close();
}
