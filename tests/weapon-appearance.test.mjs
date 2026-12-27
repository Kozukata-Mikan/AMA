import assert from 'node:assert/strict';
import test from 'node:test';
import {penetrationTier,weaponAppearance} from '../tactical-map/weapon-appearance.js';
import {buildPhaseReplay} from '../tactical-map/battle-replay-data.js';
import {ARMOR_STEPS} from '../tactical-map/armor-grades.js';
import {representativeSalvo} from '../tactical-map/representative-salvo.js';
import {artColor} from '../tactical-map/guidance-art.js';

test('every penetration step has one firing band, exactly C-- starts a railgun',()=>{
 for(const [i,p] of ARMOR_STEPS.entries()){
  const tier=i<15?1:i<30?2:3;
  assert.equal(penetrationTier(p),tier,p);
  assert.equal(!!weaponAppearance({guidance:'平射',penetration:p}).railgun,i>=15,p);
  for(const guidance of ['平射（水下）','抛射','数控','雷达','射线'])
   assert.equal(weaponAppearance({guidance,penetration:p}).railgun,undefined);
 }
 for(const p of [0,'0','-',undefined,'C???'])assert.equal(penetrationTier(p),0);
 assert.equal(penetrationTier('c−−'),2);
 assert.equal(penetrationTier('S--'),3);
});

test('three-round cue requires explicit zero penetration and one of the four stated guidance families',()=>{
 for(const guidance of ['抛射','拋射','平射','雷达','レーダー','数控','数控誘導','抛射（水下）','雷达(水下)']){
  for(const penetration of [0,'0',' 0 '])assert.deepEqual(weaponAppearance({guidance,penetration}),{kickTier:0,burst3:true});
  for(const penetration of [null,false,'',undefined,'?','F--','U'])assert.ok(!weaponAppearance({guidance,penetration}).burst3);
 }
 for(const guidance of ['射线','射線','慣性','惯性（大型）','',undefined])assert.ok(!weaponAppearance({guidance,penetration:'0'}).burst3);
});

test('hot rays follow the set numeric power independently of hits and penetration',()=>{
 for(const guidance of ['射线','射線']){
  for(const powerRule of [10,'10','10.5','威力：10','11（設備）'])
    assert.equal(weaponAppearance({guidance,powerRule,penetration:'0'}).hotRay,true);
  for(const powerRule of [9,'9.99','舰炮规则',null,undefined,'-','10x'])
    assert.equal(weaponAppearance({guidance,powerRule,penetration:'U'}).hotRay,undefined);
 }
 assert.notEqual(artColor({id:'ray'}),artColor({id:'ray',hotRay:true}));
 assert.notEqual(artColor({id:'direct'}),artColor({id:'direct',railgun:true}));
});

test('only disclosed fire receives presentation cues and no raw power or grade is copied',()=>{
 const shooter={instanceId:'a',observationLevel:'identified',branch:'navy',snapshot:{naval:{},
   equipmentSnapshots:[{id:'w',name:'Test',guidance:'射線',powerRule:'19',penetration:'S++'}]},
   equipmentState:{groups:[{equipmentId:'w',id:'g'}]}};
 const target={instanceId:'b',observationLevel:'identified',branch:'navy'};
 const report={unitId:'a',targetId:'b',groupId:'g',hit:{hitCount:0}};
 const scene={instances:[shooter,target],groups:[],turn:{number:1,phaseId:'order-5'},
   settlementRuntime:{attackRecords:[{turnNumber:1,phaseId:'order-5',hitReports:[report]}]}};
 const event=()=>buildPhaseReplay(scene,scene,scene).battles[0].events[0];
 const original=structuredClone(scene),ray=event();
 assert.deepEqual(scene,original);
 assert.equal(ray.kickTier,3);assert.ok(ray.hotRay);assert.equal(ray.hits,0);
 assert.ok(!('powerRule' in ray||'penetration' in ray));
 shooter.snapshot.equipmentSnapshots[0].guidance='平射';
 assert.ok(event().railgun);
 shooter.snapshot.equipmentSnapshots[0].penetration='0';
 assert.equal(event().burst3,true);
 assert.equal(event().hits,0);
 for(const level of ['classified','shadow']){
  shooter.observationLevel=level;
  const anonymous=event();
  assert.ok(!('hotRay' in anonymous||'kickTier' in anonymous||'railgun' in anonymous||'burst3' in anonymous));
  assert.equal(anonymous.weapon,'未識別兵装');
 }
});
test('two same-name salvos with different kick bands retain separate visual groups',()=>{
 const shot={actorId:'A',targetId:'B',weapon:'A',kind:'lobbed',hits:1,ammoCost:2};
 const units=['A','B'].map(id=>({id,branch:'navy',observationLevel:'identified'}));
 const lanes=representativeSalvo([0,3].map(kickTier=>({...shot,kickTier})),units);
 assert.deepEqual(lanes.map(s=>s.kickTier),[0,3]);
});
