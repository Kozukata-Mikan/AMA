import test from 'node:test';
import assert from 'node:assert/strict';
import {formationViews,formationMembers,formationParticipants,formationCenter,
        displayGroupsForChart,normalizeFormation} from '../tactical-map/formation-layout.js';
import {createBattleStore} from '../js/battle-state.js';
import {resetDatabase} from './save-test-environment.mjs';
import {source,ship} from './fixtures.mjs';

test('overview buckets preserve scene order, parent priority, visibility and child fallback',()=>{
 const groups=Array.from({length:64},(_,i)=>({
   id:'g'+i,parentId:i>9?'g'+Math.floor(i/4):null,kind:i%5?'formation':'cluster',
   observationForeign:i%3===0,formation:{overview:i%5!==0,positions:[]}
 })).reverse();
 const instances=Array.from({length:2400},(_,i)=>({
   ...ship('u'+i,'ally',i%39),groupId:'g'+(i%64),y:i%17,branch:i%11?'navy':'air',
   observationLevel:i%7?'identified':'shadow',isFormationFlagship:i===40
 }));
 const scene={instances,groups};
 const limited=groups.find(group=>group.id==='g2');
 limited.formation.membersOnly=true;
 limited.formation.positions=[{id:'u2',x:0,y:0},{id:'u34',x:3,y:0}];
 for(let pass=0;pass<2;pass++){
   const claimed=new Set(),expected=[];
   for(const group of groups.filter(g=>g.formation.overview).sort((a,b)=>!!a.parentId-!!b.parentId)){
     let members=formationParticipants(scene,group.id).filter(u=>u.branch==='navy'&&u.observationLevel==='identified'&&!claimed.has(u.instanceId));
     if(!members.length)continue;
     const center=group.observationForeign?
       {x:members.reduce((s,u)=>s+u.x,0)/members.length,y:members.reduce((s,u)=>s+u.y,0)/members.length}:
       formationCenter(members,group.formation);
     members=members.filter(u=>Math.hypot(u.x-center.x,u.y-center.y)<=25+1e-7);
     if(!members.length)continue;
     members.forEach(u=>claimed.add(u.instanceId));expected.push({group,members,center});
   }
   assert.deepEqual(formationViews(scene),expected);
   const wrecks=[instances[10]];
   assert.deepEqual(displayGroupsForChart(scene,claimed,wrecks),groups.filter(g=>!g.formation.overview&&
     (g.kind!=='cluster'||(g.id!==wrecks[0].groupId&&!formationMembers(scene,g.id).some(u=>claimed.has(u.instanceId))))));
   instances.reverse();
   instances[0].groupId='g42';instances[1].observationLevel='shadow';
 }
});

test('large formations check the original separation across bin edges',()=>{
 const positions=Array.from({length:200},(_,i)=>({id:'u'+i,x:(i%20-10)*2,y:Math.floor(i/20)*2-10}));
 const arrange=x=>normalizeFormation({version:1,overview:true,positions:[...positions,{id:'edge',x,y:0}]});
 assert.throws(()=>arrange(-21.099),/1.1/);
 assert.equal(arrange(-21.1).positions.length,201);
 assert.throws(()=>arrange(19.09999),/1.1/);
});
test('multi-group assignments stay atomic and undoable when updating many units',async()=>{
 await resetDatabase();
 globalThis.localStorage={getItem:()=>null,setItem(){}};
 const battle=await createBattleStore([]);
 try{
  const input={...battle.getScene(),...source()};
  input.groups=['A','B'].map(id=>({id,name:id,kind:'formation',parentId:null}));
  input.instances=Array.from({length:32},(_,i)=>({...ship('U'+i),faction:'',groupId:i%2?'A':'B',isFormationFlagship:i<2}));
  await battle.importScene(JSON.stringify(input));
  const changes=input.instances.map(({instanceId},i)=>({instanceId,patch:{heading:i+1,...(i>=30?{isFormationFlagship:true}:{})}}));
  const flags=()=>battle.getScene().instances.filter(u=>u.isFormationFlagship).map(u=>u.instanceId);
  await battle.updateUnits(changes);
  assert.deepEqual(flags(),['U30','U31']);
  await battle.undo();assert.deepEqual(flags(),['U0','U1']);
  await battle.redo();assert.deepEqual(flags(),['U30','U31']);
  changes[10].patch.isFormationFlagship=true;
  await assert.rejects(battle.updateUnits(changes),/複数/);
  assert.deepEqual(flags(),['U30','U31']);
  changes[10].instanceId='no-longer-present';
  await assert.rejects(battle.updateUnits(changes),/見つかりません/);
  assert.deepEqual(flags(),['U30','U31']);
 }finally{await battle.destroy()}
});

import {eligibleFormations} from '../tactical-map/formation-editor.js';
test('eligible groups agree with explicit descendant and observed circle queries in both modes',()=>{
 const groups=Array.from({length:240},(_,i)=>({id:'g'+i,parentId:i%3?'g'+(i-1):null,observationForeign:i%17===0,
   formation:{overview:i%4!==0,positions:[]}})).reverse();
 const instances=Array.from({length:1100},(_,i)=>({
   ...ship('u'+i,'ally',i%21),groupId:'g'+(i%232),branch:i%19?'navy':'air',observationOwn:i%27!==0
 }));
 for(const mode of ['custom','simulation']){
   const scene={groups,instances,mode};
   const viewed=formationViews(scene);
   const expected=groups.filter(group=>{
     const members=mode==='custom'?formationMembers(scene,group.id):viewed.find(it=>it.group===group)?.members;
     return !group.observationForeign&&members?.length&&members.every(u=>u.observationOwn&&u.branch==='navy');
   });
   assert.deepEqual(eligibleFormations(scene),expected);
 }
});
