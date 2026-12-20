import test from 'node:test';
import assert from 'node:assert/strict';
import {source} from './fixtures.mjs';
import {resetDatabase} from './save-test-environment.mjs';
import {createSimulation,openSimulation,importSimulationSave} from '../tactical-map/simulation-store.js';
import {getVisibility,getObservedScene,updateReconMemory} from '../tactical-map/simulation-features.js';

async function start(x=80){
  await resetDatabase();
  globalThis.localStorage={getItem:()=>null,setItem(){}};
  const s=source();
  s.instances[1].x=x;
  const store=await openSimulation(await createSimulation(s,()=>({valid:true})));
  const raw=JSON.parse(await store.exportSaveJSON());
  const state=raw.simulation;
  return {store,state,raw};
}
test('recon grade boundaries, night and weather, unlimited U and mandatory close band',async()=>{
  const {state:s}=await start(250);
  const [a,b]=s.instances;
  s.terrain={version:1,width:4000,height:4000,cols:2,rows:2,contourInterval:6,heights:[-20,-20,-20,-20],rivers:[0,0,0,0]};
  const at=x=>{b.x=x;return getVisibility(s).get('b')};
  for(const [grade,range] of Object.entries({F:100,E:400,D:400,C:400,B:500,A:600,S:1000})){
    a.snapshot.naval.seaRecon=grade;
    assert.equal(at(range),range===100?'identified':'classified',grade);
    assert.equal(at(range+1),undefined,grade);
  }
  s.environment.time='23:00';s.environment.weather='typhoon';
  a.snapshot.naval.seaRecon='U';
  assert.equal(at(1900),'classified');
  a.snapshot.naval.seaRecon='A';
  assert.equal(at(300),'classified');assert.equal(at(301),undefined);
  a.snapshot.naval.seaRecon='F';assert.equal(at(100),'identified');
});
test('moving contact stays at last fix for next turn, survives save and cannot count as live',async()=>{
  const {state:s,raw}=await start();
  s.instances[1].x=200;
  s.turn.number=2;updateReconMemory(s);
  assert.equal(getVisibility(s).has('b'),false);
  const id=await importSimulationSave(JSON.stringify(raw));
  const loaded=await openSimulation(id);
  const view=loaded.getSceneSnapshot();
  assert.deepEqual(view.lastContacts.map(m=>[m.name,m.x,m.turn]),[['b',80,1]]);
  assert(!view.instances.some(u=>u.instanceId==='b'));
  assert(!('reconMemory' in view));
  s.turn.number=3;updateReconMemory(s);
  assert.deepEqual(s.reconMemory.ally,[]);
});
test('stationary contacts persist, fresh sight resets the clock and class-only history stays anonymous',async()=>{
  const {state:s}=await start();
  const [a,b]=s.instances;
  a.x=-160;
  for(const n of [2,3,8]){s.turn.number=n;updateReconMemory(s)}
  assert.equal(s.reconMemory.ally[0].turn,1);
  assert.equal(s.reconMemory.enemy.length,0);
  a.snapshot.naval.seaRecon='E';updateReconMemory(s);
  assert.equal(s.reconMemory.ally[0].turn,8);
  a.snapshot.naval.seaRecon='F';b.x=120;updateReconMemory(s);
  const contact=getObservedScene(s).lastContacts[0];
  assert.equal(contact.name,'戦闘艦');assert.equal(contact.x,80);
  assert(!('id' in contact));
  b.x=80;s.turn.number=10;updateReconMemory(s);
  assert.equal(s.reconMemory.ally.length,0);
});

test('class-only sight, independent witnesses, loss reset and mandatory recognition',async()=>{
 const {state:s}=await start(250),[a,b]=s.instances;
 a.snapshot.naval.seaRecon='B';b.snapshot.naval.iconType='armored';
 updateReconMemory(s);
 const read=()=>getObservedScene(s).instances.find(u=>u.instanceId==='b');
 for(let i=0;i<3;i++){
  updateReconMemory(s);
  const row=read();assert.equal(row.observationLevel,'classified');assert.equal(row.name,'装甲艦');
  assert.equal(row.currentHp,null);assert.equal(row.groupId,null);
  assert.deepEqual(row.snapshot,{maxHp:null});assert.equal(row.equipmentState,undefined);
 }
 const c=structuredClone(a);c.instanceId='c';s.instances.push(c);updateReconMemory(s);
 assert.equal(read().observationLevel,'identified');
 s.instances.pop();a.snapshot.naval.seaRecon='F';updateReconMemory(s);assert.equal(read(),undefined);
 a.snapshot.naval.seaRecon='B';updateReconMemory(s);assert.equal(read().observationLevel,'classified');
 const prior=structuredClone(s);s.turn.number++;updateReconMemory(s,prior);
 assert.equal(read().observationLevel,'identified');assert.ok(s.lastRoundIntel.ally.includes('b'));
 a.snapshot.naval.seaRecon='F';b.x=100;updateReconMemory(s);assert.equal(read().observationLevel,'identified');
});
test('stored contact cannot count twice, persistent observation confirms on next turn',async()=>{
 await resetDatabase();globalThis.localStorage={getItem:()=>null,setItem(){}};
 const scene=source();scene.instances[0].snapshot.naval.seaRecon='B';
 const id=await createSimulation(scene,()=>({valid:true}));
 const st=await openSimulation(id);
 const level=store=>store.getSceneSnapshot().instances.find(u=>u.instanceId==='b').observationLevel;
 assert.equal(level(st),'classified');
 const re=await openSimulation(await importSimulationSave(await st.exportSaveJSON()));
 assert.equal(level(re),'classified');
 await re.beginMovement();await re.resolveMovement();
 for(let i=0;i<6;i++)await re.settleAttackPhase(re.getSceneSnapshot().revision);
 await re.finishSpecialPhase(re.getSceneSnapshot().revision);
 await re.finishTurn(re.getSceneSnapshot().revision);
 assert.equal(level(re),'identified');assert.equal(level(await openSimulation(id)),'classified');
});
test('classified labels expose only aircraft category and army type',async()=>{
 const {contactClass}=await import('../tactical-map/contact-class.js');
 assert.equal(contactClass({branch:'air',snapshot:{aircraft:{type:'carrier'}}}),'艦載機');
 assert.equal(contactClass({branch:'air',snapshot:{aircraft:{type:'land'}}}),'陸上機');
 assert.equal(contactClass({branch:'army',snapshot:{army:{type:'motor'}}}),'機動歩兵');
 assert.equal(contactClass({branch:'army',snapshot:{army:{type:'infantry'}}}),'歩兵');
});
test('all five naval categories stay anonymous at first sight',async()=>{
 const {state:s}=await start(250),[a,b]=s.instances;
 a.snapshot.naval.seaRecon='B';b.name='secret';
 for(const [key,label] of Object.entries({combat:'戦闘艦',armored:'装甲艦',carrier:'航空艦',recon:'偵察艦',auxiliary:'補助艦'})){
  b.snapshot.naval.iconType=key;updateReconMemory(s);
  const u=getObservedScene(s).instances.find(u=>u.instanceId==='b');
  assert.equal(u.observationLevel,'classified');assert.equal(u.name,label);assert.equal(u.currentHp,null);
 }
});
