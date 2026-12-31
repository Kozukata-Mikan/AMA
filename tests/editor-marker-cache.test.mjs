import test from 'node:test';
import assert from 'node:assert/strict';
import {editorMarkerAppearance,editorSpatialLookup,sameFields} from '../tactical-map/chart-refresh.js';
import {freezeSnapshot} from '../tactical-map/read-only-snapshot.js';

const unit={instanceId:'ref',side:'ally',branch:'navy',x:2,y:3,heading:45,sizeLevel:1};
const key=(data,compact=false)=>editorMarkerAppearance({...unit,...data},0,'A',compact,1);

test('editor caches compact counters, keeping flagship badges and cluster members current',()=>{
  const badge={isFormationFlagship:true,formationEmblem:'rook'};
  const compact=key(badge,true);
  assert.ok(sameFields(compact,key({...badge,currentHp:3},true)));
  assert.ok(!sameFields(compact,key(badge)));
  for(const patch of [{isOverallFlagship:true},{isFormationFlagship:false},{formationEmblem:'pawn'}])
    assert.ok(!sameFields(compact,key({...badge,...patch},true)));
  const cluster=ids=>key({clusterId:'g',clusterMembers:ids.map(instanceId=>({instanceId}))});
  const prior=cluster(['ref','b','c']);
  assert.ok(sameFields(prior,cluster(['ref','b','c'])));
  for(const change of [['ref','c','b'],['ref','b','d'],['ref','b']])
    assert.ok(!sameFields(prior,cluster(change)));
});

test('editor updates every facility subtype, star shape and marker mode',()=>{
  const building=details=>key({branch:'building',snapshot:{building:{kind:'airport',runways:1,...details}}});
  assert.ok(sameFields(building({}),building({})));
  for(const change of [{kind:'port'},{portType:'trade'},{cityType:'metro'},{airportType:'anchorage'},
    {permanence:'permanent'},{runways:3}])assert.ok(!sameFields(building({}),building(change)));
  const star=n=>key({snapshot:{special:{star:n}}});
  assert.ok(sameFields(star(5),star(5)));
  assert.ok(!sameFields(star(5),star(7)));
  assert.ok(!sameFields(star(5),key({})));
  assert.equal(key({branch:'unknown'}),null);
});

test('placement is shared only for the same read-only unit and surface, never a drag draft',()=>{
  let calls=0;
  const read=editorSpatialLookup(u=>({x:u.x,generation:++calls}));
  const a=freezeSnapshot({...unit}),ground=freezeSnapshot({heights:[1]});
  const prior=read(a,ground);
  assert.equal(read(a,ground),prior);
  assert.notEqual(read(freezeSnapshot({...a,x:9}),ground),prior);
  assert.notEqual(read(a,freezeSnapshot({heights:[2]})),prior);
  const cursor={...a};
  assert.equal(read(cursor,ground).x,2);
  cursor.x=8;
  assert.equal(read(cursor,ground).x,8);
  const stroke={heights:[1]};
  assert.notEqual(read(a,stroke),read(a,stroke));
});
