import test from 'node:test';
import assert from 'node:assert/strict';
import {source,ship} from './fixtures.mjs';
import {resetDatabase} from './save-test-environment.mjs';
import {createSimulation,openSimulation} from '../tactical-map/simulation-store.js';
import {normalizeGoals,startGoals,evaluateGoals,validateGoals,goalSummary} from '../tactical-map/campaign-goals.js';
const goal=(action,opts={})=>({side:'ally',loss:false,action,...opts});
const hold=goal('hold',{limit:1}),defend=goal('defend',{limit:1,loss:true});
async function open(goals,x=250){
 await resetDatabase();globalThis.localStorage={getItem:()=>null,setItem(){}};
 const s=source();s.instances[1].x=x;s.campaignGoals=goals;
 const id=await createSimulation(s,()=>({valid:true}));
 return {id,store:await openSimulation(id)};
}
async function round(store){await store.beginMovement();await store.resolveMovement();for(let i=0;i<6;i++)await store.settleAttackPhase(store.getSceneSnapshot().revision);await store.finishSpecialPhase(store.getSceneSnapshot().revision);await store.finishTurn(store.getSceneSnapshot().revision);}
test('victory and defense survive reload and allow continuing',async()=>{
 const {id,store}=await open([hold,defend,goal('identify',{ids:['b'],side:'neutral'})]);
 await round(store);
 const next=await openSimulation(id);
 assert.deepEqual(next.getCampaignGoals().map(x=>x.status),['won','safe']);
 assert.equal(next.getSimulationStatus().ended,false);
 await next.beginMovement();
});
test('failure at deadline ends play and prevents defense star',async()=>{
 const {id,store}=await open([hold,defend,goal('destroy',{limit:1,loss:true,ids:['b']})]);
 await round(store);
 const next=await openSimulation(id);
 assert.equal(next.getSimulationStatus().ended,true);
 assert.deepEqual(next.getCampaignGoals().map(x=>x.status),['expired','failed','failed']);
 await assert.rejects(()=>next.beginMovement());
});
test('forced full identification on deployment ends battle for any side',async()=>{
 const {store}=await open([goal('identify',{side:'enemy',loss:true,ids:['b']}),goal('identify',{ids:['b']})],50);
 assert.equal(store.getSimulationStatus().ended,true);
 assert.deepEqual(store.getCampaignGoals().map(x=>x.status),['failed','won']);
});
test('five per side and outcome, reject invalid configurations',()=>{
 assert.equal(normalizeGoals(['ally','enemy','neutral'].flatMap(side=>Array(5).fill([{...hold,side},{...defend,side}]).flat())).length,30);
 for(const list of [Array(6).fill(hold),[goal('capture')],[goal('hold')],[goal('destroy',{ids:['b','b']})]])assert.throws(()=>normalizeGoals(list));
 assert.throws(()=>startGoals({initialScene:{...source(),campaignGoals:[goal('capture',{ids:['b']})]}}));
});
function fixture(goals,units){
 const s={turn:{number:1},simulationEndRuntime:{endedAt:null},instances:structuredClone(units),initialScene:{instances:units,campaignGoals:normalizeGoals(goals)}};
 startGoals(s);return s;
}
test('strict threshold, overlapping classes, multi targets and retained progress',()=>{
 const s=fixture([goal('destroy',{types:['艦船','艦船 / DD'],over:1}),goal('destroy',{ids:['b','c']})],[ship('b','enemy'),ship('c','enemy')]);
 s.instances[0].shipState={status:'sinking'};evaluateGoals(s);
 assert.equal(s.goalRuntime[0].hits.length,0);
 s.instances[0].shipState.status='sunk';evaluateGoals(s);evaluateGoals(s);
 assert.deepEqual(s.goalRuntime.map(r=>r.status),['pending','pending']);
 s.instances[1].currentHp=0;evaluateGoals(s);validateGoals(s);
 assert.deepEqual(s.goalRuntime.map(r=>r.status),['won','won']);
});
test('occupation counts at boundary, recapture cannot erase the star',()=>{
 const s=fixture([goal('capture',{ids:['b'],limit:1}),goal('capture',{ids:['b'],limit:1,loss:true}),goal('capture',{types:['施設'],side:'enemy',loss:true})],[{...ship('b','enemy'),branch:'building'}]);
 s.turn.number=2;s.instances[0].side='ally';evaluateGoals(s,{turn:{number:1}});
 assert.deepEqual(s.goalRuntime.map(r=>r.status),['won','safe','failed']);
 assert.equal(goalSummary(s,'ally')[0].round,1);
 s.instances[0].side='enemy';evaluateGoals(s);assert.equal(s.goalRuntime[0].status,'won');
});
test('shadow, classified, stale and next round sightings cannot satisfy deadline',()=>{
 const s=fixture([goal('identify',{ids:['b'],limit:1,loss:true})],[ship('b','enemy')]);
 for(const level of ['shadow','classified','identified']){
  s.reconMemory={ally:[{id:'b',level,live:level!=='identified',turn:1}]};evaluateGoals(s);
  assert.equal(s.goalRuntime[0].status,'pending');
 }
 s.turn.number=2;s.reconMemory.ally[0]={id:'b',level:'identified',turn:2,live:true};
 evaluateGoals(s,{turn:{number:1}});assert.equal(s.goalRuntime[0].status,'failed');
});
