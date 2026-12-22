import {supportGroups} from './electronic-warfare.js?v=visual-support-bridge-1';
import {supportCapacity} from './support-equipment.js?v=visual-support-bridge-1';
import {sampleTerrain} from './terrain-data.js';
import {navalKind,isSubmerged} from './naval-kind.js';

export const boats={'boat':'舟艇','dock-boat':'船坞舟艇'};
export const landingRadius=12.5;
export function landingCost(type,unit){
 const hp=unit.currentHp,size=unit.sizeLevel??unit.snapshot?.sizeLevel;
 if(!Number.isInteger(hp)||hp<=0)return Infinity;
 if(type==='dock-boat')return Number.isInteger(size)&&size>=1&&size<=4?1:Infinity;
 return type==='boat'?Math.ceil(hp/2):Infinity;
}
export function readyBoats(host,type,turn){
 return supportGroups(host,type).filter(g=>g.lastUsedTurn!==turn);
}
export function landingError(scene,host,point){
 if(host.branch!=='navy'||!['surface','submarine'].includes(navalKind(host))||isSubmerged(host)||
    !['sea','shallow'].includes(sampleTerrain(scene.terrain,host.x,host.y).kind))
   return '海域・浅海の水上からのみ上陸できます。';
 if(!supportCapacity(host,'transport-hold'))return '使用可能な輸送庫が必要です。';
 if(!Number.isFinite(point?.x)||!Number.isFinite(point?.y))return '上陸地点のX・Yを指定してください。';
 if(Math.hypot(point.x-host.x,point.y-host.y)>landingRadius+1e-8)return '上陸地点は12.5マス以内です。';
 if(sampleTerrain(scene.terrain,point.x,point.y).kind!=='land')return '陸地を指定してください。';
 return '';
}
// Suggest the closest half-grid point. Manual coordinates use the exact terrain.
export function suggestShore(terrain,host){
 let best=null,min=Infinity;
 for(let i=-25;i<=25;i++)for(let j=-25;j<=25;j++){
   const d=i*i+j*j;
   if(d>625||d>=min)continue;
   const x=host.x+i/2,y=host.y+j/2;
   if(sampleTerrain(terrain,x,y).kind==='land'){best={x,y};min=d}
 }
 return best;
}
export function launchBoats(scene,host,selected,type,point){
 const error=landingError(scene,host,point);
 if(error)throw Error(error);
 const required=selected.reduce((sum,u)=>sum+landingCost(type,u),0);
 if(!Number.isFinite(required))throw Error('上陸対象を確認してください。船坞舟艇は体型1～4のみです。');
 const groups=readyBoats(host,type,scene.turn.number);
 if(groups.length<required)throw Error(boats[type]+'が不足しています。必要 '+required+'組 / 使用可能 '+groups.length+'組');
 for(const g of groups.slice(0,required))g.lastUsedTurn=scene.turn.number;
 return {x:point.x,y:point.y};
}
