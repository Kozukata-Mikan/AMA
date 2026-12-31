import test from 'node:test';
import assert from 'node:assert/strict';
import {ship} from './fixtures.mjs';
import {buildPhaseReplay} from '../tactical-map/battle-replay-data.js';
import {directEngagement} from '../tactical-map/engagement-director.js';
import {journalRows} from '../tactical-map/engagement-log.js';

function scene(ids){
 const instances=ids.split('').map((id,i)=>{
  const own=id===id.toLowerCase(),u=ship(id,own?'ally':'enemy',own?-15:15);
  u.branch=u.snapshot.branch='air';u.heading=own?90:270;u.y=i;u.altitude=15;
  u.observationLevel='identified';u.observationOwn=own;
  u.aircraftState={mission:'airborne',status:'operational'};
  return u;
 });
 return {turn:{number:1,phaseId:'order-3'},instances,groups:[],settlementRuntime:{attackRecords:[]}};
}
function duel(left,right){
 return {left:[...left],right:[...right],outcome:'left',heads:[4,2],
  shots:[{actorId:left[0],targetId:right[0],hitCount:1,role:'主動武器'},
         {actorId:right[0],targetId:left[0],hitCount:0,role:'自衛武器'}],
  applications:[{before:{status:'operational'},after:{status:'destroyed'}}]};
}
function project(state,...groups){
 state.airCombatRuntime={records:groups.map(duels=>({turnNumber:state.turn.number,phaseId:state.turn.phaseId,duels}))};
 const text=JSON.stringify(state);
 const result=buildPhaseReplay(state,state,state);
 assert.equal(JSON.stringify(state),text);
 return result;
}

test('split squad encounters in one order share a pass, unrelated orders stay separate',()=>{
 const state=scene('abcABCdefDEFghGH');
 const r=project(state,[duel('abc','ABC'),duel('def','DEF'),duel('abc','DEF')],[duel('gh','GH')]);
 assert.deepEqual(r.battles.map(b=>b.unitIds.length),[12,4]);
 assert.deepEqual(r.battles.map(b=>b.events.length),[6,2]);
 const volley=r.battles[0].events.map(e=>e.passShot);
 assert.deepEqual(volley.map(v=>v.wave).sort(),[0,0,0,0,1,1]);
 assert.equal(volley.filter(v=>v.counter).length,3);
 assert.ok(r.units.every(u=>u.pass&&u.pass.dense===!('ghGH'.includes(u.instanceId))));
 const record={units:new Map(r.units.map(u=>[u.instanceId,u])),side:'enemy'};
 const rows=journalRows(r.battles[0].events,record,{eventTime:()=>null});
 assert.deepEqual(rows[0].score,[2,4]);
 assert.deepEqual(volley[0].heads,[4,2]);
});

test('partial observation cannot reveal hidden wingmen, maneuver scores or their own pass',()=>{
 const s=scene('abAB');
 s.instances[3].observationLevel='shadow';
 const r=project(s,[duel('ab','AB'),duel('ab','B')]);
 assert.ok(r.battles[0].events.every(e=>!e.passShot?.heads));
 assert.ok(r.battles[0].events.filter(e=>e.targetId==='B'||e.actorId==='B').every(e=>!e.passShot));
 assert.equal(r.units.find(u=>u.instanceId==='B').pass,undefined);
 const other=project(s,[duel('ab','AB')]);
 assert.ok(!other.units.some(u=>u.instanceId==='B'));
});

test('a CAS shot does not inherit a dogfight clock when the targets share a battle',()=>{
 const s=scene('abAB'),r=project(s,[duel('ab','AB')]);
 const spatial=r.units.map(u=>({...u,z:u.altitude}));
 spatial.push({...spatial[0],instanceId:'ground',branch:'army',z:0,pass:null});
 const events=[...r.battles[0].events,{actorId:'a',targetId:'ground',hits:1,guidance:'平射'}];
 const plan=directEngagement(events.map(e=>({...e,kind:'direct'})),spatial,events);
 const first=plan.eventTime(events[0]),last=plan.eventTime(events.at(-1));
 assert.ok(first.arrival-first.start<300);
 assert.ok(last.start>first.arrival&&last.arrival-last.start>=900);
 assert.ok(plan.chapters.some(c=>c.key==='strike'));
});
