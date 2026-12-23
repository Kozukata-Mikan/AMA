import test from 'node:test';
import assert from 'node:assert/strict';
import {mapLevel,formations,aggregate,inBand,labelIndex,pilePositions,placeLabel,subtype} from '../tactical-map/map-levels.js';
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
test('dry label probes only reject captions that cannot fit, without reserving slots',()=>{
 for(const room of [false,true]){
  const occupied=[];
  let rejected=0;
  for(let i=0;i<600;i++){
   const x=i*89%413,y=i*293%475,h=18+i%8,w=12+i*13%132;
   const n=occupied.length;
   const probe=placeLabel(x,y,12,h,occupied,false,room,false);
   assert.equal(occupied.length,n);
   const actual=placeLabel(x,y,w,h,occupied,false,room);
   if(!probe){rejected++;assert.equal(actual,null);}
  }
  assert.ok(rejected>0);
 }
});
test('indexed label placement keeps the same slots at cell boundaries and for wide names',()=>{
 const rects=Array.from({length:160},(_,i)=>({a:i%16*64-448,b:Math.floor(i/16)*64-320,w:20,h:14}));
 const indexed=labelIndex(rects);
 for(let i=0;i<480;i++){
  const params=[(i*71%601)-300,(i*199%650)-325,i%83?12+i%100:1800,18+i%5];
  const place=taken=>placeLabel(...params,taken,i%37===0,!!(i%2),!!(i%3));
  assert.deepEqual(place(indexed),place(rects));
 }
});
test('flag positions reproduce alternating displacement, including coincident formations',()=>{
 for(const scale of [.04,.75,3]){
  const place=pilePositions(scale),positions=[];
  for(let j=0;j<140;j++){
   const x=j%5?j*43%601-300:0,y=j%5?j*199%650-325:0;
   let next=y,i=0;
   while(positions.some(p=>Math.hypot(x-p.x,next-p.y)*scale<46)){
    i++;
    next=y+(i%2?1:-1)*Math.ceil(i/2)*48/scale;
   }
   assert.equal(place(x,y),next);
   positions.push({x,y:next});
  }
 }
 const stacked=pilePositions(1);
 for(let i=0;i<5000;i++)assert.equal(stacked(10,5),5+(i%2?1:-1)*Math.ceil(i/2)*48);
});
