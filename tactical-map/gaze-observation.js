// The two receivers differ in framing, captions and mesh budget only. Consume
// a projected observation, never raw saves or unobserved equipment state.
import {gazeForm,spatialSymbol} from './unit-icon-renderer.js?v=5930r32';
export function observedModel(u,z,decks,models=true){
 const known=u.observationLevel==='identified',own=known&&u.observationOwn;
 if(!known&&!['classified','shadow'].includes(u.observationLevel))return null;
 const ship=known?u.shipState:null;
 const fx=own?ship?.effects:null;
 const fire=known&&(u.observedEffects?.fire||fx?.fire||own&&u.buildingState?.slots?.some(s=>s.effects?.fire));
 const wreck=ship?.status==='sunk';
 return {
  id:u.instanceId,x:u.x,y:u.y,z:known?z:0,heading:known?(u.heading??0):0,
  name:u.observationLevel==='shadow'?'未識別':u.name,
  observationLevel:u.observationLevel,side:known?u.side:'unknown',
  form:known&&models?gazeForm(u,decks.get(u.instanceId)):null,
  symbol:known?spatialSymbol(u):{shadow:true},air:known&&u.branch==='air',
  heavy:known&&!wreck&&(ship?.status==='heavy'||u.aircraftState?.status==='heavy')&&!u.underwater,
  fire:!!fire&&!wreck,flood:!!fx?.flooding&&!wreck,wreck
 };
}
