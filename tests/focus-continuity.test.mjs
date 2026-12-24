import test from 'node:test';
import assert from 'node:assert/strict';
import {pendingPan,focusGutter,zoomBoundary,wheelCamera,zoomView} from '../tactical-map/chart-gesture.js';
import {createChartPreview} from '../tactical-map/chart-camera-preview.js';

function mock(t,globals){
  for(const [key,value] of Object.entries(globals)){
    const saved=Object.getOwnPropertyDescriptor(globalThis,key);
    Object.defineProperty(globalThis,key,{value,configurable:true});
    t.after(()=>saved?Object.defineProperty(globalThis,key,saved):delete globalThis[key]);
  }
}

test('a new gesture adopts the exact pan and stale timeouts cannot settle a later view',t=>{
  const callbacks=[];
  mock(t,{setTimeout(fn){return callbacks.push(fn)},clearTimeout(){}});
  let flushed=0;
  const handoff=pendingPan(()=>flushed++);
  handoff.park(3.25,-12.25);
  assert.equal(handoff.active,true);
  assert.deepEqual(handoff.take(),{x:3.25,y:-12.25});
  handoff.park(-3,12);
  callbacks[0]();
  assert.equal(flushed,0);
  callbacks[1]();
  handoff.finish();
  assert.equal(flushed,1);
  assert.equal(handoff.active,false);
  handoff.park(3,12);
  handoff.take();
  callbacks[2]();
  assert.equal(flushed,1);
});

test('starting a wheel at a parked pan preserves both the displayed point and the logical anchor',t=>{
  let raf;
  const win=new EventTarget();
  win.matchMedia=()=>({matches:true});
  mock(t,{window:win,requestAnimationFrame(fn){raf=fn;return 1},cancelAnimationFrame(){}});
  const view={x:60,y:22,scale:1.4},offset={x:24,y:-16};
  const matrix={a:2,d:2,e:83,f:0},rect={left:0,top:0,width:1440,height:770};
  const plane={style:{removeProperty(k){delete this[k]}},classList:{add(){},remove(){}}};
  const anchor={x:315,y:120},expected=zoomView(view,anchor,1.1,.01,8);
  const camera=wheelCamera({svg:{},plane,view,min:.01,max:8,commit(){},rebase(){assert.fail('unexpected rebase')},
    layout:{read:()=>({rect,matrix})},begin:()=>offset});
  t.after(camera.dispose);
  const x=anchor.x*2+83,y=anchor.y*2;
  camera.wheel({clientX:x,clientY:y,deltaY:-120});
  raf();
  const [,tx,ty,k]=plane.style.transform.match(/translate3d\(([^p]+)px,([^p]+)px,0\) scale\(([^)]+)\)/).map(Number);
  assert(Math.abs((x-offset.x)*k+tx-x)<1e-6);
  assert(Math.abs((y-offset.y)*k+ty-y)<1e-6);
  camera.finish();
  assert.deepEqual(view,expected);
  assert.equal(plane.style.transform,undefined);
});

test('every exposed corner fits the overscan, including a carried offset and zoom-out',()=>{
  for(const [width,height] of [[1426,770],[1920,1080],[780,960],[3840,2160]]){
    const gutter=focusGutter({width,height});
    assert(gutter<.42*Math.max(width,height));
    for(const scale of [.66,.72,.9,1,1.2,1.52]){
      for(const x of [-gutter,-50,0,150,gutter])for(const y of [-gutter,0,50,gutter]){
        const limit=Math.max(x/scale,y/scale,(width-x)/scale-width,(height-y)/scale-height);
        assert.equal(zoomBoundary({scale,x,y},width,height,false,gutter),limit>gutter+1e-8);
        assert.equal(zoomBoundary({scale,x,y},width,height,true,gutter),limit>132+1e-8);
      }
    }
  }
});

