import {stagger,staggerBattle} from './salvo-clock.js?v=5924';
import {getGuidanceKind} from './weapon-profile-runtime.js?v=visual-support-bridge-1';

// Presentation only. Work exclusively on the visible, already resolved lanes
// of a single engagement. Never infer ammunition from a unit's loadout.
const laneBudget = 18;
function surfaceShip(u) {
  return u?.observationLevel === 'identified' && !u.symbol?.shadow &&
    u.branch === 'navy' && !u.projectileState && !u.snapshot?.special &&
    (u.navalKind ?? u.snapshot?.naval?.kind ?? 'surface') === 'surface' &&
    !u.underwater && !(u.depth > 0) && !(u.altitude > 0) && (u.z ?? 0) === 0;
}

// Journal events carry guidance labels. The renderer has already resolved kind.
export function salvoKey(shot) {
  const kind = shot.kind ?? getGuidanceKind(shot.guidance)?.id;
  return JSON.stringify([shot.actorId, shot.targetId, kind, shot.weapon,shot.kickTier,!!shot.burst3]);
}

function canGroup(s, ships) {
  return (s.kind === 'lobbed' || s.kind === 'radar') && !s.underwater &&
    !s.large && !s.reentry && !s.pendingImpact && !s.blast && !s.ram &&
    !s.skipFlash && !s.timing && !s.eligible && (!s.cue || s.cue === 'impact') &&
    ships.has(s.actorId) && ships.has(s.targetId) && s.actorId !== s.targetId &&
    Number.isSafeInteger(s.ammoCost) && s.ammoCost > 0 &&
    Number.isSafeInteger(s.hits) && s.hits >= 0 && s.hits <= s.ammoCost;
}

export function representativeSalvo(shots, units) {
  const ships = new Set(units.filter(surfaceShip).map(u => u.instanceId ?? u.id).filter(Boolean));
  const groups = new Map(), order = [];
  let reserved = 0;
  for (const shot of shots) {
    if (!canGroup(shot, ships)) {
      order.push({keep:shot});
      reserved++;
      continue;
    }
    const key = salvoKey(shot);
    let group = groups.get(key);
    if (!group) {
      group = {shot, count:0, hits:0, lanes:1};
      groups.set(key, group);
      order.push(group);
    }
    group.count += shot.ammoCost;
    group.hits += shot.hits;
    if (shot.cue === 'impact') group.shot = shot;
    if (!Number.isSafeInteger(group.count)) return shots;
  }
  if (!groups.size || (shots.length === 1 && shots[0].ammoCost === 1)) return shots;

  // Keep one lane per distinct order even if there are more targets than
  // the soft budget. Extra lanes go to the largest volleys, one pass at a time.
  let room = laneBudget - reserved - groups.size;
  if (room > 0) {
    const priority = [...groups.values()].sort((a,b) => b.count - a.count);
    for (const threshold of [3,8]) for (const group of priority) {
      if (group.count < threshold || room <= 0) break;
      group.lanes++;
      room--;
    }
  }
  const result = [];
  let splash = 0;
  for (const group of order) {
    if (group.keep) { result.push(group.keep); continue; }
    const {shot, count, hits, lanes} = group;
    // Show at least one near miss in a mixed volley if two lanes are available.
    const hitLanes = !hits ? 0 : hits === count ? lanes :
      Math.max(1, Math.min(lanes - 1, Math.round(lanes * hits / count)));
    for (let slot=0; slot<lanes; slot++) {
      const hit = slot < hitLanes;
      const represented = hit ? (slot === 0 ? hits - hitLanes + 1 : 1) : 0;
      const ammoCost = lanes === 1 ? count : hit ? represented :
        slot === hitLanes ? count - hits - (lanes - hitLanes - 1) : 1;
      const lane = {...shot, eligible:true, slot, ammoCost, hits:represented,
        deflection:slot - (lanes - 1) / 2,
        spread:hit ? 0 : [1,-1,1.6][splash++ % 3]};
      if (!hit) delete lane.cue;
      result.push(lane);
    }
  }
  return result;
}

// The journal still uses the original unbounded two-slope replay clock.
const clock=ms=>ms<1242?ms*.7/1242:.7+(ms-1242)*.3/1058;
function battlePlan(raw,visual,lanes,shots){
  const events=new Map(),groups=new Map();
  let last=1242;
  // The area replay has one lane even if the journal lists many targets.
  const key=s=>s.blast?'area:'+s.blast.index:salvoKey(s);
  // Prefer a lane's exact event, including an explicitly untimed record.
  const span=e=>events.has(e)?events.get(e):groups.get(key(e));
  for(const [index,s] of shots.entries()){
    if(!s.timing?.mass){events.set(lanes[index],undefined);continue}
    const {start,arrival}=s.timing;
    const launch=s.kind==='ray'?start+(.19-.085)*(arrival-start)/.615:
      s.reentry?start:start-(.085-.04)*1242/.7;
    last=Math.max(last,arrival);
    if(!s.eligible)events.set(lanes[index],{launch,arrival});
    if(!s.eligible&&!s.blast)continue;
    const k=key(s),range=groups.get(k);
    if(range){
      range.launch=Math.min(range.launch,launch);
      range.arrival=Math.max(range.arrival,arrival);
    }else groups.set(k,{launch,arrival});
  }
  // Identity preserves distinct air/ground bursts with identical journal
  // labels. Grouped volleys use the first flash and the last arrival.
  if(visual!==raw)for(const [i,s] of raw.entries()){
    if(visual[i])events.set(visual[i],span(s));
  }
  const launchClock=e=>{
    const range=span(e);
    if(range)return clock(range.launch);
  };
  const resultClock=e=>{
    const range=span(e);
    if(range&&!e.pendingImpact)return clock(range.arrival);
  };
  return {shots,last,mass:true,mainMs:last+1058,staggered:true,launchClock,resultClock};
}

// Keep journal and damage numbers from the original events. A grouped result
// becomes visible only when its final representative has reached the target.
export function planSalvo(raw,units,visual=raw) {
  const lanes=representativeSalvo(raw,units);
  const mass=staggerBattle(lanes,units);
  if(mass)return battlePlan(raw,visual,lanes,mass);
  const selected=lanes.filter(s=>s.eligible);
  const timed=selected.length>1?stagger(selected,units):[];
  const arrivals=new Map();
  let last=1242,index=0;
  for (const shot of timed) {
    const time=shot.timing.arrival,key=salvoKey(shot);
    arrivals.set(key,Math.max(arrivals.get(key)??0,time));
    last=Math.max(last,time);
  }
  const shots=timed.length?lanes.map(s=>s.eligible?timed[index++]:s):lanes;
  const resultClock=event=>{
    if (!event.ammoCost||event.cue&&event.cue!=='impact')return;
    const ms=arrivals.get(salvoKey(event));
    if (ms!=null)return clock(ms);
  };
  return {shots,last,mass:false,mainMs:2300,staggered:timed.length>0,resultClock};
}
