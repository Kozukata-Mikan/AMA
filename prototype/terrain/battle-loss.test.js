import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {lossPose,fallPlan} from './battle-loss.js';
import {attackEffects} from './combat-fx.js';
import {profiles} from './quality.js';

function impacts(t,c,losses=[],reduced=false){
 const scene=new T.Scene(),fx=attackEffects(scene,profiles.standard,1);
 fx.paint(c?[c]:[],.7+.3*t/1.058,1,()=>true,reduced,0,0,losses);
 const g=scene.getObjectByName('replay-attack-batch').geometry;
 return Array.from({length:g.instanceCount},(_,j)=>g.attributes.style.getY(j));
}
test('land misses throw soil with a non-emissive scar, confirmed CAS uses original 02 strokes too',()=>{
 const c={b:new T.Vector3(4,.83,0),a:new T.Vector3(-4,5,0),i:0,landContact:true,seaContact:false,shot:{kind:'computer',hits:0}};
 c.curve=new T.LineCurve3(c.a,c.b);
 const miss=impacts(.11,c);
 assert.ok(miss.includes(4)&&miss.includes(14));
 assert.ok(!miss.some(i=>[1,2,3,5,11,12].includes(i)));
 c.shot.hits=1;
 const hit=impacts(.11,c);
 for(const mode of [2,4,5,14])assert.ok(hit.includes(mode));
 assert.ok(!impacts(.11,c,[],true).includes(14));
});
test('airframe falls on heading, crashes once and leaves a land scar or sea spray on the replay clock',()=>{
 const scale=.32;
 for(const wet of [false,true]){
   const surface=wet?0:.81,u={branch:'air',heading:90,surface};
   const entry={u,p:new T.Vector3(2,4,3),index:2};
   const {time,distance}=fallPlan(u,4-surface,scale);
   const seek=t=>{
     entry.p.set(2,4,3);
     return lossPose(entry,t,scale,{surfaceAt:()=>surface},()=>wet,true,.044,.08);
   };
   const midway=seek(time*.5),pose=entry.p.clone();
   assert.ok(!midway.gone&&pose.x>2&&pose.x<2+distance);
   assert.ok(Math.abs(pose.y-4+(4-surface)*.25)<1e-7);
   const crash=seek(time+.12);
   assert.ok(crash.gone);
   assert.ok(Math.abs(entry.p.x-2-distance)<1e-7);
   const modes=impacts(.1,null,[crash]);
   assert.ok(modes.includes(5));
   assert.equal(modes.includes(11),wet);assert.equal(modes.includes(14),!wet);
   seek(time*.5);assert.deepEqual(entry.p,pose);
 }
});
test('army, building and landship retain footprints; submerged craft do not generate surface spray',()=>{
 for(const u of [{branch:'army'},{branch:'building'},{branch:'navy',navalKind:'land'}]){
   const d=lossPose({u,p:new T.Vector3(2,.8,0),index:0},1,1,null,()=>false,true,0,0);
   assert.ok(!d.gone&&d.vertical>0&&d.vertical<1&&d.ash>.5);
 }
 const d=lossPose({u:{navalKind:'submarine'},p:new T.Vector3(1,-1,0),index:0},1.5,1,null,()=>true,true,0,0);
 const modes=impacts(.12,null,[d]);
 assert.ok(d.gone&&modes.includes(4)&&!modes.includes(11));
 assert.ok(fallPlan({navalKind:'air'},4,.32).time>fallPlan({branch:'air'},4,.32).time);
});

function sample(u,y=0,sea=true){
 const entry={u:{heading:90,form:{length:3},...u},p:new T.Vector3(),index:0};
 const ground=sea?0:.83;
 entry.u.surface=ground;
 return t=>{
   entry.p.set(4,y,2);
   const pose=lossPose(entry,t,1,{surfaceAt:()=>ground},()=>sea,true,0,0);
   return {...pose,current:entry.p.clone()};
 };
}

test('a hull stays afloat through its two compartment bursts, then sinks without warming a submerged craft',()=>{
 const hull=sample({branch:'navy',navalKind:'surface'});
 const stage=hull(.4);
 assert.equal(stage.fractures.length,2);
 const [bow,stern]=stage.fractures;
 assert.ok(bow.b.x>4&&stern.b.x<4&&bow.at<stern.at);
 for(const {at} of stage.fractures){
   const d=hull(at+.05);
   assert.ok(!d.gone&&d.current.y>-.29);
   const modes=impacts(.1,null,[d]);
   assert.ok(modes.includes(1)&&modes.includes(2)&&modes.includes(5));
   assert.deepEqual(impacts(.1,null,[d],true),[]);
 }
 assert.ok(!hull(1.35).gone&&hull(1.89).gone);
 assert.deepEqual(hull(.4),stage);
 const sub=sample({branch:'navy',navalKind:'submarine'},-1);
 assert.ok(!sub(1.2).gone&&sub(1.5).gone);
 for(const {at} of sub(0).fractures){
   const modes=impacts(.1,null,[sub(at+.03)]);
   assert.ok(modes.includes(1)&&modes.includes(4));
   assert.ok(!modes.some(m=>[2,5,11,12,13].includes(m)));
 }
});
test('a building slumps twice while landships settle into tracks, ordinary ground and air units stay fast',()=>{
 const city=sample({branch:'building'},.83,false);
 const first=city(.51);
 assert.equal(first.vertical,city(.58).vertical);
 assert.ok(first.vertical<1&&first.vertical>city(.95).vertical);
 assert.ok(city(.95).vertical>city(1.23).vertical&&city(1.23).vertical>0);
 assert.ok(!city(Infinity).gone);
 const crawler=sample({branch:'navy',navalKind:'land'},.83,false);
 assert.ok(crawler(.65).vertical>crawler(.96).vertical);
 assert.ok(!crawler(2).gone);
 const army=sample({branch:'army'},.83,false);
 assert.equal(army(.39).vertical,army(1).vertical);
 assert.equal(army(.39).fractures,undefined);
 assert.equal(sample({branch:'air'},4)(.9).fractures,undefined);
 for(const step of [city,crawler])for(const {at} of step(.1).fractures){
   const modes=impacts(.1,null,[step(at+.07)]);
   assert.ok(modes.includes(2)&&modes.includes(5));
 }
});
test('airship secondary flashes follow the hull, then keep their ignition sites on replay and seek',()=>{
 for(const sea of [true,false]){
   const ship=sample({branch:'navy',navalKind:'air'},12,sea);
   const start=ship(0),crash=ship(start.time);
   assert.ok(start.time>1.5&&start.time<=1.8);
   for(const {at,b} of start.fractures){
     assert.ok(Math.abs(b.y-ship(at).current.y)<.5&&b.y>crash.current.y);
     assert.ok(impacts(.1,null,[ship(at+.08)]).includes(5));
   }
   const midway=ship(start.time*.5);
   assert.ok(!midway.gone&&!crash.gone);
   const modes=impacts(.1,null,[ship(start.time+.06)]);
   assert.ok(modes.includes(5)&&(sea?modes.includes(11):modes.includes(14)));
   const end=ship(start.time+.48);
   assert.equal(end.gone,sea);
   assert.ok(sea?end.current.y<0:end.vertical<.5);
   assert.deepEqual(ship(start.time*.5),midway);
 }
});
