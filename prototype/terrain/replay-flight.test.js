import test from 'node:test';
import assert from 'node:assert/strict';
import {Group,PerspectiveCamera,Vector3} from 'three';
import {beamStart,cameraImpulse,flightProgress,renderImpulse,replayCurve} from './replay-flight.js';
import {attackEffects} from './combat-fx.js';
import {profiles} from './quality.js';

function clip(shot,a=new Vector3(),b=new Vector3(90,0,0)){
 const root=new Group(),fx=attackEffects(root,profiles.standard,1);
 const {origin,delta,style}=root.children[0].geometry.attributes;
 const curve=replayCurve(a,b,shot);
 const event={a,b,shot,curve,i:0};
 function sample(t,reduced=false){
  fx.paint([event],t,1,()=>true,reduced);
  return Array.from({length:fx.count},(_,i)=>({
   mode:style.getY(i),r:style.getX(i),power:style.getZ(i),
   p:new Vector3().fromBufferAttribute(origin,i),
   d:new Vector3().fromBufferAttribute(delta,i)
  }));
 }
 return {event,curve,sample};
}
test('identified inertial flights are just a glint, with larger radial throw at detonation',()=>{
 const ordinary=clip({kind:'lobbed',hits:1}),glint=clip({kind:'inertial',hits:1});
 const frame=glint.sample(.51);
 // Exclude residual muzzle smoke at the emitter, never near the moving head.
 assert.ok(frame.filter(x=>x.mode===4).every(x=>x.p.length()<15));
 const heads=frame.filter(x=>x.mode!==4);
 assert.ok(heads.length>0&&heads.every(x=>x.mode===1));
 const reach=c=>Math.max(...c.sample(.728).filter(x=>x.mode===5).map(x=>x.d.length()));
 assert.ok(reach(glint)>reach(ordinary)*1.2);
 for(const kind of ['lobbed','direct']){
  const gun=clip({kind});
  assert.ok(gun.sample(.07).filter(x=>x.mode===5).length>8);
  assert.ok(gun.sample(.4).some(x=>x.mode===4));
  assert.ok(gun.sample(.56).some(x=>x.mode===0));
 }
});

test('no full-length beam or target sparkle until the emitter has charged',()=>{
 const {sample}=clip({kind:'ray',hits:1});
 assert.deepEqual(sample(.075),[]);
 const charge=sample(.255);
 assert.ok(charge.some(x=>x.mode===3));
 // All charge rays stay within 15 world units of the emitter (range 90).
 assert.ok(charge.every(x=>x.p.length()<15&&x.p.clone().add(x.d).length()<15));
 const beam=t=>sample(t).filter(x=>x.mode===0&&x.d.length()>89);
 assert.equal(beam(beamStart-.001).length,0);
 assert.ok(beam(beamStart).length);
 assert.ok(beam(.71)[0].power<beam(beamStart)[0].power);
 assert.ok(beam(.78).length);assert.equal(beam(.794).length,0);
 assert.deepEqual(sample(.24,true),[]);
 assert.deepEqual(clip({kind:'ray',skipFlash:true}).sample(.25),[]);
});

test('a recorded apex joins two monotone legs with no impact on launch or muzzle on return',()=>{
 const sea=new Vector3(-48,0,0),apex=new Vector3(0,220,0),target=new Vector3(48,0,0);
 const up=clip({kind:'inertial',large:true,pendingImpact:true},sea,apex);
 const down=clip({kind:'inertial',large:true,reentry:true,hits:1,blast:{radius:4}},apex,target);
 for(const c of [up,down]){
  let prev=c.event.a;
  for(let i=0;i<=100;i++){
   const u=flightProgress(i*.007,c.event.shot),p=c.curve.getPoint(u);
   assert.ok(p.x>=prev.x&&p.y>=0&&p.y<=220);
   assert.ok(c===up?p.y>=prev.y:p.y<=prev.y);prev=p;
  }
  assert.deepEqual(prev,c.event.b);
 }
 assert.ok(up.curve.getPoint(.25).y>80);
 assert.deepEqual(up.sample(.725),[]);
 assert.deepEqual(down.sample(.062),[]);
 const fronts=t=>down.sample(t).filter(x=>x.mode===3).map(x=>x.r);
 assert.ok(Math.max(...fronts(.8))>Math.max(...fronts(.725)));
 const delayed=fronts(.8);
 down.sample(.73);
 assert.deepEqual(fronts(.8),delayed);
});

