import test from 'node:test';
import assert from 'node:assert/strict';
import {roles} from './concept-kit.js';
import {tones,surface,horizon,conditions,accent} from './study-atmosphere.js';
import {defaults,layoutMesh,specimen} from './study-model.js';

test('finish presets cover every paint slot and distinguish all three sides',()=>{
 for(const [style,list] of tones.entries()){
  assert.equal(list.length,roles.length);
  assert.equal(new Set(['ally','enemy','neutral'].map(s=>accent(style,s))).size,3);
 }
});
test('lighting backgrounds are repeatable and do not depend on faction or equipment',()=>{
 function render(draw){
  let pixels;
  const c={createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),putImageData:img=>pixels=img.data};
  draw(c);return pixels;
 }
 for(const [index] of conditions.entries()){
  for(const kind of ['navy','air','army','horizon']){
   const paint=kind==='horizon'?c=>horizon(c,48,26,index):c=>surface(c,48,26,kind,index);
   const a=render(paint);
   assert.deepEqual(a,render(paint));
   assert.ok(new Set(a).size>40);
   assert.ok(a.every((v,i)=>i%4!==3||v===255));
  }
 }
});
test('the material study keeps colour accents small on the three default specimens',()=>{
 for(const [branch,design] of Object.entries(defaults)){
  const {model:m}=layoutMesh(specimen(branch,design));
  let total=0,paint=0;
  for(const [t,name] of m.materials.entries()){
   const [a,b,c,d,e,f,g,h,i]=m.positions.slice(t*9,t*9+9);
   const area=Math.hypot((e-b)*(i-c)-(h-b)*(f-c),(g-a)*(f-c)-(d-a)*(i-c),(d-a)*(h-b)-(e-b)*(g-a))*.5;
   total+=area;if(name==='mark')paint+=area;
  }
  assert.ok(paint>0&&paint/total<.035,branch+' '+paint/total);
 }
});
