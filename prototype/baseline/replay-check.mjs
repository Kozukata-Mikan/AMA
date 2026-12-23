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
    const {createSimulation,openSimulation}=await import('./simulation-store.js?v=visual-support-bridge-1');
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
    const {openSimulation}=await import('./simulation-store.js?v=visual-support-bridge-1');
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
  await page.waitForSelector('.replay-entry');
  await page.click('.replay-entry');
  await page.waitForSelector('.replay-map canvas[data-backend]',{visible:true});
  await page.waitForSelector('.replay-controls [aria-label="再生速度"]:enabled');
  assert.equal(await page.$('.replay-views,.replay-map > svg,.live-replay'),null);
  assert.equal(await page.$('body.gaze-only'),null);
  assert.equal(await page.$$eval('.replay-map canvas[data-backend]',els=>els.length),1);
  assert.equal(await page.$eval('[aria-label="再生速度"]',select=>select.value),'2');
  const check=await page.evaluate(()=>{
    const seek=document.querySelector('[aria-label="再生位置"]');
    function move(value){
      seek.value=value;
      seek.dispatchEvent(new Event('input'));
      return Array.from(document.querySelectorAll('.replay-feed'),node=>node.childElementCount);
    }
    const canvas=document.querySelector('.replay-map canvas[data-backend]');
    return [canvas.width>0,move(1000),move(0),move(1000),document.querySelectorAll('.attack-plan-line').length];
  });
  assert.deepEqual(check,[true,[4,4],[0,0],[4,4],0]);
  // Moving to an identified hull and returning must leave the replay clock alone.
  await page.waitForSelector('.replay-inspect',{visible:true});
  const inspect=await page.evaluate(async()=>{
    const seek=document.querySelector('[aria-label="再生位置"]');
    const at=seek.value;
    document.querySelector('.replay-inspect').click();
    await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
    const models=+document.querySelector('.replay-map canvas[data-backend]').dataset.fieldModels;
    Array.from(document.querySelectorAll('.replay-controls button')).find(b=>b.textContent==='視点リセット').click();
    return [models>0,seek.value===at];
  });
  assert.deepEqual(inspect,[true,true]);
  await page.evaluate(()=>Array.from(document.querySelectorAll('.replay-controls button'))
    .find(b=>b.textContent==='戦闘一覧に戻る').click());
  await page.waitForSelector('.replay-entry');
  assert.equal(await page.$('.replay-map canvas[data-backend]'),null);
  // A second opening should use exactly one gaze renderer and no map overlays.
  await page.click('.replay-entry');
  await page.waitForSelector('.replay-map canvas[data-backend]',{visible:true});
  assert.equal(await page.$('.replay-views,.replay-map > svg,.live-replay'),null);
  assert.equal(await page.$$eval('.replay-map canvas[data-backend]',els=>els.length),1);
  await page.click('.battle-replay header button');
  await page.waitForFunction(()=>!document.querySelector('.battle-replay[open],.replay-map canvas[data-backend]'));
  console.log('PASS bulk targets, persisted orders, overlay, settlement, 3D playback and journal seeking');
}
