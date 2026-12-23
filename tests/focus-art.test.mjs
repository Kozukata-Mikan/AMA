import test from 'node:test';
import assert from 'node:assert/strict';
import {flightPoint,artColor} from '../tactical-map/guidance-art.js';
import {getGuidanceKind} from '../tactical-map/weapon-profile-runtime.js';
import {buildPhaseReplay} from '../tactical-map/battle-replay-data.js';
const a={x:10,y:0,z:0},b={x:120,y:20,z:-8};
for(const name of ['平射','抛射','惯性','惯性（大型）','雷达','数控','射线','平射（水下）','抛射（水下）','惯性（水下）','雷达（水下）','数控（水下）']){
 test('guidance: '+name,()=>{
  const kind=getGuidanceKind(name);
  assert.ok(kind);assert.match(artColor(kind),/^#[0-9a-f]{6}$/);
  assert.deepEqual(flightPoint(a,b,kind,0),a);
  assert.deepEqual(flightPoint(a,b,kind,1),b);
  for(let i=0;i<=50;i++){
   const p=flightPoint(a,b,kind,i/50);
   assert.ok(Object.values(p).every(Number.isFinite));
   if(kind.underwater)assert.ok(p.z<=0);
  }
 });
}
test('replay cues exclude private enemy section and equipment information',()=>{
 const actor={instanceId:'a',observationLevel:'identified',observationOwn:true};
 const target={instanceId:'b',observationLevel:'identified',shipState:{effects:{fire:{zones:['tail']},flooding:{}}}};
 const shot={unitId:'a',targetId:'b',commandId:'c',hit:{hitCount:1}};
 const report={targetId:'b',equipmentReports:[{commandId:'c',damage:{applications:[{changed:true}]}}]};
 const scene={turn:{number:1,phaseId:'order-3'},instances:[actor,target],groups:[],settlementRuntime:{attackRecords:[{turnNumber:1,phaseId:'order-3',hitReports:[shot],targetReports:[report]}]}};
 for(const own of [true,false]){
  target.observationOwn=own;
  const r=buildPhaseReplay(scene,scene,scene);
  assert.equal(r.units[1].zone,own?'tail':undefined);
  assert.equal(r.units[1].flood,own);
  assert.equal(r.battles[0].events[0].cue,own?'equipment':undefined);
 }
});
import {transitions} from '../tactical-map/focus-signals.js';
test('contact cues follow observed tiers and reset across observers',()=>{
 const scene=(level,observationSide='ally')=>({controls:{observationSide},instances:[{instanceId:'x',observationLevel:level,observationOwn:false}]});
 assert.equal(transitions(scene('shadow'),scene('classified'),1).get('x').kind,'classified');
 assert.equal(transitions(scene('classified'),scene('identified'),1).get('x').kind,'identified');
 assert.equal(transitions(scene('shadow'),scene('identified','enemy'),1).size,0);
 assert.equal(transitions(scene('identified'),scene('identified'),1).size,0);
});
test('only an observed boat use creates landing animation',()=>{
 const unit={observationOwn:true,observationLevel:'identified',x:1,y:2};
 const ship={...unit,instanceId:'s',branch:'navy',transportManifest:[{id:'a'}],snapshot:{equipmentSnapshots:[{id:'kit',kind:'support',supportEffect:'dock-boat'}]}};
 const army={...unit,branch:'army',instanceId:'a'};
 const scene=(...instances)=>({controls:{observationSide:'ally'},instances,turn:{number:6}});
 assert.equal(transitions(scene(ship),scene(ship,army),2).size,0);
 const host={...ship,equipmentState:{groups:[{equipmentId:'kit',lastUsedTurn:6}]}};
 assert.equal(transitions(scene(ship),scene(host,army),2).get('a').kind,'landing');
});
