import test from 'node:test';
import assert from 'node:assert/strict';
import {Color,Group,PerspectiveCamera,Vector3} from 'three';
import {beamStart,replayCurve} from './replay-flight.js';
import {attackEffects} from './combat-fx.js';
import {paintCombat} from './combat-canvas.js';
import {profiles} from './quality.js';

function clip(shot,gain=1){
 const root=new Group(),fx=attackEffects(root,profiles.standard,1,gain);
 const a=new Vector3(-40,0,-8),b=new Vector3(40,0,8);
 const event={a,b,shot,curve:replayCurve(a,b,shot),i:2};
 const {geometry}=root.children[0],{origin,delta,style,hue}=geometry.attributes;
 function sample(t,reduced=false){
  fx.paint([event],t,1,()=>true,reduced);
  return Array.from({length:fx.count},(_,i)=>({
   mode:style.getY(i),radius:style.getX(i),power:style.getZ(i),tint:new Color().fromBufferAttribute(hue,i).getHex(),
   p:new Vector3().fromBufferAttribute(origin,i),
   // Billboard modes leave the directional slot unused when a buffer is recycled.
   d:[1,2,4].includes(style.getY(i))?null:new Vector3().fromBufferAttribute(delta,i)
  }));
 }
 return {geometry,event,sample};
}

test('a short burst has three small heads on the original path and exactly one recorded impact',()=>{
 for(const kind of ['direct','lobbed','radar','computer'])for(const underwater of [false,true]){
  const shot={kind,underwater,kickTier:0,hits:1,airLaunch:kind==='computer',releaseSide:-1};
  const plain=clip(shot),burst=clip({...shot,burst3:true});
  const cores=frame=>frame.filter(p=>p.mode===1);
  const frame=burst.sample(.39),triple=cores(frame);
  assert.equal(triple.length,3);
  assert.ok(triple.every(v=>v.radius<cores(plain.sample(.39))[0].radius));
  assert.ok(triple[0].p.distanceTo(triple[1].p)>1&&triple[1].p.distanceTo(triple[2].p)>1);
  assert.equal(cores(burst.sample(.69)).length,1);
  // Small impacts can use smaller fire pockets. They must still light the
  // single recorded endpoint just once, without tripling particle batches.
  const arrival=burst.sample(.708),ordinary=plain.sample(.708);
  assert.deepEqual(cores(arrival).map(v=>v.p),cores(ordinary).map(v=>v.p));
  assert.ok(arrival.length<=ordinary.length);
  assert.deepEqual(burst.sample(.39),frame);
  assert.deepEqual(burst.sample(.39,true).map(p=>p.mode),[1,1,1]);
  assert.deepEqual(clip({...shot,burst3:true,skipFlash:true}).sample(.39),clip({...shot,skipFlash:true}).sample(.39));
 }
});

test('short bursts split launch light into three seekable pulses and share the original batch budget',()=>{
 const shot={kind:'direct',kickTier:0,burst3:true,hits:0};
 const {sample,event}=clip(shot);
 const flash=t=>sample(t).some(p=>p.mode===1&&Math.abs(p.p.x-event.a.x)<1e-4);
 assert.deepEqual([.069,.104,.112,.149,.156,.193].map(flash),[true,false,true,false,true,false]);
 const root=new Group(),profile={...profiles.low,trails:9},fx=attackEffects(root,profile,3);
 fx.paint([event,event,event],.4,1,()=>true,false);
 assert.equal(fx.count,9);
 for(let i=0;i<9;i++)assert.equal(root.children[0].geometry.attributes.style.getY(i),1);
});

const hot={kind:'ray',hotRay:true,hits:1},rail={kind:'direct',railgun:true,hits:1};
test('hot ray charges locally, spans both endpoints at release and cools in amber',()=>{
 const {sample,event}=clip(hot);
 assert.ok(sample(.27).every(x=>x.p.distanceTo(event.a)<14&&x.tint>>16===255));
 assert.ok(!sample(beamStart-.001).some(x=>x.mode===7));
 const frame=sample(beamStart),beam=frame.find(x=>x.mode===7);
 assert.deepEqual(beam.p,event.a);
 assert.deepEqual(beam.p.clone().add(beam.d),event.b);
 assert.ok(frame.some(x=>x.tint===0xffc062));
 const hit=sample(.708);
 assert.ok(hit.find(x=>x.mode===7).power<beam.power);
 assert.ok(hit.filter(x=>x.mode===5).every(x=>x.tint>>16===255));
 assert.ok(sample(.78).some(x=>x.mode===7));assert.ok(!sample(.794).some(x=>x.mode===7));
 assert.deepEqual(sample(beamStart),frame);
 assert.ok(clip({kind:'ray'}).sample(beamStart).some(x=>x.mode===0&&x.tint===0xab88ff));
});

