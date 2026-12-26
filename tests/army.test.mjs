import test from 'node:test';
import assert from 'node:assert/strict';
import {source,ship} from './fixtures.mjs';
import {resetDatabase} from './save-test-environment.mjs';
import {createSimulation,openSimulation,importSimulationSave} from '../tactical-map/simulation-store.js';
import {weapon,aircraft} from './scenarios/carrier-air-strike.mjs';
import {ensureArmy,armyHits,nextArmyRound,armyDetails} from '../tactical-map/army-runtime.js';
import {groundRoute} from '../tactical-map/army-route.js';
import {applyBrush,sampleTerrain,validateTerrain} from '../tactical-map/terrain-data.js';
import {cargoSize,operateTransport} from '../tactical-map/transport-hold.js';
import {ARMY_TYPES,armyPath} from '../js/army.js';
import {readFiringArc} from '../tactical-map/weapon-firing-arc.js';

function army(id='a',side='ally',x=0,type='infantry'){
 const u=ship(id,side,x);
 u.branch=u.snapshot.branch='army';
 u.snapshot.army={type,morale:100};
 u.snapshot.equipmentSnapshots=[weapon('demo',3,2,5)];
 u.snapshot.mounts=[{position:'戦闘',equipmentId:'demo',count:1}];
 return u;
}
test('army game round with movement, saved order, morale on attack, load and turn end',async()=>{
 await resetDatabase();globalThis.localStorage={getItem:()=>null,setItem(){}};
 const scene=source();scene.terrain.heights.fill(3);scene.instances=[army(),army('b','enemy',60)];
 const id=await createSimulation(scene,()=>({valid:true}));
 const store=await openSimulation(id);
 await store.beginMovement();
 await store.planMovement({kind:'unit',id:'a'},10,0);
 await store.resolveMovement();
 assert.equal(store.getSceneSnapshot().instances[0].x,10);
 const group=store.getAttackGroupReport('a').groups[0];
 await store.saveAttackCommands({unitId:'a',assignments:[{groupId:group.groupId,targetId:'b'}]},store.getSceneSnapshot().revision);
 for(let i=0;i<6;i++)await store.settleAttackPhase(store.getSceneSnapshot().revision);
 const loaded=await openSimulation(id);
 const b=JSON.parse(await loaded.exportSaveJSON()).simulation.instances[1];
 assert.equal(b.armyState.morale,95-(10-b.currentHp)*5);
 await loaded.finishSpecialPhase(loaded.getSceneSnapshot().revision);
 await loaded.finishTurn(loaded.getSceneSnapshot().revision);
});
test('army layout, command transfer, morale loss and city recovery',()=>{
 const u=army();u.snapshot.maxHp=u.currentHp=11;
 u.snapshot.mounts.push(...['指揮','指揮','防空'].map(position=>({position})));
 ensureArmy(u);
 const s=u.armyState;
 assert.deepEqual(s.sections.map(p=>p.hp),[3,3,5]);
 armyHits(u,[{damage:20}],{turnNumber:1},()=>.95);
 assert.equal(u.currentHp,6);assert.equal(s.morale,70);assert.equal(s.disorder,'retreat');
 armyHits(u,[],{turnNumber:1});assert.equal(s.morale,70);
 const scene={instances:[u,{branch:'building',x:0,y:0,currentHp:1,snapshot:{building:{kind:'city'}}}],turn:{number:2}};
 nextArmyRound(scene,()=>0);assert.deepEqual(s.sections.map(p=>p.hp),[2,3,1]);assert.equal(s.disorder,null);
 scene.turn.number=3;nextArmyRound(scene);assert.equal(s.morale,70);
 scene.turn.number=4;nextArmyRound(scene);assert.equal(s.morale,80);
});
test('distinct symbols, forward sectors and cargo size',()=>{
 assert.equal(new Set(ARMY_TYPES.map(([type])=>armyPath({army:{type}}))).size,ARMY_TYPES.length);
 const a=army();a.sizeLevel=4;a.currentHp=a.snapshot.maxHp=15;assert.equal(cargoSize(a),60);
 assert.throws(()=>readFiringArc(a,{position:'打撃'},{x:1,y:0}));
 readFiringArc(a,{position:'火力支援'},{x:1,y:0});
 readFiringArc(a,{position:'指揮'},{x:0,y:1});
});
test('road and river layers, real contour interval, amphibious and pontoon',()=>{
 const t=source().terrain;t.heights.fill(3);
 const a=army('a','ally',0,'tank'),route=[a,{x:30,y:0}],cost=()=>groundRoute(t,a,route,1);
 ensureArmy(a);
 const paint=(mode,radius=5)=>applyBrush(t,{x:15,y:0},{mode,radius,target:0,strength:1});
 assert.equal(cost(),60);
 t.heights[40*81+42]=8;
 assert.throws(cost,/等高線/);
 a.snapshot.army.type='mountain';assert.equal(cost(),30);
 a.snapshot.army.type='infantry';assert.equal(cost(),60);
 paint('river');assert.throws(cost,/渡河/);
 const provider=ship('p','ally',1);
 provider.snapshot.mounts=[{equipmentId:'p',count:1}];
 provider.snapshot.equipmentSnapshots=[{id:'p',kind:'support',supportEffect:'pontoon'}];
 const scene={instances:[provider,a],controls:{observationSide:'ally'},turn:{phaseId:'movement',number:1}};
 operateTransport(scene,{operation:'bridge',hostId:'p',unitIds:['a']});
 assert.equal(cost(),60);
 assert.throws(()=>groundRoute(t,a,route,2),/渡河/);
 a.snapshot.army.type='tank';paint('road',25);assert.equal(cost(),30);
 assert.equal(sampleTerrain(validateTerrain(t),15,0).road,true);
 paint('eraseRoad',25);assert.equal(sampleTerrain(t,15,0).kind,'river');
 t.heights.fill(-1);t.shallows.fill(1);
 assert.throws(cost);a.snapshot.army.type='marine';assert.equal(cost(),30);
 t.shallows.fill(0);assert.throws(cost);
});
test('60 spaces required, transfer and vertical drop on land or water',()=>{
 for(const land of [true,false]){
  const scene=source(),a=army('x','ally',1,'assault');
  a.sizeLevel=4;a.currentHp=a.snapshot.maxHp=15;ensureArmy(a);
  scene.controls={observationSide:'ally'};scene.turn={phaseId:'special',number:1};
  if(land)scene.terrain.heights.fill(2);
  const h=ship('h'),p=ship('p','ally',5);
  for(const host of [h,p]){
    host.snapshot.mounts=[{equipmentId:'hold',count:59}];
    host.snapshot.equipmentSnapshots=[{id:'hold',kind:'support',supportEffect:'transport-hold'}];
  }
  p.branch='air';p.aircraftState={status:'operational',mission:'airborne'};
  scene.instances=[a,h,p];
  const run=(operation,hostId='h')=>operateTransport(scene,{operation,hostId,unitIds:['x'],receiverId:'p'});
  assert.throws(()=>run('load'));h.snapshot.mounts[0].count=60;run('load');
  assert.throws(()=>run('transfer'));p.snapshot.mounts[0].count=60;run('transfer');
  run('drop','p');assert.equal(a.x,5);assert.equal(a.currentHp,land?15:0);
 }
});
test('broken morale blocks orders, retreats or resolves confusion automatically',async()=>{
 for(const disorder of ['retreat','confused']){
  await resetDatabase();globalThis.localStorage={getItem:()=>null,setItem(){}};
  const scene=source();scene.terrain.heights.fill(3);scene.instances=[army(),army('b','enemy',55)];
  const a=scene.instances[0];ensureArmy(a);Object.assign(a.armyState,{morale:0,lastLoss:1,disorder,status:disorder});
  const id=await createSimulation(scene,()=>({valid:true}));const store=await openSimulation(id);
  await store.beginMovement();
  await assert.rejects(store.planMovement({kind:'unit',id:'a'},2,0));
  await store.resolveMovement();
  const unit=store.getSceneSnapshot().instances.find(u=>u.instanceId==='a');
  assert.equal(Math.hypot(unit.x,unit.y)>0,disorder==='retreat');
  for(let i=0;i<6;i++)await store.settleAttackPhase(store.getSceneSnapshot().revision);
 }
});
test('disruption cancels previously queued manual commands before automatic planning',async()=>{
 const {filterUnreachableAttackCommands}=await import('../tactical-map/simulation-settlement.js');
 const scene=source(),unit=army();scene.instances=[unit];ensureArmy(unit);
 for(const disorder of ['retreat','confused']){
  unit.armyState.disorder=disorder;
  const result=filterUnreachableAttackCommands(scene,[{unitId:unit.instanceId,id:'queued'}]);
  assert.equal(result.skipped[0].commandId,'queued');
 }
});
test('damaged army takes 48 spaces aboard ship and aircraft through save, transfer and drop',async()=>{
 await resetDatabase();globalThis.localStorage={getItem:()=>null,setItem(){}};
 const scene=source(),a=army('troops','ally',1,'assault'),h=ship('ship'),p=ship('plane','ally',5);
 const t=scene.terrain;h.x=-5;
 for(let i=0;i<t.heights.length;i++)t.heights[i]=(i%t.cols)<(t.cols-1)/2?-3:3;
 a.sizeLevel=4;a.currentHp=a.snapshot.maxHp=15;ensureArmy(a);
 assert.equal(cargoSize(a),60);
 armyHits(a,[{damage:3}],{turnNumber:1},()=>0);
 assert.equal(cargoSize(a),48);
 p.branch='air';p.snapshot=aircraft('plane');p.currentHp=p.snapshot.maxHp;
 for(const host of [h,p]){
  host.snapshot.mounts.push({position:host===p?'ポッド':'後部',equipmentId:'hold',count:48});
  host.snapshot.equipmentSnapshots.push({id:'hold',name:'輸送庫',kind:'support',supportEffect:'transport-hold'});
 }
 scene.instances=[a,h,p,army('enemy','enemy',80)];
 const id=await createSimulation(scene,()=>({valid:true}));
 let store=await openSimulation(id);
 await store.beginMovement();await store.resolveMovement();
 for(let i=0;i<6;i++)await store.settleAttackPhase(store.getSceneSnapshot().revision);
 const get=id=>store.getSceneSnapshot().instances.find(u=>u.instanceId===id);
 const run=(operation,hostId)=>store.operateTransport({operation,hostId,unitIds:['troops'],receiverId:'plane'});
 await run('load','ship');store=await openSimulation(id);
 assert.equal(get('ship').transportManifest[0].space,48);
 await run('transfer','ship');store=await openSimulation(id);
 assert.equal(get('plane').transportManifest[0].space,48);
 await run('drop','plane');store=await openSimulation(id);
 assert.equal(get('troops').currentHp,12);assert.equal(get('troops').x,5);
});
test('army and naval or air units can exchange orders and settle on a coast',async()=>{
 for(const domain of ['navy','air'])for(const outgoing of [true,false]){
  await resetDatabase();globalThis.localStorage={getItem:()=>null,setItem(){}};
  const scene=source(),t=scene.terrain;
  for(let i=0;i<t.heights.length;i++)t.heights[i]=(i%t.cols)<(t.cols-1)/2?-3:1;
  const a=army('ground',outgoing?'ally':'enemy',0),b=ship('other',outgoing?'enemy':'ally',-10);
  if(domain==='air'){
   b.branch='air';b.altitude=5;b.snapshot=aircraft('other');b.currentHp=b.snapshot.maxHp;
  }else{
   b.snapshot.mounts=[{position:'中部①',equipmentId:'demo',count:1}];
   b.snapshot.equipmentSnapshots=[weapon('demo',1,1,5)];
  }
  const [actor,target]=scene.instances=outgoing?[a,b]:[b,a];
  const id=await createSimulation(scene,()=>({valid:true})),store=await openSimulation(id);
  await store.beginMovement();await store.resolveMovement();
  const group=store.getAttackGroupReport(actor.instanceId).groups[0];
  await store.saveAttackCommands({unitId:actor.instanceId,assignments:[{groupId:group.groupId,targetId:target.instanceId,attackMethod:actor.branch==='air'?'dive':null}]},store.getSceneSnapshot().revision);
  await store.settleAttackPhase(store.getSceneSnapshot().revision);
  const saved=JSON.parse(await store.exportSaveJSON()).simulation;
  assert.ok(saved.settlementRuntime.attackRecords.flatMap(r=>r.hitReports).some(r=>r.unitId===actor.instanceId&&r.targetId===target.instanceId),domain+' '+outgoing);
 }
});
test('damage releases capacity and rejected transfers keep the original manifest',()=>{
 const scene=source(),a=army(),h=ship('h'),r=ship('r');
 a.sizeLevel=4;a.currentHp=a.snapshot.maxHp=15;ensureArmy(a);
 scene.controls={observationSide:'ally'};scene.turn={phaseId:'special',number:1};
 for(const host of [h,r]){
  host.snapshot.mounts=[{equipmentId:'hold',count:host===h?48:47}];
  host.snapshot.equipmentSnapshots=[{id:'hold',kind:'support',supportEffect:'transport-hold'}];
 }
 scene.instances=[a,h,r];
 const run=operation=>operateTransport(scene,{operation,hostId:'h',unitIds:['a'],receiverId:'r'});
 assert.throws(()=>run('load'));
 armyHits(a,[{damage:3}],{turnNumber:1},()=>0);
 run('load');assert.throws(()=>run('transfer'));assert.equal(a.transportHostId,'h');
 r.snapshot.mounts[0].count=48;run('transfer');assert.equal(a.transportHostId,'r');
});

