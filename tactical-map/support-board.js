import {decorateBoard} from './station-air.js';
import {locale} from '../js/locale.js';
import {controlRoom} from './control-room.js?v=5927';
import {armyDetails} from './army-runtime.js';
import {indexSupportRoster,filterSupportRoster} from './support-roster.js?v=5928';
import {conditionLabel,effectLabel,equipmentStatus,supportCompartments} from './support-condition.js';
import {SUPPORT_NAMES} from './support-equipment.js?v=visual-support-bridge-1';

function el(tag,text='',className=''){
 const element=document.createElement(tag);
 element.textContent=text;
 if(className)element.className=className;
 return element;
}
function button(text,action){
 const control=el('button',text);
 control.type='button';
 control.addEventListener('click',action);
 return control;
}
function supportEmblem(){
 const badge=el('span','','a49-emblem');
 badge.setAttribute('aria-hidden','true');
 badge.innerHTML=`<svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="2" focusable="false">
  <path d="M10 8H27M10 8V25M70 55V72H53M5 40H16M64 40H75M46 12A29 29 0 0 1 68 34M34 68A29 29 0 0 1 12 46"/>
  <path d="M33 20H47V33H60V47H47V60H33V47H20V33H33Z" stroke-width="3"/>
 </svg>`;
 return badge;
}
function metric(label,value){
 const box=el('div','','support-metric');
 box.append(el('small',label),el('strong',value));
 return box;
}
function effects(container,state,includeFlood=true){
 if(!state)return;
 for(const [key,title] of (includeFlood?[['fire','火災'],['flooding','浸水']]:[['fire','火災']])){
  const effect=state[key];
  const row=el('p',title+' · '+effectLabel(key,effect),effect?'support-alert':'');
  if(effect)row.append(el('small',`R${effect.acquiredTurn} 発生 · 損管失敗 ${effect.failedControls}回`));
  container.append(row);
 }
 if(state.lastResolvedTurn>0)container.append(el('small',`直近の損管判定 R${state.lastResolvedTurn}`));
}
function partCard(part,names){
 const card=el('article','','support-part'),head=el('header');
 head.append(el('strong',part.label));
 if(part.status)head.append(el('span',(part.condition?'設備 · ':'')+part.status,part.status==='正常'?'support-ok':'support-alert'));
 card.append(head);
 if(part.condition){
  const row=el('p'),box=el('span','','section-chip');
  box.style.backgroundColor=part.condition.color;
  row.append(box,part.condition.label);
  card.append(row);
  if(part.hazards.length){
   const list=el('p');
   const zh={'火災':'起火','浸水':'进水','深刻な火災':'严重起火','深刻な浸水':'重度进水','火災（制御不能）':'起火（失控）','浸水（制御不能）':'进水（失控）'};
   for(const item of part.hazards){
    if(list.childNodes.length)list.append(' · ');
    list.append(el('span',locale==='zh'?(zh[item]??item):item,item.includes('浸水')?'wet5':'hot5'));
   }
   card.append(list);
  }
 }
 if(part.hp!=null){
  const bar=el('progress');bar.max=part.maxHp||1;bar.value=part.hp;
  card.append(el('p',`耐性 ${part.hp} / ${part.maxHp} · 損失 ${part.maxHp-part.hp}`),bar);
 }
 if(part.damagedTurn)card.append(el('small','損傷 R'+part.damagedTurn));
 effects(card,part.effects,false);
 // Collapse identical groups while preserving distinctions between damaged and intact installations.
 const entries=new Map();
 for(const g of part.equipment){
  const status=equipmentStatus(g),name=names.get(g.equipmentId)??g.equipmentId,key=JSON.stringify([g.equipmentId,status]);
  if(!entries.has(key))entries.set(key,{name,status,count:0});
  entries.get(key).count++;
 }
 for(const {name,status,count} of entries.values()){
  const line=el('div','','support-equipment-line');
  line.append(el('span',name+' ×'+count),el('small',status,status==='損傷'||status==='完全破損'?'support-alert':''));
  card.append(line);
 }
 if(!entries.size)card.append(el('small','配置装備なし'));
 return card;
}
const phases={start:'ラウンド開始',movement:'移動',special:'特殊',end:'ラウンド終了',pas:'PAS'};
export function mountSupportBoard(store,sections){
 const entry=el('details');entry.dataset.workflowPanel='support';entry.dataset.toolCategory='progress';entry.open=true;
 const dialog=el('dialog','','aviation-board support-board');dialog.setAttribute('aria-label','支援管制センター');
 const open=button('支援管制センターを開く',showBoard);
 entry.append(el('summary','支援装備・損管'),open);document.querySelector('aside').append(entry);
 const header=el('header','','aviation-board-head'),round=el('span');
 header.append(supportEmblem(),el('h2','支援管制センター'),round,button('閉じる',()=>dialog.close()));
 const stats=el('div','','support-stats'),grid=el('div','','support-grid');
 const fleet=el('section','','support-column'),search=el('input'),filter=el('label'),check=el('input'),roster=el('div','','support-roster');
 search.type='search';search.placeholder='ユニット名・編隊名を検索';search.setAttribute('aria-label',search.placeholder);
 check.type='checkbox';filter.append(check,' 要対応のみ');
 const formation=el('select'),resultCount=el('small');
 formation.setAttribute('aria-label','編隊で絞り込み');formation.className='support-formation';
 resultCount.setAttribute('role','status');
 const rosterFilter=el('div','','support-filter');rosterFilter.append(filter,resultCount);
 fleet.append(el('h3','自陣営ユニット'),search,formation,rosterFilter,roster);
 const detail=el('section','','support-column'),unitTitle=el('h3'),condition=el('div','','support-condition'),parts=el('div','','support-parts');
 detail.append(unitTitle,condition,parts);
 const actions=el('section','','support-column'),tabs=el('div','','support-tabs'),actionBody=el('div','','support-action-body'),activeTasks=el('div');
 actions.append(el('h3','支援操作'),tabs,actionBody,activeTasks);
 grid.append(fleet,detail,actions);dialog.append(header,stats,grid);document.body.append(dialog);
 const room=controlRoom(dialog);
 let selected='',tab=0,mountedKey=null,unmount=null,visibleCount=80;
 const tabButtons=['救助・損管・補給・防雷網','気泡幕・傍受・機雷・気球','電子戦・フレア','発煙・照明','輸送庫・上陸・浮橋・空挺降下'].map((label,i)=>{
  const b=button(label,()=>{tab=i;refresh();});tabs.append(b);return b;
 });
 let previousTab,taskScene,taskUnit,preset;
 function renderActions(unit,scene){
  if(previousTab!==tab){
   tabButtons.forEach((b,i)=>b.setAttribute('aria-pressed',String(tab===i)));
   previousTab=tab;
  }
  const key=JSON.stringify([selected,tab]);
  if(key!==mountedKey){
   unmount?.();unmount=null;mountedKey=key;actionBody.replaceChildren();
   if(unit){
    // Only reuse the friendly roster for the exact observed snapshot.
    unmount=sections[tab](store,actionBody,()=>selected,snapshot=>snapshot===indexedScene?index:null,preset);
    const panel=actionBody.querySelector('details');panel.open=true;panel.querySelector('summary').hidden=true;
   }
  }
  if(taskScene===scene&&taskUnit===unit)return;
  taskScene=scene;taskUnit=unit;
  activeTasks.replaceChildren();
  if(!unit)return;
  const legacy=(scene.rescueTasks??[]).map(task=>({...task,providerId:task.rescuerId}));
  const tasks=[...(scene.supportRuntime?.tasks??[]),...legacy].filter(t=>t.status==='active'&&[t.providerId,t.targetId].includes(selected));
  activeTasks.append(el('h4','進行中の支援　'+tasks.length));
  if(!tasks.length)activeTasks.append(el('small','任務なし'));
  for(const t of tasks){
   const peer=scene.instances.find(u=>u.instanceId===(selected===t.targetId?t.providerId:t.targetId));
   const task=el('div','','support-route');
   const start=selected===t.targetId?peer:unit,end=selected===t.targetId?unit:peer;
   task.append(el('small',(SUPPORT_NAMES[t.kind]??'設備修復')+'　·　R'+t.startedTurn+' 開始'),
     el('strong',start?.name??'—'),el('span','→'),el('strong',end?.name??'—'));
   activeTasks.append(task);
  }
 }
 let indexedScene=null,index,rendered=null;
 // Prepare the first large roster only when there is enough idle time.
 // A later turn or a different observer must never see these candidates.
 // No background work on each turn, no speculative controls or map events.
 const prepared=new WeakMap();
 const idle=globalThis.requestIdleCallback?.(deadline=>{
  if(indexedScene||!dialog.isConnected||document.hidden)return;
  const snapshot=store.getSceneSnapshot();
  const count=snapshot.instances.length;
  if(count>=500&&deadline.timeRemaining()>6+count*.004)
   prepared.set(snapshot,indexSupportRoster(snapshot));
 });
 // Append new rows in small layout groups. Existing rows keep their DOM,
 // measured heights and keyboard focus when the next 80 become visible.
 function appendRows(shown,buttons){
  const end=Math.min(visibleCount,shown.length);
  for(let i=buttons.size;i<end;){
   const block=i?el('div'):document.createDocumentFragment(),last=Math.min(i+16,end);
   if(i){
    block.style.contentVisibility='auto';
    block.style.containIntrinsicBlockSize='auto '+(last-i)*62+'px';
   }
   for(;i<last;i++){
    const u=shown[i];
    const b=button('',()=>{selected=u.instanceId;refresh();});b.setAttribute('aria-pressed',String(selected===u.instanceId));
    if(index.damaged.has(u.instanceId))b.classList.add('needs-attention');
    b.append(el('strong',u.name),el('small',`${conditionLabel(u)} · 耐性 ${u.currentHp} / ${u.snapshot.maxHp}`));
    b.append(el('small',index.members.get(u.instanceId).group.label||'編隊なし'));block.append(b);buttons.set(u.instanceId,b);
   }
   roster.append(block);
  }
  if(shown.length>end){
   const more=button('さらに表示（残り '+(shown.length-end)+'）',event=>{
    more.remove();visibleCount+=80;
    appendRows(shown,buttons);
    if(!event.detail)buttons.get(shown[end].instanceId)?.focus();
   });
   roster.append(more);
  }
 }
 function showBoard(){
  refresh(true);
  room.show();
 }
 function refresh(opening=false){
  if(!dialog.open&&opening!==true)return;
  const scene=store.getSceneSnapshot();
  const fresh=scene!==indexedScene;
  if(fresh){
   index=prepared.get(scene)??indexSupportRoster(scene);indexedScene=scene;
   prepared.delete(scene);
   const previous=formation.value;
   formation.replaceChildren(new Option('すべての編隊',''),...index.options.map(g=>
    new Option(`${g.label}（${g.total}・要対応 ${g.attention}）`,g.id)));
   if(index.options.some(g=>g.id===previous))formation.value=previous;
  }
  const key=JSON.stringify([formation.value,search.value,check.checked]);
  if(rendered?.scene===scene && rendered.key===key && rendered.selected===selected){
   renderActions(rendered.unit,scene);
   return;
  }
  const {own,damaged}=index;
  const reuse=rendered?.scene===scene && rendered.key===key;
  const shown=reuse?rendered.shown:filterSupportRoster(index,formation.value,search.value,check.checked);
  const unit=(reuse?index.members.get(selected)?.unit:shown.find(u=>u.instanceId===selected))??shown[0];
  selected=unit?.instanceId??'';
  if(fresh){
   round.textContent=`R${scene.turn.number} · ${phases[scene.turn.phaseId]??scene.turn.phaseId.replace('order-','次序 ')}`;
   const {fire,flooding,sinking}=index;
   stats.replaceChildren(metric('自陣営',own.length),metric('要対応',damaged.size),metric('火災',fire),metric('浸水',flooding),metric('沈没寸前',sinking.length));
  }
  let buttons;
  if(reuse){
   buttons=rendered.buttons;
   buttons.get(rendered.selected)?.setAttribute('aria-pressed','false');
   buttons.get(selected)?.setAttribute('aria-pressed','true');
  }else{
   resultCount.textContent=`該当 ${shown.length} ユニット`;
   roster.replaceChildren();
   buttons=new Map();
   appendRows(shown,buttons);
   if(!shown.length)roster.append(el('p','該当ユニットなし'));
  }
  condition.replaceChildren();parts.replaceChildren();unitTitle.textContent=unit?.name??'ユニット未選択';decorateBoard(unitTitle,unit,scene);
  if(unit){
   condition.append(metric('耐性',`${unit.currentHp} / ${unit.snapshot.maxHp}`),metric('耐性損失',Math.max(0,unit.snapshot.maxHp-unit.currentHp)),metric('状態',conditionLabel(unit)));
   if(unit.shipState?.effects){const block=el('div','','support-effects');effects(block,unit.shipState.effects);condition.append(block);}
   const names=new Map((unit.snapshot.equipmentSnapshots??[]).map(e=>[e.id,e.name]));
   const compartments=supportCompartments(unit);
   if(unit.armyState)parts.append(el('p',armyDetails(unit).join(' ／ '),'support-wide'));
   if(unit.branch==='navy')parts.append(el('small','耐性は艦全体の値です。■ は区画の健全度を示します。損壊した区画の設備は復旧できません。','support-wide'));
   for(const part of compartments)parts.append(partCard(part,names));
   if(!compartments.length)parts.append(el('small','部位別の配置設備なし'));
  }
  rendered={scene,key,selected,unit,buttons,shown};
  renderActions(unit,scene);
 }
 function updateFilter(){visibleCount=80;roster.scrollTop=0;rendered=null;refresh();}
 search.addEventListener('input',updateFilter);check.addEventListener('change',updateFilter);
 formation.addEventListener('change',updateFilter);
 open.addEventListener('deck-open',e=>{
  search.value='';formation.value='';check.checked=false;tab=0;
  // Preserve the ordinary deck-open string contract. A map designation
  // selects a task and its recipient in the same, full-featured board.
  preset=e.detail?.providerId?e.detail:null;
  selected=preset?.providerId??e.detail;
  if(preset)mountedKey=null;
  try{showBoard()}finally{preset=null}
 });
 const unsubscribe=store.subscribe(refresh);
 dialog.addEventListener('close',()=>{if(dialog.open)return;unmount?.();unmount=null;mountedKey=null;});
 return ()=>{
  if(idle!=null)globalThis.cancelIdleCallback(idle);
  unsubscribe();unmount?.();dialog.remove();entry.remove();room.dispose();
 };
}
