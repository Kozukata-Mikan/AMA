// Serve the project root and set CHROME_PATH, AMA_TEST_ARGS and AMA_URL as for result-check.mjs.
import assert from 'node:assert/strict';
import puppeteer from 'puppeteer-core';
import {source} from '../../tests/fixtures.mjs';

const home=(process.env.AMA_URL??'http://127.0.0.1:8908').replace(/\/$/,'')+'/';
const map=home+'tactical-map/';
const browser=await puppeteer.launch({
 headless:true,executablePath:process.env.CHROME_PATH,
 args:JSON.parse(process.env.AMA_TEST_ARGS??'[]')
});
try{
 const page=await browser.newPage(),errors=[];
 await page.setViewport({width:1440,height:810});
 page.on('pageerror',e=>errors.push(e.message));
 page.on('dialog',d=>d.accept());
 // Share the animation trace across the same-origin frame and document replacement.
 await page.evaluateOnNewDocument(()=>{
   document.addEventListener('animationstart',e=>{
     if(!['cr-off-air','cr-phosphor','title-reception'].includes(e.animationName))return;
     const trace=JSON.parse(sessionStorage.getItem('resultTest')||'[]');
     trace.push(e.animationName);
     sessionStorage.setItem('resultTest',JSON.stringify(trace));
   });
 });
 const result='#campaignResult[open] .cr-confirm:enabled';
 async function finish(frame){
   await frame.waitForSelector('.cd-more > summary',{visible:true});
   await frame.click('.cd-more > summary');
   await frame.click('#endSimulation');
   await frame.waitForSelector(result,{visible:true});
 }
 async function confirm(frame,motion){
   await frame.evaluate(()=>sessionStorage.removeItem('resultTest'));
   if(frame===page){
     await Promise.all([page.waitForNavigation(),page.click(result)]);
   }else await frame.click(result);
   await page.waitForSelector('.ama-home:not([hidden]) #primary:not([hidden]) #enterEdit',{visible:true});
   await page.waitForFunction(()=>typeof window.amaReturnHome==='function'&&!location.hash);
   await page.waitForSelector('.ama-home.reacquire',{hidden:true});
   assert.ok([home,home+'index.html'].includes(page.url()),page.url());
   assert.ok(await page.$('#map-frame[hidden]'));
   assert.ok(await page.$('#editMenu[hidden]'));
   const trace=await page.evaluate(()=>JSON.parse(sessionStorage.getItem('resultTest')||'[]'));
   assert.deepEqual(trace.sort(),motion?['cr-off-air','cr-phosphor','title-reception']:[]);
 }
 async function create(frame){
   const id=await frame.evaluate(async scene=>{
     const {createSimulation}=await import('./simulation-store.js');
     scene.instances[0].currentHp=0;
     return createSimulation(scene,()=>({valid:true}));
   },source());
   return map+'simulation.html?id='+encodeURIComponent(id);
 }

 await page.goto(map);
 const simulation=await create(page);
 await page.goto(simulation);
 await finish(page);
 for(const action of [()=>page.click('.cr-top button'),()=>page.keyboard.press('Escape')]){
   await action();
   await page.waitForSelector('#campaignResult',{hidden:true});
   assert.equal(page.url(),simulation);
   await page.click('.cd-more > summary');
   await page.click('.cd-more > div > button:last-child');
   await page.waitForSelector(result,{visible:true});
 }
 await confirm(page,true);
 console.log('PASS close and Esc preserve the battlefield, confirm retunes to the main menu');

 for(const option of ['reduced','signal','arrival','intensity','short']){
   await page.emulateMediaFeatures([{name:'prefers-reduced-motion',value:option==='reduced'?'reduce':'no-preference'}]);
   await page.evaluate(key=>{
     for(const k of ['signal','arrival','intensity'])localStorage.removeItem('ama.'+k);
     if(key==='short')localStorage.setItem('ama.arrival','short');
     else if(key!=='reduced')localStorage.setItem('ama.'+key,key==='intensity'?'0':'off');
   },option);
   await page.goto(simulation);
   await page.waitForSelector(result,{visible:true});
   assert.equal(await page.$eval('.cr-cell .cr-pair',node=>node.textContent),'0-1');
   await confirm(page,option==='short');
   console.log('PASS saved result reopens and respects',option);
 }

 async function editor(){
   await page.click('#enterEdit');
   await page.waitForSelector('#editMenu:not([hidden]):not(.signal-in)');
   await page.click('button[data-view="tactical-map"]');
   const child=await (await page.waitForSelector('#map-frame:not([hidden])')).contentFrame();
   await child.waitForSelector('.wb-tools button');
   assert.equal(new URL(child.url()).pathname,new URL(map).pathname);
   assert.equal(await child.$('#map-frame,#campaignResult'),null);
   return child;
 }
 await page.evaluate(()=>localStorage.setItem('ama.arrival','off'));
 const child=await editor();
 await page.evaluate(()=>localStorage.removeItem('ama.arrival'));
 await child.goto(await create(child));
 await finish(child);
 await confirm(child,true);
 await page.evaluate(()=>localStorage.setItem('ama.arrival','off'));
 await editor();
 assert.deepEqual(errors,[]);
 console.log('PASS embedded campaign returns to the outer title and the editor opens again without nesting');
}finally{await browser.close()}
