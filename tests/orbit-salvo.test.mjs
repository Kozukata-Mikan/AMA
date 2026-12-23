import test from 'node:test';
import {orbitTilt,viewLongitude} from '../tactical-map/orbit-clock.js';
import assert from 'node:assert/strict';
import {drawSalvos,projectSalvo} from '../tactical-map/orbit-salvo.js';

test('salvo coordinates follow the same tilted, spinning sphere as the coastline',()=>{
 for(const offset of [0,1.48,Math.PI,13.6]){
  const center=projectSalvo(offset,orbitTilt,0,offset);
  assert.ok(Math.hypot(center.x,center.y)<1e-12);
  const a=projectSalvo(offset+.4,.1,0,offset);
  assert.ok(Math.abs(a.x-Math.sin(.4)*Math.cos(.1))<1e-12);
  assert.ok(a.y>0);
 }
});

test('surface flashes are occluded, but a high arc may clear the limb',()=>{
 const lon=Math.PI/2+.3;
 assert.equal(projectSalvo(lon,0,0,0),null);
 assert.equal(projectSalvo(lon,0,.01,0),null);
 assert.equal(projectSalvo(Math.PI,0,.3,0),null);
 const edge=projectSalvo(lon,0,.2,0);
 assert.ok(Math.hypot(edge.x,edge.y)>1);
});

// Capture drawing commands without a DOM or dependencies on any actual battle.
function sample(t,tier){
 let depth=0,flashes=0,strokes=0;
 const points=[];
 const gradient={addColorStop(){}};
 const point=(x,y)=>{
  assert.ok(Number.isFinite(x)&&Number.isFinite(y));
  points.push([x,y]);
 };
 const ctx={
  save(){depth++},restore(){depth--},beginPath(){},fillRect(){},fill(){},
  moveTo:point,lineTo:point,stroke(){strokes++},
  createRadialGradient(x,y){flashes++;point(x,y);return gradient},
  createLinearGradient(){return gradient},
  set globalAlpha(n){assert.ok(n>=0&&n<=1)}
 };
 drawSalvos(ctx,258,t,viewLongitude(t),tier);
 assert.equal(depth,0);
 return {strokes,flashes,points};
}
test('launch, arc and reentry samples stay sparse and repeatable across a long orbital hold',()=>{
 for(const t of [.5,.8,1.35,1.9,2.33,2.84,3,3600,86400]){
  const frame=sample(t,'standard');
  assert.ok(frame.strokes>0&&frame.strokes<=12);
  assert.ok(frame.flashes>0&&frame.flashes<24);
  assert.deepEqual(frame,sample(t,'standard'));
  assert.ok(sample(t,'low').points.length<sample(t,'high').points.length);
 }
});
