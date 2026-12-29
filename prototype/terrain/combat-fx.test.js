import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {attackEffects,flightProgress} from './combat-fx.js';
import {paintCombat} from './combat-canvas.js';
import {profiles} from './quality.js';

function fixture(shot={},count=1,gain=1){
 const root=new T.Group(),effects=attackEffects(root,profiles.low,count,gain);
 const geometry=root.children[0].geometry;
 const a=new T.Vector3(0,0,0),b=new T.Vector3(80,0,0);
 const event={a,b,i:1,shot:{kind:'lobbed',hits:1,...shot},curve:{getPoint(f,v){return v.lerpVectors(a,b,f)}}};
 function draw(t,reduced=false,visible=()=>true){
   effects.paint([event],t,1,visible,reduced);
   return Array.from({length:effects.count},(_,i)=>geometry.attributes.style.getY(i));
 }
 return {geometry,effects,event,draw};
}

test('muzzle, in-flight core, white-hot hit and smoke have separate seekable lifetimes',()=>{
 const {draw,geometry}=fixture();
 assert.equal(flightProgress(.7),1);
 assert.ok(draw(.1).includes(2));
 const flight=draw(.4);
 assert.ok(flight.includes(0)&&flight.includes(1));
 const impact=draw(.735);
 for(const style of [1,2,3,4,5,10])assert.ok(impact.includes(style));
 assert.ok(!impact.includes(0));
 const first=geometry.attributes.origin.array.slice(0,impact.length*3);
 assert.ok(draw(.95).includes(4));
 assert.deepEqual(draw(1),[]);
 assert.deepEqual(draw(.735),impact);
 assert.deepEqual(geometry.attributes.origin.array.slice(0,impact.length*3),first);
});

test('02 embers stay on confirmed warm hits; mini bursts use fewer, smaller strokes',()=>{
 for(const kind of ['direct','radar','lobbed']){
  const normal=fixture({kind}),mini=fixture({kind,burst3:true});
  const a=normal.draw(.752),b=mini.draw(.752);
  assert.ok(a.includes(10)&&b.includes(10));
  assert.ok(a.filter(m=>m===5).length>b.filter(m=>m===5).length);
  assert.ok(normal.geometry.attributes.style.getX(a.indexOf(5))>mini.geometry.attributes.style.getX(b.indexOf(5)));
  assert.deepEqual(normal.draw(.752,true),[1]);
 }
 for(const shot of [
  {hits:0},{underwater:true},{large:true},{ram:true},{blast:{radius:6}},
  {cue:'shatter'},{cue:'equipment'},{pendingImpact:true},
  {kind:'ray'},{kind:'computer'},{kind:'inertial'}
 ])assert.ok(!fixture(shot).draw(.752).includes(10));
});

test('bubbles never ignite, misses do not show a hot core, hidden launches and pending impacts are quiet',()=>{
 const water=fixture({underwater:true});
 for(const t of [.05,.76]){
   const layers=water.draw(t);
   assert.ok(layers.includes(1)&&!layers.includes(2)&&!layers.includes(4));
 }
 const miss=fixture({hits:0}).draw(.78);
 assert.ok(miss.includes(11)&&miss.includes(12));
 assert.ok(miss.every(m=>m===11||m===12||m===13));
 assert.deepEqual(fixture({skipFlash:true}).draw(.05),[]);
 assert.deepEqual(fixture({pendingImpact:true}).draw(.78),[]);
 assert.deepEqual(fixture().draw(.78,false,()=>false),[]);
 assert.deepEqual(fixture().draw(.04,true),[]);
 assert.deepEqual(fixture().draw(.76,true),[1]);
});

test('salvos share a pressure front per endpoint and stay within the tier budget',()=>{
 const {effects,event}=fixture({},5000);
 const events=Array.from({length:5000},(_,i)=>({...event,i,shot:{...event.shot,hits:i===4999?1:0}}));
 effects.paint(events,.77,1,()=>true,false);
 assert.ok(effects.count>1&&effects.count<80);
 effects.paint(events,.41,1,()=>true,false);
 assert.ok(effects.count>0&&effects.count<=profiles.low.trails);
});

