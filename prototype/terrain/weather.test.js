import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {atmosphere,precipitation} from './weather.js';
import {weatherAlong,maxFronts} from '../../tactical-map/environment-data.js';
import {profiles} from './quality.js';

const origin={x:0,y:0};
const scene=(base,fronts=[])=>({base,fronts,width:1200,height:1200});
const zone=(weather,radius=50,x=0,y=0,bearing=90)=>({weather,x,y,radius,bearing});
function sample(data,{budget=1000,time=.33,span=100,light}={}){
 const p=precipitation(),segments=[];
 p.configure(data,budget);
 const n=p.paint(time,origin,span,null,(...line)=>segments.push(line),light);
 assert.equal(segments.length,n);
 assert.ok(n<=budget);
 return segments;
}

test('rain and snow vary in density, streak length and wind, with deterministic seeking',()=>{
 const rain=['light-rain','heavy-rain','torrential-rain'].map(id=>sample(scene(id)));
 const snow=['light-snow','heavy-snow','blizzard'].map(id=>sample(scene(id)));
 for(const [a,b,c] of [rain,snow])assert.ok(a.length>0&&a.length<b.length&&b.length<c.length);
 assert.ok(snow[2][0][4]-snow[2][0][1]<rain[2][0][4]-rain[2][0][1]);
 for(const bearing of [90,270]){
  const traces=sample(scene('clear',[zone('heavy-rain',300,0,0,bearing)]));
  assert.ok(traces.length>0);
  for(const [x,h,y,ex,eh,ey] of traces){
   assert.ok(eh>h&&Math.abs(y-ey)<1e-8);
   assert.equal(x>ex,bearing===90);
  }
 }
 assert.deepEqual(rain[1],sample(scene('heavy-rain')));
 assert.notDeepEqual(rain[1][0],sample(scene('heavy-rain'),{time:2})[0]);
});

test('lightning is short, local and absent when motion is disabled',()=>{
 const data=scene('clear',[zone('thunderstorm')]);
 const bolts=sample(data).filter(line=>line[8]);
 assert.equal(bolts.length,16);
 assert.equal(bolts.at(-1)[4],0);
 assert.ok(bolts.every(([x,h,y])=>x*x+y*y<=50*50&&h>0));
 assert.ok(sample(data,{time:1}).every(line=>!line[8]));
 assert.deepEqual(sample(data,{light:{motion:false}}),sample(data,{time:0}));
 assert.equal(sample(scene('clear',[zone('thunderstorm',30,500)])).length,0);
});

test('typhoon streaks follow circulation about the local eye',()=>{
 const front=zone('typhoon',75,23,-12);
 const traces=sample(scene('clear',[front]));
 assert.ok(traces.length>0);
 for(const [x,,y,ex,,ey] of traces){
  const u=x-front.x,v=y-front.y;
  assert.ok(Math.abs(u*(x-ex)+v*(y-ey))<1e-8);
  assert.ok(u*(y-ey)-v*(x-ex)>0);
 }
});

test('stronger or later weather masks lines, including dry gaps between endpoints',()=>{
 const data=scene('light-rain',[
  zone('heavy-snow',72),zone('heavy-rain',72),zone('blizzard',28,6),
  zone('dense-fog',12,2),zone('light-snow',100)
 ]);
 const before=structuredClone(data);
 const segments=sample(data);
 assert.deepEqual(data,before);
 assert.deepEqual(new Set(segments.map(s=>s[6])),new Set(['light-snow','light-rain','heavy-rain','blizzard']));
 for(const [x,,y,ex,,ey,id] of segments){
  assert.equal(weatherAlong({weather:data.base},{x,y},{x:ex,y:ey},data.fronts),id);
 }
 const storm=scene('torrential-rain');
 const [x,,y,ex,,ey]=sample(storm,{span:500})[0];
 assert.ok(Math.hypot(ex-x,ey-y)>2);
 const gap=zone('dense-fog',1,(x+ex)/2,(y+ey)/2);
 assert.ok(!sample(scene(storm.base,[gap]),{span:500}).some(s=>s[0]===x&&s[2]===y));
});

test('volume layers share one draw across quality changes and release all resources',()=>{
 const root=new T.Group(),sky=atmosphere(root);
 sky.configure(scene('heavy-snow'),0);
 sky.configure({...scene('heavy-rain'),showEffects:false},100);
 sky.configure(scene('clear'));
 assert.equal(root.children.length,0);
 assert.ok(!sky.active());
 let bank;
 for(const [i,profile] of [profiles.low,profiles.standard,profiles.high].entries()){
  sky.configure(scene('dense-fog'),profile.weather);
  sky.paint(.33,origin,100);
  assert.equal(sky.count,0);
  assert.equal(root.children.length,2);
  bank??=root.children[1];
  assert.equal(root.children[1],bank);
  assert.equal(bank.geometry.instanceCount,i+1);
  const {level}=bank.geometry.attributes;
  for(let j=1;j<=i;j++)assert.ok(level.getX(j)>level.getX(j-1));
 }
 const fronts=Array.from({length:maxFronts},(_,i)=>zone('typhoon',90,i*4));
 sky.configure(scene('heavy-snow',fronts),profiles.high.weather);
 sky.paint(.33,origin,100);
 assert.equal(bank.geometry.instanceCount,(maxFronts+1)*3);
 assert.ok(sky.count>0&&sky.count<=profiles.high.weather);
 assert.equal(root.children[0].geometry.drawRange.count,sky.count*2);
 sky.configure(null);
 assert.ok(root.children.every(m=>!m.visible));
 assert.equal(sky.count,0);
 sky.dispose();
 assert.equal(root.children.length,0);
});