test('the receiver kick decays, never stacks and always restores the orbit matrices',()=>{
 const {event}=clip({kind:'inertial',large:true,reentry:true,hits:1});
 const kick=(t,events=[event])=>cameraImpulse(t,events,1,false,()=>true);
 const peak=kick(.70);
 assert.ok(peak>kick(.78)&&kick(.78)>0);
 assert.equal(kick(.70,Array(50).fill(event)),peak);
 assert.equal(kick(.9),0);
 assert.equal(cameraImpulse(.70,[event],1,true,()=>true),0);
 assert.equal(cameraImpulse(.70,[event],0,false,()=>true),0);
 assert.equal(cameraImpulse(.70,[event],1,false,()=>false),0);
 for(const state of [{hits:0},{pendingImpact:true},{underwater:true},{skipFlash:true}])
  assert.equal(kick(.70,[{...event,shot:{...event.shot,...state}}]),0);
 const cam=new PerspectiveCamera(42,1.77,.1,8000);
 cam.setViewOffset(1400,900,18,0,1200,900);
 const original=cam.projectionMatrix.clone(),inverse=cam.projectionMatrixInverse.clone();
 assert.throws(()=>renderImpulse(cam,.716,peak,()=>{
  assert.ok(!cam.projectionMatrix.equals(original));
  throw new Error('cancel');
 }),/cancel/);
 assert.ok(cam.projectionMatrix.equals(original));
 assert.ok(cam.projectionMatrixInverse.equals(inverse));
});

test('air-dropped loads only make wakes after crossing, for every submarine guidance',()=>{
 for(const kind of ['direct','lobbed','inertial','radar','computer']){
  const air=new Vector3(0,25,0),sea=new Vector3(90,-10,0);
  const drop=clip({kind,underwater:true,hits:1},air,sea);
  const {entry}=drop.curve;
  assert.ok(entry>.2&&entry<.5);
  assert.ok(drop.curve.getPoint(entry-.02).y>0);
  assert.equal(drop.curve.getPoint(entry).y,0);
  assert.ok(drop.curve.getPoint(entry+.01).y<0);
  assert.equal(drop.sample(.16).filter(x=>x.mode===6).length,1);
  const splash=drop.sample(.085+.615*(entry+.04));
  assert.ok(splash.some(x=>x.mode===3&&Math.abs(x.p.y)<1e-6));
  const wake=drop.sample(.55);
  assert.ok(wake.filter(x=>x.mode===6).length>5);
  assert.ok(wake.every(x=>![0,2,4,5].includes(x.mode)&&x.power<.6));
  assert.ok(drop.sample(.74).every(x=>x.mode!==2&&x.mode!==4));
 }
});

test('radar inherits the correction legs, computer launch makes one steep turn',()=>{
 const radar=clip({kind:'radar'}),computer=clip({kind:'computer'});
 assert.deepEqual([.28,.57,.8].map(u=>Math.sign(radar.curve.getPoint(u).z)),[1,-1,1]);
 assert.ok(radar.sample(.5).some(x=>x.mode===3&&x.p.x===90));
 assert.ok(radar.sample(.085+.615*.57).some(x=>x.mode===0&&Math.abs(x.d.z)>1));
 const path=computer.curve;
 assert.equal(path.getPoint(.13).x,0);
 assert.ok(path.getPoint(.13).y>12);
 assert.ok(path.getPoint(.23).y>path.getPoint(.5).y);
 assert.ok(path.getPoint(.5).x>25);
 assert.ok(computer.sample(.085+.615*.23).some(x=>x.mode===0&&Math.abs(x.d.z)>1));
 assert.deepEqual(path.getPoint(1),computer.event.b);
});
test('airborne computer launch clears either wing before turning back to the contact',()=>{
 const a=new Vector3(1,35,2),b=new Vector3(91,0,2);
 for(const releaseSide of [-1,1]){
  const c=replayCurve(a,b,{kind:'computer',airLaunch:true,releaseSide});
  const p=c.getPoint(.12);
  assert.equal(p.x,a.x);assert.equal(p.y,a.y);
  assert.ok((p.z-a.z)*releaseSide>9);
  assert.ok(c.getPoint(.56).x>30);
  assert.deepEqual(c.getPoint(0),a);
  assert.deepEqual(c.getPoint(1),b);
 }
});
test('fire kick uses four bands, respects charge and never accumulates across salvos',()=>{
 const view=()=>true;
 const entry=(kickTier,kind='direct')=>({a:new Vector3(),b:new Vector3(1,0,0),shot:{kind,kickTier}});
 for(const kind of ['direct','lobbed','computer','radar','ray','inertial']){
  const t=kind==='ray'?beamStart:.04;
  const levels=[0,1,2,3].map(tier=>cameraImpulse(t,[entry(tier,kind)],1,false,view));
  assert.ok(levels[0]===0&&levels[1]>0&&levels[1]<levels[2]&&levels[2]<levels[3]);
  assert.equal(cameraImpulse(t,[entry(1,kind),entry(3,kind),entry(2,kind)],1,false,view),levels[3]);
  assert.equal(cameraImpulse(t,[entry(3,kind)],1,true,view),0);
  assert.equal(cameraImpulse(t,[entry(3,kind)],0,false,view),0);
 }
 assert.equal(cameraImpulse(.04,[entry(3,'ray')],1,false,view),0);
});
