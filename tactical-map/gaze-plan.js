import {SECTIONS} from '../js/army.js';
import {penetrationTier} from './weapon-appearance.js';

// Geometry inputs come only from observed units or catalogue samples. Do not
// resolve an equipment ID through the unrestricted scenario or live catalogue.
function known(u,branch){
 return u?.branch===branch&&!u.projectileState&&
  (u.observationLevel==null||u.observationLevel==='identified')&&
  !u.snapshot?.special&&!u.snapshot?.building;
}

const bounded=(n,max)=>Math.min(max,Math.max(0,Math.floor(Number(n)||0)));
const templates=['combat','armored','carrier','recon','auxiliary'];
const zoneOf=p=>/艦橋|舰桥/.test(p)?'bridge':/両舷|两舷|舷側/.test(p)?'beam':/尾/.test(p)?'tail':/後|后/.test(p)?'aft':/中部[②２2]/.test(p)?'mid2':/中/.test(p)?'mid':'fore';
function weaponShape(g=''){
 if(/水下|水中/.test(g))return 'underwater';
 if(/抛射|拋射/.test(g))return 'lobbed';
 if(/射線|射线/.test(g))return 'ray';
 if(/雷达|レーダー/.test(g))return 'radar';
 if(/数控|数値制御/.test(g))return 'computer';
 if(/惯性|慣性/.test(g))return 'inertial';
 return 'direct';
}
export function navalPlan(u,deck=0,equipment){
 if(!known(u,'navy'))return null;
 const s=u.snapshot??u;
 if(s.special)return null;
 const {iconType,kind,type='',detection}=s.naval??{};
 const hull=templates.includes(iconType)?iconType:/^CV/i.test(type)?'carrier':/^(BB|BC|BBV)$/i.test(type)?'armored':'combat';
 const domain=['surface','submarine','air','land'].includes(kind)?kind:u.underwater?'submarine':'surface';
 const plan={hull,domain,size:bounded(u.sizeLevel??s.sizeLevel,5)||1,
   fore:[],mid:[],mid2:[],beam:[],aft:[],tail:[],bridge:[],deck:u.observationOwn===false?0:bounded(deck,6)};
 // Keep visual variants in the observed plan so all three viewing distances
 // agree. Temporary changes to the reconnaissance rules never rebuild a hull.
 if(/^[ASU]$/i.test(String(detection??'').trim()))plan.modern=true;
 const defs=equipment??new Map((s.equipmentSnapshots??[]).map(e=>[e.id,e]));
 for(const m of s.mounts??[]){
  const id=String(m.equipmentId??''),e=defs.get(m.equipmentId),count=bounded(m.count??1,1e6);
  if(!count||(!e&&!id.startsWith('eq-support-')&&id!=='eq-seaplane-catapult'))continue;
  const support=e?.kind==='support'||!!e?.supportEffect||id.startsWith('eq-support-')||id==='eq-seaplane-catapult';
  const key=e?.supportEffect||(m.equipmentId==='eq-seaplane-catapult'?'catapult':
    id.startsWith('eq-support-')?id.slice(11):'station');
  const row={kind:support?key:weaponShape(e.guidance),count,barrels:support?0:bounded(e.barrelCount,1000)||1,support};
  if(!support&&String(e.guidance).trim()==='平射'&&penetrationTier(e.penetration)>=2)row.railgun=true;
  plan[zoneOf(m.position)].push(row);
 }
 return plan;
}

// A role appears once, regardless of how many equipment rows feed that section.
// Command exists by rule even on formations with no explicit command devices.
export function armyPlan(u){
 if(!known(u,'army'))return null;
 const snapshot=u.snapshot??{},type=snapshot.army?.type??'infantry';
 const state=u.observationOwn===false?null:u.armyState?.sections;
 const mounts=new Set((snapshot.mounts??[]).map(m=>m.position));
 if(!mounts.size)mounts.add('戦闘');
 mounts.add('指揮');
 const sections=SECTIONS.map(n=>state?.length?state.some(s=>s.name===n&&s.hp>0):mounts.has(n));
 const ratio=Math.min(1,Math.max(0,(u.currentHp??snapshot.maxHp??1)/Math.max(1,snapshot.maxHp??1)));
 return {type,sections,rank:Math.ceil(ratio*3),size:u.sizeLevel??snapshot.sizeLevel??1};
}

