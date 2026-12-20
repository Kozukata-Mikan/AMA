import {NAVAL_SYMBOL_OPTIONS,navalSymbolFor} from '../js/naval-symbols.js?v=naval-formation-2';
import {ARMY_TYPES} from '../js/army.js';
import {AIRCRAFT_TYPES} from '../js/aircraft-template.js?v=self-sealing-1';
import {BUILDING_KINDS} from './building-runtime.js?v=facility-rules-1';
const label=(options,type)=>options.find(([id])=>type===id)?.[1];
export function contactClass(u){
 if(u.snapshot?.special)return '特殊部隊';
 if(u.projectileState)return null;
 switch(u.branch){
 case 'navy':return label(NAVAL_SYMBOL_OPTIONS,navalSymbolFor(u));
 case 'air':return label(AIRCRAFT_TYPES,u.snapshot?.aircraft?.type);
 case 'army':return label(ARMY_TYPES,u.snapshot?.army?.type);
 case 'building':return label(BUILDING_KINDS,u.snapshot?.building?.kind);
 }
}
