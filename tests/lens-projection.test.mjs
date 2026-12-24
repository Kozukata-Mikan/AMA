import test from 'node:test';
import assert from 'node:assert/strict';
import {lensProjection} from '../tactical-map/lens-projection.js';

function chart(){
 const calls={root:0,native:0,rect:0};
 const root={a:1.25,b:0,c:0,d:1.25,e:100,f:35};
 const bounds={left:0,top:35,width:1450,height:812.5};
 const fallback={a:7,e:-100,f:200};
 const plane={style:{}};
 const transforms=[{type:2,matrix:{e:500,f:325}},{type:3,matrix:{a:1,d:1}}];
 const viewport={
  transform:{baseVal:{get length(){return transforms.length},getItem:i=>transforms[i]}},
  getScreenCTM(){calls.native++;return fallback}
 };
 const svg={
  parentElement:plane,
  getScreenCTM(){calls.root++;return {...root}},
  getBoundingClientRect(){calls.rect++;return {...bounds}}
 };
 return {calls,root,bounds,fallback,plane,transforms,...lensProjection(svg,viewport)};
}

test('lens uses SVG precision, letterboxing and translated coordinates without a layout read per frame',()=>{
 const {read,calls,root,transforms,invalidate}=chart();
 assert.deepEqual(read().matrix,{a:1.25,e:725,f:441.25});
 for(let n=1;n<100;n++){
  const x=transforms[0].matrix.e=Math.fround(n*.123-20);
  const y=transforms[0].matrix.f=Math.fround(35-n*.34);
  const k=transforms[1].matrix.a=transforms[1].matrix.d=Math.fround(1.1**(n%5));
  assert.deepEqual(read().matrix,{a:1.25*k,e:100+1.25*x,f:35+1.25*y});
 }
 assert.deepEqual(calls,{root:1,native:0,rect:1});
 root.e=330;
 invalidate();
 assert.equal(read().matrix.e,330+1.25*transforms[0].matrix.e);
 assert.deepEqual(calls,{root:2,native:0,rect:2});
});

test('in-flight planes, hidden charts and unexpected transform lists use native projection without poisoning the cache',()=>{
 const {read,calls,bounds,plane,transforms,fallback}=chart();
 bounds.width=0;
 assert.equal(read().matrix,fallback);
 bounds.width=1450;
 const actual=read();
 plane.style.transform='translate3d(38px,2px,0) scale(.75)';
 assert.equal(read().matrix,fallback);
 plane.style.transform='';
 assert.deepEqual(read(),actual);
 transforms[1].matrix.d=.8;
 assert.equal(read().matrix,fallback);
 transforms.pop();
 assert.equal(read().matrix,fallback);
 assert.deepEqual(calls,{root:2,native:4,rect:6});
});

test('a resident chart sizes captions for the SVG pose, ignoring the temporary easing transform',()=>{
 const {read,plane,calls,root,bounds,fallback}=chart();
 plane.style.transform='translate3d(15px,7px,0) scale(.95)';
 const frame={matrix:root,rect:bounds};
 assert.deepEqual(read(frame),{bounds,matrix:{a:1.25,e:725,f:441.25}});
 assert.deepEqual(calls,{root:0,native:0,rect:0});
 assert.equal(read().matrix,fallback);
 plane.style.transform='';
 assert.deepEqual(read(),read(frame));
});
