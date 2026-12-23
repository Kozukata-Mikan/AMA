// Run from project root. Inputs are only read. Output contains timings, not save contents.
import assert from 'node:assert/strict';
import {Worker} from 'node:worker_threads';
import {readFile} from 'node:fs/promises';
import {cpus} from 'node:os';
import {resetDatabase} from '../tests/save-test-environment.mjs';
import {readSave} from '../js/save-database.js';
import {initializeCatalog} from '../js/catalog-store.js';
import {createBattleStore} from '../js/battle-state.js';
import {prepareSimulationAmmoSource} from '../tactical-map/equipment-runtime.js';
import {createSimulation,openSimulation,importSimulationSave} from '../tactical-map/simulation-store.js';
import {sampleTerrain,resizeTerrain} from '../tactical-map/terrain-data.js';
import {ship} from '../tests/fixtures.mjs';
import {weapon} from '../tests/scenarios/carrier-air-strike.mjs';

const [campaignPath,catalogPath,mode='mixed',amount='500',copies='1']=process.argv.slice(2);
const n=Number(amount),roundTrips=Number(copies);
assert.ok(['mixed','save','salvo'].includes(mode)&&Number.isInteger(n)&&n>0&&n<=5000&&Number.isInteger(roundTrips)&&roundTrips>=0);
const workerSet=new Set();
globalThis.Worker=class {
  constructor(){
    this.worker=new Worker(new URL('../tests/worker-thread-adapter.mjs',import.meta.url));
    workerSet.add(this.worker);
    this.worker.on('message',data=>this.onmessage?.({data}));
    this.worker.on('error',error=>this.onerror?.(error));
  }
  postMessage(data){this.worker.postMessage(data)}
  terminate(){workerSet.delete(this.worker);this.worker.terminate()}
};
await resetDatabase();
const values=new Map([['junqi-catalog-v1',await readFile(catalogPath,'utf8')]]);
globalThis.localStorage={getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v)};
const catalog=initializeCatalog([]),battle=await createBattleStore(catalog.units);
await battle.importScene(await readFile(campaignPath,'utf8'));
const source=prepareSimulationAmmoSource(battle.getScene(),catalog.units);
const results={mode,node:process.version,cpu:cpus()[0].model,catalog:catalog.units.length,originalShips:source.instances.length};
function mixed(){
  // Input campaign is open sea. Add a bench-only strip of land on the east edge.
  assert.ok(n>=source.instances.length);
  const t=source.terrain;
  assert.equal(t.version,1);
  for(let j=0;j<t.heights.length;j++)if(j%t.cols>t.cols*.73){
    t.heights[j]=4;t.rivers[j]=0;if(t.shallows)t.shallows[j]=0;
  }
  t.width=t.height=14401;
  source.terrain=resizeTerrain(t,{width:14401,height:14401,rows:14402,cols:14402,contourInterval:t.contourInterval});
  const aircraft=catalog.units.filter(u=>u.branch==='air'&&u.aircraft?.type==='land');
  assert.ok(aircraft.length);
  results.aircraftTemplates=aircraft.length;
  const trooper=ship('bench-squad');
  Object.assign(trooper.snapshot,{branch:'army',army:{type:'infantry',morale:100},equipmentSnapshots:[weapon('bench',3,2,5)],mounts:[{position:'戦闘',equipmentId:'bench',count:1}]});
  for(let j=0;source.instances.length<n;j++){
    const air=j%2===0,index=j>>1,side=index%2?'enemy':'ally';
    const snapshot=air?aircraft[index%aircraft.length]:trooper.snapshot;
    const x=(air?-6800:3920)+(index%48)*(air?124:60);
    const y=(side==='enemy'?-1:1)*(190+Math.floor(index/48)*122);
    source.instances.push({...ship('generated-'+j,side,x),y,branch:snapshot.branch,unitId:snapshot.id,
      snapshot:structuredClone(snapshot),currentHp:snapshot.maxHp,sizeLevel:snapshot.sizeLevel,
      faction:snapshot.faction??'none',...(air?{altitude:Math.min(12,snapshot.aircraft.ceiling)}:{})});
  }
}
function spatial(u){
  const q=sampleTerrain(source.terrain,u.x,u.y);
  const valid=q.inside&&(u.branch==='army'?q.kind==='land':u.branch==='air'?u.altitude>q.surface:q.kind!=='land'&&(!u.underwater||u.depth>0));
  return {valid,reason:q.kind};
}
const round=x=>Number(x.toFixed(2));
async function timed(label,fn){
  const start=performance.now(),v=await fn();
  results[label]=round(performance.now()-start);
  console.error(label,results[label],Math.round(process.memoryUsage().rss/1048576)+' MB');
  return v;
}
try {
  if(mode==='mixed')mixed();
  if(mode==='salvo')salvo();
  results.total=source.instances.length;
  results.composition=Object.fromEntries(Object.entries(Object.groupBy(source.instances,u=>u.branch)).map(([k,units])=>[k,units.length]));
  results.map=[source.terrain.width,source.terrain.height];
  const id=await timed('createMs',()=>createSimulation(source,spatial));
  let sim=await timed('openMs',()=>openSimulation(id));
  const observed=()=>sim.getSceneSnapshot();
  const next=method=>sim[method](observed().revision);
  results.observed=await timed('observeMs',()=>observed().instances.length);
  const start=performance.now();
  await timed('beginMs',()=>sim.beginMovement());
  await timed('moveMs',()=>sim.resolveMovement());
  if(mode==='salvo')await fire(sim,observed,results);
  for(let i=5;i>=0;i--)await timed('order'+i+'Ms',()=>next('settleAttackPhase'));
  await timed('specialMs',()=>next('finishSpecialPhase'));
  await timed('endMs',()=>next('finishTurn'));
  assert.equal(observed().turn.number,2);
  results.turnMs=round(performance.now()-start);
  const raw=await readSave('junqi-simulation-v1:'+id);
  results.saveBytes=Buffer.byteLength(raw);
  results.roundTrips=roundTrips;
  const {revision,turn}=observed();
  await timed('reopenMs',async()=>{
    sim=await openSimulation(id);
    assert.deepEqual(observed().turn,turn);
    assert.equal(observed().revision,revision);
  });
  await timed('roundTripsMs',async()=>{
    const original=await sim.exportSaveJSON();
    const expected=JSON.parse(original).simulation;
    assert.equal(expected.instances.length,results.total);
    if(mode==='salvo')score(expected,results);
    let saved=original;
    for(let i=0;i<roundTrips;i++){
      const restored=await openSimulation(await importSimulationSave(saved));
      assert.equal(restored.getSceneSnapshot().revision,revision);
      assert.deepEqual(restored.getSceneSnapshot().turn,turn);
      saved=await restored.exportSaveJSON();
      const data=JSON.parse(saved).simulation;
      for(const key of ['instances','turn','groups','terrain','fleetEncoding','settlementRuntime','specialRuntime'])
        assert.ok(JSON.stringify(data[key])===JSON.stringify(expected[key]),'changed '+key);
    }
  });
  results.maxRssMiB=round(process.resourceUsage().maxRSS/1024);
  console.log(JSON.stringify(results));
}finally{await Promise.all([...workerSet].map(worker=>worker.terminate()))}

