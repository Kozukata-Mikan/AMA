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
