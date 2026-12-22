import {supportCapacity} from './support-equipment.js?v=visual-support-bridge-1';
export const listening=u=>!u.electronicState?.reconDisabled&&supportCapacity(u,'signal-listener')>0;
export const activeCurtains=scene=>(scene.instances??[]).filter(u=>u.bubbleCurtain&&u.bubbleCurtain.turn===scene.turn?.number).flatMap(u=>u.bubbleCurtain.points);
export const insideCurtain=(fields,u)=>fields.some(c=>Math.hypot(c.x-u.x,c.y-u.y)<=150+1e-7);
export function screened(fields,profile,actor,target){
 return profile.underwater===true && (insideCurtain(fields,actor)||insideCurtain(fields,target));
}
