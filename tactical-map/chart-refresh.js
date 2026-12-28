// Keep one generation only. Derive every key from the observed scene. Never
// share a marker across observers, intelligence levels or transient effects.
export function counterAppearance(u,height,name,flags,timer,transient,exaggeration){
  if(transient||!u.observationOwn||u.observationLevel!=='identified'||
     u.clusterMembers||u.snapshot?.special||u.projectileState||
     !['navy','army','air'].includes(u.branch))return null;
  return [
    u.instanceId,u.side,u.branch,name,u.x,u.y,height,exaggeration,
    u.labelHeight,u.sizeLevel,u.filled,u.underwater,u.heading,
    u.snapshot?.naval?.iconType??u.naval?.iconType,
    u.snapshot?.army?.type??u.army?.type,u.snapshot?.aircraft?.type,
    u.shipState?.status,!!u.observedEffects?.fire,!!u.shipState?.effects?.flooding,
    !!(u.aircraftState?.acePilot&&u.aircraftState.status!=='destroyed'||u.acePilotMarker),
    timer?.text,timer?.color,flags
  ];
}

export function sameFields(left,right){
  return !!left&&!!right&&left.length===right.length&&left.every((v,i)=>v===right[i]);
}

// Overlays are drawn first. Reconcile only the following marker siblings,
// keeping unchanged nodes attached (including their SVG animation clocks).
export function commitCounters(layer,previous,next){
  for(const [id,marker] of previous){
    if(next.get(id)!==marker)marker.remove();
  }
  // Fresh scenes and observer changes can attach the whole batch at once.
  const pending=next.values().next().value?.parentNode;
  if(pending?.nodeType===11&&pending.childNodes.length===next.size){
    layer.append(pending);
    return;
  }
  let after=null;
  const ordered=Array.from(next.values());
  for(let i=ordered.length-1;i>=0;i--){
    const marker=ordered[i];
    if(marker.parentNode!==layer||marker.nextSibling!==after)layer.insertBefore(marker,after);
    after=marker;
  }
}

// Retain the complete observed projection, not the scene itself. Never
// memoize on the number of rows alone; a changed contact may replace one.
export function unchangedRows(before,after){
  return !!before&&before.length===after.length&&after.every((r,i)=>sameFields(r,before[i]));
}

// Editor markers have no fog-of-war or combat overlays. Keep their key
// separate so a simulation contact can never use the editor's rules.
export function editorAppearance(u,height,name,compact,exaggeration){
  if(compact || u.clusterMembers || u.snapshot?.special ||
     !['navy','army','air'].includes(u.branch)) return null;
  return [u.instanceId,u.side,u.branch,name,u.x,u.y,height,exaggeration,
    u.labelHeight,u.sizeLevel,u.filled,u.underwater,u.heading,
    u.snapshot?.naval?.iconType??u.naval?.iconType,
    u.snapshot?.army?.type??u.army?.type,u.snapshot?.aircraft?.type];
}

// Names are taken strictly from the current observer's roster. Walk each
// member's ancestors in scene order instead of scanning all units per group.
export function groupRosterRows(scene, displayName) {
  if(!scene.groups.length)return [];
  const groups=new Map(scene.groups.map(g=>[g.id,{parent:g.parentId,names:[],seen:null}]));
  for(const unit of scene.instances){
    let node=groups.get(unit.groupId);
    if(!node)continue;
    const name=displayName(unit);
    while(node && node.seen!==unit){
      node.seen=unit;
      node.names.push(name);
      node=groups.get(node.parent);
    }
  }
  return scene.groups.map(g=>{
    const names=groups.get(g.id).names;
    return [g.id,g.name,g.kind,names.length,names.join('\n')];
  });
}
