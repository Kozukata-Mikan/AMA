import {runBackgroundTask} from './background-client.js?v=visual-support-bridge-1';
import {beginTerrainEdit, applyTerrainChanges} from './terrain-edit-history.js';

// Keep large brushes responsive to cancellation. A batch may always contain one
// full dab, even when that alone exceeds the estimated vertex visit budget.
function batchSize(source, brush) {
  const diameter = 2 * brush.radius;
  const cols = Math.ceil(diameter * (source.cols - 1) / source.width) + 1;
  const rows = Math.ceil(diameter * (source.rows - 1) / source.height) + 1;
  const budget = brush.mode === 'smooth' ? 8192 : 16384;
  return Math.max(1, Math.min(32, Math.floor(budget / (cols * rows))));
}

export function createTerrainStrokeSession(source, brush) {
  const sessionId = crypto.randomUUID();
  const edit = beginTerrainEdit(source);
  const limit = batchSize(source, brush);
  let tail, finishing, cleanup;
  let started = false, ended = false, cancelled = false;
  let pending = runBackgroundTask('terrain-start', {sessionId, source, brush})
    .then(() => { started = true; });
  // The worker can reject before the first pointer event has attached a waiter.
  pending.catch(() => {});

  function discard() {
    if (started && !ended) cleanup ??= runBackgroundTask('terrain-cancel', {sessionId});
    return cleanup;
  }

  async function send(points) {
    // Detach before posting. Moves arriving during this request fill a new batch.
    if (tail === points) tail = null;
    if (cancelled) return;
    try {
      const result = await runBackgroundTask('terrain-dabs', {sessionId, points});
      if (!cancelled) applyTerrainChanges(edit.working, result.changes);
    } catch (error) {
      await discard()?.catch(() => {});
      throw error;
    }
  }

  function enqueue(points) {
    if (cancelled || finishing) return Promise.reject(new Error('描画は終了しています。'));
    for (const point of points) {
      if (!tail || tail.length >= limit) {
        // Preserve order and every dab, including repeated passes over a vertex.
        // Only the tail not yet sent can grow. Its callers share its completion.
        const batch = tail = [];
        pending = pending.then(() => send(batch));
        pending.catch(() => {});
      }
      tail.push(point);
    }
    return pending;
  }

  async function finish() {
    await pending;
    if (cancelled) throw new Error('描画は取り消されています。');
    try {
      await runBackgroundTask('terrain-end', {sessionId});
      ended = true;
    } catch (error) {
      await discard()?.catch(() => {});
      throw error;
    }
    if (cancelled) throw new Error('描画は取り消されています。');
    return {terrain: edit.working, frame: edit.frame()};
  }

  return {
    working: edit.working,
    enqueue,
    finish() { return finishing ??= finish(); },
    async cancel() {
      cancelled = true;
      try { await (finishing ?? pending); } catch {}
      await discard();
    }
  };
}
