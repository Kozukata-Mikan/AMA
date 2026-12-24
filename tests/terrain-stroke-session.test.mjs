import test from 'node:test';
import assert from 'node:assert/strict';
import {flatTerrain} from './fixtures.mjs';
import {createTerrainStrokeSession} from '../tactical-map/terrain-stroke-session.js';
import {shutdownBackground} from '../tactical-map/background-client.js?v=visual-support-bridge-1';
import {executeBackgroundTask} from '../tactical-map/background-tasks.js?v=5920';
import {beginTerrainEdit, applyTerrainFrame} from '../tactical-map/terrain-edit-history.js';
import {applyBrush, resizeTerrain} from '../tactical-map/terrain-data.js';

const brush = {mode:'raise', radius:30, strength:3, target:0};
const line = Array.from({length:105}, (_,i) => ({x:i - 54, y:i % 5}));

// The real task implementations with asynchronous, observable message transport.
// onSend can simulate more pointer events during an outstanding worker request.
function transport(t, onSend = () => {}) {
  const log = [];
  const original = globalThis.Worker;
  globalThis.Worker = class {
    postMessage(message) {
      const {id, task, payload} = structuredClone(message);
      log.push({task, points:payload.points});
      const error = onSend(task, log);
      setImmediate(() => {
        const result = error ? null : executeBackgroundTask(task, payload);
        this.onmessage({data:{id, result, error}});
      });
    }
    terminate() {}
  };
  t.after(() => {
    shutdownBackground();
    if (original) globalThis.Worker = original;
    else delete globalThis.Worker;
  });
  return log;
}

test('moves received in flight share bounded requests without skipping repeated dabs or the final point', async t => {
  const source = flatTerrain();
  const expected = beginTerrainEdit(source);
  const repeated = [line[0], ...line];
  for (const p of repeated) applyBrush(expected.working, p, brush);
  let extra;
  const log = transport(t, task => {
    if (task === 'terrain-dabs' && !extra) {
      extra = Promise.all(line.map(p => session.enqueue([p])));
    }
  });
  const session = createTerrainStrokeSession(source, brush);
  await session.enqueue([line[0]]);
  const result = await session.finish();
  await extra;
  const batches = log.filter(x => x.task === 'terrain-dabs');
  assert.deepEqual(batches.flatMap(x => x.points), repeated);
  assert(batches.length > 2 && batches.length < 10);
  assert(batches.every(x => x.points.length <= 32));
  assert.equal(log.at(-1).task, 'terrain-end');
  assert.equal(await session.finish(), result);
  await assert.rejects(session.enqueue([line[0]]));
  await session.cancel();
  assert.equal(log.at(-1).task, 'terrain-end');
  assert.deepEqual(result.terrain, expected.working);
  assert.deepEqual(result.frame, expected.frame());
  const undone = applyTerrainFrame(result.terrain, result.frame, false);
  assert.deepEqual(undone, source);
  assert.deepEqual(applyTerrainFrame(undone, result.frame, true), result.terrain);
});

test('dense grids and broad brushes limit a request to a single dab', async t => {
  const log = transport(t);
  const source = resizeTerrain(flatTerrain(), {width:120,height:120,cols:121,rows:121,contourInterval:6});
  const session = createTerrainStrokeSession(source, {...brush, radius:100});
  const first = session.enqueue(line.slice(0,3));
  const done = session.finish();
  await first;
  await done;
  assert.deepEqual(log.filter(x => x.points).map(x => x.points.length), [1,1,1]);
});

test('cancel while flushing ignores the incoming patch, drops pending batches and frees one worker session', async t => {
  let cancelled;
  const log = transport(t, task => {
    if (task === 'terrain-dabs') cancelled = Promise.all([session.cancel(), session.cancel()]);
  });
  const session = createTerrainStrokeSession(flatTerrain(), brush);
  const pending = session.enqueue(line);
  await assert.rejects(session.finish(), /取り消され/);
  await pending;
  await cancelled;
  assert.deepEqual(log.map(x=>x.task), ['terrain-start','terrain-dabs','terrain-cancel']);
  assert.deepEqual(session.working.chunks, {});
});

for (const phase of ['terrain-start','terrain-dabs','terrain-end']) {
  test('worker failure during '+phase+' aborts the stroke without stale work or duplicate cleanup', async t => {
    const log = transport(t, task => task === phase ? {message:'request failed'} : null);
    const session = createTerrainStrokeSession(flatTerrain(), brush);
    const pending = session.enqueue(line);
    await assert.rejects(session.finish(), /request failed/);
    if (phase === 'terrain-end') await pending;
    else await assert.rejects(pending, /request failed/);
    const cancels = log.filter(x => x.task === 'terrain-cancel').length;
    assert.equal(cancels, phase === 'terrain-start' ? 0 : 1);
    const count = log.length;
    await session.cancel();
    assert.equal(log.length, count);
    if (phase === 'terrain-dabs') assert.equal(log.filter(x => x.points).length, 1);
  });
}
