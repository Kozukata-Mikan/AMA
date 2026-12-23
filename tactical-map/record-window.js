// Movement reports and settled attacks are append-only. Freeze only validated,
// private simulation records; input from the editor and exports stays independent.
import {freezeSnapshot} from './read-only-snapshot.js?v=5919';

const logs = [
  // The turn-end report needs movement witnesses from the current turn.
  {runtime:'movementRuntime', key:'records', retain:0, append:'movement'},
  // AI provocation and threat assessment also need the preceding turn.
  {runtime:'settlementRuntime', key:'attackRecords', retain:1, append:'attack'}
];
const sealed = new WeakSet();

export function sealRecords(scene) {
  for (const {runtime,key} of logs) {
    const records = scene[runtime]?.[key];
    if (!Array.isArray(records) || sealed.has(records)) continue;
    freezeSnapshot(records);
    sealed.add(records);
  }
}

// Local transactions can share the sealed array. A worker receives a private
// copy of only the needed suffix, then returns that suffix plus any new record.
// Never sort imported records or assume one record per phase in older saves.
export function recordWindow(scene, worker) {
  const offsets = [];
  const current = {...scene};
  for (const log of logs) {
    const {runtime,key,retain} = log;
    const records = scene[runtime]?.[key];
    if (!sealed.has(records)) continue;
    let start = records.length;
    if (worker) {
      start = 0;
      const firstTurn = scene.turn.number - retain;
      while (start < records.length && records[start].turnNumber < firstTurn) start++;
    }
    current[runtime] = {...scene[runtime], [key]:records.slice(start)};
    offsets.push({log,records,start});
  }
  return {
    current,
    restore(fields, operation) {
      for (const {log:{runtime,key,append},records,start} of offsets) {
        const tail = fields[runtime]?.[key];
        const existing = records.length - start;
        if (!Array.isArray(tail) || tail.length !== existing + (operation === append ? 1 : 0)) {
          throw Error('推演履歴の件数が一致しません。');
        }
        // Records already present are immutable and the worker cannot amend them.
        for (let i=0;i<existing;i++) {
          const before=records[start+i], received=tail[i];
          if (before.turnNumber !== received?.turnNumber || before.phaseId !== received?.phaseId)
            throw Error('推演履歴の順序が不正です。');
        }
        fields[runtime][key] = existing === tail.length ? records : records.concat(tail[existing]);
      }
      return fields;
    }
  };
}

// A long campaign may have several MiB of movement paths. Each phase still
// writes the same complete JSON document. Reuse the unchanged section text
// only for immutable arrays, never for mutable runtime or imported objects.
const encoded = new WeakMap();

function objectText(object, sections) {
  const parts = [];
  for (const key of Object.keys(object)) {
    const text = sections.get(key) ?? JSON.stringify(object[key]);
    if (text !== undefined) parts.push(JSON.stringify(key) + ':' + text);
  }
  return '{' + parts.join(',') + '}';
}

export function stringifySimulation(scene) {
  const sections = new Map();
  for (const {runtime,key} of logs) {
    const records = scene[runtime]?.[key];
    if (!sealed.has(records) || records.length < 3) continue;
    if (!encoded.has(records)) encoded.set(records, JSON.stringify(records));
    sections.set(runtime, objectText(scene[runtime], new Map([[key, encoded.get(records)]])));
  }
  return sections.size ? objectText(scene, sections) : JSON.stringify(scene);
}
