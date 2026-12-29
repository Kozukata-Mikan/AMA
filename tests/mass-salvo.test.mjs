import test from 'node:test';
import assert from 'node:assert/strict';
import {planSalvo} from '../tactical-map/representative-salvo.js';
import {replayMs,salvoTime} from '../tactical-map/salvo-clock.js';
import {replayShots} from '../tactical-map/battle-replay-data.js';
import {getGuidanceKind} from '../tactical-map/weapon-profile-runtime.js';
import {journalEntries} from '../tactical-map/replay-journal.js';

const units=Array.from({length:300},(_,i)=>({
  instanceId:'u'+i,name:'U'+i,side:i<150?'ally':'enemy',
  branch:['navy','air','army'][Math.floor(i/50)%3],observationLevel:'identified',
  x:i<150?-50:50,y:i%50,z:0
}));
function volley(){
  return units.map(({instanceId},i)=>({
    actorId:instanceId,targetId:'u'+((i<150?150:0)+(i+1)%150),
    weapon:'W'+i,guidance:['抛射','雷达','平射','数控','射线','惯性','平射（水下）'][i%7],
    ...(i<150?{ammoCost:1}:{}),hits:i%3===0?1:0
  }));
}
function prepare(events,scene=units){
  const visual=replayShots(events);
  const raw=visual.map(e=>{
    const {id:kind,large,underwater}=getGuidanceKind(e.guidance);
    return Object.freeze({...e,kind,large,underwater,skipFlash:e.skipFlash||e.ram});
  });
  return planSalvo(Object.freeze(raw),scene,visual);
}
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+' vs '+b);

test('300 mixed lanes form repeatable waves while keeping local flash, beam and impact clocks',()=>{
  const records=volley(),original=structuredClone(records);
  const p=prepare(records);
  assert.equal(p.mass,true);
  assert.equal(p.mainMs,p.last+1058);
  assert.ok(p.mainMs<6100);
  assert.equal(p.shots.length,300);
  const times=p.shots.map(s=>s.timing.arrival).sort((a,b)=>a-b);
  assert.equal(new Set(times).size,300);
  assert.ok(times.at(-1)-times[0]>2000);
  assert.ok(times[0]<1242&&times.at(-1)>2300);
  for(const [i,shot] of p.shots.entries()){
    const {start,arrival,mass}=shot.timing,event=records[i];
    assert.equal(mass,true);
    assert.ok(salvoTime(0,shot)<.04);
    assert.ok(arrival-start>400);
    near(salvoTime(start,shot),.085);
    near(salvoTime(arrival,shot),.7);
    near(replayMs(p.resultClock(event)),arrival);
    near(salvoTime(replayMs(p.launchClock(event)),shot),shot.kind==='ray'?.085:.04);
    assert.equal(shot.hits,event.hits);
    assert.equal(shot.ammoCost,event.ammoCost);
  }
  assert.deepEqual(p.shots,prepare(records).shots);
  assert.deepEqual(records,original);
  const inverted=prepare(records.map(e=>({...e,hits:1-e.hits})));
  assert.deepEqual(inverted.shots.map(s=>s.timing),p.shots.map(s=>s.timing));
  const rows=journalEntries(records,new Map(units.map(u=>[u.instanceId,u])),'ally',p.resultClock,p.launchClock);
  const results=rows.filter(r=>r.own&&r.hit!==undefined);
  assert.equal(results.length,300);
  assert.equal(results.filter(r=>r.hit).length,100);
  near(replayMs(results.at(-1).t),p.last);
});

test('unconfirmed contacts do not contribute a schedule or change the known waves',()=>{
  const known=volley().slice(0,24);
  const base=known[0],scene=[...units,
    {instanceId:'a',observationLevel:'shadow',x:4,y:10},
    {instanceId:'b',observationLevel:'classified',x:3,y:1}];
  const hidden=[{...base,actorId:'a',ram:true},{...base,targetId:'b'},
    {...base,skipFlash:true},{...base,pendingImpact:true}];
  const small=prepare(known.slice(1).concat(hidden),scene);
  assert.equal(small.mass,false);
  assert.equal(small.mainMs,2300);
  const p=prepare(known.concat(hidden),scene);
  assert.deepEqual(p.shots.slice(0,24).map(s=>s.timing),prepare(known).shots.map(s=>s.timing));
  for(const [i,e] of hidden.entries()){
    assert.equal(p.shots[24+i].timing,undefined);
    assert.equal(p.launchClock(e),undefined);
    assert.equal(p.resultClock(e),undefined);
  }
});

test('separate journal bursts, grouped salvos, ramming and two-turn ballistic legs keep their own identities',()=>{
  const shared={actorId:'u0',targetId:'u150',guidance:'抛射',weapon:'deck',ammoCost:2,hits:1};
  const repeated={actorId:'u83',targetId:'u240',guidance:'平射',weapon:'air',hits:1};
  const ram={...repeated,weapon:'衝突',ram:true};
  const up={actorId:'u0',targetId:'u20',guidance:'慣性（大型）',weapon:'IC',pendingImpact:true,hits:0};
  const down={actorId:'u21',targetId:'u150',guidance:'慣性（大型）',weapon:'IC',reentry:true,
    hits:1,blast:{index:0,center:{x:12,y:30,z:0},radius:24}};
  const first=[shared,{...shared},{...shared,cue:'equipment'},repeated,{...repeated},ram,up,
    down,{...down,targetId:'u151'},{...down,targetId:null,hits:0,blast:{...down.blast,index:1}}];
  const p=prepare(first.concat(volley().slice(30,60)));
  assert.ok(p.mass);
  assert.equal(p.shots[0].ammoCost,4);
  assert.equal(p.shots[0].hits,2);
  assert.equal(p.resultClock(first[0]),p.resultClock(first[1]));
  assert.notEqual(p.resultClock(first[0]),p.resultClock(first[2]));
  assert.notEqual(p.resultClock(first[3]),p.resultClock(first[4]));
  assert.ok(p.launchClock(ram)>0&&p.resultClock(ram)>p.launchClock(ram));
  assert.ok(p.launchClock(up)>0);
  assert.equal(p.resultClock(up),undefined);
  assert.equal(p.resultClock(down),p.resultClock(first[8]));
  assert.notEqual(p.resultClock(down),p.resultClock(first[9]));
  assert.equal(p.shots.filter(s=>s.blast).length,2);
  assert.equal(p.shots.find(s=>s.blast?.index===0).hits,2);
});

test('thousands of identical-range lanes have a bounded playback envelope',()=>{
  const e=volley()[51];
  const p=prepare(Array.from({length:5000},()=>({...e})));
  assert.equal(p.shots.length,5000);
  assert.ok(p.mainMs<=6100);
  assert.ok(p.shots.every(s=>s.timing.start>=150&&s.timing.arrival>s.timing.start+400));
});
