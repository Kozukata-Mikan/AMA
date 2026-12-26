import {describeEngagement} from '../tactical-map/engagement-index.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import {engagementHistory,engagementPoints} from '../tactical-map/engagement-history.js';
import {glassOffset} from '../tactical-map/engagement-dock.js';

const receipt=(phaseId,count=2,side='ally',turnNumber=1)=>Object.freeze({
  data:{phaseId,turnNumber,battles:Array.from({length:count},(_,i)=>Object.freeze({id:phaseId+'-'+i}))},
  terrain:{},environment:{time:'19:15'},side
});
test('each numbered order replaces all entries, including empty orders',()=>{
  const h=engagementHistory();
  h.add(receipt('order-5',12));
  assert.equal(h.next(1).index,0);
  assert.equal(h.select(11).index,11);
  assert.equal(h.next(1).index,0);
  assert.equal(h.next(-1).index,11);
  h.add(receipt('order-4',0));
  assert.equal(h.current,undefined);
  assert.equal(h.next(0),undefined);
  assert.equal(h.size,0);
  const fresh=receipt('order-3',2);
  h.add(fresh);
  assert.equal(h.next(-1).index,1);
  assert.equal(h.next(1).record,fresh);
  assert.equal(h.next(-1).record,fresh);
  h.add(receipt('order-2',1));
  assert.equal(h.size,1);
  assert.equal(h.next(1).record.data.phaseId,'order-2');
});
test('the counter selects a single valid entry without moving on failed requests',()=>{
  const h=engagementHistory();
  h.add(receipt('order-1',743));
  assert.equal(h.select(506).index,506);
  for(const i of [-1,743,1.1,NaN,'10',null])assert.equal(h.select(i),undefined);
  assert.equal(h.position,506);
  assert.equal(h.next(1).index,507);
  assert.equal(h.next(0).index,507);
  h.clear();
  assert.equal(h.select(0),undefined);
});
test('PAS and non-numbered phases have no replay controls',()=>{
  for(const id of ['pas','start','movement','special','end','order-6','order-0',null]){
    const h=engagementHistory();
    h.add(receipt('order-1'));
    h.add(receipt(id));
    assert.equal(h.size,0);
    assert.equal(h.next(-1),undefined);
  }
});
test('a different planning phase, observer or round invalidates the order',()=>{
  const h=engagementHistory();
  const record={...receipt('order-3'),planningPhase:'order-2'};
  for(const key of [[1,'ally','order-1'],[1,'enemy','order-2'],[2,'ally','order-2']]){
    h.add(record);
    assert.equal(h.sync(1,'ally','order-2'),false);
    assert.equal(h.sync(...key),true);
    assert.equal(h.current,undefined);
  }
});
test('the index uses observed names for searching and redacts hidden contacts',()=>{
  const units=new Map([['a',{name:'AB',side:'ally'}],['b',{observationLevel:'shadow',name:'hidden',side:'enemy'}],
    ['c',{name:'Gamma',side:'enemy'}],['d',{observationLevel:'classified',name:'classified',side:'neutral'}]]);
  const a=describeEngagement({unitIds:['a','b','c','d'],events:[{actorId:'a',targetId:'b'}]},units,6);
  assert.equal(a.index,6);
  assert.equal(a.extra,2);
  assert.equal(a.right.side,'unknown');
  assert.match(a.key,/gamma/);
  assert.doesNotMatch(JSON.stringify(a),/hidden|classified/);
  const point=describeEngagement({unitIds:['a'],events:[{actorId:'a',targetId:null,blast:{}}]},units,0);
  assert.equal(point.right.text,'攻撃地点');
});
test('framing uses the observed positions, omits unavailable heights and includes a disclosed blast only once',()=>{
  const units=new Map([['boat',{x:1,y:3,observationLevel:'identified'}],['shadow',{x:4,y:6,observationLevel:'shadow',altitude:99}],
    ['contact',{x:7,y:8,observationLevel:'classified',depth:16}],['other',{x:50,y:60,observationLevel:'identified'}]]);
  const blast={index:0,center:{x:9,y:15,z:2}};
  const points=engagementPoints({record:{units},battle:{unitIds:['boat','shadow','contact','absent'],events:[{blast},{blast}]}},
    u=>{assert.equal(u,units.get('boat'));return 0});
  assert.deepEqual(points,[{x:1,y:3,z:0},{x:4,y:6},{x:7,y:8},{x:9,y:15,z:2}]);
});
test('navigation and None keep the centre if possible, otherwise move the shortest distance clear of cards',()=>{
  const band={width:284,top:115,bottom:163};
  const card={left:627,top:125,right:1012,bottom:532};
  assert.equal(glassOffset(1024,band,[]),0);
  assert.equal(glassOffset(1024,band,[card]),-39);
  assert.equal(glassOffset(1024,band,[{...card,top:250}]),0);
  assert.equal(glassOffset(1024,band,[{...card,left:12,right:397}]),39);
  assert.equal(glassOffset(1024,band,[card,{...card,left:12,right:397}]),undefined);
  assert.equal(glassOffset(1024,{...band,width:100},[card,{...card,left:12,right:397}]),0);
  assert.equal(glassOffset(820,{...band,width:156,top:160,bottom:200},[{...card,left:423}]),-77);
});
