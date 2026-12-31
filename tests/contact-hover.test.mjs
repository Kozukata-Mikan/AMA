import test from 'node:test';
import assert from 'node:assert/strict';
import {mountContact} from '../tactical-map/contact.js';

function chart(t,editor=false){
 const map=new EventTarget(),screen=new EventTarget(),page=new EventTarget();
 const root={dataset:{motion:'on'}},calm=new EventTarget();
 let current,frames=0,pending=null,flashes=0;
 const target=()=>({
  style:{},classList:{contains:()=>false},isConnected:true,
  setAttribute(name,value){this[name]=value},
  removeAttribute(name){delete this[name]}
 });
 const friend=target(),foe=target(),label=target(),tray={hidden:true};
 const leader={localName:'path',getAttribute:name=>name==='stroke'?'currentColor':'M0 0L20 25',after(){}};
 label.parentElement={firstElementChild:leader};
 label.contactSymbol=friend;
 const beam={...target(),remove(){},animate(){flashes++;return {cancel(){}}}};
 Object.assign(map,{parentElement:target(),matches:selector=>!!map.mode&&selector.includes(map.mode),closest:()=>current,contactCaption:u=>u===friend?label:null});
 Object.assign(page,{documentElement:root,body:{matches:selector=>editor&&selector==='.ui-custom'},querySelector:()=>tray,getElementById:()=>map,createElementNS:()=>beam});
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
 return {map,screen,root,calm,friend,foe,label,tray,target,send,paint,state,unmount,get frames(){return frames},get flashes(){return flashes}};
}

test('an observed contact and its caption share a single frame-coalesced hover and release it on loss',t=>{
 const env=chart(t);
 const {send,paint,state,foe,label,friend,root,calm,map,unmount}=env;
 for(let i=0;i<200;i++)send(foe);
 send(label);paint();
 assert.equal(env.frames,1);
 assert.equal(state(),'lit/lit/-');
 send(friend);paint();
 assert.equal(env.flashes,1);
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

test('editor hover follows a remeasured caption and yields to terrain and deployment tools',t=>{
 const env=chart(t,true);
 const {map,screen,tray,friend,label,send,target,paint,unmount}=env;
 send(label);paint();
 const replacement=target();
 label.isConnected=false;
 replacement.contactSymbol=friend;
 replacement.parentElement=label.parentElement;
 map.contactCaption=()=>replacement;
 map.dispatchEvent(new Event('layerspainted'));
 assert.equal(replacement['data-flyby'],'lit');
 assert.equal(env.flashes,1);
 screen.dispatchEvent(new Event('pointerdown'));
 assert.equal(friend['data-flyby'],undefined);
 assert.equal(replacement['data-flyby'],undefined);
 for(const mode of ['terrain-editing','unit-deploying','dragging']){
  map.mode=mode;send(friend);paint();
  assert.equal(friend['data-flyby'],undefined);
 }
 map.mode='';tray.hidden=false;
 send(friend);paint();
 assert.equal(friend['data-flyby'],undefined);
 tray.hidden=true;send(replacement);paint();
 assert.equal(friend['data-flyby'],'lit');
 unmount();
 assert.equal(friend['data-flyby'],undefined);
});
