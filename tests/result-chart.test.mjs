import test from 'node:test';
import assert from 'node:assert/strict';
import {source, ship} from './fixtures.mjs';
import {aircraft, host} from './scenarios/carrier-air-strike.mjs';
import {resetDatabase} from './save-test-environment.mjs';
import {createSimulation, openSimulation, importSimulationSave} from '../tactical-map/simulation-store.js';
import {ensureAircraftRuntime} from '../tactical-map/aircraft-runtime.js';
import {counterState} from '../tactical-map/formation-board.js';
import {navalHeight} from '../tactical-map/naval-kind.js';
import {spatialSymbol} from '../tactical-map/unit-icon-renderer.js';

async function setup(scene) {
  await resetDatabase();
  globalThis.localStorage = {getItem: () => null, setItem() {}};
  const id = await createSimulation(scene, () => ({valid: true}));
  return {id, store: await openSimulation(id)};
}

test('only a completed campaign can show final positions across sides, independently of live intel', async () => {
  const scene = source();
  scene.instances[1].snapshot.naval.detection = 'A';
  scene.instances.push(ship('c', 'neutral', -240));
  scene.instances[2].snapshot.naval.detection = 'A';
  const {id, store} = await setup(scene);
  await store.setObservationSide('enemy');
  await store.beginMovement();
  await store.planMovement({kind: 'unit', id: 'b'}, 245, 0);
  await store.resolveMovement();
  await store.setObservationSide('ally');
  assert.deepEqual(store.getSceneSnapshot().instances.map(u => u.name), ['a']);
  assert.throws(() => store.getResultSceneSnapshot(), /推演終了後/);
  const pending = store.endSimulation(store.getSimulationStatus().revision);
  assert.throws(() => store.getResultSceneSnapshot(), /推演終了後/);
  await pending;
  const chart = store.getResultSceneSnapshot();
  assert.deepEqual(chart.instances.map(u => [u.name, u.side, u.x, u.observationLevel]), [
    ['a', 'ally', 0, 'identified'], ['b', 'enemy', 245, 'identified'], ['c', 'neutral', -240, 'identified']
  ]);
  assert.equal(chart.terrain, store.getSceneSnapshot().terrain);
  assert.throws(() => { chart.instances[1].x = 0; }, TypeError);
  assert.equal(chart.instances[1].equipmentState, undefined);
  assert.equal(chart.instances[1].snapshot.mounts, undefined);
  assert.equal(chart.initialScene, undefined);
  assert.deepEqual(store.getSceneSnapshot().instances.map(u => u.name), ['a']);
  assert.deepEqual(JSON.parse(store.exportJSON()).instances.map(u => u.name), ['a']);
  const reopened = await openSimulation(id);
  assert.deepEqual(reopened.getResultSceneSnapshot().instances, chart.instances);
});

test('automatic ending includes lost field units but keeps hangar occupants off the map', async () => {
  const scene = source();
  scene.instances[1].x = 50;
  scene.campaignGoals = [{action: 'identify', side: 'enemy', loss: true, ids: ['b']}];
  const plane = {...ship('lost', 'enemy', 190), branch: 'air', currentHp: 0, altitude: 20, snapshot: aircraft('lost')};
  ensureAircraftRuntime(plane);
  plane.aircraftState.status = 'destroyed';
  scene.instances.push(plane, host('CV', 'neutral', -245, {templates: [aircraft('deck')], counts: [2]}));
  const {store} = await setup(scene);
  const chart = store.getResultSceneSnapshot();
  assert.deepEqual(chart.instances.map(u => u.name), ['a', 'b', 'lost', 'CV']);
  assert.equal(counterState(chart.instances[2]), 'lost');
  assert.equal(store.getResultLosses('enemy').air.lost, 1);
  assert.equal(store.getSceneSnapshot().instances.some(u => u.name === 'lost'), false);
});

test('imported results preserve the old clock, depth, altitude and silhouettes without rewriting intel', async () => {
  const scene = source();
  scene.environment.time = '04:40';
  const sub = scene.instances[1];
  Object.assign(sub, {underwater: true, depth: 13});
  Object.assign(sub.snapshot.naval, {kind: 'submarine', submergedSpeedKnots: 10, iconType: 'recon'});
  const airship = ship('airship', 'enemy', 205);
  airship.altitude = 46;
  Object.assign(airship.snapshot.naval, {kind: 'air', iconType: 'carrier'});
  scene.instances.push(airship);
  const {store} = await setup(scene);
  await store.endSimulation(store.getSimulationStatus().revision);
  const archive = JSON.parse(await store.exportSaveJSON());
  delete archive.simulation.environment.day;
  delete archive.simulation.controls.observationSide;
  delete archive.simulation.reconMemory;
  delete archive.simulation.instances[1].snapshot.naval.kind;
  const imported = await openSimulation(await importSimulationSave(JSON.stringify(archive)));
  const chart = imported.getResultSceneSnapshot();
  assert.deepEqual([chart.environment.day, chart.environment.time], [1, '04:40']);
  assert.equal(chart.controls.observationSide, 'ally');
  assert.deepEqual(chart.instances.map(u => navalHeight(u, {surface: 0})), [0, -13, 46]);
  assert.deepEqual(chart.instances.map(spatialSymbol), scene.instances.map(spatialSymbol));
});
