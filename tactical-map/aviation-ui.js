import {locale} from '../js/locale.js';
import {t as localized} from '../js/locale.js';
import {controlRoom} from './control-room.js?v=5927';
import {createFlightMissionEditor} from './flight-mission-ui.js?v=5928';
import {mountAirshipBaseUI} from './aviation-base-ui.js?v=5928';
import {isAirshipBase} from './aviation-services.js?v=visual-support-bridge-1';
import {buildAviationDeck} from './aviation-deck.js?v=visual-support-bridge-1';
import {aviationRunways} from './aviation-operations.js?v=visual-support-bridge-1';
import {supportCapacity} from './support-equipment.js?v=visual-support-bridge-1';
import {drawCatalogSymbol} from './catalog-symbols.js?v=visual-support-bridge-1';
const el=(tag,text='',cls='')=>{const e=document.createElement(tag);e.textContent=text;e.className=cls;return e;};
const label=(text,control)=>{const l=el('label');l.append(el('span',text),control);return l;};
const reset=(c,options)=>{const old=c.value;c.replaceChildren(...options.map(([id,name])=>new Option(name,id)));if(options.some(([id])=>id===old))c.value=old;};
const MISSION={parked:'未整備',ready:'発進待機',launching:'離陸中',landing:'着陸中',airborne:'飛行中'};
export function mountAviationUI(store){
 const panel=el('details');panel.open=true;panel.dataset.toolCategory='progress';panel.dataset.workflowPanel='aviation';panel.append(el('summary','航空運用｜整備・離陸・着陸'));
 const open=el('button','航空管制盤を開く','aviation-board-open');open.type='button';const compact=el('p','','note');panel.append(el('p','格納庫 → 整備区 → 発進場所をカードで調整します。中隊ごとの一括選択・機数指定・掛載変更・離着陸を同じ画面で行えます。','note'),open,compact);document.querySelector('aside').append(panel);
 const baseDispose=mountAirshipBaseUI(store,panel);
 const dialog=el('dialog','','aviation-board');dialog.setAttribute('aria-label','航空管制盤');const head=el('div','','aviation-board-head'),close=el('button','閉じる'),host=el('select');close.type='button';host.setAttribute('aria-label','航空管制の母艦・飛行場');
 const time=el('p','','aviation-board-time'),stats=el('div','','aviation-board-stats'),toolbar=el('div','','aviation-board-filter'),search=el('input'),squadronFilter=el('select'),selectVisible=el('button','検索結果を一括選択'),clear=el('button','選択解除');search.type='search';search.placeholder='機体・中隊・掛載を検索';search.setAttribute('aria-label','航空カードを検索');squadronFilter.setAttribute('aria-label','中隊で絞り込み');selectVisible.type=clear.type='button';toolbar.append(search,squadronFilter,selectVisible,clear);
 const board=el('div','','aviation-board-zones'),selection=el('p','','aviation-board-selection'),actions=el('div','','aviation-board-actions'),message=el('p','','aviation-board-message');message.setAttribute('role','status');
 const lane=el('select'),loadout=el('select'),squadron=el('input');lane.setAttribute('aria-label','調整先の発進・着陸場所');loadout.setAttribute('aria-label','整備する掛載');loadout.append(new Option('現在の掛載を維持','__keep__'));loadout.value='__keep__';squadron.maxLength=100;squadron.placeholder='中隊名（空欄で所属解除）';
 const buttons=[],makeAction=(name,operation,extra=()=>({}))=>{const b=el('button',name);b.type='button';b.dataset.flightOp=operation;b.addEventListener('click',()=>execute(operation,extra()));buttons.push([operation,b,extra]);return b;};
 const stageRow=el('div','','aviation-board-action-row');stageRow.append(el('strong','配置'),makeAction('格納庫へ','stage',()=>({zone:'hangar'})),makeAction('整備区へ','stage',()=>({zone:'preparation'})),label('発進・着陸場所',lane),makeAction('発進場所へ','stage',()=>({zone:'runway',runwayId:lane.value})));
 const prepRow=el('div','','aviation-board-action-row');prepRow.append(el('strong','整備・編成'),label('掛載',loadout),makeAction('整備・掛載を確定','prepare',()=>loadout.value==='__keep__'?{}:{loadoutId:loadout.value||null}),label('中隊名',squadron),makeAction('中隊を割り当て','squadron',()=>({squadron:squadron.value})));
 const flightRow=el('div','','aviation-board-action-row');flightRow.append(el('strong','起降'),makeAction('選択機の離陸を指示','takeoff'),makeAction('選択機の着陸を指示','landing',()=>({runwayId:lane.value})),makeAction('離陸待ちを取り消す','cancel-takeoff'));
 actions.append(selection,stageRow,prepRow,flightRow,message);
 const route=el('details','','aviation-board-route');route.append(el('summary','選択機の航路計画（CAR / CAS / CAP）'));const notes=el('details','','aviation-board-notes');notes.append(el('summary','調整と容量のルール'),el('p','カードを選択し、機数を指定して操作します。格納庫・整備区・発進場所へはドラッグでも移せます。整備区に移すだけでは整備されません。「整備・掛載を確定」で回復します。整備区1組＝毎R9機。再配置で整備使用数は戻りません。同Rの整備済み未発進機は掛載だけ変更でき、追加の整備枠や航続・固定武器弾薬の回復はありません。滑走路27機・次R完了、RATO付きカタパルト3機・即時。着陸には先に発進待機機を移してください。水面起降は滑走路不要・各1R。離着陸中の機体は配置変更できません。中隊変更は出撃時の編成に適用し、練度・ACEを再生成しません。'));
 const losses=el('details');losses.append(el('summary','航空機の迷航・不時着記録'));const lossBody=el('div');losses.append(lossBody);head.append(el('h2','航空管制盤'),time,host,close);dialog.append(head,stats,toolbar,board,actions,route,notes,losses);document.body.append(dialog);
 const room=controlRoom(dialog);
 let data=null,busy=false,currentHost='',selected=new Set(),limits=new Map();
 const selectedPlanes=()=>selected.size&&data?data.planes.filter(p=>selected.has(p.instanceId)):[];
 const missionEditor=createFlightMissionEditor(store,()=>selectedPlanes().filter(p=>['parked','ready'].includes(p.aircraftState.mission)));route.append(missionEditor.panel);
 // A selection or a change of runway doesn't change the filtered roster.
 // Read the select once per filter change, even with thousands of squadrons.
 let visibleCards=[];
 function filterCards(){
  const squad=squadronFilter.value,query=search.value.trim().toLocaleLowerCase();
  return data?.zones.flatMap(z=>z.cards).filter(c=>
   (squad==='__none__'?!c.squadron:!squad||c.squadron===squad)&&
   (!query||[c.name,c.squadron,c.loadoutName,localized(c.name),localized(c.squadron),localized(c.loadoutName)].join(' ').toLocaleLowerCase().includes(query))
  )??[];
 }
 async function execute(operation,extra={}){if(busy||!selected.size)return;busy=true;updateActions();host.disabled=true;try{const ids=selectedPlanes().map(p=>p.instanceId);await store.dispatchAviation({hostId:host.value,aircraftIds:ids,operation,...extra});selected.clear();message.textContent=`${ids.length}機の操作を保存しました。`;}catch(e){message.textContent=e.message;}finally{busy=false;host.disabled=false;renderedScene=null;sync();}}
 function updateActions(){const planes=selectedPlanes(),ground=planes.length&&planes.every(p=>['parked','ready'].includes(p.aircraftState.mission)),scene=store.getSceneSnapshot(),locked=busy||scene.turn.phaseId!=='start'||!data?.operational||!planes.length;selection.textContent=planes.length?`選択：${planes.length}機 / 駐機枠 ${planes.reduce((n,p)=>n+p.snapshot.aircraft.engines,0)} / ${new Set(planes.map(p=>p.aircraftState.formationId??'中隊なし')).size}中隊（操作は全選択機に一括適用）`:'カードを選択してください。複数の中隊・機種をまとめて選べます。';for(const[op,b,extra]of buttons){b.disabled=locked||(['stage','squadron'].includes(op)?!ground||op==='stage'&&extra().zone==='runway'&&(!lane.value||planes.some(p=>!p.aircraftState.prepared||p.aircraftState.status!=='operational'||p.currentHp<p.snapshot.maxHp)):op==='prepare'?!ground||planes.some(p=>p.aircraftState.deckZone!=='preparation'||p.aircraftState.mission!=='parked'):op==='takeoff'?planes.some(p=>p.aircraftState.mission!=='ready'||p.aircraftState.status!=='operational'||p.currentHp<p.snapshot.maxHp):op==='landing'?planes.some(p=>p.aircraftState.mission!=='airborne'||Math.hypot(p.x-data.host.x,p.y-data.host.y)>(data.host.branch==='building'?25:12.5)+1e-7)||!lane.value:op==='cancel-takeoff'?planes.some(p=>p.aircraftState.mission!=='launching'||p.aircraftState.dueTurn!==scene.turn.number+1):false);}let hidden=0;
  if(planes.length&&(search.value.trim()||squadronFilter.value)){
   hidden=planes.length;
   for(const c of visibleCards)for(const p of c.planes)if(selected.has(p.instanceId))hidden--;
  }
  if(hidden)selection.textContent+=` / 絞込外の選択：${hidden}機`;const templates=[...new Map(planes.map(p=>[p.unitId,p.snapshot])).values()];if(templates.length>1)selection.textContent+=' / 複数機種の掛載は「維持・空載」から選択';reset(loadout,[['__keep__','現在の掛載を維持'],['','空載'],...(templates.length===1?templates[0].aircraft.loadouts.map(l=>[l.id,l.name]):[])]);missionEditor.panel.disabled=busy;missionEditor.sync();}
 function drawCard(c,container){const card=el('article','','aviation-air-card'),top=el('div','','aviation-card-top'),check=el('input'),quantity=el('input');card.dataset.aircraftCard=c.id;check.type='checkbox';check.setAttribute('aria-label',`${c.name} / ${c.squadron||'中隊なし'} / ${c.loadoutName} / ${c.planes.length}機を選択`);const n=c.planes.filter(p=>selected.has(p.instanceId)).length;check.checked=n>0;check.indeterminate=n>0&&n<c.planes.length;quantity.type='number';quantity.min='1';quantity.max=String(c.planes.length);quantity.step='1';quantity.value=String(n||c.planes.length);quantity.setAttribute('aria-label',`${c.name}の操作機数`);const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','-40 -40 80 80');svg.setAttribute('aria-hidden','true');drawCatalogSymbol(svg,{branch:'air',aircraft:c.snapshot.aircraft});top.append(check,svg,el('strong',c.name),el('b',`×${c.planes.length}`));
 const health=c.status==='heavy'?'大破':c.hp<c.maxHp?'損傷':'健全',state=c.mission==='parked'?(c.prepared?'整備済み':'未整備'):MISSION[c.mission];const line=el('div','','flight-state');
 line.append(el('strong',state),el('span',health+'　'+c.hp+' / '+c.maxHp,c.status==='heavy'||c.hp<c.maxHp?'aviation-card-warning':''));
 card.dataset.mission=c.mission;
 card.append(top,el('p',c.squadron||'中隊なし','aviation-card-squadron'),line,el('p','掛載　'+c.loadoutName));if(c.dueTurn)card.append(el('p',`R${c.dueTurn}開始時に完了`));if(c.mission==='airborne')card.append(el('p',`滞空 ${c.minAirTime}${c.minAirTime===c.maxAirTime?'':'〜'+c.maxAirTime}R / ${c.near?'着陸範囲内':`基地まで${Math.ceil(c.minDistance)}〜${Math.ceil(c.maxDistance)}マス`}`));card.append(el('p',c.task,'aviation-card-task'),label('操作機数',quantity));const refreshChoice=()=>{const value=Number(quantity.value);if(!Number.isSafeInteger(value)||value<1||value>c.planes.length){quantity.setCustomValidity(`1〜${c.planes.length}機を指定してください。`);for(const p of c.planes)selected.delete(p.instanceId);check.checked=false;card.classList.remove('selected');updateActions();quantity.reportValidity();return;}quantity.setCustomValidity('');for(const p of c.planes)selected.delete(p.instanceId);if(check.checked)for(const p of c.planes.slice(0,value))selected.add(p.instanceId);card.classList.toggle('selected',check.checked);updateActions();};check.addEventListener('change',refreshChoice);quantity.addEventListener('input',()=>{const value=Number(quantity.value);if(Number.isSafeInteger(value)&&value>=1&&value<=c.planes.length){check.checked=true;refreshChoice();}else{for(const p of c.planes)selected.delete(p.instanceId);check.checked=false;card.classList.remove('selected');quantity.setCustomValidity(`1〜${c.planes.length}機を指定してください。`);updateActions();}});quantity.addEventListener('change',()=>{check.checked=true;refreshChoice();});card.classList.toggle('selected',n>0);card.draggable=['parked','ready'].includes(c.mission)&&store.getSceneSnapshot().turn.phaseId==='start';card.addEventListener('dragstart',e=>{if(busy){e.preventDefault();return;}if(!c.planes.some(p=>selected.has(p.instanceId))){selected.clear();for(const p of c.planes)selected.add(p.instanceId);}e.dataTransfer.setData('application/x-ama-aircraft','deck');e.dataTransfer.effectAllowed='move';updateActions();});container.append(card);}
 function renderBoard(){visibleCards=filterCards();board.replaceChildren();if(!data){board.append(el('p',host.options.length?'母艦・飛行場を選択してください。':'自陣営に航空機を運用できる母艦・飛行場がありません。','aviation-no-base'));return;}const visible=new Set(visibleCards.map(c=>c.key));for(const zone of data.zones){const section=el('section','','aviation-deck-zone'+(zone.operational===false?' stopped':'')),heading=el('h3',`${zone.name} · ${zone.count}機`);section.dataset.deckZone=zone.id;section.append(heading);const hint=zone.kind==='preparation'?`今R整備 ${data.preparedUsed} / ${data.preparation}機（待機数の上限ではありません）`:zone.laneId?(zone.operational===false?'設備停止':zone.kind==='water'?'水上機専用・滑走路枠不要 / 各1R':`今R ${zone.use?.kind==='landing'?'着陸':zone.use?.kind==='takeoff'?'離陸':'未使用'} ${zone.use?.count??0} / ${zone.capacity}機 · ${zone.kind==='vertical'?'回転翼機専用・即時':zone.kind==='catapult'?'RATO必須・即時':'起降各1R'}${zone.ready?' / 着陸前に待機機の移動が必要':''}`):zone.kind==='hangar'?`全搭載機の駐機枠 ${data.occupied} / ${data.parking}（整備区・発進場所を含む）`:'帰投機・他基地からの受入可能機。範囲外の機体は先に接近してください。';section.append(el('p',hint,'aviation-zone-note'));const cards=zone.cards.filter(c=>visible.has(c.key)),limit=limits.get(zone.id)??60;const zoneSelect=el('button',`この区画を選択（${cards.reduce((n,c)=>n+c.planes.length,0)}機）`);zoneSelect.type='button';zoneSelect.disabled=!cards.length;zoneSelect.addEventListener('click',()=>{selected.clear();for(const c of cards)for(const p of c.planes)selected.add(p.instanceId);renderBoard();updateActions();});section.append(zoneSelect);for(const c of cards.slice(0,limit))drawCard(c,section);if(!cards.length)section.append(el('p','該当機なし','aviation-zone-empty'));if(cards.length>limit){const more=el('button',`さらに表示（残り${cards.length-limit}組）`);more.type='button';more.addEventListener('click',()=>{limits.set(zone.id,limit+60);renderBoard();});section.append(more);}if(['hangar','preparation'].includes(zone.kind)||zone.laneId&&zone.operational){section.addEventListener('dragover',e=>{if([...e.dataTransfer.types].includes('application/x-ama-aircraft')){e.preventDefault();section.classList.add('drop-target');}});section.addEventListener('dragleave',()=>section.classList.remove('drop-target'));section.addEventListener('drop',e=>{e.preventDefault();section.classList.remove('drop-target');if(e.dataTransfer.getData('application/x-ama-aircraft')==='deck')execute('stage',{zone:zone.laneId?'runway':zone.kind,runwayId:zone.laneId??null});});}board.append(section);}}
 // getSceneSnapshot is immutable and changes with revision or observer.
 // Reopening the same deck must not enumerate the fleet or rebuild cards.
 let hostScene,hosts,renderedScene;
 function sync(){
  const scene=store.getSceneSnapshot();
  if(scene!==hostScene){
   hostScene=scene;
   hosts=scene.instances.filter(h=>h.observationOwn&&!isAirshipBase(h)&&['navy','building'].includes(h.branch)&&(supportCapacity(h,'parking-stand')||aviationRunways(h).length||h.snapshot.building?.kind==='airport'));
   compact.textContent=`航空運用先 ${hosts.length} / DAY${scene.environment.day??1} ${scene.environment.time} / 整備・起降の登録はラウンド開始時`;
   renderedScene=null;
  }
  if(dialog.open)renderDeck(scene);
 }
 let choicesScene;
 function renderDeck(scene,destination){
  if(scene!==choicesScene){
   reset(host,hosts.map(h=>[h.instanceId,h.name]));
   choicesScene=scene;
  }
  if(destination!==undefined){
   host.value=destination?.id??destination;
   if(!host.value)return false;
   search.value='';squadronFilter.value='';
  }
  dialog.classList.toggle('no-bases',hosts.length===0);if(currentHost!==host.value){selected.clear();limits.clear();currentHost=host.value;}data=buildAviationDeck(scene,host.value);const valid=new Set(data?.planes.map(p=>p.instanceId));selected=new Set([...selected].filter(id=>valid.has(id)));time.textContent=`DAY${scene.environment.day??1} ${scene.environment.time} / R${scene.turn.number} / ${locale==='zh'?(scene.turn.phaseId==='start'?'可调度航空机':'仅查看，回合开始时可调度'):(scene.turn.phaseId==='start'?'航空調整可能':'閲覧のみ：航空調整はラウンド開始時')}${data&&!data.operational?(locale==='zh'?' / 母舰或设施航空功能已停用':' / 母艦・施設の航空機能停止'):''}`;stats.replaceChildren();if(data)for(const[name,value]of [['駐機枠',`${data.occupied} / ${data.parking}`],['今R整備',`${data.preparedUsed} / ${data.preparation}機`],['格納庫',data.zones.find(z=>z.kind==='hangar').count+'機'],['整備区',data.zones.find(z=>z.kind==='preparation').count+'機'],['発進場所',data.zones.filter(z=>z.laneId).reduce((n,z)=>n+z.count,0)+'機']]){const box=el('div');box.append(el('small',name),el('strong',value));stats.append(box);}reset(lane,(data?.zones??[]).filter(z=>z.laneId&&z.operational).map(z=>[z.laneId,`${z.name}${z.use?`（今R${z.use.kind==='landing'?'着陸':'離陸'}）`:''}`]));const formations=[...new Set((data?.planes??[]).map(p=>p.aircraftState.formationId??''))];reset(squadronFilter,[['','すべての中隊'],...formations.map(name=>[name||'__none__',name||'中隊なし'])]);if(destination?.squadron)squadronFilter.value=destination.squadron;
  renderBoard();updateActions();lossBody.replaceChildren(...(scene.aviationRuntime?.lossReports??[]).slice(-30).reverse().map(r=>el('p',`R${r.turnNumber} ${r.aircraftName??'自陣営の機体'} / ${r.kind==='navigation-loss'?'迷航':'不時着'} / ${r.rolls.map(h=>h?'表':'裏').join('・')} / ${(r.kind==='navigation-loss'?r.crashed:!r.success)?'墜落':'生還'}`)));
  renderedScene=scene;
  return true;
 }
 function showBoard(destination){
  const scene=store.getSceneSnapshot();
  if(scene!==hostScene)sync();
  // A card shortcut can point to the same host with a different filter.
  // In that case reuse the observed deck, including the selected planes.
  if(renderedScene===scene&&currentHost===host.value&&destination!==undefined&&
     currentHost===(destination?.id??destination)){
   const squad=destination?.squadron||'';
   if(search.value||squadronFilter.value!==squad){
    search.value='';squadronFilter.value=squad;
    renderBoard();updateActions();
   }
  }else if(destination!==undefined||renderedScene!==scene||currentHost!==host.value){
   if(!renderDeck(scene,destination)){dialog.close();return;}
  }
  room.show();
 }
 open.addEventListener('deck-open',e=>showBoard(e.detail));
 open.addEventListener('click',()=>showBoard());close.addEventListener('click',()=>dialog.close());host.addEventListener('change',sync);lane.addEventListener('change',updateActions);for(const c of [search,squadronFilter])c.addEventListener('input',()=>{renderBoard();updateActions();});clear.addEventListener('click',()=>{selected.clear();renderBoard();updateActions();});selectVisible.addEventListener('click',()=>{for(const c of visibleCards)for(const p of c.planes)selected.add(p.instanceId);renderBoard();updateActions();});const unsubscribe=store.subscribe(sync);sync();return()=>{unsubscribe();baseDispose();dialog.remove();panel.remove();room.dispose();};
}
