// Only pass contacts identified by the acting side to combat scoring.
// Reservations are local to one side and one simultaneous volley.
import {getMaximumCannonHitCredits} from './cannon-damage-runtime.js?v=car-return-1';
import {resolveNumericDamage} from './numeric-damage-runtime.js?v=car-return-1';
import {parseDamageRule} from './weapon-damage-rule.js?v=visual-support-bridge-1';
import {readFiringArc} from './weapon-firing-arc.js?v=blast-area-1';
import {readWeaponProfile} from './weapon-profile-runtime.js?v=visual-support-bridge-1';
export const gap=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
export function assess(actor,target,profile,armor,reserved,threat){
 const rule=parseDamageRule(profile),inertial=profile.guidance==='inertial';
 const hp=Math.max(1,target.currentHp??1),equipment=rule.kind==='equipment';
 let damage=0;
 if(rule.kind==='cannon'){
   damage=getMaximumCannonHitCredits(profile.penetration,inertial?armor.strengthArmor:armor.armor)*profile.fullAmmoCost/3;
 }else if(!equipment){
   damage=resolveNumericDamage({powerRule:profile.powerRule,hitCount:profile.fullAmmoCost,
     penetration:profile.penetration,armor:armor.armor,inertial,strength:armor.strength,strengthRemaining:armor.strength}).hpDamage;
 }
 // Discount perfect salvos; never sample the settlement RNG here.
 const expected=damage*.5,remaining=Math.max(1,hp-reserved);
 const status=target.shipState?.status;
 const air=target.aircraftState||target.projectileState||target.altitude>0;
 const priority=profile.pasOnly&&air?35:0;
 const role=target.snapshot?.naval?.iconType;
 const value=role==='carrier'?8:role==='auxiliary'?3:0;
 const armored=['tank','heavy','cruiser','spg'].includes(target.snapshot?.army?.type);
 const specialty=actor.snapshot?.army?.type==='at'&&armored||actor.snapshot?.army?.type==='sam'&&air?18:0;
 const effect=equipment?Math.min(12,rule.power*3):Math.min(20,expected*4)+Math.min(1,expected/remaining)*10;
 const score=40+priority+value+specialty+effect+(threat?16:0)-12*gap(actor,target)/Math.max(1,profile.range)
   -(status==='sinking'?45:status==='heavy'?7:0)-(reserved>=hp?85:0)
   -(!equipment&&!damage?40:0);
 return {score,expected};
}
export function usableGuns(unit,turn){
 const guns=[];
 for(const g of unit.equipmentState?.groups??[]){
  if(unit.armyState&&!unit.armyState.sections.some(p=>p.name===g.position&&p.hp>0))continue;
  if(g.damaged||g.destroyed||g.lastUsedTurn===turn)continue;
  const e=unit.snapshot.equipmentSnapshots.find(x=>x.id===g.equipmentId);
  if(e?.kind!=='weapon')continue;
  const p=readWeaponProfile(e,g);
  if(!p.issues.length&&!p.large&&!p.pasOnly&&g.remainingAmmo>=p.fullAmmoCost)guns.push({g,p});
 }
 return guns;
}
export function arcValue(unit,point,heading,target,guns){
 const actor={...unit,...point,heading},range=gap(actor,target);
 let score=0;
 for(const {g,p} of guns){
  if(range>p.range)continue;
  try{readFiringArc(actor,g,target);score+=Math.min(4,p.fullAmmoCost)}catch{/* outside this sector */}
 }
 return Math.min(1,score/6);
}
export function selectContact(origin,contacts,previous){
 const cost=t=>gap(origin,t)*(previous===t.instanceId ? 0.85 : 1);
 return contacts.reduce((a,b)=>cost(b)<cost(a)?b:a);
}
