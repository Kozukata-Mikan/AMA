import test from 'node:test';
import assert from 'node:assert/strict';
import {source, ship} from './fixtures.mjs';
import {resetDatabase} from './save-test-environment.mjs';
import {aircraft} from './scenarios/carrier-air-strike.mjs';
import {normalizeSpecial} from '../js/special.js';
import {resultLosses} from '../tactical-map/result-losses.js';
import {createSimulation, openSimulation} from '../tactical-map/simulation-store.js';

function finished(...instances) {
  return {instances, simulationEndRuntime: {endedAt: '2026-01-01T00:00:00Z'}};
}

test('last known state separates ship losses from zero-HP survivors and special units', () => {
  function vessel(instanceId, status, special = false) {
    const u = ship(instanceId);
    if (special) u.snapshot.special = normalizeSpecial();
    u.shipState = {status};
    u.currentHp = status === 'sinking' ? 3 : status === 'moderate' ? 1 : 0;
    return u;
  }
  const sunk = vessel('a', 'sunk');
  const scene = finished(
    sunk, {...sunk}, vessel('b', 'heavy'), vessel('c', 'sinking'), vessel('d', 'moderate'),
    vessel('e', 'sunk', true), vessel('f', 'heavy', true), vessel('g', 'sinking', true),
    {...vessel('missile', 'sunk'), projectileState: {}}
  );
  const result = resultLosses(scene, 'ally');
  assert.deepEqual(result.navy, {lost: 1, heavy: 2});
  assert.deepEqual(result.special, {lost: 1, heavy: 2});
});

test('parked, hurt and zero-HP aircraft are counted individually, destroyed aircraft only once', () => {
  function plane(instanceId, status, currentHp, mission = 'airborne') {
    return {instanceId, branch: 'air', side: 'ally', currentHp, snapshot: {maxHp: 4},
      aircraftState: {status, mission, formationId: 'sq'}};
  }
  const scene = finished(
    plane('a', 'operational', 4), plane('b', 'operational', 3),
    plane('c', 'heavy', 0), plane('d', 'operational', 2, 'parked'),
    plane('e', 'destroyed', 0), plane('f', 'destroyed', 0, 'parked')
  );
  assert.deepEqual(resultLosses(scene, 'ally').air, {lost: 2, heavy: 3});
  scene.instances[1].currentHp = 4;
  assert.deepEqual(resultLosses(scene, 'ally').air, {lost: 2, heavy: 2});
});

test('army must lose strictly over half; facilities keep destruction and rebuilding rules', () => {
  const troop = (instanceId, currentHp, maxHp) => ({
    instanceId, side: 'enemy', branch: 'army', currentHp, snapshot: {maxHp},
    armyState: {status: currentHp ? 'intact' : 'destroyed'}
  });
  const facility = status => ({
    instanceId: status, side: 'enemy', branch: 'building', currentHp: 1, snapshot: {maxHp: 15},
    buildingState: {status}
  });
  const scene = finished(
    troop('a', 0, 10), troop('b', 5, 10), troop('c', 4, 10),
    troop('d', 8, 15), {...troop('e', 7, 15), transportHostId: 'carrier'},
    facility('intact'), facility('destroyed'), facility('rebuilding')
  );
  const result = resultLosses(scene, 'enemy');
  assert.deepEqual(result.army, {lost: 1, heavy: 2});
  assert.deepEqual(result.building, {lost: 2, heavy: 0});
});

test('store exposes fresh per-side aggregates only after ending and restores them after reload', async () => {
  await resetDatabase();
  globalThis.localStorage = {getItem: () => null, setItem() {}};
  const scene = source();
  scene.instances[0].currentHp = 0;
  const star = ship('star', 'enemy', 900);
  star.branch = star.snapshot.branch = 'special';
  star.snapshot.special = normalizeSpecial();
  star.currentHp = 0;
  const plane = {...ship('plane', 'neutral', 600), branch: 'air', altitude: 10,
    snapshot: aircraft('plane'), currentHp: 1};
  scene.instances.push(star, plane);
  const id = await createSimulation(scene, () => ({valid: true}));
  const store = await openSimulation(id);
  assert.throws(() => store.getResultLosses('enemy'), /推演終了後/);
  await store.endSimulation(store.getSimulationStatus().revision);
  assert.deepEqual(store.getResultLosses().navy, {lost: 0, heavy: 1});
  const enemy = store.getResultLosses('enemy');
  assert.deepEqual(enemy.navy, {lost: 0, heavy: 0});
  assert.deepEqual(enemy.special, {lost: 0, heavy: 1});
  assert.deepEqual(enemy.air, {lost: 0, heavy: 0});
  assert.deepEqual(store.getResultLosses('neutral').air, {lost: 0, heavy: 1});
  assert.throws(() => store.getResultLosses('invalid'), /陣営/);
  enemy.special.heavy = 999;
  assert.equal(store.getResultLosses('enemy').special.heavy, 1);
  const restored = await openSimulation(id);
  for (const side of ['ally', 'enemy', 'neutral']) {
    assert.deepEqual(restored.getResultLosses(side), store.getResultLosses(side));
  }
});
