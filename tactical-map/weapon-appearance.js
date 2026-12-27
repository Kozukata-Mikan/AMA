import {readArmorGrade} from './armor-runtime.js';

// The same band drives the fitted mount and the kick in a disclosed replay.
// Old catalogue entries may be incomplete while the player edits a weapon.
export function penetrationTier(value){
  if(!value)return 0;
  let grade;
  try{grade=readArmorGrade(value).grade}catch{return 0}
  if(!grade)return 0;
  return 'SU'.includes(grade)?3:'CBA'.includes(grade)?2:1;
}

// Record only visual categories, never an equipment snapshot or rolled damage.
export function weaponAppearance(weapon){
  const kickTier=penetrationTier(weapon.penetration);
  const guidance=weapon.guidance?.trim();
  // An unknown or unfilled grade is also recoil-free but must never gain the
  // three-round cue. Keep each water variant on its own submerged path.
  if((weapon.penetration===0||typeof weapon.penetration==='string'&&weapon.penetration.trim()==='0')&&
     /^(?:平射|抛射|拋射|雷达|レーダー|数控|数控誘導)(?:（水下）|\(水下\))?$/.test(guidance))
    return {kickTier,burst3:true};
  if(guidance==='平射'&&kickTier>=2)return {kickTier,railgun:true};
  if(guidance==='射线'||guidance==='射線'){
    const m=/^(?:威力\s*[:：]\s*)?(\d+(?:\.\d+)?)\s*(?:[（(]\s*(?:设备|設備|水下)\s*[）)])?$/.exec(String(weapon.powerRule??'').trim());
    if(m&&Number(m[1])>=10)return {kickTier,hotRay:true};
  }
  return {kickTier};
}
