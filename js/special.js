export const STARS=[['5','五芒星'],['6','六芒星'],['7','七芒星']];
export function starPath(unit){
 const n=Number((unit.snapshot??unit).special?.star??5);
 return Array.from({length:2*n},(_,i)=>{
   const a=i*Math.PI/n,r=i%2?5.6:12;
   return (i?'L ':'M ')+(Math.sin(a)*r).toFixed(3)+' '+(-Math.cos(a)*r).toFixed(3);
 }).join(' ')+' Z';
}
export function normalizeSpecial(value={}){
 const s={star:'5',regular:true,flight:false,dive:false,training:'',...value};
 s.star=String(s.star);
 if(!STARS.some(([id])=>id===s.star)||![s.regular,s.flight,s.dive].every(v=>typeof v==='boolean')||!(s.regular||s.flight||s.dive))throw Error('星形と行動区分を1つ以上指定してください。');
 s.ceiling=s.flight?s.ceiling??100:null;
 if(s.flight&&(!Number.isFinite(s.ceiling)||s.ceiling<1))throw Error('上昇限度は1以上です。');
 s.maneuverability=s.flight?String(s.maneuverability??'').trim().toUpperCase():'';
 if(/^\d+$/.test(s.maneuverability))s.maneuverability+='R';
 if(s.maneuverability&&(!/^\d+R$/.test(s.maneuverability)||parseInt(s.maneuverability)>10000))throw Error('機動性は0R、1Rなどで指定してください。');
 return s;
}
export const specialZ=u=>u.depth>0?-u.depth:u.altitude??0;
export function setSpecialZ(u,z){
 const s=u.snapshot.special;
 if(!Number.isFinite(z)||(z>0&&(!s.flight||z<1||z>s.ceiling))||(z<0&&(!s.dive||z>-1))||(z===0&&!s.regular))throw Error('特殊ユニットの行動区分・上昇限度と高度が一致しません。');
 u.altitude=z>0?z:null;u.depth=Math.max(0,-z);u.underwater=z<0;

 return u;
}
export function specialPosition(u){
 const s=u.snapshot.special=normalizeSpecial(u.snapshot.special);
 const z=u.depth>0?-u.depth:u.altitude??(s.regular?0:s.flight?1:-1);
 return setSpecialZ(u,z);
}
export const specialDuel=u=>!!(u?.snapshot?.special?.maneuverability&&u.altitude>0&&!u.underwater&&!['sinking','sunk'].includes(u.shipState?.status));
export function specialRange(s){
 return [s.flight?'飛行 1～'+s.ceiling:'',s.regular?'通常 0':'',s.dive?'潜水 −1以下':''].filter(Boolean).join(' / ');
}
// Preserve the catalog branch on the snapshot. The simulation uses the ship
// runtime for damage, ammunition, support, movement and embarked aircraft.
export function initializeSpecialShip(u){
 if(u.branch!=='special'||!u.snapshot?.special)return;
 specialPosition(u);
 u.snapshot.naval.type||='特殊';
 u.branch='navy';
}
