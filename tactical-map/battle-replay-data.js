// Replay reads committed outcomes and observed snapshots; it never rolls or applies damage.
export function splitEngagements(events) {
  const byUnit = new Map();
  for (const event of events) {
    for (const id of [event.actorId, event.targetId].filter(Boolean)) {
      if (!byUnit.has(id)) byUnit.set(id, []);
      byUnit.get(id).push(event);
    }
  }
  const visited = new Set(), battles = [];
  for (const id of byUnit.keys()) {
    if (visited.has(id)) continue;
    const ids = new Set([id]), shots = new Set();
    for (const current of ids) {
      visited.add(current);
      for (const event of byUnit.get(current)) {
        shots.add(event);
        ids.add(event.actorId);
        if(event.targetId)ids.add(event.targetId);
      }
    }
    battles.push({unitIds: [...ids], events: [...shots]});
  }
  return battles;
}

export function buildPhaseReplay(state, before, after, pointOrders=new Set()) {
  const turnNumber = before.turn.number, phaseId = before.turn.phaseId;
  const visible = new Map([...before.instances, ...after.instances].map(u => [u.instanceId, u]));
  const old = new Map(before.instances.map(u => [u.instanceId, u]));
  const raw = new Map(state.instances.map(u => [u.instanceId, u]));
  const record = state.settlementRuntime.attackRecords.findLast(r => r.turnNumber === turnNumber && r.phaseId === phaseId);
  const events = [];
  function add(actorId, targetId, groupId, hits, override, blast) {
    if (!visible.has(actorId) || (!visible.has(targetId)&&!(blast&&targetId===null))) return;
    const actor = visible.get(actorId);
    const known = !['shadow','classified'].includes(actor.observationLevel);
    const source = raw.get(actorId);
    const group = source?.equipmentState?.groups.find(g => g.id === groupId);
    const weapon = source?.snapshot?.equipmentSnapshots?.find(e => e.id === group?.equipmentId);
    events.push({
      actorId, targetId, ...(blast?{blast}:{}), hits: Number(hits) || 0,
      weapon: known ? override ?? weapon?.name ?? '攻撃' : '未識別兵装',
      guidance: known ? weapon?.guidance ?? '平射' : '平射'
    });
  }
  // Keep target reports separate, but give each visible manual order just
  // one visual impact. Never expose candidate lists or hidden contacts.
  const blasts=new Map(),shown=new Set();
  for(const selection of record?.rangeSelections??[]){
    if(!selection.blast||!pointOrders.has(selection.commandId))continue;
    const {center,radius}=selection.blast;
    blasts.set(selection.commandId,{center:{...center},radius,index:blasts.size});
  }
  for(const hit of record?.hitReports??[]){
    const blast=visible.get(hit.unitId)?.observationOwn?blasts.get(hit.commandId):null;
    add(hit.unitId,hit.targetId,hit.groupId,hit.hit?.hitCount,null,blast);
    if(blast&&visible.has(hit.targetId))shown.add(hit.commandId);
  }
  for(const r of record?.resourceReports??[]){
    if(!blasts.has(r.commandId)||shown.has(r.commandId)||!visible.get(r.unitId)?.observationOwn)continue;
    add(r.unitId,null,r.groupId,0,null,blasts.get(r.commandId));
    shown.add(r.commandId);
  }
  for (const ram of record?.ramReports ?? []) add(ram.aircraftId, ram.targetId, null, ram.applied ? 1 : 0, '体当たり');
  for (const combat of state.airCombatRuntime?.records ?? []) {
    if (combat.turnNumber !== turnNumber || combat.phaseId !== phaseId) continue;
    for (const duel of combat.duels ?? []) {
      for (const shot of duel.shots ?? []) add(shot.actorId, shot.targetId, shot.groupId, shot.hitCount);
    }
  }
  for (const launch of record?.ballisticLaunches ?? []) {
    add(launch.sourceId, launch.projectileId, null, 0, '弾道弾発射');
    const event = events.at(-1);
    if(event?.actorId === launch.sourceId && event?.targetId === launch.projectileId){
      event.guidance = '慣性（大型）';
      event.pendingImpact = true;
    }
  }
  const involved = new Set(events.flatMap(e => [e.actorId, e.targetId]).filter(Boolean));
  const formations = new Map([...before.groups, ...after.groups].map(g => [g.id, g]));
  const units = [...involved].map(id => {
    const unit = visible.get(id), previous = old.get(id) ?? unit;
    // Destroyed aircraft leave the observed list immediately. Carry only the
    // terminal flag of an already identified participant, never its hidden state.
    const lostAircraft=unit.branch==='air' && previous.observationLevel==='identified' &&
      unit.observationLevel==='identified' && raw.get(id)?.aircraftState?.status==='destroyed';
    const lostArmy=unit.branch==='army'&&previous.observationLevel==='identified'&&raw.get(id)?.armyState?.status==='destroyed';
    const names = [], seen = new Set();
    let group = formations.get(unit.groupId);
    while (group && !seen.has(group.id)) {
      seen.add(group.id); names.unshift(group.name); group = formations.get(group.parentId);
    }
    return {
      instanceId: id, name: unit.name, side: unit.side, branch: unit.branch,
      observationLevel: unit.observationLevel, formation: names.join(' / ') || '編隊なし',
      x: previous.x, y: previous.y, heading: ['shadow','classified'].includes(previous.observationLevel) ? null : previous.heading, altitude: previous.altitude, depth: previous.depth,
      sizeLevel:unit.sizeLevel,projectileState:unit.projectileState?{visible:true}:undefined,
      beforeStatus:previous.shipState?.status ?? previous.aircraftState?.status,
      beforeFire:!!previous.observedEffects?.fire,fire:!!unit.observedEffects?.fire,
      underwater: previous.underwater, snapshot: {
        naval: unit.snapshot?.naval, special:unit.snapshot?.special, army:unit.snapshot?.army, aircraft: unit.snapshot?.aircraft, building: unit.snapshot?.building
      },
      beforeHp: previous.currentHp, afterHp: lostAircraft||lostArmy ? 0 : unit.currentHp,
      status: lostAircraft||lostArmy ? "destroyed" : unit.shipState?.status ?? unit.aircraftState?.status ?? unit.buildingState?.status
    };
  });
  return {turnNumber, phaseId, units, battles: splitEngagements(events)};
}

// A blast may have several observed outcomes. Its visual trajectory is shared.
export function replayShots(events){
  const shots=[],byBlast=new Map();
  for(const event of events){
    if(!event.blast){shots.push(event);continue;}
    const key=event.blast.index;
    if(byBlast.has(key)){byBlast.get(key).hits+=event.hits;continue;}
    const shot={...event};
    byBlast.set(key,shot);
    shots.push(shot);
  }
  return shots;
}
