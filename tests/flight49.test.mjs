import test from 'node:test';
import assert from 'node:assert/strict';
import {selectionVisibility, invalidStand} from '../tactical-map/flight49.js';

test('switching launch lanes counts hidden selections without rescanning the filtered roster',()=>{
 const selected=new Set(['hangar','service','a','b','c','filtered']);
 let reads=0;
 const card=(zone,...ids)=>({zone,get planes(){
  reads++;
  return ids.map(instanceId=>({instanceId}));
 }});
 const cards=[
  card('hangar','hangar','unused'),card('preparation','service'),
  card('lane:port','a'),card('lane:port','b','d'),card('lane:starboard','c')
 ];
 const hidden=selectionVisibility(cards,selected);
 assert.equal(hidden('port'),2);
 assert.equal(hidden('starboard'),3);
 assert.equal(hidden('aft'),4);
 assert.equal(hidden('port'),2);
 assert.equal(reads,cards.length);
 assert.equal(selectionVisibility(cards,new Set())('aft'),0);
 assert.equal(reads,cards.length);
});

test('dragging onto another runway respects service status, closures and landing use',()=>{
 const plane={aircraftState:{mission:'parked',status:'operational',prepared:false},snapshot:{aircraft:{type:'carrier'},maxHp:2},currentHp:2};
 const lane={laneId:'aft',kind:'runway',cards:[],operational:true};
 assert.equal(invalidStand({kind:'preparation'},[plane]),'');
 assert.ok(invalidStand(lane,[plane]));
 plane.aircraftState.prepared=true;
 assert.equal(invalidStand(lane,[plane]),'');
 assert.ok(invalidStand({...lane,operational:false},[plane]));
 assert.ok(invalidStand({...lane,use:{kind:'landing'}},[plane]));
 assert.ok(invalidStand({...lane,cards:[{mission:'landing'}]},[plane]));
 assert.ok(invalidStand(lane,[plane,{...plane,currentHp:1}]));
});

test('water and vertical decks accept only the matching aircraft types',()=>{
 const plane=type=>({aircraftState:{mission:'ready',status:'operational',prepared:true},snapshot:{aircraft:{type},maxHp:1},currentHp:1});
 const lane=kind=>({kind,laneId:kind,cards:[],operational:true});
 const seaplane=plane('seaplane'),rotor=plane('rotorcraft');
 assert.equal(invalidStand(lane('water'),[seaplane]),'');
 assert.equal(invalidStand(lane('vertical'),[rotor]),'');
 assert.ok(invalidStand(lane('water'),[seaplane,rotor]));
 assert.ok(invalidStand(lane('vertical'),[seaplane,rotor]));
 assert.ok(invalidStand(lane('runway'),[seaplane]));
 assert.ok(invalidStand(lane('runway'),[rotor]));
});
