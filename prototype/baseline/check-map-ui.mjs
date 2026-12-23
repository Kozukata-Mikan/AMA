// Serve the repository root over HTTP. Run in a fresh Chromium profile with
// AMA_URL=http://127.0.0.1:8908 CHROME_PATH=/path/to/chrome node check-map-ui.mjs
// Override AMA_SIZES=500,1000,3000,5000 to run the full fleet sweep.
// Frame times include the browser compositor and are diagnostic, never CI limits.
import assert from 'node:assert/strict';
import puppeteer from 'puppeteer-core';

const base=new URL('tactical-map/',(process.env.AMA_URL??'http://127.0.0.1:8908').replace(/\/?$/,'/'));
const sizes=(process.env.AMA_SIZES??'1000').split(',').map(Number);
const browser=await puppeteer.launch({executablePath:process.env.CHROME_PATH,headless:true,args:JSON.parse(process.env.CHROME_ARGS??'[]')});
const defer=ms=>new Promise(r=>setTimeout(r,ms));

async function seed(page,n,editor){
 await page.goto(base.href);
 await page.waitForSelector('#map.ml-enabled');
 const path=await page.evaluate(async(n,editor)=>{
  const {source,ship}=await import('../tests/fixtures.mjs');
  const scene=source();
  scene.terrainId='demo-islands-v1';scene.view={x:500,y:325,scale:1};
  scene.instances=Array.from({length:n},(_,i)=>{
   const u=ship('FF-'+i,'ally',i%50*11-270);
   u.y=(Math.floor(i/50)-n/100)*Math.min(13,275/(n/100));
   u.faction='';u.heading=i*17%360;return u;
  });
  if(editor){
   const {createBattleStore}=await import('../js/battle-state.js');
   const store=await createBattleStore([]);
   await store.importScene(JSON.stringify(scene));
   return './';
  }
  const {createSimulation}=await import('./simulation-store.js');
  const sid=await createSimulation(scene,()=>({valid:true}));
  return 'simulation.html?id='+sid;
 },n,editor);
 const start=performance.now();
 await page.goto(new URL(path,base).href);
 await page.waitForFunction(n=>document.querySelectorAll('#map.ml-enabled #unitLayer .unit').length===n,{},n);
 const loadMs=Math.round(performance.now()-start);
 await page.evaluate(async()=>{
  await document.fonts.ready;
  window.chartPaints=0;
  document.querySelector('#map').addEventListener('layerspainted',()=>window.chartPaints++);
 });
 await defer(400);
 return loadMs;
}

async function exercise(action,n,start){
 const svg=document.querySelector('#map'),vt=document.querySelector('#viewport');
 const r=svg.getBoundingClientRect(),x=r.x+r.width*.5,y=r.y+r.height*.5;
 const units=[...svg.querySelectorAll('#unitLayer .unit')].filter(el=>el.style.display!=='none');
 const targets=units.filter((el,i)=>i%10===0&&Math.abs(el.getBoundingClientRect().x-x)<r.width*.2);
 const raf=()=>new Promise(r=>requestAnimationFrame(r));
 const before=vt.getAttribute('transform');
 const ptr=(type,dx,buttons=1)=>svg.dispatchEvent(new PointerEvent(type,{pointerId:1,clientX:start.x+dx,clientY:start.y,bubbles:true,button:0,buttons}));
 const times=[],painted=window.chartPaints;
 let selected;
 await raf();await raf();
 for(let i=0;i<=n;i++){
  if(action==='pan')ptr('pointermove',Math.sin(i*.23)*70);
  if(action==='zoom')svg.dispatchEvent(new WheelEvent('wheel',{clientX:x,clientY:y,deltaY:i%8<4?-50:50,bubbles:true,cancelable:true}));
  if(action==='select'){
   const el=targets[i%targets.length]??units[i%units.length];
   selected=el.dataset.instanceId;
   el.dispatchEvent(new MouseEvent('click',{bubbles:true,clientX:x,clientY:y}));
  }
  await raf();times.push(performance.now());
 }
 await raf();await raf();
 const list=times.slice(1).map((v,i)=>v-times[i]).sort((a,b)=>a-b);
 const elapsed=times.at(-1)-times[0];
 const moved=vt.getAttribute('transform')!==before||!!svg.style.transform;
 if(action==='select'){
  const active=svg.querySelectorAll('#unitLayer .unit.selected');
  if(active.length!==1||active[0].dataset.instanceId!==selected)throw Error('Selection was lost');
 }else if(!moved)throw Error(action+' did not move');
 return {events:n,ms:Math.round(elapsed),fps:+(n*1000/elapsed).toFixed(1),p95:Math.round(list[Math.floor(n*.95)]),
  paints:window.chartPaints-painted,labels:svg.querySelectorAll('.ml-name').length};
}

