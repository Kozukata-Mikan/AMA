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
   mode:style.getY(i),power:style.getZ(i),tint:new Color().fromBufferAttribute(hue,i).getHex(),
   p:new Vector3().fromBufferAttribute(origin,i),
   // Billboard modes leave the directional slot unused when a buffer is recycled.
   d:[1,2,4].includes(style.getY(i))?null:new Vector3().fromBufferAttribute(delta,i)
  }));
 }
 return {geometry,event,sample};
}

const hot={kind:'ray',hotRay:true,hits:1},rail={kind:'direct',railgun:true,hits:1};
test('hot ray charges locally, spans both endpoints at release and cools in amber',()=>{
 const {sample,event}=clip(hot);
 assert.ok(sample(.49).every(x=>x.p.distanceTo(event.a)<14&&x.tint>>16===255));
 assert.ok(!sample(beamStart-.001).some(x=>x.mode===7));
 const frame=sample(beamStart),beam=frame.find(x=>x.mode===7);
 assert.deepEqual(beam.p,event.a);
 assert.deepEqual(beam.p.clone().add(beam.d),event.b);
 assert.ok(frame.some(x=>x.tint===0xffcc58));
 const hit=sample(.708);
 assert.ok(hit.find(x=>x.mode===7).power<beam.power);
 assert.ok(hit.filter(x=>x.mode===5).every(x=>x.tint>>16===255));
 assert.ok(!sample(.79).some(x=>x.mode===7));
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
 assert.deepEqual(clip(hot).sample(.42,true),[]);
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
