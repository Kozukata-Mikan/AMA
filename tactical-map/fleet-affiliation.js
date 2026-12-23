export const FLEET_SIDE_LABELS = {ally:'味方',enemy:'敵',neutral:'中立',mixed:'混合陣営',empty:'所属艦なし'};
// A unit contributes its side to every ancestor, even if the caller only
// displays a subset of the groups. Each group changes at most twice, from
// empty to one side and then to mixed, regardless of the depth of the tree.
export function fleetSideSections(scene, groups = scene.groups) {
  const parents = new Map(scene.groups.map(group => [group.id, group.parentId]));
  const sides = new Map();
  for (const unit of scene.instances) {
    for (let id = unit.groupId; id != null; id = parents.get(id)) {
      if (!sides.has(id)) {
        sides.set(id, unit.side);
      } else {
        const current = sides.get(id);
        if (current === unit.side || current === "mixed") break;
        sides.set(id, "mixed");
      }
    }
  }
  const sections = new Map(Object.entries(FLEET_SIDE_LABELS)
    .map(([side, label]) => [side, { side, label, groups: [] }]));
  for (const group of groups) {
    const side = sides.has(group.id) ? sides.get(group.id) : "empty";
    sections.get(side)?.groups.push(group);
  }
  return [...sections.values()].filter(section => section.groups.length);
}

export function appendFleetOptions(control, scene, groups, leading = []) {
  control.replaceChildren(...leading.map(([value,label])=>new Option(label,value)));
  const sections = fleetSideSections(scene, groups);
  for (const section of sections) {
    const bucket=document.createElement('optgroup');bucket.label=section.label;
    for (const group of section.groups) bucket.append(new Option(group.name,group.id));
    control.append(bucket);
  }
  return sections;
}
