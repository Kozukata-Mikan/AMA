import {test} from 'node:test';
import assert from 'node:assert/strict';
import {windLattice} from './sea-light.js';
import {seaFlecks} from './software-3d.js';
import {lighting} from './horizon.js';

test('the 16 KiB sky and water field is reproducible across scenes',()=>{
 const a=windLattice(), b=windLattice();
 assert.equal(a.byteLength,16384);
 assert.deepEqual(a,b);
 assert.notEqual(a.buffer,b.buffer);
 assert.equal(new Set(a).size,256);
});

test('compatibility highlights respect ocean coverage, transparency and light bearing',()=>{
 const w=640,h=256,depth=new Float32Array(w*h).fill(2),wind=windLattice();
 function shine(lane,power){
  const data=new Uint8ClampedArray(w*h*4);
  for(let i=3;i<data.length;i+=4)data[i]=100;
  seaFlecks(data,depth,w,h,wind,lane,power,{r:1,g:.6,b:.4});
  let light=0;
  for(let i=0;i<depth.length;i++){
   if(depth[i]===2&&data[i*4])assert.fail('highlight escaped water depth');
   if(data[i*4+3]!==100)assert.fail('highlight changed opacity');
   light+=data[i*4];
  }
  return light;
 }
 assert.equal(shine(80,190),0);
 for(let y=0;y<h;y++)depth.fill(.8,y*w,y*w+w/2);
 assert.ok(shine(80,190)>shine(80,40));
 assert.equal(shine(580,190),0);
});

test('local fog attenuates sunlight without changing solar period',()=>{
 const front={weather:'fog',x:8,y:9,radius:6};
 const event={period:'dusk',base:'clear',fronts:[front]};
 const outside=lighting(event,{x:1,y:9}),inside=lighting(event,{x:2,y:9});
 assert.equal(outside.cover,0);
 assert.ok(inside.cover>.9);
 assert.deepEqual(inside.palette,outside.palette);
 assert.notDeepEqual(inside.palette,lighting({period:'night'},front).palette);
});
