// Serve the repository root via HTTP and set AMA_URL, CHROME_PATH and optionally
// CHROME_ARGS (JSON array). The same scenes run on WebGL2 and compatibility 3D.
import assert from 'node:assert/strict';
import puppeteer from 'puppeteer-core';
import {source} from '../../tests/fixtures.mjs';
import {getWeatherInfo} from '../../tactical-map/environment-data.js';
import {enterGaze,leaveGaze} from './gaze-check.mjs';
import {checkReplay} from './replay-check.mjs';

const home = new URL('tactical-map/', (process.env.AMA_URL ?? 'http://127.0.0.1:8908').replace(/\/?$/, '/'));
const surface = '#tacticalSurface canvas[data-backend]';
const scenes = {
  lights: {time:'04:12',weather:'aurora'},
  streaks: {time:'19:45',weather:'meteor-shower'},
  moon: {time:'20:31',weather:'full-moon'},
  hidden: {time:'20:30',weather:'full-moon'},
  noon: {time:'12:00',weather:'clear'},
  afternoon: {time:'13:30',weather:'clear'},
  night: {time:'22:00',weather:'clear'},
  rain: {time:'12:00',weather:'heavy-rain'},
  snow: {time:'12:00',weather:'heavy-snow'},
  fog: {time:'12:00',weather:'dense-fog'},
  tide: {time:'12:00',weather:'sea-tide'},
  overlap: {time:'12:00',weather:'clear',climate:{fronts:[
    {weather:'typhoon',x:0,y:0,radius:38},
    {weather:'light-rain',x:0,y:0,radius:240}
  ]}},
  turn: {time:'20:15',day:2,weather:'clear',climate:{fronts:[
    {weather:'thunderstorm',x:0,y:0,radius:130,delay:1}
  ]}}
};

async function seed(page) {
  const scene=source();
  scene.instances[0].x=-18;
  scene.instances[1].x=18;
  // Include a shoreline. Keep positions, terrain and camera identical across runs.
  const {heights,cols}=scene.terrain;
  for(let i=0;i<heights.length;i++)heights[i]=Math.max(-20,28-Math.floor(i/cols)+3*Math.sin(i%cols/4));
  await page.goto(home.href);
  return page.evaluate(async (scene,environments)=>{
    localStorage.setItem('ama.crt','off');
    localStorage.setItem('ama.signal','off');
    localStorage.setItem('ama.thought','off');
    const {createSimulation}=await import('./simulation-store.js');
    const urls={};
    for(const [key,environment] of Object.entries(environments)){
      const id=await createSimulation({...scene,environment},()=>({valid:true}));
      urls[key]=new URL('simulation.html?id='+encodeURIComponent(id),location.href).href;
    }
    return urls;
  },scene,scenes);
}

async function sampleWorld(page) {
  // Capture the composed world only. A clock label changing over a static world
  // must not pass the lighting tests. WebGL need not preserve its drawing buffer.
  const style=await page.addStyleTag({content:'#gazeHud,#gazeExit{visibility:hidden!important}'});
  try{
    const png=await page.screenshot({encoding:'base64'});
    return await page.evaluate(async src=>{
      const image=new Image();
      image.src='data:image/png;base64,'+src;
      await image.decode();
      const ctx=document.createElement('canvas').getContext('2d');
      ctx.canvas.width=144;ctx.canvas.height=90;
      ctx.drawImage(image,0,0,144,90);
      // The central foreground is open sea with this terrain and camera.
      function rgb(x,y,w,h){
        const {data}=ctx.getImageData(x,y,w,h),sum=[0,0,0];
        for(let i=0;i<data.length;i+=4)for(let j=0;j<3;j++)sum[j]+=data[i+j];
        return sum.map(v=>v/(w*h));
      }
      return {world:rgb(0,0,144,90),water:rgb(36,63,72,18)};
    },png);
  }finally{await style.evaluate(el=>el.remove())}
}

async function advanceRound(page) {
  await page.$eval('.cd-options input',el=>{if(!el.checked)el.click()});
  for(let i=0;i<10;i++){
    const before=await page.$eval('.cd-next',el=>el.textContent);
    await page.click('.cd-next');
    await page.waitForFunction(previous=>{
      const button=document.querySelector('.cd-next');
      return !button.disabled && button.textContent!==previous && !document.querySelector('dialog[open]');
    },{},before);
  }
  assert.equal(await page.$eval('.cd-round',el=>el.textContent),'R 2');
}