test('a late crop waits for rest, stale pixels are discarded and a repeated zoom reuses the decoded image',async t=>{
  const requests=[],disposed=[],decodes=[];
  let worker,resized;
  const make=()=>({
    children:[],style:{removeProperty(k){delete this[k]}},classList:{remove(){}},
    append(...args){this.children.push(...args)},
    replaceChildren(...items){this.children=items},
    setAttribute(k,v){this[k]=v},getAttribute(k){return this[k]},
    decode(){decodes.push(this.href);return Promise.resolve()}
  });
  const document={documentElement:{dataset:{}},createElementNS:make,createDocumentFragment:make};
  mock(t,{document,window:{devicePixelRatio:1},
    ResizeObserver:class {constructor(cb){resized=cb} observe(){} disconnect(){}},
    Worker:class {constructor(){worker=this}postMessage(job){requests.push(job)}terminate(){}}
  });
  t.mock.method(URL,'createObjectURL',blob=>blob);
  t.mock.method(URL,'revokeObjectURL',url=>disposed.push(url));
  const holder=make(),source=make(),view={x:0,y:0,scale:1};
  const bounds={x:0,y:0,width:1200,height:800};
  const preview=createChartPreview(holder,source,{viewBox:{baseVal:bounds}},view);
  t.after(preview.dispose);
  resized([{contentRect:bounds}]);
  const answer=i=>worker.onmessage({data:{...requests[i],base:{...bounds,density:1},ms:1,
    images:[{...bounds,blob:'tile'+i}],lines:[],geometryMs:0}});
  preview.render({draw:()=>({bounds,paths:[]}),terrain:{},immediate:true,scale:1});
  await answer(0);
  const atlas=holder.children[0];
  view.scale=4;
  preview.refine();
  preview.moving();
  const response=answer(1);
  await Promise.resolve();
  assert.deepEqual(decodes,['tile0']);
  view.x=-2000;
  preview.still();
  await response;
  assert.deepEqual(decodes,['tile0']);
  assert.equal(requests.length,3);
  await answer(2);
  const tile=holder.children[1];
  assert.equal(tile.href,'tile2');
  view.x=0;view.scale=1;preview.refine();
  assert.equal(tile.style.display,'none');
  view.x=-2000;view.scale=4;preview.refine();
  assert.equal(tile.style.display,undefined);
  assert.equal(holder.children[0],atlas);
  assert.equal(requests.length,3);
  view.x=0;preview.refine();preview.moving();
  const pending=answer(3);
  preview.dispose();
  await pending;
  assert.deepEqual(disposed,['tile0','tile2']);
  assert.equal(requests.length,4);
});

function focusBurst(t,small=true) {
  let time=0,next=0,paints=0,commits=0;
  const frames=new Map(),timers=new Map(),win=new EventTarget();
  win.matchMedia=()=>({matches:false});
  mock(t,{window:win,performance:{now:()=>time},
    requestAnimationFrame(fn){frames.set(++next,fn);return next},
    cancelAnimationFrame(key){frames.delete(key)},
    setTimeout(fn,ms){timers.set(++next,{fn,at:time+ms});return next},
    clearTimeout(key){timers.delete(key)}});
  const view={x:0,y:0,scale:1};
  const plane={style:{removeProperty(k){delete this[k]}},classList:{add(){},remove(){}}};
  const camera=wheelCamera({view,svg:{},plane,min:.01,max:8,
    layout:{read:()=>({matrix:{a:1,d:1,e:0,f:0},rect:{left:0,top:0,width:1400,height:770}})},
    compact:()=>small,rebase(){paints++},commit(){commits++}});
  t.after(camera.dispose);
  function advance(ms){
    time+=ms;
    for(const [id,timer] of timers)if(timer.at<=time){timers.delete(id);timer.fn()}
    for(const [id,fn] of [...frames]){frames.delete(id);fn()}
  }
  const zoom=()=>camera.wheel({clientX:500,clientY:300,deltaY:-120});
  return {zoom,advance,view,plane,win,stats:()=>[paints,commits]};
}

test('near a zoom boundary the SVG can use the requested pose while easing stays anchored',t=>{
  const {zoom,advance,view,plane,win,stats}=focusBurst(t);
  for(let i=0;i<5;i++)zoom();
  advance(44);
  const end=1.1**5,expected=1+(end-1)*(1-Math.exp(-44/19));
  const [,x,y,k]=plane.style.transform.match(/translate3d\(([^p]+)px,([^p]+)px,0\) scale\(([^)]+)\)/).map(Number);
  assert(k<1 && k>1/1.15);
  assert(Math.abs(view.scale-end)<1e-10);
  assert(Math.abs(view.scale*k-expected)<1e-10);
  assert(Math.abs((view.x+500*view.scale)*k+x-500)<1e-10);
  assert(Math.abs((view.y+300*view.scale)*k+y-300)<1e-10);
  advance(32);
  assert.equal(plane.style.transform,undefined);
  win.dispatchEvent(new Event('pointerdown'));
  advance(500);
  assert.deepEqual(stats(),[1,1]);
});

test('short notched wheel pauses share a commit and never delay keyboard picking',t=>{
  const {zoom,advance,win,view,stats}=focusBurst(t);
  zoom();advance(195);zoom();advance(290);zoom();advance(305);
  assert.deepEqual(stats(),[0,0]);
  win.dispatchEvent(new Event('keydown'));
  assert.equal(view.scale,1.1**3);
  advance(700);
  assert.deepEqual(stats(),[0,1]);
});

test('windowed charts retain the 125 ms settle even for a slow wheel',t=>{
  const {zoom,advance,stats}=focusBurst(t,false);
  zoom();advance(130);zoom();advance(130);
  assert.deepEqual(stats(),[0,2]);
});