test('airship may drop assault infantry only in flight',()=>{
 const scene=source(),a=army('x','ally',1,'assault'),h=ship('h');
 h.snapshot.naval.kind='air';h.altitude=20;
 Object.assign(a,{transportHostId:'h',x:null,y:null});ensureArmy(a);
 scene.instances=[a,h];scene.controls={observationSide:'ally'};scene.turn={phaseId:'special',number:1};
 scene.terrain.heights.fill(3);
 const drop=()=>operateTransport(scene,{operation:'drop',hostId:'h',unitIds:['x']});
 for(const mission of ['landing','parked','ready','launching']){
  h.airshipBaseState={mission};assert.throws(drop);assert.equal(a.transportHostId,'h');
 }
 h.airshipBaseState.mission='airborne';drop();assert.equal(a.x,h.x);assert.equal(a.y,h.y);assert.ok(a.currentHp>0);
});

import {applyArmyTraining} from '../tactical-map/army-engagement.js';
import {groundPassage} from '../tactical-map/army-route.js';
function veteran(...training){const u=army();u.snapshot.army.training=training;ensureArmy(u);return u}
test('fanatic exempts HP loss only, charge and panic compound below half',()=>{
 const u=veteran('fanatic'),s=u.armyState;s.firedTurn=1;
 armyHits(u,[{damage:2}],{turnNumber:1},()=>0);assert.equal(s.morale,95);
 armyHits(u,[{damage:1}],{turnNumber:2},()=>0);assert.equal(s.morale,85);
 const v=veteran('charge','panic'),a=v.armyState;a.morale=50;a.chargeDice=3;
 armyHits(v,[{damage:1}],{turnNumber:1},()=>0);assert.equal(a.morale,20);
 armyHits(v,[{damage:1}],{turnNumber:1},()=>0);assert.equal(a.morale,0);assert.equal(a.chargeDice,0);
});
test('hold and green double recovery inside a city after four complete quiet turns',()=>{
 const u=veteran('hold','green'),s=u.armyState;s.morale=30;s.lastLoss=1;
 const b={branch:'building',currentHp:1,x:25,y:0,snapshot:{building:{kind:'city'}}};
 const scene={turn:{number:5},instances:[u,b]};
 nextArmyRound(scene);assert.equal(s.morale,30);scene.turn.number++;nextArmyRound(scene);assert.equal(s.morale,50);
 b.snapshot.building.kind='port';scene.turn.number++;nextArmyRound(scene);assert.equal(s.morale,60);
});
test('leader prevents disorder, poor leader delays command transfer until heads',()=>{
 const u=veteran('leader');armyHits(u,[{damage:5}],{turnNumber:1},()=>.9,()=>true);assert.equal(u.armyState.disorder,null);
 const b=veteran('poor');armyHits(b,[{damage:5}],{turnNumber:1},()=>.9);
 const scene={turn:{number:2},instances:[b]};
 nextArmyRound(scene,()=>.9);assert.equal(b.armyState.disorder,'retreat');assert.equal(b.armyState.sections.at(-1).hp,0);
 scene.turn.number++;nextArmyRound(scene,()=>.1);assert.equal(b.armyState.disorder,null);assert.equal(b.armyState.sections.at(-1).hp,1);
});
test('engagement counts distinct opponents and consecutive turns, surprise uses prior side intel',()=>{
 const u=veteran('duel','multi','charge','surprise','raw'),b=army('b','enemy'),c=army('c','enemy');
 const scene={turn:{number:2},instances:[u,b,c],lastRoundIntel:{turn:1,enemy:[]}};
 function volley(pairs){
  const checks=pairs.map(()=>({kind:'single',bonuses:0,penalties:0}));
  applyArmyTraining(scene,pairs.map(([unitId,targetId])=>({unitId,targetId})),pairs.map(([,t])=>({targetIds:[t]})),checks);return checks;
 }
 const [first,,against]=volley([['a','b'],['a','b'],['b','a']]);
 assert.equal(first.bonuses,3);assert.equal(first.penalties,1);assert.equal(against.penalties,2);
 assert.deepEqual(u.armyState.opponents,['b']);scene.turn.number++;
 scene.lastRoundIntel={turn:2,enemy:['a']};
 assert.equal(volley([['a','b'],['c','a']])[0].bonuses,2);
 assert.equal(u.armyState.opponents.length,2);
 scene.turn.number++;assert.equal(volley([['a','b']])[0].bonuses,3);
 scene.turn.number+=2;assert.equal(volley([['a','b']])[0].bonuses,1);
});
test('forced passage previews never charge, movement applies one loss per continuous stretch',async()=>{
 await resetDatabase();globalThis.localStorage={getItem:()=>null,setItem(){}};
 const s=source(),u=veteran('cross');u.snapshot.army.type='tank';s.instances=[u];
 const route=[u,{x:5,y:0},{x:10,y:0}];assert.throws(()=>groundPassage(s.terrain,u,route,1),/海洋/);
 s.terrain.heights.fill(3);assert.deepEqual(groundPassage(s.terrain,u,route,1),{cost:10,crossings:1});
 const st=await openSimulation(await createSimulation(s,()=>({valid:true})));
 await st.beginMovement();await st.planMovement({kind:'unit',id:'a'},10,0);
 assert.equal(st.getSceneSnapshot().instances[0].currentHp,10);await st.resolveMovement();
 const a=st.getSceneSnapshot().instances[0];assert.equal(a.currentHp,9);assert.equal(a.armyState.morale,95);
});

