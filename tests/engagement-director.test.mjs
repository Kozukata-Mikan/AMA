import test from 'node:test';
import assert from 'node:assert/strict';
import {directEngagement} from '../tactical-map/engagement-director.js';
import {replayMs} from '../tactical-map/salvo-clock.js';
import {replayShots} from '../tactical-map/battle-replay-data.js';
import {getGuidanceKind} from '../tactical-map/weapon-profile-runtime.js';
import {journalEntries} from '../tactical-map/replay-journal.js';

const units=Array.from({length:154},(_,i)=>({
  instanceId:'u'+i,side:i>=77?'enemy':'ally',name:'U'+i,
  branch:['navy','air','army'][i%77%3],observationLevel:'identified',
  x:i<77?-50:50,y:i%77,z:i%77%3===1?6:0
}));
const shot=(a,b,guidance,more={})=>({
  actorId:'u'+a,targetId:'u'+b,weapon:guidance,guidance,hits:1,...more
});
function prepare(events,scene=units){
  const visual=replayShots(events);
  const raw=visual.map(e=>{
    const {id:kind,large,underwater}=getGuidanceKind(e.guidance);
    return Object.freeze({...e,kind,large,underwater});
  });
  return directEngagement(Object.freeze(raw),scene,visual);
}
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+' vs '+b);

test('154 visible units share a deterministic edit, with a flash and impact clock for each recorded shot',()=>{
  const records=units.map((u,i)=>shot(i,(i+77)%154,'平射',{hits:i%3?1:0}));
  records.push(shot(0,77,'平射（水下）'),shot(3,77,'慣性（大型）'),shot(77,0,'射线'),shot(6,80,'射线'));
  const before=structuredClone(records);
  const p=prepare(records);
  assert.deepEqual(p.chapters.map(c=>c.key),['overview','air','sea','ground','ray','torpedo','heavy','closing']);
  assert.equal(p.chapters[0].at,0);
  for(const [i,c] of p.chapters.entries()){
    assert.equal(c.end,p.chapters[i+1]?.at??p.durationMs);
    assert.ok(c.end-c.at>=1200);
    if(i)assert.ok(p.shots[c.subject.i].featured);
  }
  assert.ok(p.durationMs<25000&&p.durationMs>=p.last+2300);
  assert.equal(p.mainMs,p.last+1058);
  assert.ok(p.mass&&p.staggered);
  assert.equal(p.shots.length,records.length);
  const rows=journalEntries(records,new Map(units.map(u=>[u.instanceId,u])),'ally',p.resultClock,p.launchClock);
  assert.equal(rows.filter(r=>r.hit!==undefined&&r.own).length,records.length);
  for(const [i,s] of p.shots.entries()){
    const {start,arrival,index}=p.eventTime(records[i]);
    assert.equal(i,index);
    assert.equal(s.timing.start,start);
    assert.equal(s.timing.arrival,arrival);
    assert.ok(start>500&&arrival>start&&arrival<=p.last);
    near(replayMs(p.resultClock(records[i])),arrival);
    if(s.kind==='ray')near(replayMs(p.launchClock(records[i])),start);
  }
  assert.deepEqual(p.shots,prepare(records).shots);
  assert.deepEqual(records,before);
  assert.deepEqual(p.shots.map(s=>s.timing),prepare(records.map(e=>({...e,hits:1-e.hits}))).shots.map(s=>s.timing));
});

test('representative fire, blast reports, launch-only and concealed tracks retain correct identity',()=>{
  const linked=shot(0,77,'抛射',{ammoCost:3});
  const up=shot(0,3,'慣性（大型）',{pendingImpact:true,hits:0});
  const down=shot(3,77,'慣性（大型）',{reentry:true,blast:{index:0,center:{x:50,y:1,z:0},radius:3}});
  const unobserved=shot(154,77,'射线');
  const records=[linked,{...linked},{...linked,cue:'equipment'},up,down,{...down,targetId:'u80'},unobserved];
  const p=prepare(records,[...units,{instanceId:'u154',observationLevel:'classified',x:5,y:5}]);
  assert.deepEqual(p.chapters.map(c=>c.key),['overview','sea','ascent','return','closing']);
  assert.equal(p.eventTime(linked),p.eventTime(records[1]));
  assert.notEqual(p.eventTime(linked),p.eventTime(records[2]));
  const lanes=p.shots.filter(s=>s.eligible);
  assert.equal(lanes.reduce((n,s)=>n+s.ammoCost,0),6);
  assert.equal(p.eventTime(linked).arrival,Math.max(...lanes.map(s=>s.timing.arrival)));
  assert.equal(p.eventTime(down),p.eventTime(records[5]));
  assert.equal(p.shots.filter(s=>s.blast).length,1);
  assert.ok(p.launchClock(up)>0);
  assert.equal(p.resultClock(up),undefined);
  assert.equal(p.eventTime(unobserved),undefined);
  assert.equal(p.launchClock(unobserved),undefined);
  assert.equal(p.resultClock(unobserved),undefined);
  const hidden=prepare([unobserved]);
  assert.ok(!hidden.mass&&hidden.chapters.every(c=>c.subject==null));
});