async function toggle(page,name,value){
 const before=await page.evaluate(()=>window.chartPaints);
 await page.$eval('[data-layer="'+name+'"]',(el,on)=>{
  el.checked=on;el.dispatchEvent(new Event('change',{bubbles:true}));
 },value);
 await page.waitForFunction(n=>window.chartPaints>n,{},before);
 await defer(150);
}
async function check(page,size,editor){
 const cdp=await page.createCDPSession();
 await cdp.send('Performance.enable');
 const scriptTime=async()=>(await cdp.send('Performance.getMetrics')).metrics.find(m=>m.name==='ScriptDuration').value;
 const stats={page:editor?'editor':'focus',size,loadMs:await seed(page,size,editor)};
 stats.nodes=await page.evaluate(()=>document.querySelectorAll('*').length);
 // Acquire genuine pointer capture on an empty part of the map before
 // delivering a deterministic one-sample-per-frame drag.
 const point=await page.evaluate(()=>{
  const svg=document.querySelector('#map'),b=svg.getBoundingClientRect();
  for(let y=b.y+42;y<b.bottom-30;y+=20)for(let x=b.x+b.width*.3;x<b.right-50;x+=30){
   const el=document.elementFromPoint(x,y);
   if(svg.contains(el)&&!el.closest('[role=button],.unit,.ml-overlay'))return {x,y};
  }
 });
 assert.ok(point,'empty map area');
 await page.mouse.move(point.x,point.y);
 await page.mouse.down();
 assert.ok(await page.$eval('#map',el=>el.hasPointerCapture(1)),'map drag started');
 const glow=()=>page.$eval('#unitLayer .unit:not(.selected) .unit-symbol',el=>getComputedStyle(el).filter);
 if(editor&&size>=256)assert.equal(await glow(),'none');
 for(const [key,action,n] of [['pan','pan',24],['zoom','zoom',16],['select','select',8],['noNames','zoom',8]]){
  if(key==='noNames')await toggle(page,'names',false);
  const start=await scriptTime();
  const result=stats[key]=await page.evaluate(exercise,action,n,point);
  result.scriptMs=Math.round(((await scriptTime())-start)*1000);
  if(key==='pan'){
   await page.mouse.up();
   if(editor&&size>=256)assert.notEqual(await glow(),'none');
  }
  if(key==="zoom")assert.ok(result.labels>0);
  if(key==='noNames')assert.equal(result.labels,0);
  await defer(360);
 }
 await toggle(page,'names',true);
 await toggle(page,'navyLock',true);
 assert.equal(await page.$$eval('#unitLayer .unit.ml-locked',els=>els.length),size);
 await toggle(page,'navyLock',false);
 assert.equal(await page.$$eval('#unitLayer .unit.ml-locked',els=>els.length),0);
 const hover=await page.evaluate(()=>{
  const unit=[...document.querySelectorAll('#unitLayer .unit')].find(el=>el.onpointerenter&&el.style.display!=='none');
  if(!unit)return;
  const open=()=>[...document.querySelectorAll('.ml-overlay .ml-tip')].find(n=>getComputedStyle(n).display!=='none');
  unit.dispatchEvent(new PointerEvent('pointerenter'));
  const text=open()?.textContent;
  unit.dispatchEvent(new PointerEvent('pointerleave'));
  return !!text&&text===unit.dataset.instanceId&&!open();
 });
 assert.ok(hover,'crowded name is available on hover');
 return stats;
}

try{
 for(const size of sizes)for(const editor of [false,true]){
  const context=await browser.createBrowserContext(),page=await context.newPage(),errors=[];
  try{
   page.on('pageerror',e=>errors.push(e.message));
   page.on('dialog',d=>d.accept());
   page.setDefaultTimeout(90000);
   await page.setViewport({width:1440,height:840});
   const stats=await check(page,size,editor);
   assert.deepEqual(errors,[]);
   console.log(JSON.stringify(stats));
  }finally{await context.close()}
 }
}finally{await browser.close()}
