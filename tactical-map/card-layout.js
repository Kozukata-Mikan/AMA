import {el,btn} from './workbench.js';
import {counterIcon} from './formation-board.js';
import {conditionLabel,supportCompartments} from './support-condition.js';
import {positionItemId} from './equipment-item-runtime.js?v=visual-support-bridge-1';
import {EQUIPMENT_HIT_ITEMS} from './equipment-damage-runtime.js?v=visual-support-bridge-1';
import {getFloodingMovementFactor} from './ship-effects-runtime.js?v=support-stations-1';

export function groupLabel(g){
 if(Number.isSafeInteger(g.groupIndex)&&g.groupIndex>=0)return '第'+(g.groupIndex+1)+'組';
 return Number.isSafeInteger(g.count)&&g.count>0?'×'+g.count:'数量未定';
}
export function layoutSections(u,sim){
 if(sim)return supportCompartments(u);
 const parts=new Map(),ship=u.branch==='navy'||u.snapshot.special;
 if(ship)for(const {id,label} of EQUIPMENT_HIT_ITEMS)parts.set(id,{label:id==='bridge'?'艦橋':label,equipment:[]});
 for(const g of u.snapshot.mounts??[]){
  let key=g.position||'その他';
  if(ship)try{key=positionItemId(key)}catch{/* Preserve nonstandard catalog positions as their own rows. */}
  if(!parts.has(key))parts.set(key,{label:key,equipment:[]});
  parts.get(key).equipment.push(g);
 }
 return [...parts.values()];
}
export function hazardCount(u,type){
 const effect=u.shipState?.effects?.[type];
 if(effect)return effect.zones?.length||1;
 return u.buildingState?.slots?.filter(s=>s.effects?.[type]).length??0;
}
export function accent(u){
 const v=u.shipState?.status??u.aircraftState?.status??u.buildingState?.status;
 if(['sunk','sinking','destroyed','heavy'].includes(v)||u.currentHp===0)return '#ff907e';
 return v==='moderate'||u.currentHp<u.snapshot.maxHp?'#ffd179':'#83eadc';
}
export function header(c,u,sim,path,coordinates,go){
 const {head,grip,root}=c,n=u.snapshot.naval??{},max=u.snapshot.maxHp,now=u.currentHp??max;
 root.style.setProperty('--state',accent(u));
 grip.textContent=c.template?'図鑑比較':path;
 grip.title=grip.textContent;grip.onclick=c.template?null:go;
 const title=el('div','','uc-title'),names=el('div');
 names.append(el('strong',u.name),el('small',[n.type,u.snapshot.name].filter(Boolean).join('  ·  ')));
 title.append(counterIcon(u),names,el('b',sim?conditionLabel(u):c.template?'図鑑':now===max?'健全':'初期損傷'));
 const life=el('div','','uc-life'),track=el('div','','uc-track');
 life.append(el('span',u.branch==='navy'?'全艦耐性':'耐性'),el('strong',now+' / '+max),track);
 const segments=Math.min(24,max);
 for(let i=0;i<segments;i++){
  const seg=el('i');
  seg.style.setProperty('--fill',Math.min(100,Math.max(0,100*(now/max*segments-i)))+'%');
  track.append(seg);
 }
 head.replaceChildren(title,life);
 const row=el('div','','uc-data');
 const speed=u.depth>0?n.submergedSpeedKnots??n.speedKnots:n.speedKnots;
 if(Number.isFinite(speed)){
  const factor=u.shipState?.effects?getFloodingMovementFactor(u.shipState.effects):1;
  row.append(el('span',(factor===1?'最大速力 ':'浸水補正後 ')+Number((speed*factor).toFixed(2))+' kt'));
 }
 if(!c.template)row.append(el('span',coordinates.replace(/\/\s*([\d.]+)°$/,(_,v)=>'方位 '+v.padStart(3,'0')+'°'),'uc-pos'));
 else row.append(el('span','体型 '+(u.sizeLevel??'—')));
 head.append(row);
 if(u.armyState){const m=el('progress');m.max=u.snapshot.army.morale;m.value=u.armyState.morale;head.append('士気 '+m.value+' / '+m.max,m)}
}
export function damage(c,u,sim,refresh,weapon){
 const parts=layoutSections(u,sim),heading=el('div','','uc-heading'),grid=el('div','','uc-parts');
 heading.append(el('strong',sim?'区画の状態':'区画の配置'));
 if(sim){
  const f=hazardCount(u,'fire'),w=hazardCount(u,'flooding');
  heading.append(el('span','火災 '+f+'　/　浸水 '+w,f||w?'uc-warn':''));
 }else heading.append(el('span','初期配置'));
 c.body.append(heading,grid);
 if(!parts.length){c.body.append(el('p','配置区画なし'));return}
 const score=p=>p.hazards?.length||p.effects?.fire?3:p.status&&p.status!=='正常'?2:p.condition&&p.condition.label!=='健全'?1:0;
 const selected=parts[c.part]??parts.reduce((a,b)=>score(b)>score(a)||!score(a)&&!score(b)&&!a.equipment.length&&b.equipment.length?b:a);
 parts.forEach((p,i)=>{
  const b=btn('',()=>{c.part=i;refresh()});
  const hot=score(p)===3,broken=score(p)===2;
  b.className=hot?'uc-hot':broken?'uc-broken':'';
  b.setAttribute('aria-pressed',String(p===selected));
  const state=p.hazards?.join('・')||(p.effects?.fire?'火災':broken?p.status:p.condition?.label??p.status??'正常');
  const color=p.condition?.label==='健全'?'#83eadc':p.condition?.color??(broken?'#ffc66a':'#83eadc');
  b.style.setProperty('--health',color);
  const value=sim?state+(p.hp!=null?' '+p.hp+'/'+p.maxHp:''):p.equipment.length?p.equipment.length+' 配置':'装備なし';
  b.append(el('span',p.label),el('b',value));
  b.title=[p.label,p.condition?.label,p.status,...p.hazards??[]].filter(Boolean).join(' · ');
  grid.append(b);
 });
 const p=selected,bad=p.equipment.filter(g=>g.destroyed||g.damaged).length;
 c.body.append(el('strong',[p.label,p.condition?.label,p.status&&'設備 '+p.status,bad?bad+' 組故障':'',...p.hazards??[]].filter(Boolean).join('  /  '),'uc-detail'));
 if(!p.equipment.length)c.body.append(el('small','この区画に配置装備はありません。'));
 for(const g of p.equipment)weapon(g);
}