const quantity=x=>Number.isSafeInteger(x)&&x>0?x:0;
const types=new Set(['land','carrier','seaplane','rotorcraft','drone','land-drone']);

export function airPlan(u,equipment){
 if(!known(u,'air'))return null;
 const s=u.snapshot,a=s?.aircraft;
 if(!a)return null;
 const size=Math.min(5,quantity(u.sizeLevel??s.sizeLevel)||1);
 const type=types.has(a.type)?a.type:'carrier';
 const engines=quantity(a.engines)||1;
 const selected=u.observationOwn===false?null:u.aircraftState?.activeLoadoutId;
 const load=selected?a.loadouts?.find(l=>l.id===selected):null;
 const eq=equipment??new Map((s.equipmentSnapshots??[]).map(e=>[e.id,e]));
 const mounts=[...(s.mounts??[]),...(load?.mounts??[]).map(m=>({...m,position:'掛載'}))];
 const slots=new Map();
 for(const g of u.observationOwn===false?[]:u.equipmentState?.groups??[]){
  let slot=slots.get(g.mountIndex);
  if(!slot)slots.set(g.mountIndex,slot={lost:0,used:0,fired:false});
  if(g.destroyed)slot.lost++;
  if(g.consumed||g.remainingAmmo===0||g.destroyed)slot.used++;
  if(g.lastUsedTurn!=null||g.consumed||g.remainingAmmo===0&&g.initialAmmo!==0||
     g.remainingAmmo!=null&&g.remainingAmmo<g.initialAmmo)slot.fired=true;
 }
 const active=[],defense=[],stores=[],pods=[];
 let payload=0,remaining=0,fired=false;
 for(const [index,m] of mounts.entries()){
  const e=eq.get(m.equipmentId)??{};
  const count=quantity(m.count),state=slots.get(index);
  const left=Math.max(0,count-(state?.used??0));
  const position=m.position;
  if(['主動武器','主动武器','自衛武器','自卫武器','active','defense'].includes(position)){
   const rack=/主動|主动|active/.test(position)?active:defense;
   const barrels=Math.min(4,quantity(e.barrelCount)||1);
   for(let j=0;j<count-(state?.lost??0)&&rack.length<6;j++)rack.push(barrels);
  }else if(position==='ポッド'||position==='pod'){
   const tank=/drop-tank|増槽|副油箱/.test([e.supportEffect,m.equipmentId,e.name].join(' '));
   for(let j=0;j<left&&pods.length<4;j++)pods.push(tank?'tank':'pod');
  }else if(/掛載|挂载|懸架/.test(position)){
   const label=[e.guidance,e.name].join(' ');
   const shape=/深水|爆雷|depth charge/i.test(label)?'bomb':/水中|水下|魚雷|鱼雷|torpedo/i.test(label)?'torpedo':
    /レーダー|数控|数値制御|雷达|ミサイル|导弹|火箭|missile|rocket|ロケット/i.test(label)?'missile':'bomb';
   payload+=count;remaining+=left;
   fired||=!!state?.fired;
   for(let j=0;j<left&&stores.length<6;j++)stores.push(shape);
  }
 }
 // Decide the bay from the original load, never convert a partly depleted
 // internal rack into external hardpoints. Support pods stay outside the bay.
 const bay=payload>6?(fired?'open':'closed'):null;
 if(bay)stores.length=0;
 const wing=size>=4||engines>4;
 const plan={type,size,engines,wing,active,defense,pods,stores,bay,payload,remaining};
 const agility=String(a.maneuverability??'').trim().match(/^(\d+(?:\.\d+)?)\s*R$/i);
 // The aircraft catalogue stores detection difficulty in the common naval
 // grade field. A temporary ECM modifier must never change the silhouette.
 if(/^S$/i.test(String(s.naval?.detection??'').trim()))plan.stealth=true;
 else if(!wing&&agility&&Number(agility[1])>=5)plan.forwardSwept=true;
 return plan;
}
