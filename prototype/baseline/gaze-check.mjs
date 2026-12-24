import assert from 'node:assert/strict';

const view='#tacticalSurface canvas[data-backend][data-units]';

export async function enterGaze(page) {
  await page.waitForSelector('#viewMode:enabled',{visible:true});
  await page.click('#viewMode');
  await page.waitForSelector('body.gaze-only #gazeReceiver:modal #gazeExit:enabled',{visible:true});
  await page.waitForSelector(view,{visible:true});
  await page.waitForFunction(()=>{
    const hud=document.querySelector('canvas#gazeHud');
    return hud?.width>0 && hud.height>0 && hud.dataset.center &&
      !document.querySelector('#signalTransition.signal-on');
  });
}

export async function leaveGaze(page,escape=false) {
  if(escape)await page.keyboard.press('Escape');
  else await page.click('#gazeExit');
  await page.waitForSelector('body:not(.gaze-only) #viewMode:enabled',{visible:true});
  await page.waitForFunction(()=>!document.querySelector('#tacticalSurface canvas[data-backend]'));
  assert.equal(await page.$$eval('#gazeExit,#gazeLens,#gazeHud',
    els=>els.filter(e=>e.checkVisibility()).length),0);
}

// Physical input should affect the camera without reaching commands or unit cards.
export async function checkCamera(page) {
  const {x,y,controls}=await page.evaluate(()=>{
    const r=document.querySelector('#gazeLens').getBoundingClientRect();
    const modal=document.querySelector('#gazeReceiver:modal');
    const controls=[...modal.querySelectorAll('button,input,select,textarea,a[href],summary,[role=button]')]
      .filter(e=>!e.closest('[inert]')&&e.checkVisibility({opacityProperty:true,visibilityProperty:true}))
      .map(e=>e.id||e.textContent.slice(0,28));
    return {x:r.left+r.width*.49,y:r.top+r.height*.51,controls};
  });
  assert.deepEqual(controls,['gazeExit']);
  const read=()=>page.$eval('#gazeHud',el=>({...el.dataset}));
  const camera=await read();
  await page.mouse.click(x,y);
  await page.mouse.click(x,y,{button:'right'});
  await page.keyboard.press('Tab');
  assert.ok(await page.evaluate(()=>{
    // Modal isolation also has to cover keyboard and focus, not just the image.
    document.querySelector('#viewMode').focus();
    return document.activeElement===document.body||
      document.querySelector('#gazeReceiver').contains(document.activeElement);
  }));
  const drag=async(button,dx,dy)=>{
    await page.mouse.move(x,y);
    await page.mouse.down({button});
    await page.mouse.move(x+dx,y+dy,{steps:4});
    await page.mouse.up({button});
  };
  await drag('left',57,30);
  await page.waitForFunction(c=>document.querySelector('#gazeHud').dataset.center!==c,{},camera.center);
  await drag('right',-70,24);
  await page.waitForFunction(c=>{
    const {yaw,pitch}=document.querySelector('#gazeHud').dataset;
    return yaw!==c.yaw && pitch!==c.pitch;
  },{},camera);
  await page.mouse.wheel({deltaY:-100});
  await page.waitForFunction(c=>document.querySelector('#gazeHud').dataset.zoom!==c,{},camera.zoom);
  assert.ok(await page.evaluate(()=>document.body.classList.contains('gaze-only') &&
    !document.querySelector('dialog[open]:not(#gazeReceiver),.cd-menu:not([hidden])')));
}

export async function checkGazeQuality(page) {
  // Change quality in the menu without navigating away from the running exercise.
  assert.equal(await page.$('#qualityTier'),null);
  const menu=await page.browserContext().newPage();
  try{
    await menu.goto(new URL('../index.html',page.url()).href);
    await menu.click('#openSettings');
    await menu.waitForSelector('#settings[open] #qualityTier',{visible:true});
    for(const q of ['low','high','standard']){
      await menu.select('#qualityTier',q);
      await page.bringToFront();
      await page.waitForFunction(q=>document.documentElement.dataset.stationQuality===q,{},q);
      await enterGaze(page);
      assert.equal(await page.$eval(view,c=>c.dataset.quality),q);
      assert.equal(await page.$$eval(view,els=>els.length),1);
      await leaveGaze(page,q==='high');
    }
  }finally{
    await menu.close();
  }
  console.log('PASS 3 quality settings, repeated observation and renderer disposal');
}
