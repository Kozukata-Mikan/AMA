import { getFlagshipDisplayName } from './flagship-display.js?v=343';

export const NO_FLEET = '__none__';
export function fleetSelectionModel(scene, units) {
  const allowed = new Set(units.map(unit => unit.instanceId));
  const entries = scene.groups.map(group => ({group, units:[], whole:true}));
  const groups = new Map(entries.map(entry => [entry.group.id,entry]));
  // Walk up from each member instead of scanning the whole scene once per
  // formation. Preserve the observed scene's order, even across nested fleets.
  const visited = new Map();
  for (const unit of scene.instances) {
    for (let entry = groups.get(unit.groupId); entry; entry = groups.get(entry.group.parentId)) {
      if (visited.get(entry) === unit) break;
      visited.set(entry, unit);
      if (entry.group.aviationCluster &&
          (unit.aircraftState?.mission !== 'airborne' || unit.aircraftState.status === 'destroyed')) continue;
      if (allowed.has(unit.instanceId)) entry.units.push(unit);
      else entry.whole = false;
    }
  }
  return {groups:entries.filter(item => item.units.length), loose:units.filter(unit => !groups.has(unit.groupId))};
}

// Most phase changes alter neither membership nor display names. Compare
// values, not references, so newly obscured or renamed contacts never linger.
function setChoices(control, previous, choices) {
  if (choices.length === previous.length && choices.every(([value,name],i) =>
      previous[i][0] === value && previous[i][1] === name)) return previous;
  const fragment = document.createDocumentFragment();
  for (const [value,name] of choices) fragment.append(new Option(name,value));
  control.replaceChildren(fragment);
  return choices;
}

/** A fleet filter plus an existing single-unit control. No hidden battlefield reads. */
export function createFleetUnitSelector(actor, {label, placeholder = 'ユニットを選択してください', encodeUnit = id => id,
  encodeGroup = id => JSON.stringify({kind:'group',id}), wholeGroups = false} = {}) {
  const fleet = document.createElement('select');
  const field = document.createElement('label');
  const title = document.createElement('span'); title.textContent = label;
  field.append(title, fleet);
  let model = {groups:[],loose:[]};
  let groupChoices = [], unitChoices = [];
  const groupIds = new Map(), unitIds = new Map(), options = new Map();
  function refill(previous) {
    const group = model.groups.find(item => item.group.id === fleet.value);
    const whole = group && wholeGroups && group.whole;
    const choices = [[whole ? encodeGroup(group.group.id) : '',
      whole ? '編隊全体を操作（個別選択可）' : placeholder]];
    for (const unit of group?.units ?? model.loose)
      choices.push([encodeUnit(unit.instanceId),getFlagshipDisplayName(unit)]);
    unitChoices = setChoices(actor,unitChoices,choices);
    options.clear();
    unitChoices.forEach(([value],i) => options.set(value,i));
    actor.selectedIndex = options.get(previous) ?? 0;
  }
  function announce() {
    const group = groupIds.get(actor.value), unit = unitIds.get(actor.value);
    const ref = group ? {kind:'group',id:group.id} : unit ? {kind:'unit',id:unit.instanceId} :
      fleet.value !== NO_FLEET ? {kind:'group',id:fleet.value} : null;
    if (ref) document.dispatchEvent(new CustomEvent('tactical-unit-selection',{detail:ref}));
  }
  actor.addEventListener('change',announce);
  fleet.addEventListener('change', () => {
    refill(''); actor.dispatchEvent(new Event('change', {bubbles:true}));
  });
  return {field, fleet,
    sync(scene, units) {
      const previous = actor.value, previousFleet = fleet.value || NO_FLEET;
      model = fleetSelectionModel(scene, units);
      groupIds.clear(); unitIds.clear();
      const choices = [[NO_FLEET,'編隊なし']];
      for (const {group,units:members} of model.groups) {
        choices.push([group.id,`${group.name}（${members.length}）`]);
        if (wholeGroups) groupIds.set(encodeGroup(group.id),group);
        for (const unit of members) unitIds.set(encodeUnit(unit.instanceId),unit);
      }
      for (const unit of model.loose) unitIds.set(encodeUnit(unit.instanceId),unit);
      groupChoices = setChoices(fleet,groupChoices,choices);
      fleet.value = model.groups.some(item => item.group.id === previousFleet) ? previousFleet : NO_FLEET;
      refill(previous);
    },
    select(value) {
      // A map click within the current list should only move the selection.
      // Rebuilding thousands of native <option>s per click stalls the map.
      if (value && options.has(value)) {
        actor.selectedIndex = options.get(value);
        return true;
      }
      const group = groupIds.get(value), unit = unitIds.get(value);
      if (!group && !unit) return false;
      if (group) fleet.value = group.id;
      else fleet.value = model.groups.some(item => item.group.id === unit.groupId) ? unit.groupId : NO_FLEET;
      refill(value);
      return actor.value === value;
    },
    setDisabled(value) {fleet.disabled = value; actor.disabled = value;},
  };
}
