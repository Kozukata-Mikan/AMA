import test from 'node:test';
import assert from 'node:assert/strict';
import {createBattleStore} from '../js/battle-state.js';
import {fleetSideSections} from '../tactical-map/fleet-affiliation.js';
import {formationSide,formationMembers} from '../tactical-map/formation-layout.js';
import {resetDatabase} from './save-test-environment.mjs';
import {ship} from './fixtures.mjs';

test('editor signals are ordered, unsubscribe and preserve the legacy independent mutable snapshots', async () => {
  await resetDatabase();
  globalThis.localStorage = {getItem:()=>null,setItem(){}};
  const store = await createBattleStore([ship('a').snapshot]);
  const events = [];
  const first = units => {
    events.push(['copy',units.length]);
    units[0].snapshot.name = 'private edit';
    units.splice(0);
  };
  const stop = store.subscribe(first);
  store.subscribe(first);
  const stopSignal = store.subscribeChanged((...args) => {
    events.push(['signal',args.length,store.getSceneSnapshot().instances.length]);
  });
  store.subscribe(units => events.push(['second',units.length,units[0].snapshot.name]));
  await store.addUnit('a');
  assert.deepEqual(events,[['copy',1],['signal',0,1],['second',1,'a']]);
  assert.equal(store.getAll()[0].snapshot.name,'a');
  stop();
  stopSignal();
  events.length = 0;
  await store.addUnit('a');
  assert.deepEqual(events,[['second',2,'a']]);
  assert.throws(() => store.subscribeChanged(null));
  store.destroy();
});

test('fleet side sections match full descendant scans, in caller order even with hidden parents', () => {
  const groups = [
    ['enemy','root'],['deep','mid'],['root',null],['other',null],
    ['mid','root'],['empty',null],['neutral',null],['ally','other']
  ].map(([id,parentId]) => ({id,parentId}));
  const instances = [
    ['deep','ally'],['deep','ally'],['ally','ally'],['enemy','enemy'],
    ['neutral','neutral'],[null,'enemy']
  ].map(([groupId,side]) => ({groupId,side}));
  const scene={groups,instances};
  const expected = subset => ['ally','enemy','neutral','mixed','empty'].map(side => [
    side,subset.filter(group=>formationSide(formationMembers(scene,group.id))===side)
  ]).filter(([,list])=>list.length);
  for (const subset of [groups,groups.slice(2,6).reverse(),[],[groups[2],groups[1]]]) {
    const actual = fleetSideSections(scene,subset).map(({side,groups})=>[side,groups]);
    assert.deepEqual(actual,expected(subset));
  }
  instances.push({groupId:'deep',side:'neutral'});
  assert.deepEqual(fleetSideSections(scene).map(({side,groups})=>[side,groups]),expected(groups));
});
