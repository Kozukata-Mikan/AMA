import test from 'node:test';
import assert from 'node:assert/strict';
import {engagementPath,mountEngagementCamera} from '../tactical-map/engagement-camera.js';
import {projectMap} from '../tactical-map/map-display.js';

const box={x:0,y:0,width:1000,height:650};
const start={x:0,y:0,scale:1};
const pose=(x,y,scale)=>({x:500-x*scale,y:325-y*scale,scale});

test('focus frames only valid observed points using projected height and margins',()=>{
  const points=[{x:10,y:40,z:3},{x:-400,y:-100,z:120},{x:20,y:320},{x:null,y:10},null];
  const path=engagementPath(start,box,points,projectMap);
  const end=path.at(1);
  assert.deepEqual(path.at(0),start);
  assert.ok(path.duration>=900&&path.duration<=1600);
  const projected=points.slice(0,3).map(p=>projectMap(p.x,p.y,p.z));
  for(const [axis,mid,limit] of [['x',500,290],['y',325,162.5]]){
    const positions=projected.map(p=>p[axis]*end.scale+end[axis]);
    assert.ok(positions.every(n=>Math.abs(n-mid)<=limit+1e-9));
    assert.ok(Math.abs((Math.max(...positions)+Math.min(...positions))/2-mid)<1e-9);
  }
  assert.equal(engagementPath(start,box,[{x:NaN,y:0}],projectMap),null);
  assert.equal(engagementPath(end,box,points,projectMap).duration,0);
});

test('duration follows projected displacement and zoom without skipping small moves',()=>{
  const origin=pose(500,340,5);
  const travel=(x,view=origin)=>engagementPath(view,box,[{x,y:0}],projectMap).duration;
  assert.equal(travel(0),0);
  const short=travel(1),medium=travel(100),long=travel(6500);
  assert.ok(short>=900&&short<1000);
  assert.ok(short<medium&&medium<long&&long<=1600);
  assert.ok(travel(0,pose(500,340,1))>short);
  assert.ok(travel(100,pose(500,340,8))>medium);
  const expanded=(x,y)=>projectMap(2*x,2*y);
  assert.equal(engagementPath(origin,box,[{x:50,y:0}],expanded).duration,medium);
});

test('a short pan starts smoothly, leads with speed, and settles gently',()=>{
  const path=engagementPath(pose(500,340,5),box,[{x:20,y:0}],projectMap);
  const position=t=>{
    const {x,scale}=path.at(t);
    return ((500-x)/scale-500)/(projectMap(20,0).x-500);
  };
  const step=t=>position(t+.01)-position(t);
  assert.ok(step(0)>0&&step(0)<step(.1)/5);
  assert.ok(step(.1)>step(.35)&&step(.35)>step(.6)&&step(.6)>step(.85));
  assert.ok(step(.99)<step(.1)/20);
  assert.ok(position(.5)>.65&&position(.5)<.8);
  assert.ok(position(.8)<.98);
});

test('a distant contact gets a pullback instead of a high-speed pan at close zoom',()=>{
  const from=pose(-6500,100,8);
  const path=engagementPath(from,box,[{x:6500,y:100}],(x,y)=>({x,y}));
  assert.deepEqual(path.at(0),from);
  assert.deepEqual(path.at(1),pose(6500,100,8));
  assert.ok(path.at(.5).scale<.1);
  let last=-6500;
  for(let i=0;i<=100;i++){
    const {x,y,scale}=path.at(i/100);
    assert.ok(scale>=.01&&scale<=8);
    const center=(500-x)/scale;
    assert.ok(center>=last-1e-8);
    assert.ok((center-last)*scale<box.width*.04);
    assert.ok(Math.abs((325-y)/scale-100)<1e-8);
    last=center;
  }
});