test('software fallback projects the WebGL stream with finite screen coordinates',()=>{
 const {draw,geometry}=fixture();draw(.756);
 const camera=new T.PerspectiveCamera(42,1,.1,500);
 camera.position.set(80,12,32);camera.lookAt(80,0,0);camera.updateMatrixWorld();
 let saves=0,draws=0,wedges=0;
 function coords(...values){assert.ok(values.every(Number.isFinite))}
 const ctx={save(){saves++},restore(){saves--},beginPath(){},moveTo:coords,lineTo:coords,stroke(){draws++},fill(){wedges++},
   createRadialGradient(...args){coords(...args);return {addColorStop(){}}},
   fillRect(...args){coords(...args);draws++}};
 paintCombat(ctx,geometry,camera,640,640);
 assert.equal(saves,0);assert.ok(draws>0);
 assert.ok(wedges>0);assert.equal(wedges%3,0);
});

test('start at rest, allow dimming and disable the 3D flash stream at zero',()=>{
 const normal=fixture(),dim=fixture({},1,.5),disabled=fixture({},1,0);
 assert.deepEqual(normal.draw(0),[]);
 for(const t of [.08,.42,.75]){
  assert.deepEqual(disabled.draw(t),[]);
  normal.draw(t);dim.draw(t);
  const power=s=>s.geometry.attributes.style.getZ(0);
  assert.equal(power(normal),power(dim)*2);
 }
});

test('a spent hit drifts and fades on autoplay, with an exact clear and seek',()=>{
 const {draw,effects,event,geometry}=fixture();
 function coast(after,reduced=false){
  effects.paint([event],1,1,()=>true,reduced,after);
  for(let i=0;i<effects.count;i++)assert.equal(geometry.attributes.style.getY(i),4);
  return geometry.attributes.origin.array.slice(0,effects.count*3);
 }
 const first=coast(0);
 assert.ok(first.length>0);
 assert.notDeepEqual(coast(.55),first);
 assert.ok(coast(.55).length>0);
 assert.equal(coast(2).length,0);
 assert.equal(coast(.5,true).length,0);
 assert.deepEqual(draw(1),[]);
 assert.deepEqual(coast(0),first);
});

test('surface impacts leave foam but no flame, luminous lances or powder smoke',()=>{
 for(const [shot,k] of [[{underwater:true},12],[{pendingImpact:true},null],[{hits:0},12]]){
  const {effects,event,geometry}=fixture(shot);
  effects.paint([event],1,1,()=>true,false,.05);
  assert.equal(effects.count>0,k!==null);
  const modes=Array.from({length:effects.count},(_,i)=>geometry.attributes.style.getY(i));
  if(k)assert.ok(modes.includes(k));
  assert.ok(modes.every(m=>m===11||m===12||m===13));
  effects.paint([event],1,1,()=>true,false,1);
  assert.equal(effects.count,0);
 }
});

test('smoke cannot bypass quality budgets, visibility or the intensity switch',()=>{
 for(const [gain,inView] of [[1,true],[1,false],[0,true]]){
  const {effects,event}=fixture({},5000,gain);
  const events=Array.from({length:5000},(_,i)=>({...event,b:new T.Vector3(i%32,0,0),i}));
  effects.paint(events,1,1,()=>inView,false,.1);
  assert.ok(effects.count<=profiles.low.trails);
  if(!gain||!inView)assert.equal(effects.count,0);
 }
});

