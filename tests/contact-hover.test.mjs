import test from 'node:test';
import assert from 'node:assert/strict';
import {mountContact} from '../tactical-map/contact.js';

test('an observed contact and its caption share a single frame-coalesced hover and release it on loss',t=>{
 const map=new EventTarget(),screen=new EventTarget(),page=new EventTarget();
 const root={dataset:{motion:'on'}},calm=new EventTarget();
 let current,frames=0,pending=null,flashes=0;
 const target=()=>({
  style:{},classList:{contains:()=>false},isConnected:true,
  setAttribute(name,value){this[name]=value},
  removeAttribute(name){delete this[name]}
 });
 const friend=target(),foe=target(),label=target();
 const leader={localName:'path',getAttribute:name=>name==='stroke'?'currentColor':'M0 0L20 25',after(){}};
 label.parentElement={firstElementChild:leader};
 label.contactSymbol=friend;
 const beam={...target(),remove(){},animate(){flashes++;return {cancel(){}}}};
 Object.assign(map,{parentElement:target(),matches:()=>false,closest:()=>current,contactCaption:u=>u===friend?label:null});
 Object.assign(page,{documentElement:root,body:{matches:()=>false},getElementById:()=>map,createElementNS:()=>beam});
 const stubs={
  document:page,window:screen,matchMedia:()=>calm,
  requestAnimationFrame(fn){pending=fn;return ++frames},
  cancelAnimationFrame(){pending=null},
  MutationObserver:class{observe(){} disconnect(){}}
 };
 for(const [key,value] of Object.entries(stubs)){
  const before=Object.getOwnPropertyDescriptor(globalThis,key);
  t.after(()=>before?Object.defineProperty(globalThis,key,before):delete globalThis[key]);
  globalThis[key]=value;
 }
 const unmount=mountContact();
 const send=(to,extra={})=>{
  current=to;
  map.dispatchEvent(Object.assign(new Event('pointermove'),{isPrimary:true,pointerType:'mouse',...extra}));
 };
 function paint(){const fn=pending;pending=null;fn?.()}
 const state=()=>[friend['data-flyby'],label['data-flyby'],foe['data-flyby']].map(x=>x||'-').join('/');
 for(let i=0;i<200;i++)send(foe);
 send(label);paint();
 assert.equal(frames,1);
 assert.equal(state(),'lit/lit/-');
 send(friend);paint();
 assert.equal(flashes,1);
 label.isConnected=false;
 map.dispatchEvent(new Event('layerspainted'));
 assert.equal(state(),'-/-/-');
 send(foe);
 map.dispatchEvent(new Event('wheel'));
 paint();
 assert.equal(state(),'-/-/-');
 calm.matches=true;
 send(foe);paint();
 assert.equal(state(),'-/-/quiet');
 map.dispatchEvent(new Event('chartunitsupdated'));
 assert.equal(state(),'-/-/-');
 send(foe,{buttons:1});send(foe,{pointerType:'touch'});
 root.dataset.motion='off';send(foe);
 paint();
 assert.equal(state(),'-/-/-');
 root.dataset.motion='on';send(foe);paint();unmount();
 send(foe);paint();
 assert.equal(state(),'-/-/-');
});