function setup({reduced=false,available=true}={}){
  const win=new EventTarget(),doc=new EventTarget(),svg=new EventTarget();
  const paints=[],callbacks=[],frames=new Map(),view={...start},fit=new EventTarget();
  const pending=new Set();
  const plane={style:{removeProperty(name){delete this[name]}},classList:{add:k=>pending.add(k),remove:k=>pending.delete(k)}};
  let serial=0;
  doc.defaultView=win;svg.ownerDocument=doc;svg.viewBox={baseVal:box};
  doc.getElementById=id=>id==='fit'?fit:null;
  win.matchMedia=()=>({matches:reduced});
  win.requestAnimationFrame=f=>{frames.set(++serial,f);return serial};
  win.cancelAnimationFrame=n=>frames.delete(n);
  const layout={read:()=>({matrix:{a:1,d:1,e:0,f:0},rect:{left:0,top:0,width:1000,height:650}})};
  const dispose=mountEngagementCamera({svg,plane,layout,view,project:projectMap,available:()=>available,
    animate:()=>true,prepare(){},moving(){},rebase(){paints.push('rebase')},commit(){paints.push('commit')}});
  function focus(x,retuning=false,leadIn){
    const abort=new AbortController();
    const event=new Event('ama-engagement-focus',{cancelable:true});
    event.detail={signal:abort.signal,points:[{x,y:0}],retuning,leadIn,done:result=>callbacks.push([x,result])};
    const ack=!doc.dispatchEvent(event);
    return {abort,ack};
  }
  function step(time){
    const batch=[...frames.values()];
    frames.clear();
    for(const f of batch)f(time);
  }
  function idle(){
    assert.equal(plane.style.transform,undefined);
    assert.equal(pending.size,0);
    assert.equal(frames.size,0);
  }
  return {focus,view,svg,win,fit,plane,step,idle,dispose,callbacks,paints};
}

test('an aborted camera trip cannot open a stale receiver, the latest trip stays centred',()=>{
  const c=setup(),first=c.focus(120);
  assert.ok(first.ack);
  c.step(40);
  assert.match(c.plane.style.transform,/translate3d/);
  first.abort.abort();
  c.idle();
  assert.deepEqual(c.callbacks,[]);
  c.focus(-80);
  c.step(80);
  c.focus(40);
  c.step(490);
  c.step(1290);
  assert.deepEqual(c.callbacks,[[-80,false]]);
  c.step(2090);
  assert.deepEqual(c.callbacks,[[-80,false],[40,true]]);
  const p=projectMap(40,0);
  assert.deepEqual(c.view,pose(p.x,p.y,5));
  c.idle();
  c.dispose();
  assert.equal(c.focus(4).ack,false);
});

test('a delayed first paint still gets a full trip and Escape keeps the visible pose',()=>{
  const c=setup(),from=pose(500,340,5);
  Object.assign(c.view,from);
  const path=engagementPath(from,box,[{x:8,y:0}],projectMap);
  c.focus(8,true);
  c.step(2000);
  c.step(2000+path.duration/2);
  assert.deepEqual(c.paints,[]);
  c.win.dispatchEvent(Object.assign(new Event('keydown'),{key:'Escape'}));
  assert.deepEqual(c.view,path.at(.5));
  c.step(4000);
  assert.deepEqual(c.callbacks,[[8,false]]);
  c.idle();c.dispose();
});

test('manual camera commands take over immediately without delayed playback',()=>{
  for(const [target,type] of [['svg','pointerdown'],['svg','wheel'],['fit','click'],['win','keydown']]){
    const c=setup();
    c.focus(0);
    c.step(55);
    c[target].dispatchEvent(Object.assign(new Event(type),{key:'Escape'}));
    c.step(500);
    c.idle();
    assert.deepEqual(c.callbacks,[[0,false]]);
    c.dispose();
  }
});

test('reduced motion frames instantly and the independent 3D lens is never moved',()=>{
  for(const available of [true,false]){
    const c=setup({reduced:true,available});
    c.focus(0);
    c.idle();
    assert.deepEqual(c.callbacks,[[0,true]]);
    assert.deepEqual(c.view,available?pose(500,340,5):start);
    c.dispose();
  }
});

