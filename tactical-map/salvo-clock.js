// Replay-only clock. Schedule once, never sample a random number while painting.
// The input consists only of already disclosed representative lanes.
const lift=.085*1242/.7;
export const replayMs=(t,tail=0)=>t<.7?t*1242/.7:1242+(t-.7)*1058/.3+(t>=1?tail*1000:0);
export function salvoTime(ms,shot){
 const {start,arrival}=shot.timing;
 if(ms<start)return .085+(ms-start)*.7/1242;
 if(ms<arrival)return .085+.615*(ms-start)/(arrival-start);
 return .7+.3*(ms-arrival)/1058;
}
export function stagger(lanes,ships){
 const sources=[...new Set(lanes.map(s=>s.actorId))];
 const position=new Map(ships.map(u=>[u.instanceId??u.id,u]));
 sources.sort((a,b)=>position.get(a).y-position.get(b).y||String(a).localeCompare(String(b)));
 const rank=new Map(sources.map((id,i)=>[id,i]));
 const fleet=sources.length>1;
 const hasGuns=lanes.some(s=>s.kind==='lobbed');
 const hasThirdGun=lanes.some(s=>s.kind==='lobbed'&&s.slot===2);
 const rows=fleet&&!hasThirdGun?2:3;
 const planned=lanes.map(s=>{
  const i=rank.get(s.actorId),slot=s.slot,guided=s.kind==='radar';
  const from=position.get(s.actorId),to=position.get(s.targetId);
  const distance=Math.hypot(from.x-to.x,from.y-to.y);
  const start=Math.round(lift)+(i*47%103)+(guided?109+slot*103:slot*67);
  // Prefer shorter, flatter arcs first. Stagger ships within the same launch
  // group without stretching a large salvo into a long queue.
  const row=guided?(hasGuns?rows:0)+slot:(fleet&&i%2&&slot<2 ? 1-slot : slot);
  const separation=fleet&&!hasThirdGun?327:191;
  const phase=(i*37%61)-30;
  const ideal=1070+row*separation+Math.min(72,Math.round(distance*.25))
     +(guided?13:0)+(fleet?phase+(i*67%219):([0,-28,19,-7,29][row]??0));
  return {...s,timing:{start,arrival:ideal},distance};
 });
 const sorted=planned.slice().sort((a,b)=>a.timing.arrival-b.timing.arrival||a.distance-b.distance);
 // Keep a perceptible gap even for identical ranges. Bound the added time,
 // so lane count can never delay a game turn or grow the replay without limit.
 const gap=Math.min(fleet?43:140,Math.floor(920/Math.max(1,sorted.length-1)));
 let previous=0;
 for(let i=0;i<sorted.length;i++){
  const s=sorted[i],clock=s.timing;
  const latest=2060-(sorted.length-i-1)*gap;
  clock.arrival=Math.min(latest,Math.max(previous+gap,clock.arrival));
  previous=clock.arrival;
 }
 return planned;
}

// Large engagements only. The packet order uses disclosed locations and
// weapon families, never the outcome, hidden equipment or unreported ammo.
const travelMs={direct:610,lobbed:885,radar:850,computer:810,inertial:905,ray:930};
const known=u=>u?.observationLevel==='identified'&&!u.symbol?.shadow;
export function staggerBattle(lanes,units){
 if(lanes.length<24)return;
 const positions=new Map(units.map(u=>[u.instanceId??u.id,u]));
 const rows=[];
 for(const [index,s] of lanes.entries()){
  // An observed ram has no muzzle flash; it still needs an arrival.
  if((s.skipFlash&&!s.ram)||s.timing||(s.pendingImpact&&!(s.large&&s.kind==='inertial')))continue;
  const from=positions.get(s.actorId),target=positions.get(s.targetId);
  if(!known(from)||(!s.blast&&!known(target)))continue;
  // An area shot is aimed at its recorded centre, even with no individual
  // target. Never take a classified unit's position as its destination.
  const to=s.blast?s.blast.center:target;
  if(!to)continue;
  const distance=Math.hypot(from.x-to.x,from.y-to.y);
  if(!Number.isFinite(distance))continue;
  const flight=s.large?1120:s.underwater?1040:s.ram?905:travelMs[s.kind]??760;
  rows.push({index,from,flight:flight+Math.min(180,Math.round(distance*.58))});
 }
 if(rows.length<24)return;

 // Distribute each side and branch over successive waves. Limit the clip
 // duration even at high counts, with a short lead-in before the first flash.
 const waves=Math.min(16,3+Math.ceil(Math.sqrt(rows.length*.4)));
 rows.sort((a,b)=>String(a.from.side).localeCompare(String(b.from.side))||
   String(a.from.branch).localeCompare(String(b.from.branch))||
   a.from.y-b.from.y||a.from.x-b.from.x||a.index-b.index);
 for(const [i,r] of rows.entries()){
  const wave=i%waves,phase=(Math.floor(i/waves)*61+wave*29)%127;
  r.start=Math.round(lift)+wave*224+phase;
  r.arrival=r.start+r.flight;
 }
 // Blend the natural flight order with evenly spaced ranks. This separates
 // identical ranges without flattening the distinct weapon speeds or changing
 // how a shot flashes, travels and bursts on its own local clock.
 rows.sort((a,b)=>a.arrival-b.arrival||a.index-b.index);
 const first=rows[0].arrival,step=(rows.at(-1).arrival-first)/(rows.length-1);
 const shots=lanes.slice();
 for(const [i,r] of rows.entries()){
  const arrival=Math.round(r.arrival*.6+(first+i*step)*.4);
  shots[r.index]={...lanes[r.index],timing:{mass:true,start:r.start,arrival}};
 }
 return shots;
}
