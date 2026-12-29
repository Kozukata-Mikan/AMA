import {enterGaze,leaveGaze,checkCamera} from './gaze-check.mjs';
import {source} from '../../tests/fixtures.mjs';
import assert from 'node:assert/strict';

export async function checkReplay(page) {
  const scene=source();
  scene.environment.climate={fronts:[{weather:'light-rain',radius:120,x:0,y:0,speed:10}]};
  scene.instances[1].x=60;
  const a=scene.instances[0];
  a.snapshot.mounts=[{equipmentId:'fixture',position:'前部',count:2}];
  a.snapshot.equipmentSnapshots=[{id:'fixture',name:'Test',kind:'weapon',ammo:50,projectionCoefficient:1,
    barrelCount:1,projectionSuffix:'R',guidance:'抛射',maxOrder:5,range:125,ceilingU:100,powerRule:'1',
    penetration:'F',targetScope:'集群'}];
  const url=await page.evaluate(async scene=>{
    const {createSimulation,openSimulation}=await import('./simulation-store.js?v=5930r47b');
    const id=await createSimulation(scene,()=>({valid:true}));
    const sim=await openSimulation(id);
    await sim.beginMovement();
    await sim.resolveMovement();
    return new URL('simulation.html?id='+encodeURIComponent(id),location.href).href;
  },scene);
  await page.goto(url);
  await page.waitForSelector('#attackActor');
  await page.waitForSelector('.wx-open');
  assert.match(await page.$eval('.wx-layer',n=>n.textContent),/小雨/);
  assert.equal(await page.$('body.gaze-only'),null);
  await page.select('#attackActor','a');
  await page.evaluate(()=>{
    window.confirm=()=>true;
    document.querySelector('#attackSelectAll').click();
  });
  await page.select('#attackCommonTarget','b');
  assert.equal(await page.$$eval('.attack-weapon-card[data-saved=true]',els=>els.length),0);
  await page.evaluate(()=>document.querySelector('.attack-save').click());
  await page.waitForFunction(()=>document.querySelectorAll('.attack-weapon-card[data-saved=true]').length===2 &&
    document.querySelectorAll('.attack-plan-line').length===1);
  // Check observation with pending fire plans. The persisted state and tactical
  // command lines must survive the camera movements, not only the phase number.
  const snapshot=()=>page.evaluate(async()=>{
    const {openSimulation}=await import('./simulation-store.js?v=5930r47b');
    const sim=await openSimulation(new URL(location.href).searchParams.get('id'));
    const {revision,turn}=sim.getSceneSnapshot();
    return {revision,turn,plans:sim.getAttackPlanLines()};
  });
  const before=await snapshot();
  assert.equal(before.plans.length,1);
  await enterGaze(page);
  await checkCamera(page);
  await leaveGaze(page);
  assert.equal(page.url(),url);
  assert.deepEqual(await snapshot(),before);
  assert.equal(await page.$$eval('.attack-plan-line',lines=>lines.length),1);
  assert.equal(await page.$$eval('.attack-weapon-card[data-saved=true]',els=>els.length),2);
  console.log('PASS observation controls, pan, rotate, zoom and unchanged orders');
  await page.evaluate(()=>document.querySelector('#attackExecuteBatch').click());
  // Settlement must hand over to the first engagement without a second click.
  const intro='.battle-replay[open] .ama-desk[data-final="false"]';
  const result='.battle-replay[open] .ama-desk[data-final="true"]';
  const idle=()=>page.waitForFunction(()=>!!document.querySelector('.es-stage:not(.es-lock)'));
  const close=async()=>{
    await page.click('.ama-desk [data-action=close]');
    await page.waitForFunction(()=>!document.querySelector('.battle-replay[open],.es-stage'));
  };
  await page.waitForSelector(intro,{visible:true});
  assert.equal(await page.$$eval('.ad-unit',nodes=>nodes.length),2);
  assert.equal(await page.$('body.gaze-only,.attack-plan-line'),null);
  const settled=await snapshot();
  await page.click('.ama-desk [data-action=play]');
  await page.waitForSelector('.es-scene canvas[data-backend]',{visible:true});
  await idle();
  assert.equal(await page.$$eval('.es-scene canvas[data-backend]',nodes=>nodes.length),1);
  await page.click('.es-pause');
  const jump=portion=>page.$eval('.es-seek',(seek,p)=>{
    seek.value=String(Number(seek.max)*p);
    seek.dispatchEvent(new Event('input'));
    return seek.value;
  },portion);
  await jump(0);
  await page.click('.es-log');
  assert.equal(await page.$$eval('.es-row',nodes=>nodes.length),0);
  await page.click('.es-dismiss');
  const at=await jump(.85);
  await page.click('.es-cam');
  assert.equal(await page.$eval('.es-seek',s=>s.value),at);
  await page.click('.es-pause');
  await page.waitForSelector(result,{visible:true});
  await page.click('.ama-desk [data-action=log]');
  await page.waitForSelector('.es-row:enabled');
  await page.$eval('.es-filters input',el=>{if(el.checked)el.click()});
  assert.equal(await page.$$eval('.es-row',nodes=>nodes.length),2);
  await page.click('.es-row:enabled');
  await page.waitForSelector('.es-review',{visible:true});
  await idle();
  await page.click('.es-skip');
  await page.waitForSelector(result,{visible:true});
  await close();
  await page.click('.engagement-nav button[data-step="1"]');
  await page.waitForSelector(intro,{visible:true});
  await close();
  assert.deepEqual(await snapshot(),settled);
  console.log('PASS orders, automatic engagement, playback, log, review, chart return and unchanged settlement');
}
