import {confirmOrder} from './confirm-order.js?v=5930r413';
import {railChange,changePage} from './station-air.js';
import {sourceText} from '../js/locale-dom.js';
import {STEPS} from './simulation-workflow-ui.js';
import {pickProjectedTerrainPoint} from './terrain-picking.js';
import {sampleTerrain} from './terrain-data.js';
import {supportCapacity,SUPPORT_NAMES,inSupportRange} from './support-equipment.js?v=visual-support-bridge-1';
import {needsSupport,supportLimit} from './simulation-support.js?v=visual-support-bridge-1';

const el=(tag,text='',className='')=>Object.assign(document.createElement(tag),{textContent:text,className});
const by=id=>document.getElementById(id);
const button=(title,action,cls='')=>Object.assign(el('button',title,cls),{type:'button',onclick:action});
const labels=['開始','移動','次序5','次序4','次序3','次序2','次序1','PAS','特殊','終了'];
const icons={
 progress:'M3 6h18M3 12h12M3 18h7M17 15l4 3-4 3z',
 movement:'M3 11 21 3l-8 18-2-8z',
 attack:'M12 2v6m0 8v6M2 12h6m8 0h6M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0',
 units:'M12 3 3 8l9 5 9-5zM3 12l9 5 9-5M3 16l9 5 9-5',
 formations:'M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4',
 aviation:'M12 2l2 7 8 5v2l-9-2v5l3 2-4-1-4 1 3-2v-5l-9 2v-2l8-5z',
 support:'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z',
 reference:'M4 3h16v18H4zM8 8h8M8 12h8M8 16h4'
};
function glyph(d){
 const ns='http://www.w3.org/2000/svg',s=document.createElementNS(ns,'svg'),p=document.createElementNS(ns,'path');
 s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');p.setAttribute('d',d);s.append(p);return s;
}
export function mountCommandDeck(store,{deck,svg,screenPoint,view,roster,selectUnit,selected}){
 const scene=()=>store.getSceneSnapshot(),body=document.body,header=body.querySelector(':scope>header');
 const aside=document.querySelector('main.workspace>aside'),toolbar=header.querySelector('.toolbar');
 const rail=el('nav','','cd-rail'),footer=el('footer','','cd-footer'),menu=el('div','','cd-menu');
 const toast=el('div','','cd-toast'),hint=el('span','','cd-selected');
 const abort=new AbortController(),listen=(node,event,fn)=>node.addEventListener(event,fn,{signal:abort.signal});
 let timeout,busy=false,stop=false;
 function notify(text){
  if(!text)return;
  toast.textContent=text;toast.hidden=false;clearTimeout(timeout);
  timeout=setTimeout(()=>toast.hidden=true,5200);
 }
 toast.setAttribute('role','status');toast.hidden=menu.hidden=true;
 toast.onclick=()=>toast.hidden=true;
 body.classList.add('cd','cd-fold');
 const more=el('details','','cd-more'),sheet=el('div');
 more.append(el('summary','作戦 ▾'),sheet);
 for(const id of ['back','export','showRoundBattleReport','showBattleReport','endSimulation'])sheet.append(by(id));
 for(const b of header.querySelectorAll(':scope>button:not(.fleet-status-open)'))sheet.prepend(b);
 toolbar.append(header.querySelector('.fleet-status-open'),more);
 header.prepend(el('b','AMA','cd-brand'));
 header.append(hint);
 sheet.onclick=e=>{if(e.target.closest('button'))more.open=false;};
 const switches=new Map();
 function syncRail(){
  const show=!body.classList.contains('cd-fold');
  for(const [key,b] of switches){
   const value=String(show&&by('tool-tab-simulation-'+key)?.getAttribute('aria-selected')==='true');
   if(b.getAttribute('aria-pressed')!==value)b.setAttribute('aria-pressed',value);
  }
 }
 function fold(){railChange(aside,true);syncRail();}
 function reveal(key,target){
  if(key==='attack'||key==='progress')deck.endReview?.();
  const opened=railChange(aside,false);
  by('tool-tab-simulation-'+key).click();
  if(!opened)changePage(by('tool-pane-simulation-'+key));
  if(target){
   for(let n=target;n&&n!==aside;n=n.parentElement)if(n.tagName==='DETAILS')n.open=true;
   target.scrollIntoView({block:'center',behavior:'instant'});
  }
 }
 deck.weapon=(u,id)=>{
  reveal('attack',deck.actor);deck.aim(u);
  const box=aside.querySelector('[data-weapon-group="'+CSS.escape(id)+'"]');
  if(!box||box.disabled)throw Error('現在この装備は選択できません。');
  if(!box.checked)box.click();
  aside.querySelector('[data-weapon-group="'+CSS.escape(id)+'"]')?.scrollIntoView({block:'center'});
 };
 const close=button('×',fold,'cd-close');close.setAttribute('aria-label','操作欄を閉じる');
 aside.querySelector('.tool-search').append(close);
 const support=aside.querySelector('[data-workflow-panel="support"] button');
 const aviation=aside.querySelector('.aviation-board-open');
 for(const [key,title] of Object.entries({progress:'進行',movement:'移動',attack:'攻撃',units:'部隊',formations:'編隊',aviation:'航空',support:'支援',reference:'資料'})){
  const b=button(title,()=>{
   if(key==='support')return support.click();
   if(key==='aviation')return aviation.click();
   if(b.getAttribute('aria-pressed')==='true')fold();else reveal(key);
  });
  b.dataset.command=key;
  b.prepend(glyph(icons[key]));rail.append(b);
  if(!['support','aviation'].includes(key))switches.set(key,b);
 }
 listen(aside,'click',syncRail);
 const focus=button('地図のみ',()=>{const enabled=body.classList.toggle('cd-clean');focus.textContent=enabled?'操作を表示':'地図のみ';},'cd-focus');
 focus.title='Tab キーでは通常のフォーカス移動、Esc で操作に戻る';
 const round=el('b','','cd-round'),steps=el('div','','cd-steps'),count=el('span','','cd-count');
 const action=button('',()=>{if(busy){stop=true;action.textContent='停止中…';return;}currentAction();},'cd-next');
 const options=el('details','','cd-options'),settings=el('div'),until=el('select');
 const onward=el('input');onward.type='checkbox';
 const onwardLabel=el('label','交戦がなければ次の次序も処理');onwardLabel.prepend(onward);
 const run=button('指定段階まで結算',()=>sequence(true));
 settings.append(onwardLabel,el('small','連続結算の終点（含む）'),until,run,el('small','交戦・エラー・中断時に停止。特殊段階には進行操作を行いません。'));
 options.append(el('summary','連続 ▴'),settings);
 const nodes=STEPS.map((s,i)=>{
  const b=button(labels[i],()=>reveal(s.group==='attack'?'attack':s.group==='movement'?'movement':'progress',
   s.group==='attack'?deck.actor:aside.querySelector('[data-stage="'+s.group+'"]')));
  if(/^次序[1-5]$/.test(labels[i]))b.replaceChildren(el('span','次序'),el('b',labels[i].at(-1),'phase-number'));
  b.title=s.label+'の操作を表示';steps.append(b);return b;
 });
 const recover=button('中断の処理',()=>reveal('progress',by('recoverPhase')),'cd-recover');
 footer.append(round,steps,count,recover,options,action);
 body.append(rail,footer,menu,toast,focus);
 let phase='',review=null;
 // The settlement commits the next slot atomically. While inspecting the result,
 // keep the dial on its numbered order. The action still names the next slot.
 const strip=body.querySelector('.engagement-nav');
 if(strip)listen(strip,'ama-review-order',event=>{
  if(review===event.detail)return;
  review=event.detail;
  sync();
 });
 function sync(){
  menu.hidden=true;
  const s=scene(),id=s.turn.phaseId,i=STEPS.findIndex(t=>t.id===id),ended=store.getSimulationStatus().ended;
  const combat=STEPS[i]?.group==='attack';
  round.textContent='R '+s.turn.number;
  const shown=review?STEPS.findIndex(step=>step.id===review):i;
  nodes.forEach((b,j)=>{b.classList.toggle('done',j<shown);b.setAttribute('aria-current',j===shown?'step':'false');});
  const orders=combat||id==='movement'?store.getOwnPhaseOrders():null;
  count.textContent=orders===null?(id==='end'?'+30 分':''):'自軍命令 '+orders;
  recover.hidden=!store.canRecoverBlockedCommand?.();
  if(phase!==id){
   phase=id;until.replaceChildren();
   if(combat)for(let j=i;j<=7;j++)until.append(new Option(labels[j],String(j)));
   until.value='7';
  }
  run.disabled=until.disabled=!combat||busy||ended;
  if(!busy)action.textContent=ended?'推演終了':({start:'移動開始',movement:'移動確定',special:'特殊処理',end:'次ラウンドへ'}[id]??labels[i]+' 結算')+'　›';
  action.disabled=ended||i<0||stop;
  syncRail();selection();
 }
 function selection(){
  const u=scene().instances.find(v=>v.instanceId===selected());
  hint.classList.toggle('many',!!roster.selected.size);
  hint.textContent=roster.selected.size?'選択 '+roster.selected.size+' 部隊':u?.name??'';
 }
 async function sequence(explicit){
  const start=scene(),from=STEPS.findIndex(s=>s.id===start.turn.phaseId),end=explicit?Number(until.value):7;
  if(busy||from<2||from>7||end<from||end>7)return;
  options.open=false;
  if(!await confirmOrder('sequence',labels[from]+' ～ '+labels[end]+' を全陣営分、順に結算します。各段階の結果を保存します。交戦が表示されたら停止します。未保存の計画は実行されません。'))return;
  busy=true;body.classList.add('engagement-sequence');action.textContent='連続停止';aside.inert=true;rail.inert=true;header.inert=true;sync();
  let rev=start.revision;
  try{
   for(let i=from;i<=end&&!stop;i++){
    const s=scene();
    if(s.revision!==rev||s.turn.phaseId!==STEPS[i].id||s.turn.number!==start.turn.number||store.canRecoverBlockedCommand?.())break;
    const result=await deck.settleOne(true);
    if(!result?.empty||store.getSimulationStatus().ended)break;
    rev=result.revision;
    if(!explicit&&i<end&&store.getOwnPhaseOrders(STEPS[i+1].id))break;
    await new Promise(resolve=>setTimeout(resolve,150));
   }
  }finally{body.classList.remove('engagement-sequence');busy=stop=false;aside.inert=rail.inert=header.inert=false;sync();}
 }
 function currentAction(){
  const id=scene().turn.phaseId;
  options.open=false;
  if(id==='start')deck.begin.click();
  else if(id==='movement')deck.resolve.click();
  else if(id==='special'||id==='end')deck.finishPhase.click();
  else if(onward.checked)sequence(false);
  else deck.executeBatch.click();
 }
 const watch=new MutationObserver(changes=>{
  for(const c of changes){
   const n=c.target;
   // A settled attack already has its own receipt on the glass. Leave
   // the complete text in Progress, and keep regular toasts for failures.
   if(n===deck.phaseOutput&&n.dataset.received){toast.hidden=true;continue;}
   if(n===by('status')&&n.classList.contains('error'))continue;
   if(n===deck.movementStatus&&/移動段階でのみ|最大移動距離/.test(sourceText(n)))continue;
   if(!n.textContent&&n===deck.saveFeedback&&sourceText(toast).startsWith('未保存'))toast.hidden=true;
   notify(n.textContent);
  }
 });
 for(const n of [deck.phaseOutput,deck.saveFeedback,deck.movementStatus,by('status')])watch.observe(n,{childList:true});
 const selectedWatch=new MutationObserver(selection);selectedWatch.observe(by('unitInfo'),{childList:true});
 listen(document,'roster-selection-change',selection);
 function rightClick(e){
  e.preventDefault();menu.hidden=true;
  if(busy)return;
  const s=scene(),id=s.turn.phaseId,ended=store.getSimulationStatus().ended;
  const icon=e.target.closest('[data-instance-id]'),u=s.instances.find(v=>v.instanceId===icon?.dataset.instanceId);
  const actor=s.instances.find(v=>v.instanceId===selected()&&v.observationOwn);
  const screen=screenPoint(e),ground=!icon&&pickProjectedTerrainPoint(s.terrain,{x:(screen.x-view.x)/view.scale,y:(screen.y-view.y)/view.scale});
  const point=ground?{x:+ground.x.toFixed(3),y:+ground.y.toFixed(3),z:Math.max(0,sampleTerrain(s.terrain,ground.x,ground.y).surface)}:null;
  const name=u?.observationLevel==='identified'?u.name:icon?'未識別':point?'X '+point.x+'　Y '+point.y:'地図';
  menu.replaceChildren(el('strong',name));
  function add(label,fn,reason=''){
   const b=button(label,async()=>{menu.hidden=true;try{const msg=await fn();if(typeof msg==='string')notify(msg);}catch(err){notify(err.message);}});
   if(reason){b.disabled=true;b.title=reason;}
   menu.append(b);
  }
  const attack=/^(order-[1-5]|pas)$/.test(id);
  if(u){
   add('部隊情報',()=>{selectUnit(u.instanceId);reveal('units',by('unitInfo'));});
   if(u.observationOwn){
    add('選択する',()=>selectUnit(u.instanceId));
    if(!ended&&id==='movement'){
     add('移動設定',()=>{selectUnit(u.instanceId);icon.dispatchEvent(new MouseEvent('click',{bubbles:true}));reveal('movement',deck.resolve);});
     if(s.movementPlans.some(p=>p.memberIds.includes(u.instanceId)))add('移動計画を取消',()=>deck.move(u,null,false));
    }
    if(!ended&&attack)add('攻撃装備を選択',()=>{selectUnit(u.instanceId);reveal('attack',deck.actor);return deck.aim(u);});
    add('支援・損管',()=>support.dispatchEvent(new CustomEvent('deck-open',{detail:u.instanceId})));
    if(supportCapacity(u,'parking-stand')||supportCapacity(u,'runway')||supportCapacity(u,'catapult')||u.snapshot?.building?.kind==='airport')
     add('航空管制盤',()=>aviation.dispatchEvent(new CustomEvent('deck-open',{detail:u.instanceId})));
    if(actor&&actor!==u&&!ended&&id==='special'){
     for(const [kind,label] of Object.entries(SUPPORT_NAMES)){
      if(!supportLimit(actor,kind)||!needsSupport(u,kind))continue;
      add(actor.name+' → '+label,async()=>{await store.startSupport({providerId:actor.instanceId,targetId:u.instanceId,kind});return label+'を開始しました。';},inSupportRange(actor,u)?'':'支援範囲外');
     }
    }
   }else if(!ended&&actor&&attack&&u.observationLevel==='identified'){
    add(actor.name+' → 攻撃目標に指定',()=>{reveal('attack',deck.actor);return deck.aim(actor,u);});
   }
  }else if(point&&actor&&!ended){
   if(id==='movement'){
    const batch=roster.selected.has(actor.instanceId);
    add((batch?'選択 '+roster.selected.size+' 部隊':actor.name)+' をここへ移動',()=>deck.move(actor,point,batch));
    if(s.movementPlans.some(p=>p.memberIds.includes(actor.instanceId)))add('移動計画を取消',()=>deck.move(actor,null,batch));
   }
   if(attack)add(actor.name+' → 爆心を指定',()=>{reveal('attack',deck.actor);return deck.aim(actor,null,point);});
  }
  if(!u&&!actor&&point)add('先に自軍ユニットを選択',()=>{},'地図上の自軍ユニットをクリック');
  add('編隊管制',()=>by('openFormationBoard').click());
  add('地図全体を表示',()=>by('fit').click());
  menu.hidden=false;
  menu.style.left=Math.max(4,Math.min(e.clientX,innerWidth-menu.offsetWidth-6))+'px';
  menu.style.top=Math.max(4,Math.min(e.clientY,innerHeight-menu.offsetHeight-6))+'px';
  menu.querySelector('button:enabled')?.focus({preventScroll:true});
 }
 listen(svg,'contextmenu',rightClick);
 listen(document,'pointerdown',e=>{for(const d of [more,options])if(!d.contains(e.target))d.open=false;if(!menu.contains(e.target))menu.hidden=true;});
 listen(document,'keydown',e=>{
  if(e.key!=='Escape'||document.querySelector('dialog[open]'))return;
  if(!menu.hidden)menu.hidden=true;
  else if(more.open||options.open)more.open=options.open=false;
  else if(body.classList.contains('cd-clean'))focus.click();
  else fold();
 });
 const unsub=store.subscribe(sync);sync();
 return ()=>{abort.abort();watch.disconnect();selectedWatch.disconnect();unsub();clearTimeout(timeout);stop=true;};
}
