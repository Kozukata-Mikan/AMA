import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {createRenderer} from './software-3d.js';
import {softwareWeather} from './software-weather.js';
import {lighting} from './climate.js';
import {windLattice} from './sea-light.js';

const center={x:0,y:0},span=100;
function camera(){
 const camera=new T.OrthographicCamera(-100,100,60,-60,.1,500);
 camera.position.set(0,130,100);camera.lookAt(0,0,0);camera.updateMatrixWorld();
 return camera;
}
function canvas(){
 const ctx={
  createImageData(w,h){return {data:new Uint8ClampedArray(w*h*4)}},
  putImageData(image){this.pixels=image.data},
  drawImage(layer){this.veil=layer.getContext('2d').pixels},
  widths:[],save(){},restore(){},beginPath(){},moveTo(){},lineTo(){},
  stroke(){this.widths.push(this.lineWidth)}
 };
 return {dataset:{},getContext:()=>ctx};
}
test('CPU projection shades the same terrain and switches bounded precipitation without reloading',t=>{
 const saved=globalThis.document;
 globalThis.document={createElement:canvas};
 t.after(()=>{if(saved)globalThis.document=saved;else delete globalThis.document});
 const renderer=createRenderer({},true),cam=camera(),scene=new T.Scene();
 const ground=new T.Mesh(new T.PlaneGeometry(240,240).rotateX(-Math.PI/2),new T.MeshStandardMaterial({color:0x889978}));
 ground.userData.surface='land';scene.add(ground);
 renderer.setSize(240,144);
 const ctx=renderer.domElement.getContext('2d');
 function frame(base,time='12:00',seconds=0,extra={}){
  const data={width:300,height:300,base,time,...extra};
  ctx.widths.length=0;ctx.veil=null;
  renderer.setClimate(data,center,span,seconds,lighting(data,center,seconds));
  renderer.render(scene,cam);
  return ctx.pixels[(72*240+120)*4];
 }
 const noon=frame('clear');
 assert.ok(noon>frame('clear','19:50')&&noon>frame('clear','00:00')*2);
 const rain=frame('heavy-rain');
 assert.ok(rain<noon&&renderer.weatherCount>0&&renderer.weatherCount<=1050);
 assert.ok(ctx.widths.length&&ctx.widths.every(w=>w<=1));
 frame('heavy-snow');
 assert.ok(renderer.weatherCount>0&&ctx.widths.every(w=>w>1));
 const overcast=frame('thunderstorm');
 assert.ok(frame('thunderstorm','12:00',.33)>overcast&&ctx.widths.includes(7));
 frame('light-rain','12:00',0,{fronts:[{...center,radius:180,weather:'dense-fog'}]});
 assert.equal(renderer.weatherCount,0);
 const veil=ctx.veil.slice();
 assert.ok(veil.some((v,i)=>i%4===3&&v>100));
 frame('dense-fog','12:00',1);
 assert.notDeepEqual(veil,ctx.veil);
 assert.equal(frame('typhoon','12:00',.33,{showEffects:false}),noon);
 assert.equal(renderer.weatherCount,0);assert.equal(ctx.veil,null);
 renderer.dispose();
});

test('CPU whitecaps use inverse camera projection and keep clear water and alpha intact',()=>{
 const cam=camera(),vp=new T.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
 const w=640,h=320,noise=windLattice(),depth=new Float32Array(w*h);
 const field=softwareWeather();
 const data={width:400,height:400,fronts:[{x:-60,y:0,radius:35,bearing:38,weather:'typhoon'}]};
 const level=new T.Vector3().project(cam).z;
 depth.fill(level);
 function draw(time,motion=true,covered){
  field.set(data,center,span,time,{...lighting(data,center,time),motion},'standard');
  const bytes=new Uint8ClampedArray(4*w*h);
  field.waves(bytes,depth,w,h,vp,noise,covered);
  return bytes;
 }
 const first=draw(0);
 assert.ok(first.some(v=>v>0));
 for(let i=0;i<depth.length;i++){
  if(i%w>=w/2)assert.equal(first[4*i],0);
  assert.equal(first[4*i+3],0);
 }
 assert.notDeepEqual(first,draw(1));
 assert.deepEqual(first,draw(1,false));
 // A column of occluders affects only its pixels, not adjacent foam.
 const covered=Uint8Array.from(depth,(_,i)=>+(i%w%3===0));
 const clipped=draw(0,true,covered);
 assert.deepEqual(clipped,first.map((byte,i)=>covered[i>>2]?0:byte));
 depth.fill(2);
 assert.ok(draw(1).every(n=>!n));
});