// A deliberately dense artificial engagement on the imported sea map. Use
// simple regression weapons so all groups execute in the same priority.
function salvo(){
  source.instances=[];source.actions=[];
  source.groups=['own','opponent'].map(id=>({id,name:id,kind:'formation',parentId:null}));
  const cols=Math.ceil(Math.sqrt(n));
  for(let i=0;i<n;i++)for(const side of ['ally','enemy']){
    const u=ship(side+i,side,(side==='ally'?-1:1)*(23+1.45*(i%cols)));
    u.y=(Math.floor(i/cols)-cols/2)*1.45;u.depth=12;
    u.groupId=side==='ally'?'own':'opponent';
    u.snapshot.mounts=[{position:'中部①',equipmentId:'test',count:2}];
    u.snapshot.equipmentSnapshots=[weapon('test',1,1,5,{range:180})];
    source.instances.push(u);
  }
}
async function fire(sim,observed,results){
  const receipt=await timed('planMs',()=>sim.saveFormationAttack(
    {groupId:'own',targetRef:{kind:'group',id:'opponent'}},observed().revision));
  results.planned=receipt.planned;
  assert.equal(receipt.planned,2*n);
}
function score(state,results){
  const report=state.settlementRuntime.attackRecords.find(r=>r.hitReports.length);
  assert.ok(report);
  results.phase=report.phaseId;
  results.actualShooters=new Set(report.hitReports.map(r=>r.unitId)).size;
  results.shots=report.hitReports.length;
  results.targets=new Set(report.hitReports.map(r=>r.targetId)).size;
  assert.equal(results.actualShooters,n);
  assert.equal(results.phase,"order-5");
  assert.equal(results.shots,results.planned);
}
