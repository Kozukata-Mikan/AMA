import test,{beforeEach} from 'node:test';
import assert from 'node:assert/strict';
import {resetDatabase} from './save-test-environment.mjs';
import {source} from './fixtures.mjs';
import {readSave,writeSave} from '../js/save-database.js';
import {createSimulation,openSimulation,listSimulationSaves} from '../tactical-map/simulation-store.js?v=596';
import {resumeLatestSimulation} from '../tactical-map/simulation-save-ui.js?v=596';

const key=id=>'junqi-simulation-v1:'+id;
const create=()=>createSimulation(source(),()=>({valid:true}));
let routed;
beforeEach(async()=>{
  await resetDatabase();
  routed=[];
  globalThis.location={assign:url=>routed.push(new URL(url).searchParams.get('id'))};
});

test('resume does not launch a fresh simulation or an ended battle when none are in progress',async()=>{
  assert.equal(await resumeLatestSimulation(),false);
  const id=await create();
  const store=await openSimulation(id);
  await store.endSimulation(store.getSimulationStatus().revision);
  assert.equal(await resumeLatestSimulation(),false);
  assert.deepEqual(routed,[]);
  assert.equal((await listSimulationSaves())[0].id,id);
});

test('resume goes to the most recently updated active save without touching revisions, plans, editor or records',async()=>{
  const id=await create(),store=await openSimulation(id);
  const secondId=await create();
  await writeSave('junqi-battle-scene-v2','editor snapshot');
  await store.beginMovement();
  await store.planMovement({kind:'unit',id:'a'},5,0);
  const finished=await openSimulation(await create());
  await finished.endSimulation(finished.getSimulationStatus().revision);
  await writeSave(key('bad'),'{broken');
  const before=await listSimulationSaves();
  const saved=await readSave(key(id));
  assert.equal(await resumeLatestSimulation(()=>false),false);
  assert.equal(await resumeLatestSimulation(),true);
  assert.deepEqual(routed,[id]);
  assert.deepEqual(await listSimulationSaves(),before);
  assert.equal(await readSave(key(id)),saved);
  assert.equal(await readSave(key('bad')),'{broken');
  assert.equal(await readSave('junqi-battle-scene-v2'),'editor snapshot');
  assert.equal((await openSimulation(secondId)).getSimulationStatus().phaseId,'start');
});

test('a broken save remains available for inspection and reports a recovery path',async()=>{
  await writeSave(key('bad'),'{broken');
  await assert.rejects(resumeLatestSimulation(),/記録を開く/);
  assert.deepEqual(routed,[]);
  assert.equal(await readSave(key('bad')),'{broken');
});

test('lazy migration of an older browser backup does not replace the latest active save',async()=>{
  const id=await create();
  const copy=JSON.parse(await readSave(key(id)));
  copy.id='legacy';
  copy.updatedAt='2019-05-06T00:45:57.000Z';
  const raw=JSON.stringify(copy);
  globalThis.localStorage={length:1,key:()=>key(copy.id),getItem:k=>k===key(copy.id)?raw:null};
  try {
    assert.equal(await resumeLatestSimulation(),true);
    assert.deepEqual(routed,[id]);
    assert.equal(await readSave(key(copy.id)),raw);
  } finally { delete globalThis.localStorage; }
});
