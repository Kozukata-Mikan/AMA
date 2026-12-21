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
  // Keep per-unit mutable groups out of the large JSON round trip.
  const reduced = units.map(u => {
    if (!u) return u;
    const row = {...u};
    if (ownedTemplate(u.snapshot)) row.snapshot=null;
    if (Array.isArray(u.equipmentState?.groups))
      row.equipmentState={...u.equipmentState,groups:null};
    return row;
  });
  const copy = JSON.parse(JSON.stringify({...scene,instances:reduced}));
  for (let i=0;i<units.length;i++) {
    const unit=units[i];
    if (!unit) continue;
    if (ownedTemplate(unit.snapshot)) copy.instances[i].snapshot=unit.snapshot;
    if (Array.isArray(unit.equipmentState?.groups))
      copy.instances[i].equipmentState.groups=unit.equipmentState.groups.map(copyGroup);
  }
  return copy;
}

function copyGroup(group) {
  if (group && typeof group==='object' && !Array.isArray(group)) {
    for (const key in group) {
      const v=group[key];
      if (v!==null && typeof v!=='string' && typeof v!=='boolean' && !Number.isFinite(v))
        return JSON.parse(JSON.stringify(group));
    }
    return {...group};
  }
  return group??null;
}

// After migration, catalog data is immutable across commits. Do not freeze
// editor input, in-flight projectiles or legacy templates needing migration.
export function ownShipTemplates(units){
  if (!Array.isArray(units)||units.length<128) return;
  for(const u of units){
    const n=u.snapshot?.naval;
    if(u.branch!=='navy'||!n?.kind||u.snapshot.special||u.projectileState||
       Object.hasOwn(n,'surfaceSpeedKnots')||templates.has(u.snapshot))continue;
    templates.add(freezeSnapshot(u.snapshot));
  }
}

export function equipmentWorkingCopy(unit){
  const state=unit.equipmentState;
  if(!Array.isArray(state?.groups))return JSON.parse(JSON.stringify(unit));
  return {...unit,equipmentState:{...state,groups:state.groups.map(copyGroup),
    ...(state.itemDamage?{itemDamage:JSON.parse(JSON.stringify(state.itemDamage))}:{})}};
}
