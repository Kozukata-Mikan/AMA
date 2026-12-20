import test from 'node:test';
import assert from 'node:assert/strict';
import {mapLevel,formations,aggregate,inBand,placeLabel,subtype} from '../tactical-map/map-levels.js';
import {ship} from './fixtures.mjs';
const fleet={id:'fleet',name:'Fleet'},group={id:'g',parentId:'fleet',name:'Division'};
const rows=units=>{
 const path=formations({instances:units,groups:[fleet,group]});
 return units.map(u=>({u,x:u.x,y:u.y,path:path(u)}));
};
const unit=(id,x=0,branch='navy')=>({...ship(id,'ally',x),branch,groupId:'g'});
test('automatic zoom boundaries respect the display lock',()=>{
 assert.deepEqual([.01,.399,.4,1.199,1.2,3.9,4,32].map(z=>mapLevel(z)),[0,0,1,1,2,2,3,3]);
 assert.equal(mapLevel(.1,'3'),3);
});
test('strategic and campaign echelons separate branches, outliers and contacts',()=>{
 const a=unit('a'),b=unit('b',50);b.isOverallFlagship=true;
 const data=rows([a,b,unit('outlier',2500),unit('inf',10,'army'),unit('air',10,'air'),{...unit('special'),snapshot:{special:{star:7}}},{...unit('unknown'),observationLevel:'shadow'},unit('building',0,'building')]);
 const {piles,singles}=aggregate(data,0);
 assert.equal(piles.length,5);
 assert.equal(piles[0].group.id,'fleet');assert.equal(piles[0].x,50);
 assert.equal(piles[0].rows.length,2);assert.equal(singles.length,2);
 assert.equal(aggregate(data,1).piles[0].group.id,'g');
 assert.equal(aggregate(data,2).singles.length,data.length);
 assert.equal(a.x,0);
});
test('same callsign from different hosts stays separate under the parent fleet',()=>{
 const a=unit('a'),b=unit('b');
 const flight=id=>({...unit(id+'-plane',0,'air'),groupId:null,aircraftState:{formationId:'VF',sortieHomeId:id}});
 const data=rows([a,b,flight('a'),flight('b')]).slice(2);
 assert.equal(aggregate(data,0).piles.length,1);
 assert.equal(aggregate(data,1).piles.length,2);
});
test('mountain units stay on the surface and custom bands include endpoints',()=>{
 const ground=unit('inf',0,'army'),air=unit('p',0,'air');
 assert.ok(inBand(ground,90,{band:'land'}));assert.ok(!inBand(ground,90,{band:'high'}));
 assert.ok(inBand(air,90,{band:'high'}));assert.ok(inBand(air,-1,{band:'custom',min:3,max:-1}));
 assert.equal(subtype({...air,observationLevel:'shadow'}),null);
});
test('overlap avoidance tries new slots and reserves the selected caption',()=>{
 const taken=[];
 const place=priority=>placeLabel(0,0,100,24,taken,priority);
 assert.notDeepEqual(place(),place());
 for(let i=0;i<10;i++)place();
 assert.equal(place(),null);assert.ok(place(true));
});
