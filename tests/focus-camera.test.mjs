import test from 'node:test';
import assert from 'node:assert/strict';
import {wheelCamera,zoomView} from '../tactical-map/chart-gesture.js';
import {meshResolution} from '../tactical-map/chart-camera-preview.js';

function setup(t,reduce=false){
  const frames=new Map();
  let serial=0,now=0,reads=0,rebases=0,settles=0;
  const win=new EventTarget();
  win.matchMedia=()=>({matches:reduce});
  const globals={window:win,requestAnimationFrame:fn=>{frames.set(++serial,fn);return serial},
    cancelAnimationFrame:id=>frames.delete(id),performance:{now:()=>now}};
  for(const [name,value] of Object.entries(globals)){
    const original=Object.getOwnPropertyDescriptor(globalThis,name);
    Object.defineProperty(globalThis,name,{configurable:true,value});
    t.after(()=>original?Object.defineProperty(globalThis,name,original):delete globalThis[name]);
  }
  const view={scale:1.4,x:-230,y:-120};
  const classes=new Set();
  const plane={getBoundingClientRect:()=>({left:10,top:20,width:1494,height:758}),
    style:{removeProperty(name){delete this[name]}},
    classList:{add:name=>classes.add(name),remove:name=>classes.delete(name)}};
  const svg={getScreenCTM(){reads++;return {a:1.25,d:1.25,e:140,f:20}}};
  const camera=wheelCamera({svg,plane,view,min:.01,max:8,commit:()=>settles++,rebase:()=>rebases++});
  t.after(camera.dispose);
  const tick=ms=>{
    now+=ms;
    for(const [id,fn] of [...frames]){frames.delete(id);fn(now)}
  };
  const wheel=(d=-100,x=1040,y=550)=>camera.wheel({clientX:x,clientY:y,deltaY:d});
  return {camera,wheel,plane,svg,view,classes,frames,tick,stats:()=>({reads,rebases,settles})};
}

test('focus wheel rebases are not full settles, even with clipping and changing pivots',t=>{
  const {view,wheel,frames,classes,stats,svg,tick}=setup(t,true);
  const next=(v,x,y)=>zoomView(v,{x:(x-140)/1.25,y:(y-20)/1.25},1.1,.01,8);
  let expected={...view};
  for(let i=0;i<10;i++){
    const x=i%2?1040:810;
    wheel(-100,x,550);
    expected=next(expected,x,550);
  }
  assert.equal(frames.size,1);
  tick(16);
  assert.deepEqual(view,expected);
  assert.deepEqual(stats(),{reads:1,rebases:1,settles:0});
  assert(classes.has('in-flight'));
  svg.chartClipped=true;
  for(let i=0;i<2;i++)wheel(100,1450,550);
  tick(16);
  assert.deepEqual(stats(),{reads:1,rebases:2,settles:0});
  window.dispatchEvent(new Event('pointerdown'));
  window.dispatchEvent(new Event('resize'));
  assert.equal(stats().settles,1);
  assert(!classes.size);
  assert(!frames.size);
});

test('wheel interpolation keeps the cursor steady and flushes exact coordinates before picking',t=>{
  const {camera,plane,wheel,view,stats,tick,frames}=setup(t);
  const start={...view};
  wheel();
  tick(10);
  const [,x,y,scale]=plane.style.transform.match(/translate3d\(([^p]+)px,([^p]+)px,0\) scale\(([^)]+)\)/).map(Number);
  assert(scale>1&&scale<1.1);
  assert(Math.abs(1030*scale+x-1030)<1e-5);
  assert(Math.abs(530*scale+y-530)<1e-5);
  assert.equal(frames.size,1);
  window.dispatchEvent(new Event('pointerdown'));
  assert.deepEqual(view,zoomView(start,{x:720,y:424},1.1,.01,8));
  assert.equal(plane.style.transform,undefined);
  assert.equal(frames.size,0);
  wheel();
  camera.dispose();
  tick(100);
  assert.equal(stats().settles,1);
  assert.equal(frames.size,0);
});

test('camera preview has bounded memory at maximum zoom and high DPI',()=>{
  for(const [width,height] of [[608,314],[26000,17],[10000,10000],[.5,1500]]){
    for(const overview of [true,false]){
      const size=meshResolution({width,height},8,3,overview);
      assert(size.width>0&&size.height>0);
      assert(Math.max(size.width,size.height)<=(overview?1536:3584));
      assert(size.width*size.height<=(overview?1500000:6000000));
    }
  }
  assert(meshResolution({width:608,height:314},1.48,1.25,false).width>1867);
});
