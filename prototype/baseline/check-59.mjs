// Serve the web asset tree with HTTP and set AMA_URL to that origin.
import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import {checkGazeQuality} from './gaze-check.mjs';
import {checkReplay} from './replay-check.mjs';
import {checkLoad} from './integration-load.mjs';
const errors=[];
const browser=await puppeteer.launch({executablePath:process.env.CHROME_PATH,headless:true,
 args:JSON.parse(process.env.AMA_TEST_ARGS??'[]')});
try{
 const page=await browser.newPage();
 page.setDefaultTimeout(60000);
 await page.setViewport({width:1440,height:840});
 page.on('pageerror',e=>errors.push(e.message));
 page.on("console",msg=>{if(msg.type()==="error")errors.push(msg.text().slice(0,300))});
 const home=(process.env.AMA_URL??'http://127.0.0.1:8908')+'/tactical-map/';
 await page.goto(home);
 await checkReplay(page);
 await checkGazeQuality(page);
 await page.goto(home);
 await checkLoad(page);
 assert.deepEqual(errors,[]);
}finally{await browser.close()}
