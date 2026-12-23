import {sides} from './campaign-goals.js';

// Grade the final state once per instance. A ship (or aircraft) with zero
// durability can still be rescued, and a destroyed building can retain HP.
function casualty(unit, branch) {
  switch (branch) {
    case 'navy':
    case 'special': {
      const status = unit.shipState?.status;
      if (status === 'sunk') return 'lost';
      if (status === 'heavy' || status === 'sinking') return 'heavy';
      break;
    }
    case 'air':
      if (unit.aircraftState?.status === 'destroyed') return 'lost';
      if (unit.aircraftState?.status === 'heavy' || unit.currentHp < unit.snapshot.maxHp) return 'heavy';
      break;
    case 'army':
      if (unit.armyState?.status === 'destroyed' || unit.currentHp === 0) return 'lost';
      if (unit.currentHp * 2 < unit.snapshot.maxHp) return 'heavy';
      break;
    case 'building':
      if (['destroyed', 'rebuilding'].includes(unit.buildingState?.status)) return 'lost';
      break;
  }
}

export function resultLosses(scene, side) {
  if (!scene.simulationEndRuntime?.endedAt) {
    throw new Error('全陣営の損失は、推演終了後に確認できます。');
  }
  if (!Object.hasOwn(sides, side)) throw new Error('陣営が不正です。');
  const counts = Object.fromEntries(
    ['navy', 'air', 'army', 'special', 'building'].map(key => [key, {lost: 0, heavy: 0}])
  );
  // Stored aircraft, embarked troops and destroyed units are all in the
  // runtime roster, even when their map symbols are no longer displayed.
  const seen = new Set();
  for (const unit of scene.instances) {
    if (unit.side !== side || unit.projectileState || seen.has(unit.instanceId)) continue;
    seen.add(unit.instanceId);
    // initializeSpecialShip uses the navy runtime for special units.
    const branch = unit.snapshot?.special ? 'special' : unit.branch;
    const category = casualty(unit, branch);
    if (category) counts[branch][category]++;
  }
  return counts;
}
