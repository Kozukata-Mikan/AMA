// Large scenarios repeat the same catalog definitions in the deployment,
// runtime, and phase start. Only equal JSON values share a dictionary entry.
import {freezeSnapshot,ownAircraftTemplates,ownedTemplate} from './read-only-snapshot.js';

// Cache only engine-owned immutable data. Keys disappear with the campaign.
const catalogText=new WeakMap();
const marker = 'fleetEncoding';
const maxExpanded = 256 * 1024 * 1024;
const invalid = () => { throw Error('艦隊データの圧縮形式が不正です。'); };

export function encodeFleet(scene) {
  if (Object.hasOwn(scene, marker)) invalid();
  if (!Array.isArray(scene.instances) || scene.instances.length < 128) return scene;
  const table = [], index = new Map(), seen = new WeakMap();
  let expanded = 0;
  function intern(value) {
    if (!value || typeof value !== 'object') invalid();
    if (!seen.has(value)) {
      let text=catalogText.get(value);
      if(text===undefined){
        text=JSON.stringify(value);
        if(ownedTemplate(value))catalogText.set(value,text);
      }
      if (!index.has(text)) {
        index.set(text, table.length);
        table.push(text);
      }
      seen.set(value, index.get(text));
    }
    const i = seen.get(value);
    expanded += table[i].length;
    return i;
  }
  const pack = units => units.map(unit => {
    const next = {...unit, snapshot:intern(unit.snapshot)};
    if (unit.equipmentState !== undefined) next.equipmentState = intern(unit.equipmentState);
    return next;
  });
  const result = {...scene, instances:pack(scene.instances)};
  if (scene.initialScene?.instances) {
    result.initialScene = {...scene.initialScene, instances:pack(scene.initialScene.instances)};
  }
  const phase = scene.attackBatchRuntime?.snapshot;
  if (phase) {
    result.attackBatchRuntime = {...scene.attackBatchRuntime,
      snapshot:{...phase, instances:pack(phase.instances)}};
  }
  if (expanded > maxExpanded) return scene;
  result[marker] = {version:1, table};
  return result;
}

export function decodeFleet(scene) {
  if (!Object.hasOwn(scene, marker)) return scene;
  const encoding = scene[marker];
  if (encoding?.version !== 1 || !Array.isArray(encoding.table)) invalid();
  const templates = new Map();
  let remaining = maxExpanded;
  function read(i, shared) {
    if (!Number.isSafeInteger(i) || i < 0 || i >= encoding.table.length) invalid();
    const text = encoding.table[i];
    if (typeof text !== 'string' || (remaining -= text.length) < 0) invalid();
    if (shared && templates.has(i)) return templates.get(i);
    const value = JSON.parse(text);
    if (!value || typeof value !== 'object' || Array.isArray(value)) invalid();
    if (shared) templates.set(i,freezeSnapshot(value));
    return value;
  }
  function unpack(units) {
    if (!Array.isArray(units) || units.length > 10000) invalid();
    return units.map(unit => {
      const result = {...unit, snapshot:read(unit.snapshot,unit.branch === "air")};
      // Live equipment and phase equipment must never alias.
      if (Object.hasOwn(unit,'equipmentState')) result.equipmentState = read(unit.equipmentState,false);
      return result;
    });
  }
  const result = {...scene, instances:unpack(scene.instances)};
  ownAircraftTemplates(result.instances);
  delete result[marker];
  if (scene.initialScene?.instances) {
    result.initialScene = {...scene.initialScene,instances:unpack(scene.initialScene.instances)};
  }
  const phase = scene.attackBatchRuntime?.snapshot;
  if (phase) result.attackBatchRuntime = {...scene.attackBatchRuntime,
    snapshot:{...phase,instances:unpack(phase.instances)}};
  return result;
}
