import {test} from 'node:test';
import assert from 'node:assert/strict';
import {raster,softwareProfile} from './software-3d.js';
import {profiles} from './quality.js';

test('software depth projection covers two joined triangles and rejects hidden fragments',()=>{
 const pixels=new Uint32Array(16),depth=new Float32Array(16).fill(2);
 const draw=raster(4,4,pixels,depth);
 const a={x:0,y:0,z:.2},b={x:4,y:0,z:.2},c={x:4,y:4,z:.2},d={x:0,y:4,z:.2};
 draw(a,b,c,1);draw(d,c,a,1);
 assert.deepEqual([...pixels],Array(16).fill(1));
 for(const z of [.9,1.2,-1.1])draw({...a,z},{...b,z},{...c,z},2);
 assert.deepEqual([...pixels],Array(16).fill(1));
 draw({...c,z:-.1},{...b,z:-.1},{...a,z:-.1},3);
 assert.equal(pixels[3],3);assert.equal(pixels[12],1);
 draw({...a,x:-42},{...b,x:-1},{...c,x:-2},4);assert.ok(!pixels.includes(4));
});

test('compatibility keeps geometry at standard quality without GPU-only passes',()=>{
 const adapted=softwareProfile(profiles.standard);
 assert.equal(adapted.reflection,0);assert.equal(adapted.shadow,0);
 assert.ok(adapted.detail>0&&adapted.detail<profiles.standard.detail);
 assert.ok(profiles.standard.reflection>0);
 assert.equal(softwareProfile(profiles.low).detail,0);
});

import {srgbByte} from './software-3d.js';
import {Color} from 'three';
test('software transfer agrees with Three at channel thresholds and overbright levels',()=>{
 const tone=new Color();
 for(let i=-500;i<=70000;i++){
  const linear=i/65536;
  assert.equal(srgbByte(linear),tone.setRGB(linear,0,0).getHex()>>>16);
 }
});

test('projected row reuse preserves coverage at half pixels and clipped depths',()=>{
 const w=17,h=11;
 const make=projected=>{
  const rgba=new Uint32Array(w*h),depth=new Float32Array(w*h).fill(2);
  const paint=raster(w,h,rgba,depth,projected);
  return {paint,rgba,depth};
 };
 const slow=make(false),fast=make(true);
 let seed=42;
 const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 function vertex(){
  const x=Math.round((random()*2-.5)*w*2)/2,y=Math.round((random()*2-.5)*h*2)/2;
  const z=3*random()-1.5;
  return {x,y,z,row:Math.min(h,Math.max(0,Math.ceil(y-.5)))};
 }
 for(let i=1;i<=250;i++){
  const a=vertex(),b=vertex(),c=vertex();
  slow.paint(a,b,c,i);fast.paint(a,b,c,i);
  assert.deepEqual(fast.rgba,slow.rgba);
  assert.deepEqual(fast.depth,slow.depth);
  assert.ok(fast.depth.every(z=>z===2||z>=-1&&z<=1));
 }
});
