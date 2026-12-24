import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {resetDatabase} from './save-test-environment.mjs';
import {readSave} from '../js/save-database.js';
import {
  importSimulationSave, latestResumableSimulationId, listSimulationSaves,
  openBenchmarkSimulation, openSimulation
} from '../tactical-map/simulation-store.js';

const url = new URL('../data/strait-exercise.json', import.meta.url);
const exercise = await readFile(url, 'utf8');

function serve(t, body = exercise, status = 200) {
  return t.mock.method(globalThis, 'fetch', async request => {
    assert.equal(String(request), url.href);
    return new Response(body, {status});
  });
}

test('a benchmark uses a fresh read-only scene even when browser storage is unavailable', async t => {
  const requests = serve(t);
  const attempts = [];
  for (const key of ['indexedDB', 'localStorage', 'sessionStorage']) {
    const descriptor = Object.getOwnPropertyDescriptor(globalThis, key);
    t.after(() => {
      if (descriptor) Object.defineProperty(globalThis, key, descriptor);
      else delete globalThis[key];
    });
    Object.defineProperty(globalThis, key, {
      configurable: true,
      get() { attempts.push(key); throw new Error('Storage unavailable'); }
    });
  }
  const store = await openBenchmarkSimulation();
  const scene = store.getSceneSnapshot();
  assert.ok(Object.isFrozen(scene));
  assert.equal(scene.name, JSON.parse(exercise).summary.name);
  assert.ok(scene.instances.length > 0);
  await assert.rejects(store.setEnemyAutonomy(!store.getControlSettings().enemyAutonomy), /フレームレートテスト/);
  await assert.rejects(store.exportSaveJSON(), /フレームレートテスト/);
  assert.equal(store.getSceneSnapshot(), scene);
  const next = await openBenchmarkSimulation();
  assert.notEqual(next.getSceneSnapshot(), scene);
  assert.deepEqual(next.getSceneSnapshot(), scene);
  assert.equal(requests.mock.callCount(), 2);
  assert.deepEqual(attempts, []);
});

test('the same exercise renders as a regular import without changing slots or resume order', async t => {
  await resetDatabase();
  serve(t);
  const id = await importSimulationSave(exercise);
  const saved = await openSimulation(id);
  const slots = await listSimulationSaves();
  const raw = await readSave('junqi-simulation-v1:' + id);
  const store = await openBenchmarkSimulation();
  const regular = saved.getSceneSnapshot();
  // A normal import assigns a fresh slot and import timestamp.
  assert.deepEqual({...store.getSceneSnapshot(), id, updatedAt: regular.updatedAt}, regular);
  assert.deepEqual(await listSimulationSaves(), slots);
  assert.equal(await latestResumableSimulationId(), id);
  assert.equal(await readSave('junqi-simulation-v1:' + id), raw);
});

test('a missing or invalid benchmark never falls back to an existing save', async t => {
  await resetDatabase();
  await importSimulationSave(exercise);
  const slots = await listSimulationSaves();
  serve(t, exercise, 404);
  await assert.rejects(openBenchmarkSimulation(), /海峡演習/);
  t.mock.restoreAll();
  serve(t, '{"restorable":false}');
  await assert.rejects(openBenchmarkSimulation(), /観察JSON/);
  assert.deepEqual(await listSimulationSaves(), slots);
});