test('training changes actual saved attack dice',async()=>{
 await resetDatabase();globalThis.localStorage={getItem:()=>null,setItem(){}};
 const scene=source();scene.terrain.heights.fill(3);scene.instances=[army(),army('b','enemy',60)];
 scene.instances[0].snapshot.army.training=["duel","raw"];
 const id=await createSimulation(scene,()=>({valid:true}));
 const store=await openSimulation(id);
 await store.beginMovement();
 await store.planMovement({kind:'unit',id:'a'},10,0);
 await store.resolveMovement();
 assert.equal(store.getSceneSnapshot().instances[0].x,10);
 const group=store.getAttackGroupReport('a').groups[0];
 await store.saveAttackCommands({unitId:'a',assignments:[{groupId:group.groupId,targetId:'b'}]},store.getSceneSnapshot().revision);
 for(let i=0;i<6;i++)await store.settleAttackPhase(store.getSceneSnapshot().revision);
 const saved=JSON.parse(await store.exportSaveJSON()).simulation;
 const result=saved.settlementRuntime.attackRecords.flatMap(r=>r.hitReports).find(r=>r.unitId==='a');
 assert.deepEqual([result.hit.bonuses,result.hit.penalties,result.hit.cancelled],[1,1,1]);
});
test('all army categories survive normalization, catalog, map and type-only contact rendering',async()=>{
 const {normalizeArmy}=await import('../js/army.js');
 const {catalogSymbol}=await import('../tactical-map/catalog-symbols.js');
 const {contactClass}=await import('../tactical-map/contact-class.js');
 assert.equal(ARMY_TYPES.length,20);
 for(const [type,name] of ARMY_TYPES){
  const item={branch:'army',army:normalizeArmy({type})};
  const unit={branch:'army',snapshot:item};
  assert.equal(item.army.type,type);
  assert.equal(contactClass(unit),name);
  const symbol=catalogSymbol(item);
  assert.equal(symbol.label,name);
  assert.equal(symbol.parts[0].d,armyPath(unit));
 }
});
test('engineers use a three-legged beam, infantry movement and normal river rules',()=>{
 const u=army('a','ally',0,'engineer'),terrain=source().terrain;
 terrain.heights.fill(3);
 assert.equal(armyPath(u),'M -12 -8 L 12 -8 L 12 8 L -12 8 Z M -6 3 L -6 -3 L 6 -3 L 6 3 M 0 -3 L 0 3');
 const cost=()=>groundRoute(terrain,u,[u,{x:30,y:0}],1);
 assert.equal(cost(),30);
 applyBrush(terrain,{x:15,y:0},{mode:'river',radius:5,target:0,strength:1});
 assert.throws(cost,/渡河/);
});
test('engineers and legacy cruiser goals survive save import and use current localized labels',async()=>{
 await resetDatabase();globalThis.localStorage={getItem:()=>null,setItem(){}};
 const scene=source();scene.terrain.heights.fill(3);
 scene.instances=[army('a','ally',0,'engineer'),army('b','enemy',60,'cruiser')];
 scene.campaignGoals=[{action:'destroy',side:'ally',loss:false,types:['陸軍 / 騎兵戦車']}];
 const store=await openSimulation(await createSimulation(scene,()=>({valid:true})));
 const save=JSON.parse(await store.exportSaveJSON());
 assert.deepEqual(save.simulation.initialScene.campaignGoals[0].types,['陸軍 / 偵察戦車']);
 // A legacy full save retains its original deployment labels after loading.
 save.simulation.initialScene.campaignGoals[0].types=['陸軍 / 騎兵戦車'];
 const loaded=await openSimulation(await importSimulationSave(JSON.stringify(save)));
 assert.match(loaded.getCampaignGoals()[0].text,/陸軍 \/ 偵察戦車/);
 const {instances,terrain,goalRuntime}=JSON.parse(await loaded.exportSaveJSON()).simulation;
 assert.deepEqual(goalRuntime[0].targets,['b']);
 assert.deepEqual(instances.map(u=>u.snapshot.army.type),['engineer','cruiser']);
 const recon=instances[1];
 assert.equal(groundRoute(terrain,recon,[recon,{x:30,y:0}],1),60);
 const {t,setLanguage,locale}=await import('../js/locale.js');
 const labels=instances.map(u=>armyDetails(u)[0]);
 try{
  for(const [lang,expected] of [['ja',['工兵','偵察戦車']],['zh',['工兵','侦察战车']],['en',['Combat engineers','Reconnaissance tank']]]){
   setLanguage(lang);
   assert.deepEqual(labels.map(t),expected);
  }
 }finally{setLanguage(locale)}
});
