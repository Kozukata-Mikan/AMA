// Serve the project root locally, then set CHROME_PATH and AMA_URL as for check-59.mjs.
import assert from 'node:assert/strict';
import puppeteer from 'puppeteer-core';
import {source, ship} from '../../tests/fixtures.mjs';
const browser=await puppeteer.launch({headless:true,executablePath:process.env.CHROME_PATH,args:JSON.parse(process.env.AMA_TEST_ARGS??'[]')});
try{
 const page=await browser.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.setViewport({width:1440,height:810});
 const home=(process.env.AMA_URL??'http://127.0.0.1:8908')+'/tactical-map/';
 await page.goto(home);
 const scenario=source();
 scenario.instances[0].currentHp=0;
 scenario.instances.push(ship('c','neutral',-240));
 for(const unit of scenario.instances.slice(1))unit.snapshot.naval.detection='A';
 const id=await page.evaluate(async s=>{
   const api=await import('./simulation-store.js');
   const id=await api.createSimulation(s,()=>({valid:true}));
   const store=await api.openSimulation(id);
   if(store.getSceneSnapshot().instances.length!==1)throw Error('Expected concealed contacts');
   return id;
 },scenario);
 await page.evaluateOnNewDocument(()=>{
   const draw=CanvasRenderingContext2D.prototype.fillText;
   window.resultNames=new Set();
   CanvasRenderingContext2D.prototype.fillText=function(text,...args){
     if(this.canvas.matches('#campaignResult .cr-chart canvas'))window.resultNames.add(text);
     return draw.call(this,text,...args);
   };
 });
 page.on('dialog',d=>d.accept());
 await page.goto(home+'simulation.html?id='+encodeURIComponent(id));
 await page.waitForSelector('.cd-more > summary');
 await page.click('.cd-more > summary');
 await page.click('#endSimulation');
 await page.waitForSelector('#campaignResult[open]');
 await page.waitForFunction(()=>document.querySelector('.cr-scale')?.textContent);
 assert.equal(await page.$('#campaignResult .cr-observer'),null);
 assert.deepEqual(await page.evaluate(()=>[...window.resultNames].sort()),['a','b','c']);
 assert.equal(await page.$$eval('dialog[open]',e=>e.length),1);
 assert.equal(await page.$eval('.cr-cell .cr-pair',e=>e.textContent),'0-1');
 assert.ok(await page.$('.cr-empty'));
 const mapVisibility=()=>page.$eval('main.workspace',n=>getComputedStyle(n).visibility);
 assert.equal(await mapVisibility(),'hidden');
 const image=()=>page.$eval('#campaignResult .cr-chart canvas',c=>c.toDataURL());
 await page.evaluate(()=>new Promise(resolve=>setTimeout(resolve,480))); // let the high-resolution terrain settle
 const digest=await image();
 await page.click('.cr-sides [data-side=enemy]');
 assert.equal(await page.$eval('.cr-cell .cr-pair',e=>e.textContent),'0-0');
 assert.equal((await image())===digest,true);
 await page.mouse.move(310,420);await page.mouse.down();await page.mouse.move(404,450,{steps:5});await page.mouse.up();
 await page.evaluate(()=>new Promise(res=>requestAnimationFrame(()=>requestAnimationFrame(()=>res()))));
 assert.notEqual((await image())===digest,true);
 await page.click('.cr-report');
 await page.waitForSelector('#battleReportDialog[open]');
 await page.keyboard.press('Escape');
 await page.waitForSelector('#battleReportDialog[open]',{hidden:true});
 assert.ok(await page.$('#campaignResult[open]'));
 await page.click('.cr-top button');
 await page.waitForSelector('#campaignResult',{hidden:true});
 assert.equal(await mapVisibility(),'visible');
 await page.click('.cd-more > summary');await page.click('.cd-more > div > button:last-child');
 await page.waitForSelector('#campaignResult[open]');
 await page.reload();await page.waitForSelector('#campaignResult[open]');
 assert.equal(await page.$eval('.cr-cell .cr-pair',e=>e.textContent),'0-1');
 console.log('PASS end with no objectives, summaries, all-side chart, pan, record, reopen, reload');
 await page.goto(home);
 const stats=await page.evaluate(async()=>{
   const {movingFleet}=await import('../prototype/baseline/fixture.js');
   const {mountResultChart}=await import('./result-chart.js');
   const {ship}=await import('../tests/fixtures.mjs');
   const {terrain}=movingFleet();
   const instances=Array.from({length:5000},(_,i)=>({
     ...ship('unit-'+i,['ally','enemy','neutral'][i%3],(i%100-50)*135),
     y:(Math.floor(i/100)-25)*250,heading:i*17%360,observationLevel:'identified'}));
   const canvas=document.createElement('canvas');
   canvas.style.cssText='display:block;position:fixed;inset:0;width:940px;height:800px';
   document.body.append(canvas);
   const bar=document.createElement('div');
   const start=performance.now();
   const view=mountResultChart(canvas,{terrain,instances},()=>0,bar);
   const raf=()=>new Promise(res=>requestAnimationFrame(res));
   await raf();await raf();
   const first=Math.round(performance.now()-start);
   for(let j=0;j<4;j++){view.zoom(1.5);await raf()}
   await new Promise(resolve=>setTimeout(resolve,300));
   const zoom=bar.textContent;
   view.all();await raf();await raf();const all=bar.textContent;
   view.destroy();canvas.remove();
   return {first,zoom,all,width:canvas.width};
 });
 assert.notEqual(stats.zoom,stats.all);
 assert.equal(stats.width,0);
 // Exercise the real reload path across both sides of the daylight boundaries.
 const palettes=new Set();
 for(const [time,period,view] of [['05:29','dawn','awakening'],['05:30','day','day'],
    ['19:01','dusk','silence'],['20:31','night','title']]){
   await page.goto(home);
   const key=await page.evaluate(async (sample,time)=>{
     const {createSimulation,openSimulation}=await import('./simulation-store.js');
     sample.environment={weather:'clear',time,day:2};
     const id=await createSimulation(sample,()=>({valid:true}));
     const store=await openSimulation(id);
     await store.endSimulation(store.getSimulationStatus().revision);
     return id;
   },source(),time);
   await page.goto(home+'simulation.html?id='+encodeURIComponent(key));
   const dialog='#campaignResult[open][data-period="'+period+'"]';
   await page.waitForSelector(dialog+' .cr-sky[data-view="'+view+'"]',{visible:true});
   assert.ok((await page.$eval('.cr-time',n=>n.textContent)).endsWith(time));
   assert.equal(await page.$('.hs-bar'),null);
   const palette=()=>page.$eval('.cr-info',n=>getComputedStyle(n).backgroundImage);
   const original=await palette();
   palettes.add(original);
   await page.click('.cr-sides [data-side=enemy]');
   assert.equal(await palette(),original);
   assert.ok(await page.$(dialog+' .cr-air'));
 }
 assert.equal(palettes.size,4);
 console.log('PASS all four final clocks restore the selected landscape and panel lighting');
 assert.deepEqual(errors,[]);
 console.log('PASS result chart only, 5000 contacts, 14401-square terrain, zoom, cleanup',stats);
}finally{await browser.close()}
