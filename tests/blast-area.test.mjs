import test from 'node:test';
import assert from 'node:assert/strict';
import {ship,source} from './fixtures.mjs';
import {weapon} from './scenarios/carrier-air-strike.mjs';
import {blastRadius,blastArea} from '../tactical-map/blast-area.js?v=visual-support-bridge-1';
import {createSimulation,openSimulation} from '../tactical-map/simulation-store.js?v=visual-support-bridge-1';
import {resetDatabase} from './save-test-environment.mjs';
import {readSave} from '../js/save-database.js';
import {normalizeAircraft} from '../js/aircraft-template.js?v=self-sealing-1';
import {buildObservedRoundReports} from '../tactical-map/simulation-round-report.js?v=visual-support-bridge-1';
function scenario(scope='範囲（全体）'){
 const s=source(),a=s.instances[0];s.instances[1].x=50;
 a.snapshot.equipmentSnapshots=[weapon('blast',1,1,5,{guidance:'数控',penetration:'S+',range:300,scope})];a.snapshot.equipmentSnapshots[0].ammo=30;a.snapshot.mounts=[{position:'中部①',equipmentId:'blast',count:1}];
 s.instances.push(ship('friend','ally',52),ship('outside','enemy',55.01));
 const sub=ship('unseen-sub','enemy',50);sub.snapshot.naval.kind='submarine';sub.snapshot.naval.submergedSpeedKnots=10;sub.underwater=true;sub.depth=4;s.instances.push(sub);
 const deep=structuredClone(sub);deep.instanceId='too-deep';deep.depth=6;s.instances.push(deep);
 const air=ship('air','enemy',50);air.branch=air.snapshot.branch='air';air.snapshot.aircraft=normalizeAircraft({engines:10,ceiling:100,maneuverability:'1R'});air.altitude=4;s.instances.push(air);
 return s;
}
async function open(s){await resetDatabase();globalThis.localStorage={getItem:()=>null,setItem(){}};const id=await createSimulation(s,()=>({valid:true}));const store=await openSimulation(id);await store.beginMovement();await store.resolveMovement();return{id,store};}
const point={kind:'point',x:50,y:0,z:0};
async function fire(store,ref=point,ids=[]){const group=store.getAttackGroupReport('a').groups[0];await store.saveAttackCommands({unitId:'a',assignments:[{groupId:group.groupId,targetRef:ref,specifiedTargetIds:ids}]},store.getSceneSnapshot().revision);}
test('blast radii use base grades and include height/depth in the sphere',()=>{for(const [g,r]of Object.entries({U:6,S:5,A:4,B:3,C:2,D:1,E:.5,F:.5,'0':0})){assert.equal(blastRadius(g),r);if(!['U','0'].includes(g))for(const suffix of ['+','++','-','--'])assert.equal(blastRadius(g+suffix),r);}const s=scenario();s.instances.find(u=>u.instanceId==='air').aircraftState={mission:'airborne'};assert.deepEqual(blastArea(s,point,'S').memberIds,['air','b','friend','unseen-sub']);});
test('coordinate blast survives reload and includes friends and hidden underwater targets',async()=>{const {id,store:initial}=await open(scenario());await fire(initial);const store=await openSimulation(id);assert.deepEqual(store.getAttackCommands('a').commands[0].targetRef,point);assert.ok(!store.getRangeAttackTargetOptions('a').coordinateMembers.some(m=>m.id==='unseen-sub'));await store.settleAttackPhase(store.getSceneSnapshot().revision);const raw=JSON.parse(await readSave('junqi-simulation-v1:'+id)),record=raw.settlementRuntime.attackRecords.at(-1);assert.deepEqual(record.hitReports.map(r=>r.targetId).sort(),['air','b','friend','unseen-sub']);assert.equal(raw.instances[0].equipmentState.groups[0].remainingAmmo,29);const report=buildObservedRoundReports(raw,1);assert.ok(!JSON.stringify(report.reports.ally).includes('unseen-sub'));assert.equal(raw.turn.phaseId,'order-4');});
test('empty coordinate blast consumes ammunition and advances the phase',async()=>{const {id,store}=await open(scenario());await fire(store,{kind:'point',x:150,y:0,z:0});await store.settleAttackPhase(store.getSceneSnapshot().revision);const raw=JSON.parse(await readSave('junqi-simulation-v1:'+id));assert.equal(raw.turn.phaseId,'order-4');assert.equal(raw.settlementRuntime.attackRecords.at(-1).hitReports.length,0);assert.equal(raw.instances[0].equipmentState.groups[0].remainingAmmo,29);});
test('specified coordinate blast rejects hidden or outside selections without partial changes',async()=>{const {id,store}=await open(scenario('範囲（指定2）'));const before=await readSave('junqi-simulation-v1:'+id);await assert.rejects(fire(store,point,['unseen-sub']));assert.equal(await readSave('junqi-simulation-v1:'+id),before);await assert.rejects(fire(store,point,['outside']));assert.equal(await readSave('junqi-simulation-v1:'+id),before);await fire(store,point,['b','friend']);await store.settleAttackPhase(store.getSceneSnapshot().revision);const raw=JSON.parse(await readSave('junqi-simulation-v1:'+id));assert.deepEqual(raw.settlementRuntime.attackRecords.at(-1).hitReports.map(r=>r.targetId).sort(),['b','friend']);});
test('formation blast uses the formation center and affects nearby nonmembers',async()=>{const s=scenario();s.groups=[{id:'g',name:'enemy formation',kind:'cluster',parentId:null}];s.instances.find(u=>u.instanceId==='b').groupId='g';s.instances.push({...ship('b2','enemy',54),groupId:'g'});const {id,store}=await open(s);await fire(store,{kind:'group',id:'g'});await store.settleAttackPhase(store.getSceneSnapshot().revision);const raw=JSON.parse(await readSave('junqi-simulation-v1:'+id)),record=raw.settlementRuntime.attackRecords.at(-1);assert.equal(record.resourceReports[0].ammoCost,1);assert.ok(record.hitReports.some(r=>r.targetId==='friend'));assert.ok(record.hitReports.some(r=>r.targetId==='outside'));assert.ok(!record.hitReports.some(r=>r.targetId==='too-deep'));});
test('successful blasts apply real damage to friendly, air and submerged victims while leaving outside targets intact',async()=>{const {id,store}=await open(scenario());await fire(store);const raw=JSON.parse(await readSave('junqi-simulation-v1:'+id));const {settleAttackPhase}=await import('../tactical-map/simulation-settlement.js?v=visual-support-bridge-1');settleAttackPhase(raw,()=>true);for(const id of ['b','friend','unseen-sub','air'])assert.equal(raw.instances.find(u=>u.instanceId===id).currentHp,9,id);for(const id of ['outside','too-deep'])assert.equal(raw.instances.find(u=>u.instanceId===id).currentHp,10,id);assert.equal(raw.instances[0].equipmentState.groups[0].remainingAmmo,29);});
test('a real worker settles random coordinate attacks and rejects invalid coordinates atomically',async()=>{const {Worker:NodeWorker}=await import('node:worker_threads'),{shutdownBackground}=await import('../tactical-map/background-client.js?v=visual-support-bridge-1');globalThis.Worker=class{constructor(){this.w=new NodeWorker(new URL('./worker-thread-adapter.mjs',import.meta.url));this.w.on('message',data=>this.onmessage?.({data}));this.w.on('error',e=>this.onerror?.(e));}postMessage(v){this.w.postMessage(v)}terminate(){this.w.terminate()}};try{const {id,store}=await open(scenario('範囲（ランダム3）'));const before=await readSave('junqi-simulation-v1:'+id);for(const ref of [{...point,x:100000},{...point,z:Infinity},{kind:'point',x:50,y:0}]){await assert.rejects(fire(store,ref));assert.equal(await readSave('junqi-simulation-v1:'+id),before);}await fire(store);await store.settleAttackPhase(store.getSceneSnapshot().revision);const raw=JSON.parse(await readSave('junqi-simulation-v1:'+id)),hits=raw.settlementRuntime.attackRecords.at(-1).hitReports;assert.equal(hits.length,3);assert.ok(hits.every(h=>['b','friend','air','unseen-sub'].includes(h.targetId)));assert.equal(raw.instances[0].equipmentState.groups[0].remainingAmmo,29);await openSimulation(id);}finally{shutdownBackground();delete globalThis.Worker;}});
test('empty broadside blasts reserve their firing side even with no affected units',async()=>{const s=scenario();s.instances[0].snapshot.mounts[0].position='両舷';const {id,store}=await open(s);await fire(store,{kind:'point',x:150,y:0,z:0});await store.settleAttackPhase(store.getSceneSnapshot().revision);const raw=JSON.parse(await readSave('junqi-simulation-v1:'+id));assert.deepEqual(raw.settlementRuntime.attackRecords.at(-1).resourceReports[0].firingSides,['right']);await openSimulation(id);});
test('single and coordinate range weapon orders share one save and settlement transaction',async()=>{const s=scenario(),a=s.instances[0],gun=weapon('single',1,1,5,{range:300});gun.ammo=30;a.snapshot.equipmentSnapshots.push(gun);a.snapshot.mounts.push({position:'中部②',equipmentId:'single',count:1});const {id,store}=await open(s),groups=store.getAttackGroupReport('a').groups;await store.saveAttackCommands({unitId:'a',assignments:[{groupId:groups[0].groupId,targetRef:point},{groupId:groups[1].groupId,targetId:'b'}]},store.getSceneSnapshot().revision);assert.equal(store.getAttackCommands('a').commands.length,2);await store.settleAttackPhase(store.getSceneSnapshot().revision);const raw=JSON.parse(await readSave('junqi-simulation-v1:'+id));assert.ok(raw.instances[0].equipmentState.groups.every(g=>g.remainingAmmo===29));assert.equal(raw.settlementRuntime.attackRecords.at(-1).resourceReports.length,2);});
test('blast boundaries are inclusive and air altitude and underwater depth use the same 3D metric',()=>{const s=scenario();s.instances.push(ship('edge','enemy',55));s.instances.find(u=>u.instanceId==='air').aircraftState={mission:'airborne'};let ids=blastArea(s,point,'S--').memberIds;assert.ok(ids.includes('edge'));assert.ok(!ids.includes('outside'));const above=blastArea(s,{...point,z:10},'S').memberIds;assert.ok(!above.includes('b'));assert.ok(!above.includes('unseen-sub'));assert.deepEqual(blastArea(s,point,'E').memberIds,['b']);});
test('friendly fire includes the firing ship when it is inside the blast sphere',async()=>{const s=scenario(),{id,store}=await open(s);await fire(store,{kind:'point',x:2,y:0,z:0});const raw=JSON.parse(await readSave('junqi-simulation-v1:'+id)),{settleAttackPhase}=await import('../tactical-map/simulation-settlement.js?v=visual-support-bridge-1');settleAttackPhase(raw,()=>true);assert.equal(raw.instances[0].currentHp,9);assert.equal(raw.instances[0].equipmentState.groups[0].remainingAmmo,29);});
test('range and firing arc are checked against the blast center rather than each collateral victim',async()=>{const s=scenario();s.instances[0].snapshot.equipmentSnapshots[0].range=49;const {id,store}=await open(s);await fire(store,{...point,x:49});await store.settleAttackPhase(store.getSceneSnapshot().revision);const raw=JSON.parse(await readSave('junqi-simulation-v1:'+id));assert.ok(raw.settlementRuntime.attackRecords.at(-1).hitReports.some(h=>h.targetId==='b'));});
test('aircraft can execute coordinate ground attacks with their allowed attack mode',async()=>{const s=scenario(),a=s.instances[0];a.branch=a.snapshot.branch='air';a.snapshot.aircraft=normalizeAircraft({engines:10,ceiling:100,maneuverability:'1R',attackModes:['bvr']});a.altitude=10;a.snapshot.mounts[0].position='主動武器';const {id,store}=await open(s),group=store.getAttackGroupReport('a').groups[0];await store.saveAttackCommands({unitId:'a',attackMethod:'bvr',assignments:[{groupId:group.groupId,targetRef:point}]},store.getSceneSnapshot().revision);await store.settleAttackPhase(store.getSceneSnapshot().revision);const raw=JSON.parse(await readSave('junqi-simulation-v1:'+id));assert.ok(raw.settlementRuntime.attackRecords.at(-1).hitReports.some(h=>h.targetId==='b'));assert.equal(raw.instances[0].equipmentState.groups[0].remainingAmmo,29);});