test('railgun replaces the entire muzzle fire and smoke, retaining the hit residue',()=>{
 const {sample}=clip(rail);
 const frame=sample(.09);
 assert.ok(frame.some(x=>x.mode===3)&&frame.some(x=>x.mode===8));
 for(const t of [.05,.09,.17,.26,.43,.55,.63]){
  assert.ok(sample(t).every(x=>x.mode!==4&&x.mode!==2&&(x.tint&255)>x.tint>>16));
 }
 assert.ok(!sample(.28).some(x=>x.mode===8));
 assert.ok(sample(.84).some(x=>x.mode===4));
 assert.deepEqual(sample(.09),frame);
 const plain=clip({kind:'direct'}).sample(.09);
 assert.ok(plain.some(x=>x.mode===2)&&plain.some(x=>x.mode===4));
});

test('a mixed broadside keeps both muzzle types and stays within the instance budget',()=>{
 const root=new Group(),fx=attackEffects(root,profiles.low,5000);
 const {style}=root.children[0].geometry.attributes;
 const {event}=clip(rail),gun={...event,shot:{kind:'direct'}};
 for(const pair of [[event,gun],[gun,event]]){
  fx.paint(pair,.08,1,()=>true,false);
  const modes=Array.from({length:fx.count},(_,i)=>style.getY(i));
  assert.ok(modes.includes(8)&&modes.includes(4));
 }
 const rays=Array.from({length:5000},(_,i)=>({...event,i,shot:hot,time:beamStart}));
 fx.paint(rays,.2,1,()=>true,false);
 assert.ok(fx.count<=profiles.low.trails&&fx.count>0);
 for(let i=0;i<fx.count;i++)assert.equal(style.getY(i),7);
});

test('visibility, wet launches, motion preference and receiver gain apply to both variants',()=>{
 for(const [shot,t] of [[hot,beamStart],[rail,.08]]){
  for(const mask of [{skipFlash:true},{underwater:true}]){
   assert.deepEqual(clip({...shot,...mask}).sample(t),clip({kind:shot.kind,hits:1,...mask}).sample(t));
  }
  const normal=clip(shot).sample(t);
  assert.equal(clip(shot,.5).sample(t)[0].power*2,normal[0].power);
  assert.deepEqual(clip(shot,0).sample(t),[]);
  const soft=clip(shot).sample(t,true);
  assert.ok(soft.length<=1&&soft.every(x=>x.mode===7&&x.power<normal[0].power));
 }
 assert.deepEqual(clip(hot).sample(.25,true),[]);
});

test('Canvas draws the cross-beam gradient and both arc filaments from the shared stream',()=>{
 const camera=new PerspectiveCamera(42,1.6,.1,500);
 camera.position.set(0,28,98);camera.lookAt(0,0,0);camera.updateMatrixWorld();
 const stops=[],strokes=[];
 const ctx={save(){},restore(){},beginPath(){},moveTo(){},lineTo(){},fillRect(){},fill(){},
  stroke(){strokes.push(this.strokeStyle)},
  createRadialGradient(){return {addColorStop(){}}},
  createLinearGradient(...coords){
   assert.ok(coords.every(Number.isFinite));
   return {addColorStop(at,tint){assert.ok(at>=0&&at<=1);stops.push(tint)}};
  }};
 for(const [shot,t] of [[hot,beamStart],[rail,.082]]){
  const {geometry,sample}=clip(shot);sample(t);
  paintCombat(ctx,geometry,camera,960,600);
 }
 for(const color of ['#fffffc','#ffc73fcc','#ff4c0d89','#ff260900'])assert.ok(stops.includes(color));
 assert.ok(strokes.filter(tint=>tint==='#329dff').length>=2);
});

test('transverse flashes follow all three radar bends and only the computer launch bend',()=>{
 for(const kind of ['radar','computer']){
  const {sample,event}=clip({kind});
  for(const f of [.23,.28,.57,.8]){
   const frame=sample(.085+f*.615);
   const p=event.curve.getPoint(f);
   const pair=frame.filter(x=>x.mode===0).slice(-2);
   const centered=pair.length===2&&pair[0].p.clone().lerp(pair[1].p,.5).distanceTo(p)<.001;
   assert.equal(centered,kind==='radar'?f!==.23:f===.23);
   if(kind==='radar'&&f>.36)assert.ok(frame.some(x=>x.mode===3&&x.p.equals(event.b)));
  }
 }
});

