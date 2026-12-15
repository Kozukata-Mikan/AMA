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
  const {state:s}=await start();
  const [a,b]=s.instances;
  s.terrain={version:1,width:4000,height:4000,cols:2,rows:2,contourInterval:6,heights:[-20,-20,-20,-20],rivers:[0,0,0,0]};
  const at=x=>{b.x=x;return getVisibility(s).get('b')};
  for(const [grade,range] of Object.entries({F:100,E:400,D:400,C:400,B:500,A:600,S:1000})){
    a.snapshot.naval.seaRecon=grade;
    assert.equal(at(range),range===100?'identified':'shadow',grade);
    assert.equal(at(range+1),undefined,grade);
  }
  s.environment.time='23:00';s.environment.weather='typhoon';
  a.snapshot.naval.seaRecon='U';
  assert.equal(at(1900),'shadow');
  a.snapshot.naval.seaRecon='A';
  assert.equal(at(300),'shadow');assert.equal(at(301),undefined);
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
test('stationary contacts persist, fresh sight resets the clock and shadow history stays anonymous',async()=>{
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
  assert.equal(contact.name,'未識別の影');assert.equal(contact.x,80);
  assert(!('id' in contact));
  b.x=80;s.turn.number=10;updateReconMemory(s);
  assert.equal(s.reconMemory.ally.length,0);
});
