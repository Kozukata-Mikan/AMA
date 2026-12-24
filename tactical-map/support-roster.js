import {t as localized} from '../js/locale.js';
import {unitNeedsAttention} from './support-condition.js';
import {NO_FLEET} from './fleet-unit-selector.js?v=5920';

const searchable=value=>value.normalize('NFKC').toLowerCase().trim();
const searchNames=value=>searchable(value)+' '+searchable(localized(value));
const order=new Intl.Collator('ja');
export function indexSupportRoster(scene){
 const own=scene.instances.filter(unit=>unit.observationOwn&&!unit.projectileState);
 const groups=new Map(scene.groups.filter(group=>!group.observationForeign).map(group=>[group.id,group]));
 const counts=new Map(),paths=new Map(),members=new Map(),damaged=new Set();
 const sinking=[];
 let fire=0,flooding=0;
 function pathFor(id){
  if(paths.has(id))return paths.get(id);
  const path=[],seen=new Set();
  for(let group=groups.get(id);group&&!seen.has(group.id);group=groups.get(group.parentId)){
   seen.add(group.id);path.unshift(group);
  }
  const label=path.map(group=>group.name).join(' › ');
  const value={path,label,text:searchNames(label)};
  paths.set(id,value);return value;
 }
 for(const unit of own){
  const attention=Boolean(unitNeedsAttention(unit));
  if(attention)damaged.add(unit.instanceId);
  const path=pathFor(unit.groupId);
  members.set(unit.instanceId,{unit,group:path,name:searchNames(unit.name)});
  if(unit.shipState?.status==='sinking')sinking.push(unit);
  if(unit.shipState?.effects?.fire||unit.buildingState?.slots?.some(s=>s.effects?.fire))fire++;
  if(unit.shipState?.effects?.flooding)flooding++;
  const ids=path.path.length?path.path.map(group=>group.id):[NO_FLEET];
  for(const id of ids){
   if(!counts.has(id))counts.set(id,{id,label:id===NO_FLEET?'編隊なし':pathFor(id).label,total:0,attention:0});
   const count=counts.get(id);count.total++;if(attention)count.attention++;
  }
 }
 const options=[...counts.values()].sort((a,b)=>a.id===NO_FLEET?1:b.id===NO_FLEET?-1:order.compare(a.label,b.label));
 return {own,damaged,members,options,sinking,fire,flooding};
}
export function filterSupportRoster(index,groupId,query,attentionOnly){
 const term=searchable(query);
 if(!term&&!groupId&&!attentionOnly)return index.own;
 return index.own.filter(unit=>{
  if(attentionOnly&&!index.damaged.has(unit.instanceId))return false;
  const {group,name}=index.members.get(unit.instanceId);
  if(groupId===NO_FLEET&&group.path.length)return false;
  if(groupId&&groupId!==NO_FLEET&&!group.path.some(g=>g.id===groupId))return false;
  return name.includes(term)||group.text.includes(term)||(!group.path.length&&searchNames('編隊なし').includes(term));
 });
}
