import {navalPlan,airPlan,armyPlan} from './gaze-plan.js?v=5930r32';
// Only read the visible unit, never the unrestricted simulation store.
export function deckCounts(instances){
 const counts=new Map();
 for(const u of instances){
  const a=u.aircraftState;
  if(!u.observationOwn||u.observationLevel!=null&&u.observationLevel!=='identified'||!a?.hostId||a.status==='destroyed'||!['parked','ready','launching'].includes(a.mission))continue;
  counts.set(a.hostId,(counts.get(a.hostId)||0)+1);
 }
 return counts;
}
const cap=(x,n)=>Math.min(n,Math.max(0,Math.floor(Number(x)||0)));
export function layoutOf(u,deck=0){
 if(!u||u.projectileState||u.observationLevel!=null&&u.observationLevel!=='identified')return;
 // Identified foreign contacts reveal static fittings but not dynamic stores,
 // surviving army sections or the contents of a hangar.
 const runtime=u.observationOwn!==false;
 if(!runtime)deck=0;
 const s=u.snapshot??{},a=s.aircraft,b=s.building;
 const eq=new Map((s.equipmentSnapshots??[]).map(e=>[e.id,e]));
 const selected=runtime&&u.aircraftState?.activeLoadoutId;
 const load=selected?a?.loadouts?.find(l=>l.id===selected):null;
 const mounts=[...(s.mounts??[]),...(load?.mounts??[]).map(m=>({...m,position:'掛載'}))];
 const slots=new Map();
 for(const g of runtime?u.equipmentState?.groups??[]:[]){
  if(!slots.has(g.mountIndex))slots.set(g.mountIndex,0);
  if(g.remainingAmmo!==0)slots.set(g.mountIndex,slots.get(g.mountIndex)+1);
 }
 const rows=mounts.map((m,i)=>{
  const e=eq.get(m.equipmentId)??{};
  return {p:m.position??'',n:cap(m.count??1,32),k:e.supportEffect||e.id||m.equipmentId||'',support:e.kind==='support',name:[e.name,e.guidance].join(' '),barrels:cap(e.barrelCount,4)||1,left:slots.get(i)};
 });
 // Keep the old shape intact for existing snapshots and fallback models.
 let model;
 if(u.snapshot&&!s.special&&!b){
  if(u.branch==='navy'&&s.naval)model=navalPlan(u,deck,eq);
  else if(u.branch==='air'&&a)model=airPlan(u,eq);
  else if(u.branch==='army'&&s.army)model=armyPlan(u);
 }
 const appearance=model?{plan:{branch:u.branch,...model}}:{};
 if(a&&u.branch==='air'){
  const stores=[];
  for(const r of rows){
   if(!/掛載|ポッド|懸架/.test(r.p))continue;
   const type=/drop-tank/.test(r.k)?'tank':/魚雷|鱼雷|水下|水中|torpedo/i.test(r.name)?'torpedo':r.support?'pod':'bomb';
   for(let j=0;j<(r.left??r.n)&&stores.length<8;j++)stores.push(type);
  }
  const name=[s.name,a.role,a.type].join(' ');
  return {...appearance,engines:cap(a.engines,8)||1,water:/飛行艇|飞行艇|flying.?boat/i.test(name)?'boat':a.type==='seaplane'?'float':'',
   role:/bomb|爆撃|轰炸/i.test(name)?'bomber':/attack|攻撃|攻击/i.test(name)||stores.includes('torpedo')?'attack':'fighter',stores};
 }
 const facilities=rows.filter(r=>r.support||/station|catapult|runway/.test(r.k));
 const total=re=>facilities.filter(r=>re.test(r.k)).reduce((n,r)=>n+r.n,0);
 if(b&&u.branch==='building')return {
  permanence:b.permanence??'temporary',
  city:b.kind==='city'?b.cityType??'town':undefined,
  portType:b.kind==='port'?b.portType??'cargo':undefined,
  airportType:b.kind==='airport'?b.airportType??'runway':undefined,
  runways:cap(b.runways,3)||1,
  repair:cap(total(/repair-station/),6),supply:cap(total(/supply-station/),6),
  control:cap(total(/damage-control/),6),deck:cap(deck,5)
 };
 if(s.army&&u.branch==='army'){
  const hp=u.currentHp??s.maxHp??1;
  const sections=runtime?u.armyState?.sections:null;
  const active=rows.filter(r=>!sections?.some(x=>x.name===r.p&&x.hp===0));
  const count=re=>cap(active.filter(r=>re.test(r.p)).reduce((n,r)=>n+r.n,0),3);
  return {...appearance,type:s.army.type,rank:hp<=0?0:Math.ceil(3*Math.min(1,hp/Math.max(1,s.maxHp??hp))),front:count(/戦闘/),rear:count(/打撃|防空/),aid:count(/支援/),command:count(/指揮/)};
 }
 if(s.special||u.branch==='special')return {star:cap(s.special?.star,7)||5};
 if(u.branch!=='navy')return;
 const zones={fore:[],mid:[],mid2:[],aft:[],tail:[],beam:[]};
 let bridge=0;
 for(const r of rows){
  if(/艦橋|舰桥/.test(r.p)){bridge+=r.n;continue}
  if(r.support||/catapult|runway/.test(r.k))continue;
  const zone=/両舷|两舷|舷側/.test(r.p)?'beam':/尾/.test(r.p)?'tail':/後|后/.test(r.p)?'aft':/中部[②２2]/.test(r.p)?'mid2':/中/.test(r.p)?'mid':'fore';
  const arr=zones[zone];
  for(let i=0;i<r.n&&arr.length<(zone==='beam'?8:3);i++)arr.push(r.barrels);
 }
 return {...appearance,...zones,bridge:cap(bridge,4),catapult:cap(total(/catapult/),2),deck:cap(deck,6),runway:cap(total(/runway/),2)};
}