test('a covered flight composites one layer and applies the exact target once',()=>{
  const c=setup(),animations=[];
  Object.assign(c.view,pose(500,340,3.2));
  c.plane.animate=(frames,options)=>{
    const a={frames,options,cancel(){this.stopped=true}};
    animations.push(a);
    return a;
  };
  c.focus(5);
  const [first]=animations;
  assert.ok(first.frames.length>8);
  assert.match(first.frames[0].transform,/scale\(1\)/);
  assert.ok(first.options.duration>=900&&first.options.duration<=1600);
  c.step(180);
  assert.deepEqual(c.paints,[]);
  const stale=first.onfinish;
  first.currentTime=first.options.duration/2;
  c.focus(15,true);
  assert.ok(first.stopped);
  assert.ok(c.view.scale>3.2&&c.view.scale<5);
  assert.equal(animations[1].options.duration,
    engagementPath(c.view,box,[{x:15,y:0}],projectMap).duration);
  stale();
  assert.deepEqual(c.callbacks,[[5,false]]);
  animations[1].onfinish();
  assert.deepEqual(c.callbacks,[[5,false],[15,true]]);
  assert.deepEqual(c.paints,['commit','commit']);
  const p=projectMap(15,0);
  assert.deepEqual(c.view,pose(p.x,p.y,5));
  c.idle();
  c.dispose();
});

test('leaving a clipped chart rebases before the overscan runs out',()=>{
  const c=setup();
  c.svg.chartClipped=true;
  Object.assign(c.view,pose(500,340,5));
  c.plane.animate=()=>assert.fail('clipped trip needs fresh chart windows');
  c.focus(6500);
  for(let t=0;t<1560;t+=16)c.step(t);
  assert.ok(c.paints.includes('rebase'));
  assert.ok(c.paints.length<48);
  assert.deepEqual(c.callbacks,[]);
  c.step(1600);
  assert.deepEqual(c.callbacks,[[6500,true]]);
  assert.equal(c.paints.at(-1),'commit');
  c.idle();
  c.dispose();
});

test('interrupting a preloaded chart window keeps the visible camera, not the next window',()=>{
  const c=setup(),from=pose(500,340,5);
  c.svg.chartClipped=true;
  Object.assign(c.view,from);
  const path=engagementPath(from,box,[{x:125,y:0}],projectMap);
  const trip=c.focus(125);
  let now=0;
  while(now<path.duration){
    c.step(now);
    if(c.paints.includes('rebase'))break;
    now+=16;
  }
  const visible=path.at(now/path.duration);
  assert.match(c.plane.style.transform,/translate3d/);
  assert.notDeepEqual(c.view,visible);
  trip.abort.abort();
  assert.deepEqual(c.view,visible);
  assert.deepEqual(c.callbacks,[]);
  c.idle();c.dispose();
});

test('a long pan fits a shared sheet once and does not repaint at intermediate poses',()=>{
  const c=setup();
  Object.assign(c.view,pose(500,340,5));
  let clip;
  c.plane.animate=(frames,options)=>clip={frames,options,cancel(){}};
  c.focus(125);
  assert.ok(clip);
  assert.deepEqual(c.paints,['rebase']);
  c.step(220);
  assert.deepEqual(c.paints,['rebase']);
  clip.onfinish();
  const pt=projectMap(125,0);
  assert.deepEqual(c.view,pose(pt.x,pt.y,5));
  assert.deepEqual(c.paints,['rebase','commit']);
  c.idle();c.dispose();
});

test('the approach dial uses the real flight duration and disappears on arrival or interruption',()=>{
  for(const composited of [false,true]){
    const c=setup(),marks=[];
    Object.assign(c.view,pose(500,340,3.2));
    let flight;
    if(composited)c.plane.animate=(_,options)=>flight={options,cancel(){}};
    function leadIn(duration){
      const mark={duration,removed:0,remove(){this.removed++}};
      marks.push(mark);
      return mark;
    }
    const first=c.focus(5,false,leadIn);
    if(!composited)assert.equal(marks.length,0);
    c.step(600);
    assert.equal(marks.length,1);
    assert.equal(marks[0].duration,engagementPath(c.view,box,[{x:5,y:0}],projectMap).duration);
    first.abort.abort();
    assert.equal(marks[0].removed,1);
    assert.deepEqual(c.callbacks,[]);
    c.focus(22,true,leadIn);
    c.step(1400);
    if(composited)flight.onfinish();
    else c.step(3000);
    assert.deepEqual(marks.map(m=>m.removed),[1,1]);
    assert.deepEqual(c.callbacks,[[22,true]]);
    c.idle();c.dispose();
  }
});

test('reduced motion and cancelled first paints skip the approach dial',()=>{
  for(const reduced of [true,false]){
    const c=setup({reduced});
    c.focus(8,false,()=>assert.fail('a skipped flight must not animate a sight')).abort.abort();
    c.step(140);
    c.idle();c.dispose();
  }
});
