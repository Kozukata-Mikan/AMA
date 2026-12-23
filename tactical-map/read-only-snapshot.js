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
  // Copy history and extension data with the legacy JSON semantics. Keep
  // engine-owned catalog data out of the traversal entirely.
  const copy=JSON.parse(JSON.stringify({...scene,instances:null}));
  copy.instances=units.map(copyRuntimeUnit);
  return copy;
}

// Snapshot units are JSON records. Primitive fields and equipment groups
// dominate their size. Duplicate every mutable child, including extension
// arrays, without converting the whole unit to a string and back.
function copyRuntimeUnit(unit){
  if(!unit||!ownedTemplate(unit.snapshot))return JSON.parse(JSON.stringify(unit??null));
  return copyRuntimeValue(unit,true);
}
function copyRuntimeValue(value,unit=false){
  if(typeof value==='number')return Number.isFinite(value)?value||0:null;
  if(typeof value==='string'||typeof value==='boolean'||value===null)return value;
  if(typeof value!=='object'){
    if(typeof value==='bigint')throw new TypeError("BigInt is not a JSON value");
    return null;
  }
  if(Array.isArray(value)){
    const out=new Array(value.length);
    for(let i=0;i<value.length;i++)out[i]=copyRuntimeValue(value[i]);
    return out;
  }
  if(Object.getPrototypeOf(value)!==Object.prototype || typeof value.toJSON==='function')
    return JSON.parse(JSON.stringify(value));
  const out={...value};
  for(const key of Object.keys(out)){
    if(unit&&key==='snapshot')continue;
    const v=out[key];
    if(v===undefined||typeof v==='function'||typeof v==='symbol')delete out[key];
    else if(v!==null&&typeof v==='object')out[key]=copyRuntimeValue(v);
    else if(typeof v==='number')out[key]=Number.isFinite(v)?v||0:null;
    else if(typeof v==='bigint')throw new TypeError("BigInt is not a JSON value");
  }
  return out;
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
export function fixedCatalog(unit,snapshot=unit.snapshot){
  if(!snapshot||snapshot.special||unit.projectileState)return false;
  if(unit.branch==='army')return !!snapshot.army;
  const n=snapshot.naval;
  return unit.branch==='navy'&&!!n?.kind&&!Object.hasOwn(n,'surfaceSpeedKnots')
    &&(n.kind!=='air'||n.ceiling!=null);
}
export function ownShipTemplates(units){
  if (!Array.isArray(units)||units.length<128) return;
  for(const u of units){
    if(!fixedCatalog(u)||templates.has(u.snapshot))continue;
    templates.add(freezeSnapshot(u.snapshot));
  }
}

export function equipmentWorkingCopy(unit){
  const state=unit.equipmentState;
  if(!Array.isArray(state?.groups))return JSON.parse(JSON.stringify(unit));
  return {...unit,equipmentState:{...state,groups:state.groups.map(copyGroup),
    ...(state.itemDamage?{itemDamage:JSON.parse(JSON.stringify(state.itemDamage))}:{})}};
}
