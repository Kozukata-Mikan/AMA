import {sampleTerrain} from './terrain-data.js';
import {buildingPlacement} from './building-runtime.js?v=facility-rules-1';

// Match launchAircraft's takeoff height. A high field is still a valid building.
// Only warn about aircraft actually assigned to it, not unused catalog entries.
function exceedsCeiling(snapshot, surface) {
  const rows = snapshot?.aviationComplement;
  if (!Array.isArray(rows) || !rows.length || !Array.isArray(snapshot.aircraftSnapshots)) return false;
  const assigned = new Set(rows.filter(row => row?.count > 0).map(row => row.unitId));
  return snapshot.aircraftSnapshots.some(template => assigned.has(template?.id) &&
    Number.isFinite(template?.aircraft?.ceiling) && surface + 1 > template.aircraft.ceiling);
}

function names(label, list) {
  if (!list.length) return '';
  const more = list.length > 3 ? ` ほか${list.length - 3}件` : '';
  return `${label} ${list.length}件（${list.slice(0, 3).join('、')}${more}）`;
}

// Editor only. Buildings follow the exact surface at the center of the 50-cell
// ring. Never move a facility on a resize or persist a derived altitude.
export function terrainFacilities(scene) {
  const counts = {land: 0, river: 0, sea: 0, shallow: 0};
  const outside = [], unplaced = [], high = [];
  let total = 0;
  for (const unit of scene.instances) {
    if (unit.branch !== 'building') continue;
    total++;
    if (unit.x == null || unit.y == null) {
      unplaced.push(unit.name);
      continue;
    }
    const sample = sampleTerrain(scene.terrain, unit.x, unit.y);
    if (!buildingPlacement(sample).valid) {
      outside.push(unit.name);
      continue;
    }
    counts[sample.kind]++;
    if (exceedsCeiling(unit.snapshot, sample.surface)) high.push(unit.name);
  }
  if (!total) return '';
  const terrain = Object.entries({land:'陸地', river:'河川', sea:'海域', shallow:'浅海'})
    .filter(([key]) => counts[key])
    .map(([key, label]) => `${label} ${counts[key]}`);
  return [
    `施設 ${total}件` + (terrain.length ? ' ・ ' + terrain.join(' ・ ') : ''),
    names('地図の範囲外', outside),
    names('未配置', unplaced),
    names('発進高度が搭載機の上昇限度を超える施設', high)
  ].filter(Boolean).join('\n');
}