class Point{
  constructor(x=0,y=0,z=0){this.set(x,y,z)}
  clone(){return new Point(this.x,this.y,this.z)}
  set(x,y,z){this.x=x;this.y=y;this.z=z;return this}
  copy(v){return this.set(v.x,v.y,v.z)}
  distanceTo(v){return Math.hypot(v.x-this.x,v.y-this.y,v.z-this.z)}
  addScaledVector(v,k){return this.set(this.x+v.x*k,this.y+v.y*k,this.z+v.z*k)}
  lerp(v,t){return this.set(this.x+(v.x-this.x)*t,this.y+(v.y-this.y)*t,this.z+(v.z-this.z)*t)}
}
function viewer(){
  return {camera:{aspect:1.68,position:new Point(4,46,104),up:new Point(0,1),lookAt(){},updateMatrixWorld(){}},
    controls:{target:new Point()},trackShot:(i,out)=>out.set(i,6,2),modelScale:.87};
}
test('duel has a firing introduction and rewindable guided views, manual and wide stay under player control',()=>{
  const records=[shot(0,77,'平射'),shot(77,0,'平射（水下）'),shot(77,0,'射线'),shot(0,77,'慣性（大型）')];
  const p=prepare(records,[units[0],units[77]]);
  assert.equal(p.chapters[0].key,'opening');
  const view=viewer(),pos=view.camera.position,wide=pos.clone();
  assert.deepEqual(p.aim(view,0),['u0','u77']);
  const opening=pos.clone();
  for(const c of p.chapters)for(let ms=c.at;ms<c.end;ms+=100){
    p.aim(view,ms);
    assert.ok(Object.values(pos).every(Number.isFinite));
  }
  assert.deepEqual(p.aim(view,100,'auto',records[1]),['u77','u0']);
  const current=pos.clone();
  p.aim(view,1200,'manual');
  assert.deepEqual(pos,current);
  p.aim(view,1200,'wide');
  assert.deepEqual(pos,wide);
  p.aim(view,0);
  assert.deepEqual(pos,opening);
});
test('five thousand attacks never become five thousand camera cuts',()=>{
  const records=Array.from({length:5000},()=>shot(1,78,'平射'));
  const p=prepare(records);
  assert.equal(p.shots.length,records.length);
  assert.equal(p.shots.filter(s=>s.featured).length,1);
  assert.equal(p.chapters.length,3);
  assert.ok(p.durationMs<7500);
  assert.ok(records.every((s,i)=>p.eventTime(s).index===i));
});
test('a return beam gets one reverse angle, losses only affect the closing shot after the last hit',()=>{
  const records=[shot(0,77,'射线'),shot(80,3,'射线')];
  const scene=units.map(u=>u.instanceId==='u77'?{...u,status:'sunk'}:u);
  const p=prepare(records,scene),view=viewer();
  const beam=p.chapters.find(c=>c.key==='ray');
  assert.deepEqual(p.aim(view,beam.at),['u0','u77']);
  assert.deepEqual(p.aim(view,beam.end-1),['u80','u3']);
  const close=p.chapters.at(-1);
  assert.ok(close.reverse.at>=p.last+963);
  assert.ok(close.end-close.reverse.at>=1200);
  assert.deepEqual(p.aim(view,close.reverse.at-1),['u80','u3']);
  p.aim(view,p.durationMs);
  assert.ok(Object.values(view.camera.position).every(Number.isFinite));
  assert.ok(Math.abs(view.controls.target.x-units[0].x)<2);
  assert.equal(prepare(records).chapters.at(-1).reverse,undefined);
});

test('the reverse waits for the observed heavy loss and allows a short survivor shot',()=>{
 for(const [branch,navalKind,status,hold] of [
  ['navy','surface','sunk',2010],['navy','submarine','sunk',1710],
  ['navy','air','sunk',2670],['navy','land','sunk',1450],['building',null,'rebuilding',1590]
 ]){
  const b={...units[77],branch,navalKind,status,beforeStatus:'intact'};
  const p=prepare([shot(0,77,'平射')],[units[0],b]);
  const c=p.chapters.at(-1);
  assert.ok(c.reverse.at>=p.shots[0].timing.arrival+hold,navalKind??branch);
  assert.equal(p.durationMs-c.reverse.at,1470);
  assert.equal(p.shots.length,1);
 }
});

test('a solo air pass has a readable final shot without slowing the pass',()=>{
 const e=shot(1,78,'平射',{passShot:{wave:0,j:0,kill:true}});
 const p=prepare([e],[units[1],{...units[78],status:'destroyed',beforeStatus:'intact'}]);
 const c=p.chapters.at(-1);
 assert.equal(p.durationMs-c.reverse.at,1190);
 assert.ok(p.shots[0].timing.arrival-p.shots[0].timing.start<400);
});