test('settled surface change survives reopening and preserves deployment terrain', async()=>{
 const s=scenario(),t=s.terrain;
 const col=60,row=40,index=row*t.cols+col;
 t.heights[index]=2;
 const {id,store}=await open(s);
 const {sampleTerrain}=await import('../tactical-map/terrain-data.js');
 const before=sampleTerrain(store.getSceneSnapshot().terrain,150,0).height;
 await fire(store,{kind:'point',x:150,y:0,z:2});
 await store.settleAttackPhase(store.getSceneSnapshot().revision);
 const restored=await openSimulation(id);
 assert.equal(sampleTerrain(restored.getSceneSnapshot().terrain,150,0).height,before-1);
 const saved=JSON.parse(await restored.exportSaveJSON()).simulation;
 assert.equal(sampleTerrain(saved.initialScene.terrain,150,0).height,before);
});

test('manual replay keeps the true epicenter, groups outcomes and plays empty ground',async()=>{
 const {replayShots}=await import('../tactical-map/battle-replay-data.js');
 for(const x of [50,150]){
   const {store}=await open(scenario());
   await fire(store,{kind:'point',x,y:0,z:0});
   const {replay}=await store.settleAttackPhase(store.getSceneSnapshot().revision);
   const shots=replayShots(replay.battles.flatMap(b=>b.events));
   assert.equal(shots.length,1);
   assert.deepEqual(shots[0].blast.center,{x,y:0,z:0});
   assert.equal(shots[0].blast.radius,5);
   assert.ok(!JSON.stringify(replay).includes('unseen-sub'));
   if(x===150)assert.equal(shots[0].targetId,null);
 }
});