test('an impact has depth, distinct lance widths and two thin fronts, then separates into remnants',()=>{
 const {draw,geometry}=fixture();
 const {style,delta,origin}=geometry.attributes;
 function shafts(t){
  const layers=draw(t);
  return layers.flatMap((mode,i)=>mode!==5?[]:[{
    x:delta.getX(i),y:delta.getY(i),z:delta.getZ(i),width:style.getX(i),
    root:Math.hypot(origin.getX(i)-80,origin.getY(i),origin.getZ(i))
  }]);
 }
 const early=shafts(.704);
 const mid=shafts(.73),peak=shafts(.752);
 assert.ok(early.length>0&&early.length<mid.length&&mid.length<peak.length);
 assert.equal(peak.length,Math.ceil(profiles.low.density*65));
 const largest=xs=>Math.max(...xs.map(s=>Math.hypot(s.x,s.y,s.z)));
 assert.ok(largest(peak)>2*largest(early));
 for(const axis of ['x','y','z']){
   assert.ok(peak.some(s=>s[axis]>1)&&peak.some(s=>s[axis]<-1));
 }
 assert.ok(Math.max(...peak.map(s=>s.width))>2*Math.min(...peak.map(s=>s.width)));
 assert.equal(draw(.73).filter(m=>m===3).length,2);
 const flecks=shafts(.88);
 assert.ok(flecks.length&&largest(flecks)<largest(peak)*.5);
 assert.ok(Math.max(...flecks.map(f=>f.root))>Math.max(...peak.map(f=>f.root)));
 assert.deepEqual(shafts(.96),[]);
 assert.ok(draw(.96).includes(10));
 const smoke=draw(.98);
 assert.ok(smoke.length&&smoke.every(m=>m===4));
 assert.deepEqual(shafts(.752),peak);
});

test('the guide selects ice or amber, but no guide can ignite submerged shots',()=>{
 for(const [shot,cold] of [
  [{kind:'lobbed'},false],[{kind:'radar'},false],[{kind:'computer'},true],
  [{kind:'ray'},true],[{kind:'inertial',underwater:true},true]
 ]){
  const {draw,geometry}=fixture(shot);
  const {hue}=geometry.attributes;
  const layers=draw(.735);
  if(shot.underwater){
   assert.ok(layers.includes(11)&&layers.includes(12));
   assert.ok(layers.every(m=>m===1||m===11||m===12||m===13));
   continue;
  }
  assert.ok(layers.includes(5));
  assert.equal(layers.includes(2),!cold);
  for(let i=0;i<layers.length;i++){
   if(layers[i]===5)assert.equal(hue.getZ(i)>hue.getX(i),cold);
  }
 }
});

test('misses are not detonations, glancing hits fan forward and manual blast radii stay independent',()=>{
 for(const shot of [{hits:0},{pendingImpact:true}]){
  assert.ok(!fixture(shot).draw(.73).includes(5));
 }
 for(const cue of ['shatter','equipment']){
  const {draw,geometry}=fixture({cue});
  const modes=draw(.73);
  assert.ok(modes.includes(5)&&modes.every(m=>m===5||m===4));
  modes.forEach((m,i)=>{if(m===5)assert.ok(geometry.attributes.delta.getX(i)>0)});
 }
 const manual=fixture({hits:0,blast:{radius:19}}).draw(.73);
 assert.ok(manual.includes(5)&&!manual.includes(3));
});

test('5,000 independent bursts stay bounded and do not bypass visibility or reduced mode',()=>{
 const {effects,event,geometry}=fixture({},5000);
 const events=Array.from({length:5000},(_,i)=>({...event,b:new T.Vector3(i,0,0),i}));
 effects.paint(events,.73,1,()=>true,false);
 assert.ok(effects.count>0&&effects.count<=profiles.low.trails);
 effects.paint(events,.73,1,()=>false,false);
 assert.equal(effects.count,0);
 effects.paint(events,.73,1,()=>true,true);
 assert.ok(effects.count>0&&effects.count<=profiles.low.trails);
 for(let i=0;i<effects.count;i++)assert.equal(geometry.attributes.style.getY(i),1);
});

test('splash crest is seekable, falls before its foam and never erupts on dry land or in the air',()=>{
 const {event,draw,geometry}=fixture({hits:0});
 const crest=t=>{
  const layers=draw(t);
  return layers.reduce((h,m,i)=>m===11?Math.max(h,geometry.attributes.delta.getY(i)):h,0);
 };
 const first=crest(.711),peak=crest(.8);
 assert.ok(peak>first&&crest(.968)<peak);
 assert.equal(crest(.8),peak);
 for(const y of [-4,2,15]){
  event.b.y=y;
  assert.equal(crest(.8),0);
 }
 event.b.y=0;event.seaContact=false;
 assert.equal(crest(.8),0);
});
