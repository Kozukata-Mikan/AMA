// 仅用于界面读取的快照。可变事务仍建立独立副本并经过完整校验。
export function freezeSnapshot(value) {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) {
    for (const child of Object.values(value)) freezeSnapshot(child);
    Object.freeze(value);
  }
  return value;
}

// Only snapshots created by the engine are shareable. Object.isFrozen on
// caller data alone cannot guarantee that its children are immutable.
const phases = new WeakSet();
export function sealPhase(snapshot) {
  freezeSnapshot(snapshot);
  phases.add(snapshot);
}
export function isSealedPhase(snapshot) { return phases.has(snapshot); }

// Aircraft catalog data does not contain per-sortie state. Mark only private,
// deeply frozen data. Editor and externally supplied objects still get copied.
const templates = new WeakSet();
export function ownAircraftTemplates(units) {
  if (!Array.isArray(units) || units.length < 128) return;
  const unique = new Map();
  for (const unit of units) {
    if (unit.branch !== 'air' || !unit.snapshot || templates.has(unit.snapshot)) continue;
    const key = JSON.stringify(unit.snapshot);
    if (!unique.has(key)) {
      unique.set(key,freezeSnapshot(unit.snapshot));
      templates.add(unit.snapshot);
    }
    unit.snapshot = unique.get(key);
  }
}
export const ownedTemplate = value => templates.has(value);

export function copyWithTemplates(scene) {
  const units = scene.instances;
  if (!Array.isArray(units) || units.length < 128)
    return JSON.parse(JSON.stringify(scene));
  const reduced = units.map(u => ownedTemplate(u?.snapshot) ? {...u,snapshot:null} : u);
  const copy = JSON.parse(JSON.stringify({...scene,instances:reduced}));
  for (let i=0;i<units.length;i++) {
    if (reduced[i] !== units[i]) copy.instances[i].snapshot = units[i].snapshot;
  }
  return copy;
}