async function check(page,backend) {
  const urls=await seed(page);
  const data=()=>page.$eval(surface,canvas=>({...canvas.dataset,hud:{...document.querySelector('#gazeHud').dataset}}));
  async function frame(name){
    if(name)await page.goto(urls[name]);
    await page.waitForSelector('#viewMode:enabled');
    // Freeze the presentation clock only while rendering a reduced-motion frame.
    // Otherwise moving waves or the storm animation could mask a regression.
    await page.evaluate(()=>{performance.now=()=>6300});
    try{await enterGaze(page)}finally{await page.evaluate(()=>{delete performance.now})}
    const read=await data();
    assert.equal(read.backend,backend);
    return read;
  }

  const images={},results={};
  for(const key of ['noon','afternoon','night','rain','snow','fog','tide']){
    const result=results[key]=await frame(key);
    for(const field of ['center','yaw','pitch','zoom'])assert.equal(result.hud[field],results.noon.hud[field],field);
    assert.equal(result.time,scenes[key].time);
    assert.equal(result.weather,scenes[key].weather);
    assert.ok(result.hud.weather.includes(result.time+' '+getWeatherInfo(result.weather).label));
    assert.ok(result.wind>=0 && result.wind<=1);
    const solar=result.solar.split(',').map(Number);
    assert.ok(solar.length===3 && solar.every(Number.isFinite));
    images[key]=await sampleWorld(page);
    await leaveGaze(page,true);
  }
  for(const [key,image] of Object.entries(images))if(key!=='noon'){
    assert.notDeepEqual(image.world,images.noon.world,backend+' unchanged scene for '+key);
  }
  const brightness=rgb=>rgb.reduce((sum,v)=>sum+v,0);
  assert.ok(brightness(images.night.world)<brightness(images.noon.world));
  assert.notDeepEqual(images.tide.water,images.noon.water,backend+' unchanged sea under high swell');
  assert.notDeepEqual(images.snow.world,images.rain.world,backend+' precipitation types must differ');
  assert.notEqual(results.noon.solar,results.afternoon.solar);
  assert.equal(results.noon.period,results.afternoon.period);
  assert.ok(+results.rain.wind>+results.noon.wind);
  assert.ok(+results.tide.wind>+results.noon.wind);
  assert.ok(+results.rain.particles>0 && +results.snow.particles>0);
  assert.equal(+results.noon.particles,0);

  for(const name of ['lights','streaks','moon','hidden']){
    const result=await frame(name),expected=name==='hidden'?'clear':scenes[name].weather;
    assert.equal(result.weather,expected);
    assert.ok(result.hud.weather.includes(getWeatherInfo(expected).label));
    const sky=await page.evaluate(()=>{
      const el=document.querySelector('#tacticalSurface .receiver-sky:not([hidden])');
      if(!el)return 'clear';
      const data=el.getContext('2d').getImageData(0,0,el.width,el.height).data;
      return data.some((v,i)=>i%4===1&&v>100)?el.dataset.sky:'blank';
    });
    assert.equal(sky,expected);
    await leaveGaze(page,true);
  }
  const local=await frame('overlap');
  assert.match(local.hud.weather,/台風/);
  assert.equal(local.weather,'typhoon');
  // Pan through both nested fronts and out to the clear base weather.
  for(const [dx,weather] of [[340,'light-rain'],[755,'clear']]){
    await page.mouse.move(100,280);
    await page.mouse.down();
    await page.mouse.move(100+dx,280,{steps:4});
    await page.mouse.up();
    await page.waitForFunction(label=>document.querySelector('#gazeHud').dataset.weather.includes(label),{},getWeatherInfo(weather).label);
    const moved=await data();
    assert.equal(moved.weather,weather);
    assert.ok(+moved.wind<+local.wind);
  }
  await leaveGaze(page,true);

  const start=await frame('turn');
  assert.match(start.hud.weather,/DAY 02 20:15 晴れ/);
  assert.equal(start.period,'dusk');
  await leaveGaze(page,true);
  await advanceRound(page);
  const next=await frame();
  assert.match(next.hud.weather,/DAY 02 20:45 雷雨/);
  assert.equal(next.period,'night');
  assert.equal(next.weather,'thunderstorm');
  assert.equal(next.time,'20:45');
  assert.notEqual(next.solar,start.solar);
  assert.ok(+next.particles>0);
  const storm=await sampleWorld(page);
  await leaveGaze(page,true);
  await page.$eval('#wxEffects',el=>el.click());
  const off=await frame();
  assert.equal(off.hud.weather,next.hud.weather);
  assert.equal(off.weather,'clear');
  assert.equal(+off.particles,0);
  assert.equal(off.solar,next.solar);
  assert.notDeepEqual((await sampleWorld(page)).world,storm.world);
  await leaveGaze(page,true);

  await checkReplay(page);
  await page.evaluate(()=>Array.from(document.querySelectorAll('.toolbar button'))
    .find(b=>b.textContent==='直前の戦闘を再生').click());
  await page.waitForSelector('.replay-entry');
  await page.click('.replay-entry');
  await page.waitForSelector('.replay-screen canvas[data-backend][data-weather]');
  const replay=await page.$eval('.replay-screen canvas[data-backend]',c=>({...c.dataset}));
  assert.equal(replay.backend,backend);
  assert.equal(replay.time,'12:00');
  assert.equal(replay.weather,'light-rain');
}

for(const backend of ['webgl2','cpu']){
  const args=JSON.parse(process.env.CHROME_ARGS??'[]');
  if(backend==='cpu')args.push('--disable-webgl');
  else args.push('--enable-unsafe-swiftshader','--use-angle=swiftshader');
  const browser=await puppeteer.launch({executablePath:process.env.CHROME_PATH,args});
  try{
    const page=await browser.newPage();
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,300))});
    page.on('dialog',d=>d.accept());
    await page.setViewport({width:960,height:600});
    await page.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
    await check(page,backend);
    assert.deepEqual(errors,[]);
    console.log('PASS',backend,'daylight, weather, sea, local priority, turn advance, effects toggle and replay');
  }finally{await browser.close()}
}
