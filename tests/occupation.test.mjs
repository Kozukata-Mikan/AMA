import test from 'node:test';
import assert from 'node:assert/strict';
import {source,ship} from './fixtures.mjs';
import {resetDatabase} from './save-test-environment.mjs';
import {createSimulation,openSimulation} from '../tactical-map/simulation-store.js';
import {weapon,aircraft,host} from './scenarios/carrier-air-strike.mjs';
import {occupyFacilities} from '../tactical-map/occupation.js';
import {supportEquipmentSeed} from '../tactical-map/support-equipment.js';
function army(){
 const u=ship('army','ally',25);
 u.branch=u.snapshot.branch='army';u.snapshot.army={type:'infantry',morale:100};
 u.snapshot.equipmentSnapshots=[weapon('demo',3,2,5)];
 u.snapshot.mounts=[{position:'戦闘',equipmentId:'demo',count:1}];
 return u;
}
test('occupation checks boundaries, contests, all sides and surviving special units',()=>{
 const a=army(),b=host('site','enemy',0,{building:true}),s=ship('s','neutral',1);
 s.snapshot.special={};s.faction='gold';
 const scene={instances:[a,b,s],groups:[]};
 for(const kind of ['city','port','airport']){
  b.snapshot.building.kind=kind;b.side='enemy';
  a.x=25;assert.deepEqual(occupyFacilities(scene),[]);
  a.x=25.01;assert.equal(occupyFacilities(scene).length,1);
  assert.equal(b.side,'neutral');assert.equal(b.faction,'gold');
  s.shipState={status:'sunk'};a.x=25;occupyFacilities(scene);assert.equal(b.side,'ally');delete s.shipState;
 }
});
test('airfield falls before queued departures, retaining friendly and airborne planes',()=>{
 const b=host('base','enemy',0,{building:true});
 const planes=['parked','launching','ready','airborne','parked'].map((mission,i)=>({
  instanceId:String(i),branch:'air',side:i===4?'ally':'enemy',currentHp:1,aircraftState:{hostId:'base',mission,status:'operational'}}));
 const [report]=occupyFacilities({instances:[b,army(),...planes],groups:[]});
 assert.deepEqual(report.lost,['0','1','2']);assert.deepEqual(planes.map(p=>p.currentHp),[0,0,0,1,1]);
});
test('real turn, captured airfield equipment, aircraft loss and reload',async()=>{
 await resetDatabase();globalThis.localStorage={getItem:()=>null,setItem(){}};
 const scene=source();scene.terrain.heights.fill(2);
 const site=host('base','enemy',0,{building:true,templates:[aircraft('p')],counts:[2],aa:[weapon('gun',3,2,5),supportEquipmentSeed().find(e=>e.supportEffect==='harbor-net')]});
 scene.instances=[army(),site];
 const id=await createSimulation(scene,()=>({valid:true}));
 const store=await openSimulation(id);
 for(const method of ['beginMovement','resolveMovement',...Array(6).fill('settleAttackPhase'),'finishSpecialPhase'])
  await store[method](store.getSceneSnapshot().revision);
 assert.equal(JSON.parse(await store.exportSaveJSON()).simulation.instances[1].side,'enemy');
 await store.finishTurn(store.getSceneSnapshot().revision);
 const loaded=await openSimulation(id);
 const data=JSON.parse(await loaded.exportSaveJSON()).simulation;
 assert.equal(data.instances[1].side,'ally');
 assert.equal(data.instances.filter(u=>u.aircraftState?.status==='destroyed').length,2);
 assert(loaded.getAttackGroupReport('base').groups.some(g=>g.equipmentId==='gun'));
 assert.deepEqual(loaded.getRoundBattleReport(1).occupations,[{name:'base',taken:true,lost:0}]);
 for(const method of ['beginMovement','resolveMovement',...Array(6).fill('settleAttackPhase')])
  await loaded[method](loaded.getSceneSnapshot().revision);
 await loaded.startSupport({kind:'harbor-net',providerId:'base',targetId:'base'});
 assert(loaded.getSceneSnapshot().supportRuntime.tasks.some(t=>t.providerId==='base'&&t.status==='active'));
});