test('unpowered shells streak briefly, powered trails keep a wider, longer cloud',()=>{
 for(const kind of ['direct','lobbed','radar','computer']){
  const guided=kind==='radar'||kind==='computer';
  for(const burst3 of [false,true]){
   const {sample}=clip({kind,burst3});
   const flight=sample(.52);
   const smoke=flight.filter(p=>p.mode===4&&p.p.x> -25);
   assert.equal(smoke.length>0,guided);
   assert.ok(flight.some(v=>v.mode===0&&(v.tint&255)>210&&v.tint>>16>220));
   if(guided){
    assert.ok(smoke.every(p=>(p.tint&255)>210));
    assert.ok(sample(.71).some(p=>p.mode===4&&p.p.x> -25&&p.p.x<38));
   }
   sample(.92);sample(.04);
   assert.deepEqual(sample(.52),flight);
  }
 }
});

test('only powered large inertial launches roll out gas and throw flame',()=>{
 const up=clip({kind:'inertial',large:true,pendingImpact:true});
 assert.ok(up.sample(.14).filter(q=>q.mode===4).length>=12);
 for(const t of [.23,.48,.57])assert.ok(up.sample(t).some(q=>q.mode===2));
 assert.ok(!up.sample(.33,true).some(q=>q.mode===2||q.mode===4));
 assert.deepEqual(up.sample(.72),[]);
 for(const shot of [{kind:'inertial'},{kind:'inertial',large:true,reentry:true},
  {kind:'inertial',large:true,underwater:true},{kind:'inertial',large:true,skipFlash:true}]){
  assert.ok(!clip(shot).sample(.5).some(q=>q.p.x> -25&&(q.mode===2||q.mode===4)));
 }
});

test('rail fronts follow the head and both ray variants release ripples only after charging',()=>{
 const rail=clip({kind:'direct',railgun:true});
 const frame=rail.sample(.39);
 const head=frame.find(v=>v.mode===1);
 const rings=frame.filter(v=>v.mode===3);
 assert.ok(rings.length>=2&&rings.every(v=>v.p.x> -40&&v.p.x<head.p.x));
 for(const hotRay of [false,true]){
  const ray=clip({kind:'ray',hotRay});
  const traveling=t=>ray.sample(t).filter(v=>v.mode===3&&v.p.x> -26);
  assert.deepEqual(traveling(beamStart-.001),[]);
  assert.ok(traveling(beamStart+.048).length>=2);
  assert.deepEqual(traveling(.05),[]);
 }
});

test('compression has a visible lip, a finite roll-out, and no cross-talk with water or motion reduction',()=>{
 for(const shot of [rail,hot,{kind:'ray',hits:1}]){
  const {sample}=clip(shot);
  const swept=frame=>frame.filter(v=>v.mode===3&&v.d&&Math.abs(v.d.x)>.8&&v.p.x> -36&&v.p.x<39);
  const cursor=shot.railgun?.46:.491;
  const frame=sample(cursor);
  const fronts=swept(frame);
  assert.ok(fronts.some(v=>v.power>.5&&v.radius>3));
  if(shot.railgun)assert.ok(swept(sample(.706)).length>0);else {assert.ok(swept(sample(.56)).length>0);assert.equal(swept(sample(.706)).length,0)}
  assert.equal(swept(sample(.84)).length,0);
  assert.deepEqual(frame,sample(cursor));
  assert.equal(swept(sample(cursor,true)).length,0);
  assert.equal(swept(clip({...shot,underwater:true}).sample(cursor)).length,0);
  assert.equal(swept(clip({...shot,skipFlash:true}).sample(cursor)).length,0);
 }
});

test('ordinary and hot rays hold after an early strike, then fade in a seekable pass',()=>{
 for(const hotRay of [false,true]){
  const {sample}=clip({kind:'ray',hotRay,hits:1});
  const beam=t=>sample(t).find(v=>v.mode===(hotRay?7:0)&&v.d?.length()>70);
  assert.ok(Math.abs(beamStart*1242/.7-650)<1e-6);
  assert.equal(beam(.36),undefined);
  const top=beam(beamStart),hold=beam(.52),pre=beam(.699),hit=beam(.7),tail=beam(.75);
  assert.ok(top.power>hold.power&&hold.power>top.power*.75);
  assert.ok(pre.power>hold.power&&Math.abs(pre.power-hit.power)<.02);
  assert.ok(tail.power<hit.power*.5&&tail.power>0);
  assert.equal(beam(.795),undefined);
  assert.deepEqual(beam(.52),hold);
  assert.deepEqual(beam(.75),tail);
 }
});
test('exhaust reuses fixed path samples across replays and reverse seeks',()=>{
 for(const kind of ['radar','computer']){
  const {sample,event}=clip({kind,hits:1});
  const original=event.curve.getPoint;
  let calls=0;
  event.curve.getPoint=(...args)=>{calls++;return original(...args)};
  const fresh=sample(.51),cold=calls;
  calls=0;
  assert.deepEqual(sample(.51),fresh);
  assert.ok(calls<cold/2);
  sample(.78);sample(.24);
  assert.deepEqual(sample(.51),fresh);
 }
});
