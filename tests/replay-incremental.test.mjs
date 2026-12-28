import test from 'node:test';
import assert from 'node:assert/strict';
import {replayRoster} from '../tactical-map/battle-replay-ui.js';
import {receiverHud} from '../tactical-map/receiver-hud.js';

test('replay roster crosses only changed thresholds for simultaneous hits, late events and reverse seeks',()=>{
 const cards=['late','early','same','fallback'].map(instanceId=>({u:{instanceId}}));
 const hits=new Map([['early',.56],['same',.56],['late',1.35]]);
 const writes=[];
 const paint=replayRoster(cards,hits,(row,after)=>{
  writes.push(row.u.instanceId);
  row.after=after;
 });
 for(const [time,count] of [[.56,4],[.56,0],[.69,0],[.70,1],[1.4,1],[.70,1],[.55,3],[0,0],[2,4]]){
  writes.length=0;
  paint(false,time);
  assert.equal(writes.length,count);
  for(const row of cards)assert.equal(row.after,time>=(hits.get(row.u.instanceId)??.7));
 }
 assert.deepEqual(cards.map(c=>c.u.instanceId),['late','early','same','fallback']);
 const single=replayRoster(cards,null,(row,after)=>writes.push(after));
 writes.length=0;
 for(const settled of [false,false,true,true,false])single(settled,0);
 assert.deepEqual(writes,[false,true,false].flatMap(v=>Array(4).fill(v)));
});

test('receiver retains only identical replay captions and clears removed, moved or recoloured labels',t=>{
 const old=globalThis.document;
 t.after(()=>{if(old)globalThis.document=old;else delete globalThis.document});
 globalThis.document={createElement(){
  const ctx={
   clears:0,draws:0,clearRect(){this.clears++},drawImage(){this.draws++},
   getImageData(){return {data:new Uint8Array(4)}},putImageData(){},
   measureText:()=>({width:30}),fillText(){},fillRect(){}
  };
  return {getContext:()=>ctx,dataset:{},style:{},remove(){}};
 }};
 let layer;
 const hud=receiverHud({append(el){layer=el}},true);
 const ctx=layer.getContext('2d');
 function paint(name='A',side='ally',x=110,width=500){
  hud.start(width,320,null,null,10);
  if(name)hud.caption(x,150,name,side);
  hud.finish();
  return [ctx.clears,ctx.draws,layer.dataset.labels];
 }
 assert.deepEqual(paint(),[1,1,'1']);
 assert.deepEqual(paint(),[1,1,'1']);
 assert.deepEqual(paint('A','enemy'),[2,2,'1']);
 assert.deepEqual(paint('A','enemy',115),[3,3,'1']);
 assert.deepEqual(paint('B','enemy',115),[4,4,'1']);
 assert.deepEqual(paint('B','enemy',115,510),[5,5,'1']);
 assert.deepEqual(paint(null),[6,5,'0']);
 assert.deepEqual(paint(null),[6,5,'0']);
 hud.dispose();
});
