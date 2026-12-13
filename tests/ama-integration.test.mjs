import {test} from 'node:test';
import assert from 'node:assert/strict';
import {drawAttackPlanLines} from '../tactical-map/attack-plan-lines.js';
import {initializeSpecialRuntime} from '../tactical-map/simulation-special-runtime.js';
import {freezeSpecialHistory} from '../tactical-map/special-history-snapshot.js';

test('1000 simultaneous paths share two stroke nodes and identical rings only', t => {
  const node=()=>({children:[],attrs:{},append(child){this.children.push(child)},setAttribute(k,v){this.attrs[k]=v}});
  const layer=node();
  const old=globalThis.document;
  globalThis.document={createElementNS:node};
  t.after(()=>{if(old)globalThis.document=old;else delete globalThis.document});
  const plans=Array.from({length:1000},(_,i)=>({
    from:{x:i,y:0,z:0},to:{x:5,y:8,z:0},radius:i%2+2,curved:i%2===0
  }));
  drawAttackPlanLines(layer,[],()=>assert.fail());
  assert.equal(layer.children.length,0);
  drawAttackPlanLines(layer,plans,(x,y)=>({x,y}));
  const overlay=layer.children[0];
  assert.equal(overlay.attrs['pointer-events'],'none');
  assert.equal(overlay.children.length,4);
  for(const path of overlay.children)assert.doesNotMatch(path.attrs.d,/NaN|Infinity/);
  const strokes=overlay.children.find(p=>p.attrs.class==='attack-plan-line').attrs.d;
  assert.equal(strokes.match(/M /g).length,1000);
  assert.equal(strokes.match(/Q /g).length,500);
});

test('cached special records still enforce timeline and reject malformed reports',()=>{
  const r={version:1,step:'fire-flooding',phaseId:'special',turnNumber:1,rescueInterruptions:[],shipReports:[]};
  const scene=freezeSpecialHistory({instances:[],turn:{number:1},specialRuntime:{version:1,lastFireFloodingTurn:1,records:[r]}});
  initializeSpecialRuntime(scene);
  initializeSpecialRuntime(scene);
  const records=scene.specialRuntime.records;
  records.push(records[0]);
  assert.throws(()=>initializeSpecialRuntime(scene),/履歴/);
  records.pop();
  scene.specialRuntime.lastFireFloodingTurn=0;
  assert.throws(()=>initializeSpecialRuntime(scene),/一致/);
  scene.specialRuntime.lastFireFloodingTurn=1;
  records[0]={...r,shipReports:[{}]};
  freezeSpecialHistory(scene);
  assert.throws(()=>initializeSpecialRuntime(scene),/報告/);
});

test('worker keeps every previous report after repeated save, settle and reopen',async()=>{
  const {resetDatabase}=await import('./save-test-environment.mjs');
  await resetDatabase();
  globalThis.localStorage={getItem:()=>null,setItem(){}};
  const {source}=await import('./fixtures.mjs');
  const {createSimulation,openSimulation}=await import('../tactical-map/simulation-store.js');
  const {readSave}=await import('../js/save-database.js');
  const {decodeSpecialHistory}=await import('../tactical-map/special-history-codec.js');
  const id=await createSimulation(source(),()=>({valid:true}));
  let previous=[];
  for(let turn=1;turn<=Number(process.env.AMA_CHECK_ROUNDS||5);turn++){
    const sim=await openSimulation(id);
    assert.equal(sim.getSceneSnapshot().turn.number,turn);
    await sim.beginMovement();
    await sim.resolveMovement();
    for(let i=0;i<6;i++) await sim.settleAttackPhase(sim.getSceneSnapshot().revision);
    await sim.finishSpecialPhase(sim.getSceneSnapshot().revision);
    await sim.finishTurn(sim.getSceneSnapshot().revision);
    const current=decodeSpecialHistory(JSON.parse(await readSave('junqi-simulation-v1:'+id))).specialRuntime.records;
    assert.equal(current.length,turn);
    assert.deepEqual(current.slice(0,-1),previous);
    assert.equal(current.at(-1).turnNumber,turn);
    previous=current;
  }
});
