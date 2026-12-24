import test from 'node:test';
import assert from 'node:assert/strict';
import {chartRegion,detailRegion,meshTiles} from '../tactical-map/chart-mesh.js';
import {createChartPreview} from '../tactical-map/chart-camera-preview.js';
import {cameraLayout} from '../tactical-map/chart-gesture.js';

test('the visible region covers letterboxed areas and device pixels',()=>{
  const box={x:50,y:-30,width:800,height:600};
  const view={x:50,y:70,scale:2};
  assert.deepEqual(chartRegion(view,{width:2400,height:1200,box,dpr:1.25}),
    {x:-100,y:-50,width:600,height:300,density:5});
  assert.deepEqual(chartRegion(view,{width:800,height:800,box,dpr:2}),
    {x:0,y:-100,width:400,height:400,density:4});
});

test('the atlas covers fit-to-view, with overscan and reuse for deep zoom',()=>{
  const atlas={x:0,y:0,width:600,height:300,density:3};
  const view={x:200,y:80,width:120,height:80,density:5};
  assert.equal(detailRegion(atlas,{...view,density:3}),null);
  assert.equal(detailRegion(atlas,{...view,x:605}),null);
  const inset=detailRegion(atlas,view);
  assert(inset.density>=view.density && inset.x<view.x && inset.y<view.y);
  assert.equal(detailRegion(atlas,{...view,x:205,density:5.25},inset),inset);
  assert.notEqual(detailRegion(atlas,{...view,density:7},inset),inset);
  assert.notEqual(detailRegion(atlas,{...view,x:240},inset),inset);
  assert.equal(detailRegion(atlas,{...view,x:-20,y:-10}).x,0);
  assert.equal(detailRegion(atlas,{...view,density:2},inset),null);
});

test('a clipped edge does not trigger unbounded re-refinement on a fractional viewport',()=>{
  const atlas={x:-200,y:0,width:600,height:300,density:1};
  const view={x:-160.13,y:8.11,width:530,height:278,density:11};
  const inset=detailRegion(atlas,view);
  const rounded={...inset,width:inset.width-1e-12};
  assert.equal(detailRegion(atlas,view,rounded),rounded);
});

test('4K and high DPI tiles fully cover the inset without exceeding surface limits',()=>{
  for(const [w,h] of [[3840,2160],[7680,4320],[2160,3840]]){
    const region={x:3,y:5,width:w/8,height:h/8,density:8};
    const tiles=meshTiles(region);
    assert(tiles.length>1);
    let area=0;
    for(const tile of tiles){
      assert(tile.pixels.width<=2560 && tile.pixels.height<=2048);
      assert(tile.pixels.width>=tile.width*8 && tile.pixels.height>=tile.height*8);
      area+=tile.width*tile.height;
    }
    assert(Math.abs(area-region.width*region.height)<1e-6);
  }
  assert.throws(()=>meshTiles({width:1,height:10,density:Infinity}),RangeError);
});

test('only stationary camera layouts are cached and layout changes invalidate them',t=>{
  let reads=0,resize,disconnected=false;
  const win=new EventTarget();
  const globals={window:win,ResizeObserver:class {
    constructor(fn){resize=fn}
    observe(){}
    disconnect(){disconnected=true}
  }};
  for(const [key,value] of Object.entries(globals)){
    const original=Object.getOwnPropertyDescriptor(globalThis,key);
    Object.defineProperty(globalThis,key,{value,configurable:true});
    t.after(()=>original?Object.defineProperty(globalThis,key,original):delete globalThis[key]);
  }
  const svg={getScreenCTM(){reads++;return {a:1,d:1}}};
  const plane={style:{},getBoundingClientRect:()=>({width:200,height:100})};
  const layout=cameraLayout(svg,plane);
  assert.equal(layout.read(),layout.read());
  assert.equal(reads,1);
  for(const event of ['scroll','resize','fullscreenchange','pageshow']){
    const old=layout.read();
    win.dispatchEvent(new Event(event));
    assert.notEqual(layout.read(),old);
  }
  resize();
  plane.style.transform='scale(2)';
  assert.notEqual(layout.read(),layout.read());
  delete plane.style.transform;
  assert.equal(layout.read(),layout.read());
  layout.dispose();
  assert(disconnected);
});

test('worker keeps only the newest projection, discards late decodes and restores current vectors on failure',async t=>{
  let worker,resolveDecode,draws=0,terminated=0,created=0;
  const messages=[],revoked=[];
  const element=()=>({
    attributes:{},children:[],classList:{remove(){}},
    replaceChildren(...children){this.children=children},
    setAttribute(k,v){this.attributes[k]=v},
    getAttribute(k){return this.attributes[k]},
    decode(){return new Promise(resolve=>{resolveDecode=resolve})}
  });
  const document={documentElement:{dataset:{}},createElementNS:element,createDocumentFragment:element};
  const globals={document,window:{devicePixelRatio:1.25},
    ResizeObserver:class{observe(){} disconnect(){}},
    Worker:class {
      constructor(){worker=this}
      postMessage(job){messages.push(job)}
      terminate(){terminated++}
    }
  };
  for(const [key,value] of Object.entries(globals)){
    const original=Object.getOwnPropertyDescriptor(globalThis,key);
    Object.defineProperty(globalThis,key,{value,configurable:true});
    t.after(()=>original?Object.defineProperty(globalThis,key,original):delete globalThis[key]);
  }
  t.mock.method(URL,'createObjectURL',()=>String(++created));
  t.mock.method(URL,'revokeObjectURL',key=>revoked.push(key));
  const source=element(),holder=element();
  const preview=createChartPreview(holder,source,{}, {x:0,y:0,scale:1});
  t.after(preview.dispose);
  function change(relief){
    preview.render({draw(){
      draws++;
      source.replaceChildren(relief);
      return {paths:[],bounds:{width:10,height:20}};
    },terrain:{},scale:1,relief,immediate:true});
  }
  function respond(index,failed=false){
    return worker.onmessage({data:{...messages[index],images:[{}],lines:[],ms:1,geometryMs:0,failed}});
  }
  change(1);
  const stale=respond(0);
  change(2);
  change(5);
  assert.equal(messages.length,1);
  resolveDecode();
  await stale;
  assert.deepEqual(revoked,['1']);
  assert.deepEqual(source.children,[5]);
  assert.deepEqual(messages.map(m=>m.relief),[1,5]);
  const latest=respond(1);
  resolveDecode();
  await latest;
  assert.equal(source.children[0],holder);
  assert.equal(holder.children.length,1);
  change(10);
  await respond(2,true);
  assert.deepEqual(revoked,['1','2']);
  assert.equal(terminated,1);
  assert.deepEqual(source.children,[10]);
  assert.equal(draws,5);
  change(20);
  assert.equal(messages.length,3);
  assert.deepEqual(source.children,[20]);
});
