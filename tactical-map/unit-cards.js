import {getFactionName} from '../js/faction-data.js';
import {sampleTerrain} from './terrain-data.js';
import {firingArcDefinition} from './weapon-firing-arc.js';
import {airshipCeiling,navalKind} from './naval-kind.js?v=catalog-layout-2';
import {el,btn} from './workbench.js';
import {conditionLabel,supportCompartments,equipmentStatus} from './support-condition.js';
import {counterIcon} from './formation-board.js';
import {supportCapacity} from './support-equipment.js?v=visual-support-bridge-1';
import {buildAviationDeck} from './aviation-deck.js?v=visual-support-bridge-1';
import {getShipDetailLines,readShipProfile} from './ship-runtime.js?v=recon-226';
import {armyDetails} from './army-runtime.js';
import {aircraftDetailLines,hasAircraftTemplate} from './aircraft-runtime.js?v=electronic-ballistic-1';
import {buildingDetailLines} from './building-runtime.js?v=facility-rules-1';
import {getObservationSide} from './simulation-features.js?v=visual-support-bridge-1';

const fmt=v=>Number.isFinite(v)?Number(v.toFixed(3)):'—';
const pos=(u,z)=>'X '+fmt(u.x)+'　Y '+fmt(u.y)+'　Z '+fmt(z)+'　 /　'+fmt(u.heading)+'°';
const branch={navy:'海軍',army:'陸軍',building:'施設',air:'航空機',special:'特殊'};
const fx=u=>[u.shipState?.effects?.fire||u.observedEffects?.fire||u.buildingState?.slots?.some(s=>s.effects?.fire)?'火災':'',u.shipState?.effects?.flooding||u.observedEffects?.flooding?'浸水':''].filter(Boolean);
const hp=u=>'耐性 '+(u.currentHp??u.snapshot.maxHp)+' / '+u.snapshot.maxHp;
const gear=u=>u.equipmentState?.groups??[];
const host=u=>['parking-stand','runway','catapult'].some(role=>supportCapacity(u,role))||u.snapshot?.building?.kind==='airport'||u.snapshot?.aviationComplement?.length;
export function flags(u){
 const result=fx(u),s=u.shipState,a=u.aircraftState,army=u.armyState;
 if(u.x==null)result.push('未配置');
 if(['heavy','sinking'].includes(s?.status)||a?.status==='heavy')result.push('大破・沈没寸前');
 if(gear(u).some(g=>g.damaged||g.destroyed)||Object.values(u.equipmentState?.itemDamage?.items??{}).some(g=>g.damaged||g.destroyed))result.push('設備故障');
 if(gear(u).some(g=>g.initialAmmo>0&&g.remainingAmmo===0))result.push('残弾なし');
 if(army&&(army.morale===0||army.disorder))result.push('士気崩壊');
 if(s?.status==='sinking'&&!s.rescueTaskId)result.push('救助待ち');
 if(a?.mission==='airborne'&&a.remainingAirTime<=2||army?.remainingEndurance===0||s?.remainingEndurance!=null&&s.remainingEndurance<=readShipProfile(u).enduranceBudget*.1)result.push('航続注意');
 return result;
}
function ancestry(s,u){
 const names=[];let id=u.groupId;
 while(id){const g=s.groups.find(g=>g.id===id);if(!g)break;names.unshift(g.name);id=g.parentId}
 return names.join(' / ')||'編隊なし';
}
function basic(u,s,sim){
 const d=u.snapshot,n=d.naval??d.aircraft??d.army??{},sp=d.special;
 const lines=[(u.side?({ally:'味方',enemy:'敵',neutral:'中立'})[u.side]+' · ':'')+getFactionName(u.faction??''),d.name+'  ·  '+(sp?'特殊':branch[u.branch]??'')+'  ·  体型 '+(u.sizeLevel??d.sizeLevel??'—')];
 if(u.x!=null&&(u.branch==='army'||n.kind==='land')){
  const tile=sampleTerrain(s.terrain,u.x,u.y);
  lines.push('地形 '+(tile.road?'道路 · ':'')+({land:'陸地',sea:'海',river:'河川',shallow:'浅海'}[tile.kind]??'—'));
 }
 if(sp)lines.push([sp.regular?'通常':'',sp.flight?'飛行 / 上限 '+sp.ceiling+' / '+sp.maneuverability:'',sp.dive?'潜水':''].filter(Boolean).join(' · '));
 if(sim){
  if(u.branch==='navy'){
   if(!sp&&navalKind(u)==='air')lines.push('上昇限度 '+airshipCeiling(u));
   if(n.submergedSpeedKnots!=null)lines.push('水中速力 '+n.submergedSpeedKnots+' kt');
   return lines.concat(getShipDetailLines(u,s.environment).filter(v=>!v.includes('【設備')&&!v.includes(' · ')));}
  if(u.armyState)return lines.concat(armyDetails(u));
  if(hasAircraftTemplate(u)){
   const a=u.aircraftState;
   if(a)lines.push('中隊 '+(a.formationId||'なし')+' · 搭載 '+(d.aircraft.loadouts?.find(o=>o.id===a.activeLoadoutId)?.name??'空載'));
   return lines.concat(aircraftDetailLines(u,s.turn.number));
  }
  if(u.branch==='building')return lines.concat(buildingDetailLines(u));
 }
 for(const [k,name] of Object.entries({type:'種別',speedKnots:'速力 kt',endurance:'航続',armor:'装甲',strength:'強度',detection:'探測',airRecon:'対空',seaRecon:'対海',aswRecon:'対潜',ceiling:'上限',morale:'士気'}))if(n[k]!=null)lines.push(name+'　'+n[k]);
 return lines;
}
export function mountCards(store,{svg,select,locate,height,deck}){
 const sim=!!deck,scene=store.getSceneSnapshot,cards=new Set(),abort=new AbortController();
 const listen=(node,type,fn)=>node.addEventListener(type,fn,{signal:abort.signal});
 const mini=btn('',()=>show(current)),find=el('dialog','','wb-dialog'),query=el('input'),filter=el('select'),results=el('div');
 let current='',hover='',top=35,side=getObservationSide(scene()),timer;
 const unit=id=>scene().instances.find(u=>u.instanceId===id);
 const valid=u=>u&&(!sim||u.observationLevel==='identified');
 const z=u=>u.x==null?null:height(u);
 const entry=btn('検索',()=>search());entry.title='部隊・編隊を検索 (Ctrl+F)';
 document.querySelector(sim?'body>header .toolbar':'.controls').prepend(entry);
 mini.className='uc-mini';mini.hidden=true;query.type='search';query.placeholder='部隊名・艦級・番号・編隊・中隊';
 for(const f of ['全状態',...sim?['大破・沈没寸前','火災','浸水','設備故障','残弾なし','航続注意','士気崩壊','救助待ち']:['未配置']])filter.add(new Option(f,f==='全状態'?'':f));
 find.append(btn('閉じる',()=>find.close()),el('h3','部隊検索'),query,filter,results);document.body.append(find,mini);
 const normal=v=>v.normalize('NFKC').toLowerCase();
 function search(text=''){query.value=text;filter.value='';find.showModal();list();query.focus()}
 function list(limit=100){
  const s=scene(),q=normal(query.value),groups=new Map(s.groups.map(g=>[g.id,g])),cache=new Map();
  function path(id){if(!groups.has(id))return '';if(!cache.has(id)){const g=groups.get(id);cache.set(id,path(g.parentId)+' / '+g.name)}return cache.get(id)}
  const rows=s.instances.filter(u=>valid(u)&&(!filter.value||(!sim||u.observationOwn)&&flags(u).includes(filter.value))&&normal([u.name,u.snapshot.name,u.snapshot.naval?.type,u.aircraftState?.formationId,path(u.groupId)].join(' ')).includes(q));
  results.replaceChildren(el('p',rows.length+' 件'));
  for(const u of rows.slice(0,limit))results.append(btn(u.name+' · '+ancestry(s,u)+'   '+(u.x==null?'未配置':hp(u)),()=>{find.close();jump(u);show(u.instanceId)}));
  if(rows.length>limit)results.append(btn('さらに表示',()=>list(limit+100)));
  if(!filter.value)for(const m of s.lastContacts??[])if(normal(m.name??'').includes(q))results.append(btn((m.name||'未識別')+' · 最終確認 R'+m.turn+' · '+pos(m,m.z),()=>{find.close();locate(m,m.z)}));
 }
 query.oninput=filter.onchange=()=>list();
 function jump(u){if(!u.aviationStored){select(u.instanceId);if(u.x!=null)locate(u,z(u))}}
 listen(document,'keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='f'&&!document.querySelector('dialog[open]')){e.preventDefault();search()}});
 function anchor(){
  if(mini.hidden)return;
  const icon=svg.querySelector('[data-instance-id="'+CSS.escape(mini.dataset.id)+'"]');
  if(!icon){mini.hidden=true;return}
  const b=icon.getBoundingClientRect();
  mini.style.left=Math.max(4,Math.min(innerWidth-mini.offsetWidth-6,b.left+b.width/2-mini.offsetWidth/2))+'px';
  mini.style.top=(b.top-mini.offsetHeight>65?b.top-mini.offsetHeight-9:Math.min(innerHeight-mini.offsetHeight-78,b.bottom+35))+'px';
 }
 function brief(){
  const u=unit(hover||current);mini.hidden=!u||!!u.aviationStored;
  if(mini.hidden)return;
  mini.dataset.id=u.instanceId;mini.disabled=!valid(u);
  const text=valid(u)?[u.name,hp(u),conditionLabel(u),...fx(u)].join('  ' )+'\n'+pos(u,z(u)):'未識別';
  mini.replaceChildren(el('span',text));if(valid(u))mini.append(el('b','詳細 ›'));mini.onclick=()=>show(u.instanceId);anchor();
 }
 const observer=new MutationObserver(anchor);observer.observe(svg.querySelector('#viewport'),{attributes:true,attributeFilter:['transform']});
 const iconId=e=>e.target.closest?.('[data-instance-id]')?.dataset.instanceId;
 listen(svg,'pointerover',e=>{const id=iconId(e);clearTimeout(timer);if(id&&!current)timer=setTimeout(()=>{hover=id;brief()},250)});
 listen(svg,'pointerout',()=>{clearTimeout(timer);if(hover){hover='';brief()}});
 listen(svg,'dblclick',e=>{const id=iconId(e);if(id&&valid(unit(id))){e.preventDefault();show(id)}});
 listen(document,'ama-template',e=>show(null,e.detail));
 function clamp(c){
  const box=c.root.getBoundingClientRect();
  c.root.style.left=Math.max(0,Math.min(innerWidth-box.width,box.left))+'px';
  c.root.style.top=Math.max(0,Math.min(innerHeight-box.height,box.top))+'px';
 }
 listen(window,'resize',()=>{for(const c of cards)clamp(c);brief()});
 function remove(c){c.resize.disconnect();c.root.remove();cards.delete(c)}
 function show(id,template){
  if(template&&sim||!template&&!valid(unit(id)))return;
  const match=[...cards].find(c=>id&&c.id===id);
  if(match){match.root.style.zIndex=++top;return}
  const root=el('aside','','uc-card'),handle=el('div','','uc-handle'),body=el('div','','uc-body'),head=el('div','','uc-head'),tabs=el('nav');
  const c={id,template,root,head,body,tabs,tab:'概要',locked:false,resize:new ResizeObserver(()=>clamp(c))};
  const lock=btn('位置固定',()=>{c.locked=!c.locked;lock.textContent=c.locked?'固定解除':'位置固定';root.style.resize=c.locked?'none':'both'});
  function step(delta){
   const u=unit(c.id),members=scene().instances.filter(v=>valid(v)&&v.groupId===u.groupId&&v.side===u.side);
   const next=members[(members.indexOf(u)+delta+members.length)%members.length];c.id=next.instanceId;jump(next);render(c);
  }
  const grip=el('strong',template?'⋮⋮　図鑑比較':'⋮⋮　部隊情報');handle.append(grip);
  if(!template)handle.append(btn('‹',()=>step(-1)),btn('›',()=>step(1)));
  handle.append(lock,btn('×',()=>remove(c)));
  root.append(handle,head,tabs,body);document.body.append(root);
  root.style.left=Math.max(4,innerWidth-(root.offsetWidth+12)*(cards.size%Math.max(1,Math.floor(innerWidth/(root.offsetWidth+12)))+1)-cards.size*4)+'px';
  root.style.top=64+cards.size%5*20+'px';root.style.zIndex=++top;
  cards.add(c);c.resize.observe(root);
  root.onpointerdown=()=>root.style.zIndex=++top;
  handle.onpointerdown=e=>{
   if(c.locked||e.button||e.target.closest('button'))return;
   const x=e.clientX-root.offsetLeft,y=e.clientY-root.offsetTop;
   handle.setPointerCapture(e.pointerId);handle.onpointermove=m=>{root.style.left=m.clientX-x+'px';root.style.top=m.clientY-y+'px';clamp(c)};
  };
  handle.onlostpointercapture=()=>handle.onpointermove=null;
  render(c);
 }
 function render(c){
  const s=scene(),u=c.template??unit(c.id);
  if(!valid(u)){remove(c);return}
  const {head,body,tabs}=c,old=body.scrollTop,own=!sim||u.observationOwn;
  const title=el('div','','uc-title');title.append(counterIcon(u),el('strong',u.name),el('span',conditionLabel(u)));
  head.replaceChildren(title);
  if(!c.template){
   const path=ancestry(s,u);
   head.append(btn(path,()=>search(u.groupId?path.split(' / ').at(-1):u.name)),el('div',pos(u,z(u)),'uc-pos'));
  }
  head.append(el('strong',[hp(u),...fx(u)].join('　')));
  const life=el('progress');life.max=u.snapshot.maxHp;life.value=u.currentHp??life.max;head.append(life);
  if(u.armyState){const m=el('progress');m.max=u.snapshot.army.morale;m.value=u.armyState.morale;head.append('士気 '+m.value+' / '+m.max,m)}
  const labels=['概要'];
  if(own){labels.push('装備');if(sim){labels.push('損害');if(host(u))labels.push('航空');labels.push('命令')}}
  if(!labels.includes(c.tab))c.tab='概要';
  tabs.replaceChildren(...labels.map(v=>{const b=btn(v,()=>{c.tab=v;body.scrollTop=0;render(c)});b.setAttribute('aria-pressed',String(c.tab===v));return b}));
  body.replaceChildren();
  const add=text=>body.append(el('div',text,'uc-line'));
  const equipment=new Map((u.snapshot.equipmentSnapshots??[]).map(t=>[t.id,t]));
  const open=(selector,id,squadron)=>document.querySelector(selector)?.dispatchEvent(new CustomEvent('deck-open',{detail:squadron?{id,squadron}:id}));
  function weapon(g){
   const e=equipment.get(g.equipmentId),d=el('details');
   d.append(el('summary',[g.position,e?.name??g.equipmentId,g.count?'×'+g.count:'第'+(g.groupIndex+1)+'組',g.remainingAmmo!=null?'残 '+g.remainingAmmo:'',equipmentStatus(g)].join('  ')));
   if(e)d.append(el('p',[e.guidance,e.range!=null?'射程 '+e.range:'',e.penetration!=null?'貫通 '+e.penetration:'',e.maxOrder?'次序 '+e.maxOrder:'',e.ceilingU!=null?'射高 '+e.ceilingU:''].filter(Boolean).join(' / ')));
   if(sim&&e?.kind==='weapon'&&/^(order-|pas)/.test(s.turn.phaseId))d.append(btn('攻撃設定へ',()=>{select(c.id);deck.weapon(u,g.id)}));
   body.append(d);
  }
  if(c.tab==='概要'){
   if(!c.template&&!u.aviationStored&&u.x!=null)body.append(btn('位置確認',()=>jump(u)));
   if(!own)add('識別済み · 公開情報のみ');
   for(const line of basic(u,s,sim))add(line);
   if(u.aircraftState){const a=u.aircraftState,h=unit(a.hostId??a.sortieHomeId);
    if(h){const distance=Math.hypot(u.x-h.x,u.y-h.y);add('母艦・基地 '+h.name+' · 距離 '+fmt(distance)+' マス');
     if(a.mission==='airborne')add('直線帰投後の残り航続 '+fmt(a.remainingEndurance-distance)+' マス（着陸条件は管制盤で確認）');
    }}
  }else if(c.tab==='装備'){
   for(const g of sim?gear(u):u.snapshot.mounts??[])weapon(g);
  }else if(c.tab==='損害'){
   const parts=el('div','','uc-parts'),detail=el('div');body.append(parts,detail);
   for(const part of supportCompartments(u)){
    const b=btn([part.label,part.condition?.label,part.hp!=null?part.hp+'/'+part.maxHp:'',part.status,...part.hazards??[],part.effects?.fire?'火災':''].filter(Boolean).join(' '),()=>{c.part=part.label;render(c)});
    b.style.borderLeft='6px solid '+(part.condition?.color??(part.status==='正常'?'#88ecdd':'#f6bb76'));parts.append(b);
    if(c.part===part.label){detail.textContent=part.label+' · '+part.equipment.length+' 組';for(const g of part.equipment)weapon(g)}
   }
   body.append(btn('支援・損管を開く',()=>open('[data-workflow-panel="support"] button',c.id)));
  }else if(c.tab==='航空'){
   const data=buildAviationDeck(s,c.id);
   if(data){
    add('駐機枠 '+data.occupied+' / '+data.parking+'　整備 '+data.preparedUsed+' / '+data.preparation);
    for(const zone of data.zones){add(zone.name+(zone.kind==='airborne'?'（受入候補を含む）':'')+'　'+zone.count+' 機');for(const card of zone.cards)body.append(btn([card.squadron,card.name,'×'+card.planes.length].join(' '),()=>open('.aviation-board-open',c.id,card.squadron)))}
   }
   body.append(btn('航空管制盤',()=>open('.aviation-board-open',c.id)));
  }else{
   const row=store.getFleetStatus().rows.find(r=>r.id===c.id);
   for(const text of row?.actions??[])add(text);
   const move=s.movementPlans?.find(p=>p.memberIds.includes(c.id));
   if(move){add('目的地 X '+fmt(move.requestedX)+' Y '+fmt(move.requestedY));body.append(btn('移動取消（'+move.memberIds.length+' 部隊）',()=>{if(confirm('この移動計画を取り消しますか？'))return store.cancelMovement(move.ref)}))}
   let plan;try{plan=store.getAttackCommands(c.id)}catch(err){add(err.message)}
   for(const cmd of plan?.commands??[]){
    const ref=cmd.targetRef;
    add(cmd.phaseId.replace('order-','次序')+' · '+(unit(cmd.targetId)?.name??s.groups.find(g=>g.id===ref?.id)?.name??(ref?.kind==='point'?pos(ref,ref.z):'未識別')));
    const group=gear(u).find(g=>g.id===cmd.groupId);
    body.append(btn('攻撃取消 · '+(group?group.position+' '+(equipment.get(group.equipmentId)?.name??'')+' 第'+(group.groupIndex+1)+'組':cmd.groupId),()=>store.cancelAttackCommands({unitId:c.id,groupIds:[cmd.groupId]},plan.revision)));
   }
   for(const task of s.supportRuntime.tasks)if(task.status==='active'&&task.providerId===c.id&&['movement','special'].includes(s.turn.phaseId))body.append(btn('支援中止 · '+unit(task.targetId)?.name,()=>store.cancelSupport(task.id)));
   for(const command of s.airCombatRuntime?.commands??[])if(command.actorIds?.includes(c.id))body.append(btn('空戦計画を取消',()=>store.cancelAirCombat(command.id)));
   const base=u.aircraftState?.hostId??u.aircraftState?.sortieHomeId;
   if(base)body.append(btn('航空管制盤',()=>open('.aviation-board-open',base,u.aircraftState.formationId)));
  }
  if(!body.childElementCount)add('該当なし');
  body.scrollTop=old;
 }
 const unsubscribe=store.subscribe(()=>{
  if(side!==getObservationSide(scene())){side=getObservationSide(scene());for(const c of cards)remove(c);current='';find.close()}
  hover='';clearTimeout(timer);brief();
  for(const c of cards)render(c);
  if(find.open)list();
 });
 return {select(id){current=id;hover='';brief()},show,destroy(){unsubscribe();abort.abort();observer.disconnect();clearTimeout(timer);for(const c of cards)remove(c);find.remove();mini.remove();entry.remove()}};
}