test('stationary receiver reuses only its own opaque pass, keeping live weather and invalidating on movement',t=>{
 const saved=globalThis.document;
 globalThis.document={createElement:canvas};
 t.after(()=>{if(saved)globalThis.document=saved;else delete globalThis.document});
 const renderer=createRenderer({},true),cam=camera(),scene=new T.Scene();
 const land=new T.Mesh(new T.PlaneGeometry(200,200).rotateX(-Math.PI/2),new T.MeshStandardMaterial({color:0x889978}));
 land.userData.surface='land';scene.add(land);
 const data={width:300,height:300,base:'heavy-rain',time:'17:30'};
 const light=lighting(data,center);
 const ctx=renderer.domElement.getContext('2d');
 renderer.setSize(256,160);
 function paint(t,still){
  renderer.setClimate(data,center,span,t,light);renderer.render(scene,cam,still);
  return ctx.pixels.slice();
 }
 const expected=paint(.1,false);
 assert.deepEqual(paint(.1,true),expected);
 const veil=ctx.veil.slice();
 assert.deepEqual(paint(.9,true),expected);
 assert.notDeepEqual(veil,ctx.veil);
 cam.position.x+=70;cam.updateMatrixWorld();
 const moved=paint(1,true);
 assert.notDeepEqual(moved,expected);assert.deepEqual(moved,paint(1,false));
 paint(1,true);scene.remove(land);
 assert.ok(paint(1,false).every(v=>v===0));
 assert.ok(paint(2,true).every(v=>v===0));
 renderer.dispose();land.geometry.dispose();land.material.dispose();
});

test('duel cache survives a transient kick, but never masks a model, camera or opacity change',t=>{
 const saved=globalThis.document;
 globalThis.document={createElement:canvas};
 t.after(()=>{if(saved)globalThis.document=saved;else delete globalThis.document});
 const renderer=createRenderer({},true),scene=new T.Scene();
 const cam=new T.PerspectiveCamera(42,1.6,.1,500);
 cam.position.z=90;cam.updateMatrixWorld();
 const model=new T.Mesh(new T.PlaneGeometry(27,30),new T.MeshBasicMaterial({color:0xfee985}));
 scene.add(model);
 const ctx=renderer.domElement.getContext('2d');
 renderer.setSize(160,100);
 const frame=(mode='duel')=>{renderer.render(scene,cam,mode);return ctx.pixels.slice()};
 const original=frame(false);
 assert.deepEqual(frame(),original);
 const matrices=model.geometry.attributes.position;
 let reads=0;
 Object.defineProperty(model.geometry.attributes,'position',{get(){reads++;return matrices}});
 assert.deepEqual(frame(),original);assert.equal(reads,0);
 cam.projectionMatrix.elements[8]=.15;
 assert.notDeepEqual(frame(),original);assert.ok(reads>0);
 cam.projectionMatrix.elements[8]=0;reads=0;
 assert.deepEqual(frame(),original);assert.equal(reads,0);
 model.position.x+=10;
 const moved=frame();assert.notDeepEqual(moved,original);assert.deepEqual(frame(false),moved);
 frame();model.material.opacity=.3;
 const faded=frame();assert.notDeepEqual(faded,moved);assert.deepEqual(frame(false),faded);
 frame();cam.position.z=140;cam.updateMatrixWorld();
 const resized=frame();assert.notDeepEqual(resized,faded);assert.deepEqual(frame(false),resized);
 renderer.resetReplay();scene.remove(model);
 assert.ok(frame().every(n=>n===0));
 renderer.dispose();model.geometry.dispose();model.material.dispose();
});

test('fixed coast shading reprojects on camera changes and expires with the observed land or light',t=>{
 const saved=globalThis.document;
 globalThis.document={createElement:canvas};
 t.after(()=>{if(saved)globalThis.document=saved;else delete globalThis.document});
 const renderer=createRenderer({},true),cam=camera(),scene=new T.Scene();
 const geom=new T.PlaneGeometry(160,180,12,10).rotateX(-Math.PI/2);
 const land=new T.Mesh(geom,new T.MeshStandardMaterial({color:0x889978}));
 land.userData.surface='land';scene.add(land);renderer.setSize(156,96);
 const ctx=renderer.domElement.getContext('2d');
 function climate(time){
  const data={width:300,height:300,base:'clear',time};
  renderer.setClimate(data,center,span,0,lighting(data,center));
 }
 function frame(){
  land.userData.fixedLight=false;renderer.render(scene,cam);
  const direct=ctx.pixels.slice();
  land.userData.fixedLight=true;renderer.render(scene,cam);
  assert.deepEqual(ctx.pixels,direct);
  return direct;
 }
 climate('11:00');const first=frame();
 cam.position.x=30;cam.lookAt(0,0,0);cam.updateMatrixWorld();
 const second=frame();assert.notDeepEqual(second,first);
 climate('00:50');const night=frame();assert.notDeepEqual(night,second);
 land.geometry=new T.PlaneGeometry(85,60,12,10).rotateX(-Math.PI/2);
 assert.notDeepEqual(frame(),night);
 renderer.dispose();land.geometry.dispose();geom.dispose();land.material.dispose();
});
