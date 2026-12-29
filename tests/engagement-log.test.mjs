import {test} from 'node:test';
import assert from 'node:assert/strict';
import {journalRows} from '../tactical-map/engagement-log.js';
const record={side:'ally',units:new Map([
 ['a',{side:'ally',name:'A',observationLevel:'identified'}],
 ['b',{side:'enemy',name:'B',observationLevel:'identified'}],
 ['x',{side:'enemy',name:'Hidden',observationLevel:'shadow'}],
 ['y',{side:'enemy',name:'Secret',observationLevel:'classified'}]
])};
const shot=(actorId,targetId,arrival)=>({actorId,targetId,arrival,hits:2,weapon:'Test',guidance:'平射'});
const plan={last:1400,eventTime:e=>e.arrival?{start:0,arrival:e.arrival}:undefined};
test('log time follows arrival and retains each discharge including identical salvo times',()=>{
 const events=[shot('a','b',830),shot('b','a',170),shot('a','b',830),shot('a','b')];
 const rows=journalRows(events,record,plan);
 assert.deepEqual(rows.map(r=>r.ms),[170,830,830,1400]);
 assert.deepEqual(rows.map(r=>r.own),[false,true,true,true]);
 assert.equal(rows[0].from,'B');
 assert.equal(rows[1].hits,2);
 assert.equal(rows[3].at,undefined);
 assert.equal(rows[2].e,events[2]);
 assert.equal(events[0].arrival,830);
});
test('journal masks unknown contacts, weapons, pending launches and unobserved damage',()=>{
 const events=[shot('x','y',450),{...shot('a','b',800),pendingImpact:true},
   {...shot('a',null,900),blast:{center:{x:5,y:-8,z:0}}}];
 const [hidden,pending,point]=journalRows(events,record,plan);
 assert.notEqual(hidden.from,'Hidden');
 assert.notEqual(hidden.target,'Secret');
 assert.equal(hidden.detail,'');
 assert.equal(hidden.sourceSide,'');
 assert.equal(hidden.targetSide,'');
 assert.equal(hidden.hits,null);
 assert.equal(pending.hits,null);
 assert.equal(point.target,'X 5 / Y -8 / Z 0');
 assert.equal(point.hits,null);
});
