import {test} from 'node:test';
import assert from 'node:assert/strict';
import {representativeSalvo,salvoKey} from '../tactical-map/representative-salvo.js';

const ship=(instanceId,overrides={})=>({instanceId,branch:'navy',observationLevel:'identified',
  navalKind:'surface',x:0,y:0,z:0,...overrides});
const units=[ship('a'),ship('b')];
const salvo=(actorId='a',targetId='b')=>[
  {actorId,targetId,kind:'lobbed',weapon:'砲',ammoCost:10,hits:2},
  {actorId,targetId,kind:'radar',weapon:'誘導弾',ammoCost:6,hits:4}];
const totals=lanes=>lanes.reduce(([count,hits],s)=>[count+s.ammoCost,hits+s.hits],[0,0]);

test('a two-mount or sixteen-mount salvo has identical representative arcs and totals',()=>{
  const original=salvo().map(Object.freeze);
  const separate=original.flatMap(s=>Array.from({length:s.ammoCost},(_,i)=>Object.freeze({
    ...s,ammoCost:1,hits:i<s.hits?1:0})));
  const lanes=representativeSalvo(Object.freeze(original),units);
  assert.deepEqual(lanes,representativeSalvo(separate,units));
  assert.deepEqual(lanes.map(s=>[s.kind,s.slot,s.hits]),[
    ['lobbed',0,2],['lobbed',1,0],['lobbed',2,0],['radar',0,4],['radar',1,0]]);
  assert.ok(lanes.every(s=>s.eligible && s.ammoCost>=s.hits && s.ammoCost>0));
  assert.deepEqual(lanes.map(s=>s.deflection),[-1,0,1,-.5,.5]);
  assert.deepEqual(lanes.map(s=>s.spread),[0,1,-1,0,1.6]);
  assert.deepEqual(totals(lanes),[16,6]);
});

test('six ships firing on one target or three retain all 96 rounds, 33 hits and 18 lanes',()=>{
  const ids=['a','c','d','e','f','g'];
  const fleet=[...ids,'b','h','i'].map(id=>ship(id));
  for (const targets of [['b'],['b','h','i']]) {
    const shots=ids.flatMap((id,i)=>salvo(id).map((s,j)=>({...s,targetId:targets[(i+j)%targets.length],
      hits:j?[4,5,4,3,2,3][i]:[2,4,0,1,3,2][i]})));
    const lanes=representativeSalvo(shots,fleet);
    assert.equal(lanes.length,18);
    assert.deepEqual(totals(lanes),[96,33]);
    for (const shot of shots) {
      const slice=lanes.filter(s=>s.actorId===shot.actorId && s.targetId===shot.targetId && s.kind===shot.kind);
      assert.equal(slice.length,shot.kind==='lobbed'?2:1);
      assert.deepEqual(totals(slice),totals([shot]));
    }
  }
});

test('unconfirmed participants, submerged ships, and undisclosed ammunition stay untouched',()=>{
  const shots=salvo();
  for (const changes of [{observationLevel:'classified'},{observationLevel:'shadow'},
      {symbol:{shadow:true}},{branch:'air'},{branch:'army'},{branch:'building'},
      {navalKind:'submarine'},{snapshot:{special:{}}},{projectileState:{}},{z:-10},{underwater:true}]) {
    assert.equal(representativeSalvo(shots,[ship('a',changes),ship('b')]),shots);
    assert.equal(representativeSalvo(shots,[ship('a'),ship('b',changes)]),shots);
  }
  assert.equal(representativeSalvo(shots,[ship('a')]),shots);
  const excluded=[{ammoCost:undefined},{ammoCost:0},{ammoCost:NaN},{hits:-1},{hits:11},
    {kind:'ray'},{kind:'inertial'},{large:true},{blast:{}},{pendingImpact:true},{reentry:true},
    {skipFlash:true},{ram:true},{underwater:true},{cue:'shatter'},{cue:'equipment'}]
    .map(changes=>({...shots[0],...changes}));
  const mixed=representativeSalvo([...excluded,...shots],units);
  for (const [i,shot] of excluded.entries()) assert.equal(mixed[i],shot);
});

test('no extra hits or phantom misses for every small salvo and hit distribution',()=>{
  for(let n=1;n<22;n++) for(let hits=0;hits<=n;hits++){
    const s={...salvo()[0],hits,ammoCost:n,...(hits?{cue:'impact'}:{})};
    const lanes=representativeSalvo([s],units);
    assert.deepEqual(totals(lanes),[n,hits]);
    assert.ok(lanes.every(l=>l.ammoCost>0 && l.hits<=l.ammoCost && !!l.hits===!!l.cue));
    if (hits===n) assert.ok(lanes.every(l=>l.hits>0));
    if (hits && hits<n && n>=3) assert.ok(lanes.some(l=>l.hits===0));
  }
});

test('never silently drop a target to meet the soft lane budget',()=>{
  const targets=Array.from({length:30},(_,i)=>String(i));
  const shots=targets.map(id=>salvo('a',id)[0]);
  const lanes=representativeSalvo(shots,[ship('a'),...targets.map(id=>ship(id))]);
  assert.deepEqual(lanes.map(l=>l.targetId),targets);
  assert.deepEqual(totals(lanes),totals(shots));
});

test('journal labels and projected lanes have the same source key without conflating weapons',()=>{
  const [lob,radar]=salvo();
  for (const [shot,guidance] of [[lob,'抛射'],[radar,'レーダー']]) {
    const event={...shot,kind:undefined,guidance};
    for (const lane of representativeSalvo([shot],units)) assert.equal(salvoKey(event),salvoKey(lane));
    assert.notEqual(salvoKey(event),salvoKey({...shot,weapon:'別兵装'}));
    assert.notEqual(salvoKey(event),salvoKey({...shot,targetId:'other'}));
  }
});
