import {test} from 'node:test';
import assert from 'node:assert/strict';
import {zoomView,sheetTransform,zoomBoundary,wheelCamera} from '../tactical-map/chart-gesture.js';
import {gazeFrameRate,gazeCompatibility} from '../tactical-map/visual-settings.js';

test('the wheel preview matches a full SVG transform at changing anchors with letterboxing',()=>{
  const start={scale:1.4,x:234,y:-78};
  const origin={x:127,y:6,factor:1.75};
  let view=start;
  for(const point of [{x:430,y:26},{x:390,y:540},{x:-81,y:2}]){
    const next=zoomView(view,point,1.1,.01,8);
    const sheet=sheetTransform(start,next,origin);
    for(const k of ['x','y']){
      const location=(point[k]-view[k])/view.scale;
      const pixel=s=>origin[k]+(s[k]+location*s.scale)*origin.factor;
      assert.ok(Math.abs(pixel(next)-pixel(view))<1e-8);
      assert.ok(Math.abs(pixel(start)*sheet.scale+sheet[k]-pixel(next))<1e-8);
    }
    view=next;
  }
  assert.deepEqual(zoomView(start,{x:100,y:300},1.1,.01,1.4),start);
  assert.equal(zoomView(start,{x:0,y:0},.001,.01,8).scale,.01);
});
test('repaint before exceeding the clipped marker margin on any edge',()=>{
  for(const [x,y] of [[119,0],[0,119],[-19,0],[0,-19]]){
    const t={x,y,scale:.9};
    assert.equal(zoomBoundary(t,1000,1000,true),true);
    assert.equal(zoomBoundary(t,1000,1000,false),false);
  }
  assert.equal(zoomBoundary({scale:1.53,x:0,y:0},1000,1000,false),true);
});
test('flush wheel once before map picking, cancel pending input on disposal',t=>{
  globalThis.window=new EventTarget();
  t.after(()=>delete globalThis.window);
  const view={x:0,y:0,scale:1};
  const plane={getBoundingClientRect:()=>({left:10,top:20,width:700,height:450}),
    style:{removeProperty(k){delete this[k]}},classList:{add(){},remove(){}}};
  const svg={getScreenCTM:()=>({a:1,d:1,e:40,f:20})};
  let count=0;
  const camera=wheelCamera({svg,plane,view,min:.01,max:8,commit:()=>count++});
  const ev={clientX:140,clientY:250,deltaY:-15};
  camera.wheel(ev);
  assert.equal(view.scale,1);
  window.dispatchEvent(new Event('pointerdown'));
  camera.finish();
  assert.equal(count,1);
  assert.equal(view.scale,1.1);
  assert.ok(Math.abs(view.x+10)<1e-8);
  assert.ok(Math.abs(view.y+23)<1e-8);
  camera.wheel(ev);
  camera.dispose();
  assert.equal(plane.style.transform,undefined);
  assert.equal(count,1);
});
test('environment frame rate is independent of quality and CPU rendering is explicitly opt-in',t=>{
  const values=new Map([['ama.quality','high']]);
  globalThis.localStorage={getItem:key=>values.get(key)};
  t.after(()=>delete globalThis.localStorage);
  assert.equal(gazeCompatibility(),false);
  assert.equal(gazeFrameRate(),'auto');
  values.set('ama.gazeCompatibility','on');
  assert.equal(gazeCompatibility(),true);
  for(const rate of [30,60,120,'display',15,'bad']){
    values.set('ama.gazeFrameRate',String(rate));
    assert.equal(gazeFrameRate(),rate===15||rate==='bad'?'auto':rate);
  }
});
test('eight wheel events in a single frame rebase only once, with the full zoom factor',t=>{
  const frames=new Map();
  let serial=0,count=0;
  globalThis.window=new EventTarget();
  globalThis.requestAnimationFrame=f=>{frames.set(++serial,f);return serial};
  globalThis.cancelAnimationFrame=id=>frames.delete(id);
  t.after(()=>{
    delete globalThis.window;
    delete globalThis.requestAnimationFrame;
    delete globalThis.cancelAnimationFrame;
  });
  const view={x:0,y:0,scale:1};
  const plane={getBoundingClientRect:()=>({left:0,top:0,width:800,height:600}),
    style:{removeProperty(k){delete this[k]}},classList:{add(){},remove(){}}};
  const svg={getScreenCTM:()=>({a:1,d:1,e:0,f:0})};
  const camera=wheelCamera({svg,plane,view,min:.01,max:8,commit:()=>count++});
  for(let i=0;i<8;i++)camera.wheel({clientX:400,clientY:300,deltaY:-80});
  assert.equal(count,0);
  assert.equal(frames.size,1);
  assert.ok(plane.style.transform);
  frames.get(1)();
  assert.equal(count,1);
  assert.equal(plane.style.transform,undefined);
  assert.ok(Math.abs(view.scale-1.1**8)<1e-8);
  assert.ok(Math.abs(400*view.scale+view.x-400)<1e-8);
  camera.dispose();
});
