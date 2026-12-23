import test from 'node:test';
import assert from 'node:assert/strict';
import {panWindow} from '../tactical-map/map-levels.js';
import {tiers,qualityTier,limitSignals,receiverStrength,intensity,thoughtsEnabled} from '../tactical-map/visual-settings.js';
import {profiles} from '../prototype/terrain/quality.js';
import {gazeForm,spatialSymbol} from '../tactical-map/unit-icon-renderer.js';
import {ship} from './fixtures.mjs';

test('clip set reuse includes entering objects, departures, buildings, and negative screen offsets',()=>{
 const w=panWindow(-100,10,900,510);
 assert.equal(w.add(940,90,180),true);
 assert.equal(w.add(-340,220,180),false);
 assert.equal(w.add(1020,600,230),true);
 assert.equal(w.changed(0,0),false);
 assert.equal(w.changed(59,-100),false);
 assert.equal(w.changed(60,0),true);
 assert.equal(w.changed(0,141),true);
 assert.equal(w.changed(-4000,0),true);
 assert.equal(w.changed(0,0),false);
});
test('graphics and renderer tiers have identical sample limits; options fail safe',()=>{
 const pref=new Map(),old=Object.getOwnPropertyDescriptor(globalThis,'localStorage');
 Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem:key=>pref.get(key)}});
 try{
  assert.equal(qualityTier(),'standard');
  assert.equal(receiverStrength(),.7);
  for(const [k,v] of Object.entries(tiers)){
   pref.set('ama.quality',k);assert.equal(profiles[qualityTier()].terrain,v.cells);
  }
  pref.set('ama.quality','constructor');assert.equal(qualityTier(),'standard');
  pref.set('ama.intensity','-5');assert.equal(thoughtsEnabled(),false);
  pref.set('ama.intensity','115');assert.equal(intensity(),1);
  pref.set('ama.crt','off');assert.equal(receiverStrength(),0);assert.equal(thoughtsEnabled(),true);
  pref.set('ama.thought','off');assert.equal(thoughtsEnabled(),false);
  pref.set('ama.intensity','bad');assert.equal(intensity(),.7);
 }finally{if(old)Object.defineProperty(globalThis,'localStorage',old);else delete globalThis.localStorage}
});
test('visual budgets discard only extra visual traces, leaving the source intact',()=>{
 const events=new Map(Array.from({length:2000},(_,i)=>[i,{id:i}]));
 for(const v of Object.values(tiers)){
  assert.equal(limitSignals(events,v.signals).size,v.signals);
  assert.equal(limitSignals(events,v.traces).size,v.traces);
 }
 assert.equal(events.size,2000);
});
test('low, normal and high detail never promote contacts to identifiable geometry',()=>{
 for(const observationLevel of ['classified','shadow']){
  const u={...ship('contact'),observationLevel};
  assert.equal(gazeForm(u,14),null);
  assert.equal(spatialSymbol(u).shadow,true);
 }
});
