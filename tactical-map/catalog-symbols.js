import {starPath} from '../js/special.js';
import {armyPath,ARMY_TYPES} from '../js/army.js';
import {getGuidanceKind,getGuidanceLabel} from './weapon-profile-runtime.js?v=visual-support-bridge-1';
import {AIRCRAFT_TYPES} from '../js/aircraft-template.js?v=self-sealing-1';
const shape=d=>({tag:'path',d,fill:'currentColor',stroke:'none'});
const line=d=>({tag:'path',d,fill:'none',stroke:'currentColor','stroke-width':3,'stroke-linecap':'round','stroke-linejoin':'round'});
const PLANE='M0 -30 L6 -7 L26 7 L26 13 L5 6 L4 19 L12 24 L12 28 L0 24 L-12 28 L-12 24 L-4 19 L-5 6 L-26 13 L-26 7 L-6 -7 Z';
export const ROTORCRAFT_PATH='M 0 -21 L 7 -17 L 9 -3 L 4 9 L 2 23 L 8 26 L 8 29 L -8 29 L -8 26 L -2 23 L -4 9 L -9 -3 L -7 -17 Z M -25 -18 L 25 8 M -22 13 L 22 -23';
const DRONE='M0 -29 L7 -10 L27 13 L24 18 L5 10 L4 23 L0 26 L-4 23 L-5 10 L-24 18 L-27 13 L-7 -10 Z';
const RUNWAY=line('M-24 33 H24 M-17 30 V36 M17 30 V36');
const RADIO=line('M16 -26 Q25 -33 34 -26 M20 -21 Q25 -25 30 -21 M25 -16 h.1');
const WEAPONS={
 lobbed:[shape('M-28 20 L-22 8 L18 -24 L25 -16 L-12 14 L-8 25 L-28 25 Z')],
 direct:[shape('M-28 9 L-21 -4 L28 -4 L28 5 L-10 5 L-6 24 L-28 24 Z')],
 inertial:[shape('M-5 -19 L-13 -27 L-13 -13 L-7 -9 L-7 12 Q-7 23 0 29 Q7 23 7 12 L7 -9 L13 -13 L13 -27 L5 -19 Z')],
 ray:[line('M-25 -27 L22 22 M-29 -18 L10 21 M-16 -30 L23 9 M15 25 L27 25 L27 13'),shape('M27 27 L13 22 L22 13 Z')],
 radar:[line('M0 -28 A28 28 0 1 1 -28 0 M0 -18 A18 18 0 1 1 -18 0 M0 0 L20 -20 M-28 0 H28 M0 0 V28'),shape('M-3 -3 H3 V3 H-3 Z')],
 computer:[line('M-5 -28 A23 23 0 1 0 18 -5 M-5 -17 A12 12 0 1 0 7 -5 M-5 -5 L9 -19 M-23 -5 H-5 V15 M6 8 Q19 -5 32 8 M11 14 Q19 6 27 14 M16 20 Q19 17 22 20'),shape('M17 25 H21 V29 H17 Z')]
};
// Support roles use line drawings so similar equipment names remain distinct.
const SUPPORT_MARKS = {
 'bubble-launcher':'M-26 23H26 M-13 12a6 6 0 1 0 0-12 6 6 0 1 0 0 12M10 8a9 9 0 1 0 0-18 9 9 0 1 0 0 18M-8 -15a5 5 0 1 0 0-10 5 5 0 1 0 0 10',
 'signal-listener':'M-26 -13Q-17 22 11 8L-26 -13M-7 5L-7 24M-19 24H7M-8 -3L4 -21M11 -18Q18 -16 19 -9M12 -28Q28 -25 29 -9',
 'pontoon':'M-29 -9H29 M-29 4H29 M-22 -9V4M-5 -9V4M12 -9V4 M-29 18Q-22 11 -15 18T0 18T15 18T30 18',
 'repair-station':'M-25 15L1 -9Q-3 -30 16 -26L8 -16L16 -8L26 -17Q30 3 9 0L-17 26Z',
 'damage-control-station':'M-23 -17L0 -27L23 -17V2Q22 18 0 29Q-22 18 -23 2Z M0 -11V13M-12 1H12',
 'supply-station':'M-25 -14L0 -26L25 -14V13L0 26L-25 13ZM-25 -14L0 -1L25 -14M0 -1V26M-12 -20L13 -8V3',
 'transport-hold':'M-28 25V-12L0 -27L28 -12V25ZM-16 25V-6H16V25M-16 4H16M-16 15H16',
 'harbor-net':'M-26 -23H26V23H-26ZM-26 0H26M0 -23V23M-26 -23L26 23M-26 23L26 -23',
 'boat':'M-29 0H29L18 16H-16ZM-14 0V-13H10L18 0M-23 26H23',
 'dock-boat':'M-29 -7H29L22 16H-22ZM-14 -7V-23H14V-7M-11 -23L11 -7M-23 26H23',
 'runway':'M-12 -29H12V29H-12ZM0 -22V-13M0 -5V5M0 13V22',
 'parking-stand':'M-25 -25H25V25H-25ZM-8 15V-15H3C16 -15 16 1 3 1H-8',
 'control-tower':'M-15 27V-1H15V27M-21 -2L-27 -17H27L21 -2ZM0 -17V-30',
 'catapult':'M-27 -12H27M-27 0H27M-22 -6V20M22 -6V20M-4 -24L9 -18L-4 -12',
 'drop-tank':'M0 -30Q-20 -8 -6 21L-14 29H14L6 21Q20 -8 0 -30ZM-9 9H9',
 'searchlight':'M-24 1L-12 -15L3 -4L-9 12ZM-13 12V23M-24 23H0M-8 -16L20 -31M5 -5L30 -9M6 -10L26 -21',
 'smoke-generator':'M-24 19H4V29H-24ZM-16 9C-37 -11 -18 -23 -6 -14C-1 -37 25 -31 21 -9C37 -1 22 16 12 8C5 -1 -8 -5 -8 9',
 'flare':'M-16 21L3 -9M-5 25L11 -6M-24 14L-4 -16M10 -31V-11M0 -21H20M2 -29L18 -13M18 -29L2 -13',
 'observation-balloon':'M0 12C-30 -8 -20 -28 0 -28C20 -28 30 -8 0 12ZM-6 18H6V27H-6Z',
 'mine':'M0 -17a17 17 0 1 0 .1 0M0 -28V-17M0 17V28M-28 0H-17M17 0H28M-20 -20L-12 -12M20 20L12 12M-20 20L-12 12M20 -20L12 -12',
 'mine-guard':'M-24 -17L0 -28L24 -17V0Q24 17 0 29Q-24 17 -24 0ZM-14 -13L14 13M14 -13L-14 13',
 'rato':'M-7 4V-12L0 -27L7 -12V4ZM-6 12L0 28L6 12M-16 -2V17M16 -2V17',
 'electronic-warfare-pod':'M-29 0H-18L-9 -23L3 21L12 -12L19 0H29',
 'ground-crew':'M-22 23V11Q-22 -4 0 -4Q22 -4 22 11V23ZM0 -9a10 10 0 1 0 -.1 0',
 'night-observation':'M9 -26A27 27 0 1 0 26 9Q-15 16 9 -26ZM15 -17V-3M8 -10H22',
 'spotter':'M-26 11L-17 -18H-5L-1 11M1 11L6 -18H18L27 11M-5 -5H6M-13 24A13 13 0 1 0 -13.1 24M14 24A13 13 0 1 0 13.9 24',
 'preparation-area':'M-27 -8V-25H-9M9 -25H27V-8M27 8V25H9M-9 25H-27V8M-14 1L-3 11L15 -10',
 'remote-station':'M-18 27L0 -8L18 27M-9 11H9M-14 -23Q-27 -9 -14 2M14 -23Q27 -9 14 2M-6 -17Q-13 -10 -6 -4M6 -17Q13 -10 6 -4'
};
/** Catalog-only vector symbols. Never infer weapon rules from the appearance. */
export function catalogSymbol(item){
 if(item?.special||item?.branch==='special')return {label:'特殊',parts:[{...shape(starPath(item)),transform:'scale(2.5)'}]};
 if(item?.branch==='army')return {label:ARMY_TYPES.find(([k])=>k===item.army?.type)?.[1]??'歩兵',parts:[{...line(armyPath(item)),transform:'scale(2.5)','stroke-width':1.25}]};
 if(item.branch==='air'){
  const type=item.aircraft?.type??'carrier',parts=[shape(type==='drone'||type==='land-drone'?DRONE:PLANE)];
  if(type==='rotorcraft')return {label:'回転翼機',parts:[line(ROTORCRAFT_PATH)]};
  if(type==='carrier')parts.push(line('M17 18 V29 Q17 35 24 35 Q31 35 31 28 M13 22 H21'));
  if(type==='land'||type==='land-drone')parts.push(RUNWAY);
  if(type==='seaplane')parts.push(shape('M-17 12 H-11 V25 Q-14 30 -17 25 Z M11 12 H17 V25 Q14 30 11 25 Z'),line('M-27 33 Q-20 28 -13 33 T1 33 T15 33 T29 33'));
  if(type==='drone'||type==='land-drone')parts.push(RADIO);
  return{label:AIRCRAFT_TYPES.find(([id])=>id===type)?.[1]??'航空機',parts};
 }
 if(item.kind==='support'&&Object.hasOwn(SUPPORT_MARKS,item.supportEffect)) return {label:item.name,parts:[line(SUPPORT_MARKS[item.supportEffect])]};
 if(item.kind==='weapon'){
  const guidance=getGuidanceKind(item.guidance),parts=[...(WEAPONS[guidance?.id]??[line('M-18 -18 L18 18 M18 -18 L-18 18')])];
  if(guidance?.large){parts.splice(0,parts.length,shape('M-13 -20 L-21 -30 L-21 -11 L-13 -5 L-13 11 Q-13 25 0 32 Q13 25 13 11 L13 -5 L21 -11 L21 -30 L13 -20 Z'),{...line('M14 1 L28 -24 L39 1 Z M28 -16 V-8 M28 -3 h.1'),'stroke-width':2.5});}
  if(guidance?.underwater){parts.unshift(line('M-32 -32 Q-24 -37 -16 -32 T0 -32 T16 -32 T32 -32'));parts.push(line('M-25 29 Q-17 24 -9 29 T7 29 T23 29'));}
  return{label:getGuidanceLabel(item.guidance)||'引導方式未設定',parts};
 }
 return null;
}
export function drawCatalogSymbol(svg,item){const symbol=catalogSymbol(item);if(!symbol)return false;svg.setAttribute('data-catalog-symbol',item.branch==='air'?item.aircraft?.type??'carrier':item.guidance??'unknown');const title=document.createElementNS(svg.namespaceURI,'title');title.textContent=symbol.label;svg.append(title);for(const {tag,...attrs}of symbol.parts){const n=document.createElementNS(svg.namespaceURI,tag);n.setAttribute('style','vector-effect:none');for(const[k,v]of Object.entries(attrs))n.setAttribute(k,v);svg.append(n);}return true;}
