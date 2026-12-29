import assert from 'node:assert/strict';
import test from 'node:test';
import {segments,roster,deskSnapshot} from '../tactical-map/engagement-roster.js';
import {buildPhaseReplay} from '../tactical-map/battle-replay-data.js';

test('each cluster has at most six exact segments, consumed in order',()=>{
  assert.deepEqual(segments(17,14).map(s=>s.left),[0,3,3,3,3,2]);
  assert.deepEqual(segments(17,13).map(s=>s.left),[0,2,3,3,3,2]);
  for(const n of [0,1,3,6,7,17,21,50,127,1024])for(let a=0;a<=n;a++){
    const bars=segments(n,a);
    assert.equal(bars.length,Math.min(6,n));
    assert.equal(bars.reduce((x,y)=>x+y.left,0),a);
    assert.equal(bars.reduce((x,y)=>x+y.cap,0),n);
    assert.ok(bars.every(({left,cap})=>left>=0&&left<=cap));
  }
});

test('a split formation retains the observed initial strength, one loss per casualty and the engagement log IDs',()=>{
  const army=Array.from({length:17},(_,i)=>({instanceId:'a'+i,groupId:'g',name:'unit '+i,side:'ally',
    observationOwn:true,observationLevel:'identified',branch:'army',armyState:{status:'intact'}}));
  const enemy={instanceId:'e',side:'enemy',branch:'navy',observationLevel:'identified'};
  const before={turn:{number:1,phaseId:'order-3'},instances:[enemy,...army],groups:[{id:'g',kind:'cluster',name:'G'}]};
  const after={...before,groups:[],instances:[enemy,...army.map((u,i)=>({...u,groupId:null,
    armyState:{status:i<3?'destroyed':'intact',disorder:i===3?'confused':i<5?'retreat':''}}))]};
  const hits=army.slice(0,16).map(u=>({unitId:'e',targetId:u.instanceId,hit:{hitCount:1}}));
  const state={instances:after.instances,settlementRuntime:{attackRecords:[
    {turnNumber:1,phaseId:'order-3',hitReports:[...hits,hits[0]]}]}};
  const replay=buildPhaseReplay(state,before,after);
  const units=new Map(replay.units.map(u=>[u.instanceId,u]));
  const [brief]=roster(replay.battles[0],units,'ally',false)[0].rows.get('army');
  const [result]=roster(replay.battles[0],units,'ally',true)[0].rows.get('army');
  assert.equal(brief.alive,17);assert.equal(brief.confused+brief.retreat,0);
  assert.equal(result.base,17);assert.equal(result.alive,14);
  assert.equal(result.confused,1);assert.equal(result.retreat,1);
  assert.deepEqual(result.ids,hits.map(h=>h.targetId));
});

test('contacts do not disclose names, aircraft class, cluster size or morale',()=>{
  const target={instanceId:'x',observationLevel:'shadow',branch:'air',groupId:'g',name:'Private',side:'enemy'};
  const now={...target,observationLevel:'identified',aircraftState:{panic:{state:'confused'}}};
  const snapshot=deskSnapshot({instances:[target],groups:[{kind:'cluster',id:'g',name:'Private group'}]});
  assert.deepEqual(snapshot(target,now),{unconfirmed:true});
  for(const final of [false,true]){
    const projected={...(final?target:now),...snapshot(target,now),status:'destroyed'};
    const [,other]=roster({unitIds:['x']},new Map([['x',projected]]),'ally',final);
    const [card]=other.rows.get('special');
    assert.equal(card.key,'unknown');assert.equal(card.name,'');assert.equal(card.loss,0);
    assert.equal(other.rows.get('air').length,0);
  }
});

test('large rosters retain every combatant and put facilities before matching units',()=>{
  const units=new Map();
  for(const branch of ['air','navy','army'])for(let i=0;i<120;i++)units.set(branch+i,{branch,side:'ally'});
  for(const kind of ['airport','port','city'])units.set(kind,{branch:'building',side:'ally',snapshot:{building:{kind}}});
  const [own]=roster({unitIds:[...units.keys()]},units,'ally',true);
  assert.equal(own.units,360);assert.equal(own.facilities,3);
  assert.deepEqual([...own.rows.values()].map(row=>row[0]?.key),[undefined,'airport','port','city']);
  assert.deepEqual([...own.rows.values()].map(row=>row.length),[0,121,121,121]);
});
