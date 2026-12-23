import test from 'node:test';
import assert from 'node:assert/strict';
import {daylight,lighting,weatherAt,weatherZones,weatherProfile,lightning} from './climate.js';
import {surfaceWeather} from './sea-weather.js';
import {WEATHER_GROUPS,weatherAlong,maxFronts,getTimePeriod} from '../../tactical-map/environment-data.js';

const time=n=>[Math.floor(n/60)%24,n%60].map(v=>String(v).padStart(2,'0')).join(':');
const ids=WEATHER_GROUPS.flatMap(g=>g.options.map(option=>option[0]));
const point={x:5,y:0};
const disk=(weather,bearing=90)=>({weather,x:1,y:3,radius:5,bearing});

test('all 1440 minutes, period boundaries and midnight change smoothly without advancing the clock',()=>{
 const at=n=>daylight(Object.freeze({time:time(n),period:getTimePeriod(time(n)).id}));
 for(let i=0;i<1440;i++){
  const a=at(i),b=at(i+1);
  const distance=Math.hypot(...a.solar.map((v,k)=>v-b.solar[k]));
  assert.ok(Math.abs(Math.hypot(...a.solar)-1)<1e-10);
  assert.ok(distance>0&&distance<.01,time(i));
  assert.ok(Math.abs(a.night-b.night)<.02&&Math.abs(a.dusk-b.dusk)<.02);
  assert.ok(Math.abs(a.palette[4]-b.palette[4])<.03);
  for(let k=0;k<4;k++)for(const shift of [0,8,16]){
   assert.ok(Math.abs((a.palette[k]>>shift&255)-(b.palette[k]>>shift&255))<=4);
  }
 }
 assert.ok(at(270).solar[0]>0&&at(1170).solar[0]<0);
 assert.ok(at(720).palette[4]>at(0).palette[4]);
 assert.notDeepEqual(at(720).palette,at(810).palette);
 assert.deepEqual(daylight({period:'night'}),at(0));
 assert.deepEqual(daylight({time:'20:15',period:'day'}),at(1215));
});

test('HUD, model and surface agree on every pair of front types, including boundary ties',()=>{
 const uniforms={},upload=surfaceWeather(uniforms);
 for(const base of ['clear','cloudy','heavy-rain','blizzard','typhoon']){
  for(const a of ids.slice(1))for(const b of ids.slice(1)){
   const fronts=Object.freeze([disk(a),disk(b,270)]);
   const data={base,fronts},winner=weatherAlong({weather:base},point,point,fronts);
   assert.equal(weatherAt(data,point),winner);
   assert.equal(weatherZones(data).at(-1).weather,winner);
   const light=lighting(data,point);
   assert.equal(light.weather,winner);
   upload(data);
   const last=(uniforms.zoneCount.value-1)*4;
   assert.ok(Math.abs(uniforms.zoneSea.value[last+1]-weatherProfile(winner).wind)<1e-6);
   assert.equal(weatherAt(data,{x:5.01,y:0}),base);
   if(winner===b&&b!=='typhoon')assert.equal(light.bearing,270);
  }
 }
 upload({base:'high-temperature',fronts:Array.from({length:maxFronts},()=>disk('thunderstorm'))});
 assert.equal(uniforms.zoneCount.value,maxFronts+1);
 upload({base:'clear'});
 assert.equal(uniforms.zoneCount.value,0);
});

test('wind, local lightning and weather switches are independent of solar time',()=>{
 const raw={time:'20:15',base:'clear',fronts:[disk('thunderstorm')]};
 assert.ok(lighting(raw,point,.33).flash>.99);
 assert.equal(lighting(raw,{x:6,y:0},.33).flash,0);
 assert.equal(lightning(1),0);
 const off={...raw,showEffects:false};
 assert.equal(lighting(off,point,.33).flash,0);
 assert.deepEqual(weatherZones(off),[]);
 assert.deepEqual(lighting(off,point).solar,lighting(raw,point).solar);
 const winds=['icing','clear','light-rain','heavy-rain','torrential-rain','typhoon'].map(id=>weatherProfile(id).wind);
 assert.ok(winds.every((n,i)=>!i||n>winds[i-1]));
});

test('celestial effects follow campaign minutes, not viewer time or stale period labels',()=>{
 for(const id of ['full-moon','aurora','meteor-shower']){
  for(const t of ['03:59','04:00','05:29','05:30','19:00','19:01','20:30','20:31','00:00']){
   const scene={base:id,time:t,period:'day'},period=getTimePeriod(t).id;
   const expected=period==='night'||(id!=='full-moon'&&period!=='day')?id:'clear';
   assert.equal(lighting(scene,point).weather,expected);
   assert.equal(lighting({...scene,showEffects:false},point).weather,'clear');
   assert.equal(weatherZones({...scene,base:'clear',fronts:[disk(id)]}).length,expected==='clear'?0:1);
  }
 }
 assert.ok(lighting({base:'full-moon',time:'22:30'}).palette[4]>lighting({base:'clear',time:'22:30'}).palette[4]);
});
