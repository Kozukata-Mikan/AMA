import {test,beforeEach} from 'node:test';
import assert from 'node:assert/strict';
import {consumeArrival} from '../tactical-map/arrival.js';

let flags,preference;
beforeEach(()=>{
 flags={reduced:false,navigation:'navigate'};
 preference={};
 globalThis.window={};
 globalThis.location={pathname:'/simulation.html',search:'?id=demo',hash:'#arrival'};
 globalThis.history={state:{},replaceState(_,__,url){
  assert.equal(url,'/simulation.html?id=demo');
  location.hash='';
 }};
 globalThis.localStorage={getItem:k=>preference[k]??null};
 globalThis.document={hidden:false};
 globalThis.matchMedia=()=>({matches:flags.reduced});
 globalThis.performance={getEntriesByType:()=>[{type:flags.navigation}]};
});
test('only a deliberate launch requests a film, leaving the simulation id intact',()=>{
 assert.equal(consumeArrival(),'full');
 assert.equal(consumeArrival(),null);
 for(const navigation of ['reload','back_forward']){
  flags.navigation=navigation;
  location.hash='#arrival';
  assert.equal(consumeArrival(),null);
  assert.equal(location.hash,'');
 }
});
test('the preview inherits the title choice, and reduced motion and no intensity take precedence',()=>{
 location.hash='';
 window.trialId='demo';
 window.amaEntryMotion='short';
 assert.equal(consumeArrival(),'short');
 flags.reduced=true;
 assert.equal(consumeArrival(),null);
 flags.reduced=false;
 preference['ama.intensity']='0';
 assert.equal(consumeArrival(),null);
 delete preference['ama.intensity'];
 document.hidden=true;
 assert.equal(consumeArrival(),null);
});
test('opt out and short apply to a fresh full simulation URL',()=>{
 preference['ama.arrival']='off';
 assert.equal(consumeArrival(),null);
 location.hash='#arrival';
 preference['ama.arrival']='short';
 assert.equal(consumeArrival(),'short');
});
