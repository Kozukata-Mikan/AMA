// Replay reads committed outcomes and observed snapshots; it never rolls or applies damage.
import {deskSnapshot} from './engagement-roster.js';
import {layoutOf,deckCounts} from './gaze-layout.js?v=5930r32';
import {weaponAppearance} from './weapon-appearance.js';
import {airPasses} from './air-pass.js';
export function splitEngagements(events,flights=[]) {
  const byFlight=new Map();
  for(const group of flights)for(const id of group){
    if(!byFlight.has(id))byFlight.set(id,[]);
    byFlight.get(id).push(group);
  }
  const byUnit = new Map();
  for (const event of events) {
    for (const id of [event.actorId, event.targetId].filter(Boolean)) {
      if (!byUnit.has(id)) byUnit.set(id, []);
      byUnit.get(id).push(event);
    }
  }
  const visited = new Set(), expanded = new Set(), battles = [];
  for (const id of byUnit.keys()) {
    if (visited.has(id)) continue;
    const ids = new Set([id]), shots = new Set();
    for (const current of ids) {
      visited.add(current);
      const related=byFlight.get(current);
      if(related)for(const group of related){
        if(!expanded.has(group)){
          expanded.add(group);
          for(const member of group)ids.add(member);
        }
      }
      for (const event of byUnit.get(current)??[]) {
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
  const record = state.settlementRuntime.attackRecords.findLast(r => r.turnNumber === turnNumber && r.phaseId === phaseId);
  const airOrders=(state.airCombatRuntime?.records??[]).filter(r=>r.turnNumber===turnNumber&&r.phaseId===phaseId);
  // Empty orders are common. Check all possible sources, including area
  // misses without a target, before walking even one observed fleet.
  if(!record?.hitReports?.length&&!record?.ramReports?.length&&!record?.ballisticLaunches?.length&&
     !(record?.rangeSelections?.length&&record?.resourceReports?.length)&&!airOrders.length)
    return {turnNumber,phaseId,units:[],battles:[]};
  const visible=new Map(),old=new Map(),raw=new Map();
  for(const u of before.instances){old.set(u.instanceId,u);visible.set(u.instanceId,u)}
  for(const u of after.instances)visible.set(u.instanceId,u);
  for(const u of state.instances)raw.set(u.instanceId,u);
  const events = [];
  // Expose only a visual cue for the observer's own losses. No raw reports or damage pools.
  const cues=new Map();
  const key=(id,r)=>JSON.stringify([id,r.commandId,r.occurrenceIndex??0]);
  for(const report of record?.targetReports??[]){
    if(!visible.get(report.targetId)?.observationOwn)continue;
    for(const r of report.cannonImpacts??[]){
      const id=key(report.targetId,r);
      if(r.impact?.finalCategory==='shatter'){
        if(!cues.has(id))cues.set(id,'shatter');
      }else cues.set(id,'impact');
    }
    for(const r of report.equipmentReports??[])
      if(r.damage?.applications?.some(x=>x.changed))cues.set(key(report.targetId,r),'equipment');
  }
  const identified=id=>visible.has(id)&&!['shadow','classified'].includes(visible.get(id).observationLevel);
  // Repeated salvos often refer to the same mounts. Keep tiny fittings
  // on the direct path and index large ones once, local to this replay.
  const fittings=new Map(),appearances=new Map();
  function mountWeapon(id,groupId){
    const source=raw.get(id),groups=source?.equipmentState?.groups;
    const items=source?.snapshot?.equipmentSnapshots;
    if(!groups?.length||!items?.length)return;
    if(groups.length<=8&&items.length<=8){
      const group=groups.find(g=>g.id===groupId);
      return group&&items.find(e=>e.id===group.equipmentId);
    }
    let index=fittings.get(id);
    if(!index){
      const equipment=new Map();
      for(const e of items)if(!equipment.has(e.id))equipment.set(e.id,e);
      index=new Map();
      for(const g of groups)if(!index.has(g.id))index.set(g.id,equipment.get(g.equipmentId));
      fittings.set(id,index);
    }
    return index.get(groupId);
  }
  function appearance(weapon){
    let style=appearances.get(weapon);
    if(!style){style=weaponAppearance(weapon);appearances.set(weapon,style)}
    return style;
  }
  function add(actorId, targetId, groupId, hits, {override,blast,cue,ram,pendingImpact,reentry,ammoCost,passShot}={}) {
    if (!visible.has(actorId) || (!visible.has(targetId)&&!(blast&&targetId===null))) return;
    const known = identified(actorId);
    // An anonymous contact cannot disclose a launch link or a warhead's result.
    if((pendingImpact||reentry)&&(!known||(targetId!==null&&!identified(targetId))))return;
    const weapon = known && groupId!=null ? mountWeapon(actorId,groupId) : null;
    const identifiedSource=visible.get(actorId).observationLevel==='identified';
    const firing=identifiedSource&&!ram&&!reentry&&
      (pendingImpact?raw.get(targetId)?.projectileState?.weapon:weapon);
    events.push({
      ...(firing?appearance(firing):{}),
      actorId, targetId, ...(ram?{ram:true}:{}), ...(cue?{cue}:{}), ...(blast?{blast}:{}), hits: Number(hits) || 0,
      ...(pendingImpact?{pendingImpact:true}:{}), ...(reentry?{reentry:true}:{}),
      ...(ammoCost?{ammoCost}:{}),
      ...(passShot?{passShot,burst3:true,...(hits?{cue:'impact'}:{})}:{}),
      weapon: known ? override ?? weapon?.name ?? '攻撃' : '未識別兵装',
      guidance: pendingImpact||reentry ? '慣性（大型）' : known ? weapon?.guidance ?? '平射' : '平射'
    });
    return true;
  }
  // A launch also has a point selection, but it has no explosion this turn.
  // Only post-interception impacts create temporary point orders next turn.
  const launched=new Set((record?.ballisticLaunches??[]).map(r=>r.projectileId));
  const impacts=new Map((record?.ballisticImpactIds??[]).map(id=>[id+':impact',id]));
  const reentryOf=r=>impacts.get(r.commandId)===r.unitId;
  const blasts=new Map(),shown=new Set();
  for(const selection of record?.rangeSelections??[]){
    const id=selection.commandId;
    if(!selection.blast||launched.has('ballistic:'+id))continue;
    if(!pointOrders.has(id)&&!visible.get(impacts.get(id))?.observationOwn)continue;
    const {center:{x,y,z},radius}=selection.blast;
    blasts.set(id,{center:{x,y,z},radius,index:blasts.size});
  }
  // Only own, observed, single-target expenditure is a public replay cue.
  // A range order may produce several reports for one physical discharge.
  const ranges=new Set((record?.rangeSelections??[]).map(r=>r.commandId));
  const costs=new Map();
  for(const r of record?.resourceReports??[]){
    if(!r.commandId||ranges.has(r.commandId)||!visible.get(r.unitId)?.observationOwn)continue;
    if(Number.isSafeInteger(r.ammoCost)&&r.ammoCost>0)costs.set(r.commandId,r);
  }
  for(const hit of record?.hitReports??[]){
    const r=costs.get(hit.commandId);
    const ammoCost=r&&r.unitId===hit.unitId&&r.groupId===hit.groupId&&!reentryOf(hit)&&
      visible.get(hit.unitId)?.observationLevel==='identified'&&visible.get(hit.targetId)?.observationLevel==='identified'
      ?r.ammoCost:undefined;
    const blast=visible.get(hit.unitId)?.observationOwn?blasts.get(hit.commandId):null;
    const added=add(hit.unitId,hit.targetId,hit.groupId,hit.hit?.hitCount,
      {blast,cue:cues.size?cues.get(key(hit.targetId,hit)):undefined,reentry:reentryOf(hit),ammoCost});
    if(blast&&added)shown.add(hit.commandId);
  }
  for(const r of record?.resourceReports??[]){
    if(!blasts.has(r.commandId)||shown.has(r.commandId)||!visible.get(r.unitId)?.observationOwn)continue;
    add(r.unitId,null,r.groupId,0,{blast:blasts.get(r.commandId),reentry:reentryOf(r)});
    shown.add(r.commandId);
  }
  for (const ram of record?.ramReports ?? []) add(ram.aircraftId, ram.targetId, null, ram.applied ? 1 : 0, {override:'体当たり',ram:true});
  const passes=airPasses(visible,old);
  for(const combat of airOrders)passes.record(combat,add);
  for (const launch of record?.ballisticLaunches ?? []) {
    add(launch.sourceId, launch.projectileId, null, 0, {override:'弾道弾発射',pendingImpact:true});
  }
  if(!events.length)return {turnNumber,phaseId,units:[],battles:[]};
  const battles=splitEngagements(events,passes.links);
  const involved=new Set(),dense=new Set();
  for(const battle of battles){
    let size=0;
    for(const id of battle.unitIds){
      involved.add(id);
      if(passes.formation.has(id))size++;
    }
    if(size>6)for(const id of battle.unitIds)dense.add(id);
  }
  const formations = new Map([...before.groups, ...after.groups].map(g => [g.id, g]));
  const decks=deckCounts(after.instances),previousDecks=deckCounts(before.instances);
  const desk=deskSnapshot(before);
  const units = [...involved].map(id => {
    const unit = visible.get(id), previous = old.get(id) ?? unit;
    // Destroyed aircraft and spent missiles leave the observed list. Carry only the
    // terminal flag of an already identified participant, never its hidden state.
    const lostAircraft=unit.branch==='air' && previous.observationLevel==='identified' &&
      unit.observationLevel==='identified' && raw.get(id)?.aircraftState?.status==='destroyed';
    const lostArmy=unit.branch==='army'&&previous.observationLevel==='identified'&&unit.observationLevel==='identified'&&raw.get(id)?.armyState?.status==='destroyed';
    const missile=unit.projectileState&&previous.observationLevel==='identified'&&unit.observationLevel==='identified'
      ?raw.get(id)?.projectileState?.status:null;
    const terminal=lostAircraft||lostArmy||missile==='destroyed'?'destroyed':missile==='impacted'?'impacted':null;
    const names = [], seen = new Set();
    let group = formations.get(unit.groupId);
    while (group && !seen.has(group.id)) {
      seen.add(group.id); names.unshift(group.name); group = formations.get(group.parentId);
    }
    const view={
      ...desk(old.get(id),unit),
      ...(previous.branch==='air'&&previous.observationOwn&&previous.aircraftState?.mission&&
        previous.aircraftState.mission!=='airborne'?{parked:true}:{}),
      instanceId: id, name: unit.name, side: unit.side, branch: unit.branch,
      observationLevel: unit.observationLevel, formation: names.join(' / ') || '編隊なし',
      x: previous.x, y: previous.y, heading: ['shadow','classified'].includes(previous.observationLevel) ? null : previous.heading, altitude: previous.altitude, depth: previous.depth,
      filled:unit.filled,
      ...(unit.observationLevel==='identified'?{gazeLayout:layoutOf(unit,decks.get(id)),beforeLayout:layoutOf(previous,previousDecks.get(id))}:{}),
      beforeSevere:!!(previous.observationOwn&&['large','uncontrolled'].includes(previous.shipState?.effects?.fire?.level)),
      severe:!!(unit.observationOwn&&['large','uncontrolled'].includes(unit.shipState?.effects?.fire?.level)),
      beforeZone:previous.observationOwn?previous.shipState?.effects?.fire?.zones?.[0]:undefined,
      zone:unit.observationOwn?unit.shipState?.effects?.fire?.zones?.[0]:undefined,
      beforeFlood:!!(previous.observationOwn&&previous.shipState?.effects?.flooding),
      flood:!!(unit.observationOwn&&unit.shipState?.effects?.flooding),
      sizeLevel:unit.sizeLevel,projectileState:unit.projectileState?{visible:true}:undefined,
      beforeStatus:previous.shipState?.status ?? previous.aircraftState?.status ?? (previous.observationOwn?previous.armyState?.status:undefined) ?? previous.buildingState?.status,
      beforeFire:!!previous.observedEffects?.fire,fire:!!unit.observedEffects?.fire,
      underwater: previous.underwater, snapshot: {
        naval: unit.snapshot?.naval, special:unit.snapshot?.special, army:unit.snapshot?.army, aircraft: unit.snapshot?.aircraft, building: unit.snapshot?.building
      },
      beforeHp: previous.currentHp, afterHp: terminal ? 0 : unit.currentHp,
      status: terminal ?? unit.shipState?.status ?? unit.aircraftState?.status ?? (unit.observationOwn?unit.armyState?.status:undefined) ?? unit.buildingState?.status
    };
    if(view.branch==='air')passes.pose(id,view,dense.has(id));
    return view;
  });
  return {turnNumber, phaseId, units, battles};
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
