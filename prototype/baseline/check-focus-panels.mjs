// Run like check-map-start.mjs. Assert rendering work and input boundaries,
// not timing thresholds that depend on the GPU of the test machine.
import assert from 'node:assert/strict';
import puppeteer from 'puppeteer-core';
import {source,ship} from '../../tests/fixtures.mjs';

const browser=await puppeteer.launch({
  executablePath:process.env.CHROME_PATH,
  args:JSON.parse(process.env.CHROME_ARGS??'[]')
});
try{
  const page=await browser.newPage();
  await page.setViewport({width:1550,height:800});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  const base=new URL('/tactical-map/',process.env.AMA_URL??'http://127.0.0.1:8908');
  await page.goto(base.href);
  await page.waitForSelector('.wb-tools',{visible:true});
  const scene=source();
  scene.instances=Array.from({length:128},(_,i)=>({...ship('DD-'+i,'ally',i%16*6-50),y:6*Math.floor(i/16)}));
  scene.instances.push(ship('EN-1','enemy',105));
  const id=await page.evaluate(async scene=>{
    const {createSimulation}=await import('./simulation-store.js');
    return createSimulation(scene,()=>({valid:true}));
  },scene);
  await page.goto(new URL('simulation.html?id='+encodeURIComponent(id),base).href);
  await page.waitForSelector('.cd-rail',{visible:true});
  const frames=()=>page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
  const rail=n=>'.cd-rail button:nth-child('+n+')';
  const click=async selector=>{await page.click(selector);await frames()};
  const active=()=>page.evaluate(()=>document.activeElement.closest('.cd-rail button')?.textContent);
  const focusInBoard=()=>page.evaluate(()=>!!document.activeElement.closest('dialog.aviation-board[open]'));
  await frames();
  await page.evaluate(()=>{
    window.redraws=0;
    document.querySelector('#map').addEventListener('chartunitsupdated',()=>window.redraws++);
  });
  await click(rail(5));
  assert.equal(await page.$$eval('#members input',a=>a.length),128);
  await page.evaluate(()=>{
    const boxes=document.querySelectorAll('#members input');
    boxes[0].click();boxes[127].scrollIntoView({block:'center'});boxes[127].click();
  });
  await frames();
  await click(rail(4));
  assert.equal(await page.$eval('aside',el=>el.scrollTop),0);
  assert.equal(await page.$eval('aside',el=>el.dataset.lensPanel),'left');
  await page.type('.tool-search input','攻撃');
  await click(rail(5));
  assert.equal(await page.$eval('.tool-search input',el=>el.value),'');
  assert.deepEqual(await page.$$eval('#members input:checked',a=>a.map(i=>i.value)),['DD-0','DD-127']);
  const panel='dialog.support-board';
  await click(rail(7));
  await page.waitForSelector(panel+'[open]',{visible:true});
  assert.ok(await focusInBoard());
  assert.equal(await page.evaluate(()=>document.elementFromPoint(3,3).className),'control-room-shield');
  await page.keyboard.down('Shift');await page.keyboard.press('Tab');await page.keyboard.up('Shift');
  assert.ok(await focusInBoard());
  await page.keyboard.press('Tab');
  assert.ok(await focusInBoard());
  await page.evaluate(()=>document.querySelector('.cd-next').focus());
  assert.ok(await focusInBoard());
  const ring=()=>page.$eval('[data-support-highlight]',n=>n.getAttribute('points'));
  // The colour layer is reusable, but the backdrop must still use live
  // glass, honour the low preset and never include a rendered map.
  const surface=()=>page.$eval(panel,el=>{
    const style=getComputedStyle(el);
    return [style.backgroundImage.includes('data:image/png'),style.backdropFilter];
  });
  assert.deepEqual(await surface(),[true,'blur(4px)']);
  const prior=await page.evaluate(()=>{
    const root=document.documentElement;
    const before=root.dataset.stationQuality;
    root.dataset.stationQuality='low';
    return before;
  });
  assert.deepEqual(await surface(),[false,'none']);
  await page.evaluate(value=>{document.documentElement.dataset.stationQuality=value},prior);
  assert.deepEqual(await surface(),[true,'blur(4px)']);
  const first=await ring();
  assert.ok(first);
  await click(panel+' .support-column:first-child .support-roster button:nth-child(2)');
  assert.notEqual(await ring(),first);
  const original=await page.$(panel+' .support-roster button');
  await page.$eval(panel+' .support-roster',el=>
    [...el.querySelectorAll('button')].find(b=>b.textContent.startsWith('さらに表示')).click());
  assert.ok(await original.evaluate(el=>el.isConnected));
  await page.$eval(panel+' .support-roster',el=>
    [...el.querySelectorAll('button')].find(b=>b.querySelector('strong')?.textContent==='DD-127').click());
  assert.equal(await page.$eval(panel+' .support-column:nth-child(2) h3',n=>n.textContent),'DD-127');
  await page.keyboard.press('Escape');
  await frames();
  assert.equal(await page.$('dialog[open]'),null);
  assert.equal(await active(),'支援');
  await click(rail(7));
  await page.type(panel+' input[type=search]','DD-125');
  assert.equal(await page.$eval(panel+' .support-column:nth-child(2) h3',n=>n.textContent),'DD-125');
  await click(panel+' .aviation-board-head button');
  await click(rail(7));
  assert.equal(await page.$eval(panel+' input[type=search]',n=>n.value),'DD-125');
  await page.keyboard.press('Escape');
  await frames();
  for(let i=0;i<2;i++){
    await click(rail(6));
    assert.ok(await focusInBoard());
    await page.keyboard.press('Escape');
    await frames();
    assert.equal(await active(),'航空');
  }
  assert.equal(await page.evaluate(()=>window.redraws),0);
  await page.select('.observation-control select','enemy');
  await page.waitForFunction(()=>document.querySelector('#members input')?.value==='EN-1');
  assert.equal(await ring(),null);
  await click(rail(7));
  assert.equal(await page.$eval(panel+' .support-column:nth-child(2) h3',n=>n.textContent),'ユニット未選択');
  assert.ok(!await page.$eval(panel,n=>n.innerText.includes('DD-125')));
  await page.keyboard.press('Escape');
  assert.deepEqual(errors,[]);
  console.log('PASS curved panes, long lists, search, keyboard focus, support ranges, no counter rebuild, observer change');
}finally{await browser.close()}
