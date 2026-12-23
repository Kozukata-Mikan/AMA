import test from 'node:test';
import assert from 'node:assert/strict';
import {source} from './fixtures.mjs';
import {resetDatabase} from './save-test-environment.mjs';
import {
  WEATHER_GROUPS,activeWeather,advanceEnvironment,getWeatherInfo,
  normalizeEnvironment,weatherAlong,weatherFronts,localEnvironment,seaSpeedFactor
} from '../tactical-map/environment-data.js';
import {weatherScene} from '../tactical-map/weather-map.js';
import {getReconConditions} from '../tactical-map/ship-runtime.js';
import {getHitModifiers} from '../tactical-map/weapon-hit-runtime.js';
import {assertAircraftLaunchTime} from '../tactical-map/aviation-time.js';
import {createSimulation,openSimulation,importSimulationSave} from '../tactical-map/simulation-store.js';

const phenomena=['aurora','meteor-shower','full-moon'];
const terrain={width:101,height:101};
const origin={x:0,y:0};
const front=(weather,speed=0)=>({...origin,weather,radius:19,bearing:90,speed,duration:48});

test('each celestial option is white, with the same time, fire, recon, sea and flight rules as clear skies',()=>{
 const white=WEATHER_GROUPS.find(g=>g.level==='white').options;
 assert.deepEqual(white.map(([id])=>id),['clear',...phenomena]);
 for(const weather of phenomena){
  assert.equal(getWeatherInfo(weather).level,'white');
  for(const time of ['03:59','04:00','05:29','05:30','19:00','19:01','20:30','20:31','23:59','00:00']){
   const env={weather,time},clear={time,weather:'clear'};
   const night=time<'04:00'||time>='20:31';
   const visible=weather==='full-moon'?night:time<'05:30'||time>='19:01';
   const expected=visible?weather:'clear';
   assert.equal(activeWeather(weather,time),expected);
   assert.equal(weatherScene(env,terrain).base,expected);
   assert.equal(weatherAlong(env,origin),expected);
   assert.equal(localEnvironment(env,origin).weather,expected);
   const {weather:info,...conditions}=getReconConditions(env);
   assert.equal(info.id,expected);
   assert.deepEqual({...conditions,weather:getWeatherInfo('clear')},getReconConditions(clear));
   for(const guidance of ['direct','lobbed','radar','inertial']){
    assert.deepEqual(getHitModifiers({guidance,environment:env}),getHitModifiers({guidance,environment:clear}));
   }
   assert.equal(seaSpeedFactor(normalizeEnvironment({...env,climate:{slowShips:true,fronts:[]}}),origin),1);
   const launch=()=>assertAircraftLaunchTime({environment:env},{});
   if(time>='05:30'&&time<='19:00')assert.doesNotThrow(launch);
   else assert.throws(launch,/白昼/);
  }
 }
});

test('weather forecasts use the future time and moving front position across dawn, dusk and midnight',()=>{
 const env=normalizeEnvironment({time:'18:45',weather:'full-moon',climate:{
  fronts:[front('aurora',2),front('meteor-shower',2),front('full-moon',2)]
 }});
 for(const n of [0,1,4,11,19,22,31]){
  const forecast=advanceEnvironment(env,n*30);
  const fronts=weatherFronts(env,n);
  assert.deepEqual(fronts,weatherFronts(forecast));
  assert.equal(activeWeather(env.weather,env.time,n),weatherScene(forecast,terrain).base);
  for(const f of fronts)assert.equal(f.x,2*n);
 }
 assert.deepEqual(weatherFronts(env),[]);
 assert.deepEqual(weatherFronts(env,1).map(f=>f.weather),phenomena.slice(0,2));
 assert.equal(weatherAlong(advanceEnvironment(env,30),origin),'meteor-shower');
 assert.equal(weatherAlong(advanceEnvironment(env,120),origin),'full-moon');
 assert.equal(weatherFronts(env,22).length,0);
 assert.equal(env.climate.age,0);
 assert.equal(env.weather,'full-moon');
 const storm=normalizeEnvironment({time:'00:00',weather:'aurora',climate:{
  fronts:[front('typhoon'),front('full-moon')]
 }});
 assert.equal(weatherAlong(storm,origin),'typhoon');
 assert.equal(weatherAlong(storm,{x:20,y:0}),'aurora');
 assert.equal(weatherScene(storm,terrain,false).base,'clear');
});

test('a dormant celestial setting survives turn advancement, save export and reimport',async()=>{
 await resetDatabase();
 globalThis.localStorage={getItem:()=>null,setItem(){}};
 const s=source();
 s.environment={weather:'full-moon',time:'20:15',climate:{fronts:[front('meteor-shower')]}};
 const id=await createSimulation(s,()=>({valid:true})),store=await openSimulation(id);
 assert.equal(weatherScene(store.getSceneSnapshot().environment,terrain).base,'clear');
 await store.beginMovement();await store.resolveMovement();
 for(let i=0;i<6;i++)await store.settleAttackPhase(store.getSceneSnapshot().revision);
 await store.finishSpecialPhase(store.getSceneSnapshot().revision);
 await store.finishTurn(store.getSceneSnapshot().revision);
 const copy=await openSimulation(await importSimulationSave(await store.exportSaveJSON()));
 const env=copy.getSceneSnapshot().environment;
 assert.deepEqual(env,advanceEnvironment(s.environment,30));
 assert.equal(weatherScene(env,terrain).base,'full-moon');
 assert.equal(weatherScene(advanceEnvironment(env,540),terrain).base,'clear');
 assert.equal(weatherScene(advanceEnvironment(env,1440),terrain).base,'full-moon');
});
