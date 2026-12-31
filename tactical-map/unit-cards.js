import {prepareCardControls,refreshCard} from './station-glass.js?v=5930r414';
import {chartOutput} from './chart-surface.js?v=5930r46';
import {closeCard,changePage} from './station-air.js';
import {addOptics} from './card-optics.js?v=5930r49';
import {t as localized} from '../js/locale.js';
import {sourceText} from '../js/locale-dom.js';
import {getFactionName} from '../js/faction-data.js';
import {sampleTerrain} from './terrain-data.js';
import {firingArcDefinition} from './weapon-firing-arc.js';
import {airshipCeiling,navalKind} from './naval-kind.js?v=catalog-layout-2';
import {el,btn} from './workbench.js';
import {conditionLabel,equipmentStatus} from './support-condition.js';
import {header,damage,groupLabel,accent,hazardCount} from './card-layout.js?v=5930r42';
import {supportCapacity} from './support-equipment.js?v=visual-support-bridge-1';
import {buildAviationDeck} from './aviation-deck.js?v=visual-support-bridge-1';
import {getShipDetailLines,readShipProfile} from './ship-runtime.js?v=recon-226';
import {armyDetails} from './army-runtime.js';
import {aircraftDetailLines,hasAircraftTemplate} from './aircraft-runtime.js?v=electronic-ballistic-1';
import {buildingDetailLines} from './building-runtime.js?v=facility-rules-1';
import {getObservationSide} from './simulation-features.js?v=5920';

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
 for(const [k,name] of Object.entries({type:'種別',speedKnots:'速力 kt',endurance:'航続',armor:'装甲',strength:'強度',detection:'探測',airRecon:'対空',seaRecon:'対海',aswRecon:'対潜',ceiling:'上限',morale:'士気'}))if(n[k]!=null||k==="aswRecon"&&u.branch==="navy")lines.push(name+"　"+(String(n[k]??"").trim()||"未設定"));
 return lines;
}
export function mountCards(store,{svg,select,locate,height,deck}){
 const sim=!!deck,scene=store.getSceneSnapshot,cards=new Set(),abort=new AbortController();
 const listen=(node,type,fn)=>node.addEventListener(type,fn,{signal:abort.signal});
 const mini=sim?null:btn('',()=>show(current)),find=el('dialog','','wb-dialog'),query=el('input'),filter=el('select'),results=el('div');
 let current='',hover='',top=35,side=getObservationSide(scene()),timer;
 // Both stores publish immutable snapshots. Retire the index when the
 // instance array changes, including after editor undo/redo.
 let indexedRows,byId,lastRead,misses=0;
 function unit(id){
  if(!id)return;
  const rows=scene().instances;
  if(rows.length<128||!sim&&!Object.isFrozen(rows))return rows.find(u=>u.instanceId===id);
  if(rows!==indexedRows){
   indexedRows=rows;byId=lastRead=null;misses=0;
  }
  if(byId)return byId.get(id);
  if(lastRead?.instanceId===id)return lastRead;
  if(++misses<4)return lastRead=rows.find(u=>u.instanceId===id);
  byId=new Map();
  for(const row of rows)byId.set(row.instanceId,row);
  return byId.get(id);
 }
 const valid=u=>u&&(!sim||u.observationLevel==='identified');
 const z=u=>u.x==null?null:height(u);
 const entry=btn('検索',()=>search());entry.title='部隊・編隊を検索 (Ctrl+F)';
 document.querySelector(sim?'body>header .toolbar':'.controls').prepend(entry);
 if(mini){mini.className='uc-mini';mini.hidden=true}query.type='search';query.placeholder='部隊名・艦級・番号・編隊・中隊';
 for(const f of ['全状態',...sim?['大破・沈没寸前','火災','浸水','設備故障','残弾なし','航続注意','士気崩壊','救助待ち']:['未配置']])filter.add(new Option(f,f==='全状態'?'':f));
 find.append(btn('閉じる',()=>find.close()),el('h3','部隊検索'),query,filter,results);document.body.append(find);if(!sim)document.body.append(mini);
 const normal=v=>v.normalize('NFKC').toLowerCase();
 function search(text=''){query.value=text;filter.value='';find.showModal();list();query.focus()}
 function list(limit=100){
  const s=scene(),q=normal(query.value),groups=new Map(s.groups.map(g=>[g.id,g])),cache=new Map();
  function path(id){
   if(!groups.has(id))return '';
   if(!cache.has(id)){
    const g=groups.get(id),parent=path(g.parentId);
    cache.set(id,parent?parent+' / '+g.name:g.name);
   }
   return cache.get(id);
  }
  const matches=fields=>!q||normal(fields.join(' ')).includes(q)||normal(fields.map(localized).join(' ')).includes(q);
  const rows=s.instances.filter(u=>valid(u)&&(!filter.value||(sim?u.observationOwn&&flags(u).includes(filter.value):u.x==null))&&
   (!q||matches([u.name,u.snapshot.name,u.snapshot.naval?.type,u.aircraftState?.formationId,path(u.groupId)])));
  results.replaceChildren(el('p',rows.length+' 件'));
  for(const u of rows.slice(0,limit))results.append(btn(u.name+' · '+(path(u.groupId)||'編隊なし')+'   '+(u.x==null?'未配置':hp(u)),()=>{find.close();jump(u);show(u.instanceId)}));
  if(rows.length>limit)results.append(btn('さらに表示',()=>list(limit+100)));
  if(!filter.value)for(const m of s.lastContacts??[])if(matches([m.name??'']))results.append(btn((m.name||'未識別')+' · 最終確認 R'+m.turn+' · '+pos(m,m.z),()=>{find.close();locate(m,m.z)}));
 }
 query.oninput=filter.onchange=()=>list();
 function jump(u){if(!u.aviationStored){select(u.instanceId);if(u.x!=null)locate(u,z(u))}}
 listen(document,'keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='f'&&!document.querySelector('dialog[open]')){e.preventDefault();search()}});
 const link=document.createElementNS('http://www.w3.org/2000/svg','svg');
 link.classList.add('uc-wire');
 const wirePath=className=>{
  const path=document.createElementNS(link.namespaceURI,'path');
  path.setAttribute('pathLength','100');path.classList.add(className);link.append(path);return path;
 };
 const leader=wirePath('uc-trace');
 document.body.append(link);
 const inks={ally:'#8edbff',enemy:'#ff9e61',neutral:'#ffdd71'};
 const ink=u=>(valid(u)&&inks[u.side])||'#c1d0de';
 let lastNode;
 function visible(id){
  if(lastNode?.isConnected&&lastNode.dataset.instanceId===id)return lastNode;
  return lastNode=svg.querySelector('.unit[data-instance-id="'+CSS.escape(id)+'"]');
 }
 let shownMini;
 let frame=0,explicit='',observed='',previous='';
 const quiet=window.matchMedia('(prefers-reduced-motion: reduce)');
 const reduced=()=>quiet.matches||document.documentElement.dataset.motion==='off'||document.querySelector('#effectStrength')?.value==='0';
 function announce(id){
  if(!sim)return;
  const u=id&&unit(id);
  const detail=u&&!u.aviationStored?{id:u.instanceId,side:valid(u)?u.side:'',level:u.observationLevel,color:ink(u)}:{id:''};
  observed=detail.level||'';previous=detail.id;
  document.dispatchEvent(new CustomEvent('ama-lock',{detail}));
 }
 function shimmer(root){
  if(!root?.isConnected||reduced())return;
  root.getAnimations().filter(a=>a.id==='unit-enter').forEach(a=>a.cancel());
  root.animate([{opacity:.18},{opacity:1}],{id:'unit-enter',duration:175,easing:'ease-out'});
 }
 function anchor(){
  if(!frame)frame=requestAnimationFrame(place);
 }
 function connect(points){
  const [a,b,c,d]=points;
  const line=d?'M'+a+' C'+b+' '+c+' '+d:'M'+a+' L'+b;
  if(leader.getAttribute('d')!==line)leader.setAttribute('d',line);
  connected=true;
 }
 // Read projected positions before touching SVG display. Avoid discarding
 // the trace and forcing synchronous layout on every pointer movement.
 let connected=false;
 function place(){
  frame=0;connected=false;
  const showMini=followSelection();
  if(mini){
   const visibility=showMini?'visible':'hidden';
   if(mini.style.visibility!==visibility)mini.style.visibility=visibility;
  }
  const display=connected?'block':'none';
  if(link.style.display!==display)link.style.display=display;
 }
 function followSelection(){
  const selected=sim?current:mini.dataset.id;
  if(sim&&document.body.matches('.cd-clean,.gaze-only,.sight-active,.aid-active'))return;
  if(!selected||mini?.hidden||(sim&&!cards.size))return;
  if(sim){
   let active=false;
   for(const card of cards)if(card.id===selected){active=true;break}
   if(!active)return;
  }
  const icon=visible(selected),matrix=icon?.getScreenCTM();
  if(!matrix||!icon.getClientRects().length||icon.style.opacity==='0'||icon.classList.contains('ml-locked'))return;
  const {x,y}=chartOutput(svg,matrix.e,matrix.f);
  const top=sim?document.querySelector('body>header')?.getBoundingClientRect().bottom||56:56;
  const bottom=sim?document.querySelector('.cd-footer')?.getBoundingClientRect().top||innerHeight-65:innerHeight-6;
  if(x<0||x>innerWidth||y<top||y>bottom)return;
  const boxes=[];
  for(const c of cards){const b=c.root.getBoundingClientRect();if(b.width&&b.height)boxes.push({id:c.id,b})}
  if(boxes.some(({b})=>x>b.left&&x<b.right&&y>b.top&&y<b.bottom))return;
  const matching=boxes.find(v=>v.id===selected)?.b;
  const within=(v,a,b)=>Math.min(b,Math.max(a,v));
  const bb=icon.querySelector('.unit-icon')?.getBoundingClientRect();
  const r=sim?Math.round(within(bb?Math.max(bb.width*.615,bb.height*.64)+6:34,33,108)):22;
  function route(b){
   const horizontal=x<b.left-r||x>b.right+r;
   if(horizontal){
    const dir=x<b.left?1:-1,end=dir===1?b.left:b.right;
    const cy=within(y-60,b.top+32,b.bottom-32),start=x+dir*r;
    const gap=Math.abs(end-start),mid=(start+end)/2,offset=dir*Math.min(gap*.3,Math.abs(cy-y)*.5);
    connect([[start,y],[mid-offset,y],[mid+offset,cy],[end,cy]]);
   }else if(y<b.top-r||y>b.bottom+r){
    const dir=y<b.top?1:-1,end=dir===1?b.top:b.bottom;
    const cx=within(x,b.left+19,b.right-19),start=y+dir*r;
    connect([[x,start],[cx,end]]);
   }
  }
  if(matching){route(matching);return}
  if(sim)return;
  const w=mini.offsetWidth,h=mini.offsetHeight;
  const left=within(x-w/2,6,innerWidth-w-6);
  const candidates=[[left,y+r+29],[left,y-h-r-27],[x-w-r-36,y-h/2],[x+r+36,y-h/2]];
  for(const [l,t] of candidates){
   if(t<top+4||l<0||l+w>innerWidth||t+h>bottom-4||boxes.some(({b})=>l<b.right&&l+w>b.left&&t<b.bottom&&t+h>b.top))continue;
   mini.style.left=l+'px';mini.style.top=t+'px';
   route({left:l,top:t,right:l+w,bottom:t+h});return true;
  }
 }
 function brief(){
  const u=unit(hover||current);
  anchor();
  if(sim){link.style.setProperty('--tone',ink(u));return}
  // The editor can resend the same selection during a map refresh.
  // Reposition its readout without rebuilding it or retriggering the ink.
  if(u===shownMini&&u&&Object.isFrozen(u))return;
  shownMini=u;
  mini.hidden=!u||!!u.aviationStored;
  if(mini.hidden){mini.removeAttribute('data-id');mini.replaceChildren();mini.title='';return}
  mini.dataset.id=u.instanceId;mini.disabled=!valid(u);
  const c=ink(u);
  link.style.setProperty('--tone',c);mini.style.setProperty('--tone',c);
  mini.replaceChildren(el('strong',valid(u)||u.observationLevel==='classified'?u.name:'未識別','uc-mini-name'));
  if(valid(u)){
   mini.style.setProperty('--state',accent(u));
   const label=fx(u).map(f=>f+' '+(hazardCount(u,f==='火災'?'fire':'flooding')||1)).join('　')||conditionLabel(u);
   mini.append(el('span',hp(u)),el('em',label),el('b','詳細 ›'));
   mini.title=pos(u,z(u));mini.onclick=()=>{if(current!==u.instanceId)select(u.instanceId);show(u.instanceId)};
  }else {mini.title='';mini.onclick=null;mini.style.removeProperty('--state')}
 }
 function focus(id,force=false){
  clearTimeout(timer);hover='';current=id;
  const next=id&&unit(id);
  const change=force||id!==previous||observed!==(next?.observationLevel||'');
  brief();
  for(const c of cards)c.root.classList.toggle('uc-current',!!id&&id===c.id);
  if(!change)return;
  announce(id);
  const open=[...cards].find(c=>c.id===id);
  // Editor store updates can refocus the same unit on every edit. Only
  // explicit show() calls should replay its entrance in that workspace.
  if(open&&sim&&!open.closing){open.root.style.zIndex=++top;shimmer(open.root)}
 }
 const observer=new MutationObserver(()=>{
  // A camera-only change cannot expose a leader when there is no open card.
  if((sim?current&&cards.size:!mini.hidden)||link.style.display==='block')anchor();
 });observer.observe(svg.querySelector('#viewport'),{attributes:true,attributeFilter:['transform']});
 observer.observe(svg.parentElement,{attributes:true,attributeFilter:['style']});
 if(sim){
  observer.observe(document.body,{attributes:true,attributeFilter:['class']});
  observer.observe(svg,{attributes:true,attributeFilter:['style']});
  listen(svg,'layerspainted',anchor);
  listen(svg,'chartprojection',anchor);
 }
 const iconId=e=>e.target.closest?.('[data-instance-id]')?.dataset.instanceId;
 for(const ev of ['click','keydown'])svg.addEventListener(ev,e=>{
  explicit=iconId(e)||'';
  setTimeout(()=>{explicit=''},0);
 },{capture:true,signal:abort.signal});
 if(!sim){
  listen(svg,'pointerover',e=>{const id=iconId(e);clearTimeout(timer);if(id&&!current)timer=setTimeout(()=>{hover=id;brief()},250)});
  listen(svg,'pointerout',()=>{clearTimeout(timer);if(hover){hover='';brief()}});
 }
 listen(svg,'dblclick',e=>{const id=iconId(e);if(id&&valid(unit(id))){e.preventDefault();if(current!==id)select(id);show(id)}});
 listen(document,'ama-template',e=>show(null,e.detail));
 function clamp(c,left,top){
  anchor();
  // The lens projects the card within its layout bounds. Never feed the
  // projected size back into the pointer coordinates during drag or resize.
  const box=sim?{width:c.root.offsetWidth,height:c.root.offsetHeight,left:c.root.offsetLeft,top:c.root.offsetTop}:c.root.getBoundingClientRect();
  // Measure once before either position write. Reading layout after
  // assigning raw drag coordinates forces a second reflow per event.
  c.root.style.left=Math.max(0,Math.min(innerWidth-box.width,left??box.left))+'px';
  c.root.style.top=Math.max(0,Math.min(innerHeight-box.height,top??box.top))+'px';
 }
 listen(window,'resize',()=>{for(const c of cards)clamp(c);brief()});
 function remove(c){c.optics?.dispose();c.resize.disconnect();c.root.remove();cards.delete(c);anchor()}
 function show(id,template){
  if(template&&sim||!template&&!valid(unit(id)))return;
  const match=[...cards].find(c=>id&&c.id===id&&!c.closing);
  if(match){match.root.style.zIndex=++top;shimmer(match.root);anchor();return}
  const root=el('aside','','uc-card'),handle=el('div','','uc-handle'),body=el('div','','uc-body'),head=el('div','','uc-head'),tabs=el('nav');
  const foot=el('div','','uc-foot');
  const c={id,template,root,head,body,tabs,foot,tab:'概要',locked:false,resize:new ResizeObserver(()=>clamp(c))};
  const lock=btn('固定',()=>{c.locked=!c.locked;lock.setAttribute('aria-pressed',String(c.locked));lock.textContent=c.locked?'解除':'固定';root.style.resize=c.locked?'none':'both'});
  function step(delta){
   const u=unit(c.id),rows=scene().instances;
   if(!valid(u))return;
   // Stop at the first visible group member. Avoid allocating the whole
   // group on each arrow press, especially for a large ungrouped fleet.
   let next=u,position=rows.indexOf(u);
   for(let i=0;i<rows.length;i++){
    position=(position+delta+rows.length)%rows.length;
    const item=rows[position];
    if(valid(item)&&item.groupId===u.groupId&&item.side===u.side){next=item;break}
   }
   for(const other of cards){
    if(other===c||other.closing||other.id!==next.instanceId)continue;
    jump(next);
    if(next.aviationStored||!other.root.classList.contains('uc-current'))show(next.instanceId);
    else other.root.style.zIndex=++top;
    return;
   }
   c.id=next.instanceId;c.part=null;jump(next);render(c);
  }
  const grip=c.grip=el('button');grip.type='button';handle.append(el('span','⠿'),grip);
  const prev=template?null:btn('‹',()=>step(-1)),next=template?null:btn('›',()=>step(1));
  const close=btn('×',()=>reduced()?remove(c):closeCard(c,remove));
  c.controls=[prev,next,lock,close];
  prepareCardControls(...c.controls);
  root.append(handle,head,tabs,body,foot);
  if(sim)c.optics=addOptics(c,handle,store,height,reduced);
  else root.dataset.cardView='data';
  if(!template)handle.append(prev,next);
  handle.append(lock,close);
  document.body.append(root);
  root.style.left=Math.max(4,innerWidth-(root.offsetWidth+12)*(cards.size%Math.max(1,Math.floor(innerWidth/(root.offsetWidth+12)))+1)-cards.size*4)+'px';
  root.style.top=72+cards.size%4*8+'px';root.style.zIndex=++top;
  if(sim&&id){
   const ceiling=document.querySelector('.map-environment-badge')?.getBoundingClientRect().bottom||70;
   const room=(document.querySelector('.cd-footer')?.getBoundingClientRect().top||innerHeight-65)-root.offsetHeight-9;
   root.style.top=Math.max(2,Math.min(room,Math.max(72,ceiling+9)+cards.size%4*8))+'px';
   const projected=visible(id)?.getScreenCTM();
   const {x,y}=projected?chartOutput(svg,projected.e,projected.f):{};
   const rect=root.getBoundingClientRect();
   if(x>rect.left-65&&x<rect.right+65&&y>rect.top-55&&y<rect.bottom+55&&x>root.offsetWidth+160)root.style.left=Math.min(124,x-root.offsetWidth-55)+'px';
  }
  cards.add(c);c.resize.observe(root);
  if(!sim)shimmer(root);
  root.onpointerdown=e=>{
   root.style.zIndex=++top;
   if(sim&&c.id&&c.id!==current&&!e.target.closest('button')&&!unit(c.id)?.aviationStored)select(c.id);
  };
  handle.onpointerdown=e=>{
   if(c.locked||e.button||e.target.closest('button')&&e.target!==grip)return;
   const x=e.clientX-root.offsetLeft,y=e.clientY-root.offsetTop;
   (e.target===grip?grip:handle).setPointerCapture(e.pointerId);
   handle.onpointermove=m=>{
    if(Math.hypot(m.clientX-e.clientX,m.clientY-e.clientY)<4)return;
    if(e.target===grip)handle.setPointerCapture(m.pointerId);
    clamp(c,m.clientX-x,m.clientY-y)};
  };
  handle.onlostpointercapture=e=>{if(!handle.hasPointerCapture(e.pointerId))handle.onpointermove=null};
  render(c);
 }
 function render(c){
  const s=scene(),u=c.template??unit(c.id);
  if(!valid(u)){remove(c);return}
  const {head,body,tabs}=c,old=body.scrollTop,own=!sim||u.observationOwn;
  const path=ancestry(s,u);
  c.root.style.setProperty('--tone',ink(u));
  c.root.classList.toggle('uc-current',!!current&&current===c.id);
  header(c,u,sim,path,c.template?'':pos(u,z(u)),()=>search(u.groupId?path.split(' / ').at(-1):u.name));
  if(sim&&u.branch==='navy'){
   const symbol=head.querySelector('.uc-title svg');
   if(symbol)symbol.classList.add('uc-hull');
  }
  const labels=['概要'];
  if(own){
   labels.push('装備',sim?'損害':'区画');
   if(host(u))labels.push('航空');
   if(sim)labels.push('命令');
  }
  c.foot.replaceChildren();
  if(!c.template&&!u.aviationStored&&u.x!=null)c.foot.append(btn('地図で位置確認',()=>jump(u)));
  if(sim&&own)c.foot.append(btn('支援・損管を開く  ›',()=>open('[data-workflow-panel="support"] button',c.id)));
  if(!sim&&!c.template)c.foot.append(btn('ユニット設定  ›',()=>{
    document.querySelector('.assembly-left:not([hidden]) header button:last-child')?.click();
    document.querySelector('#editor').hidden=false;
    document.getElementById('tool-tab-custom-units').click();select(c.id);
    const panel=[...document.querySelectorAll('#tool-pane-custom-units details')].find(d=>sourceText(d.querySelector('summary'))==='ユニット設定');
    if(panel){panel.open=true;panel.scrollIntoView({block:'nearest'})}
  }));
  anchor();
  c.root.dataset.cardId=c.id??'catalog';
  if(c.optics){
   c.optics.refresh(u,s,own,!own&&u.side!==getObservationSide(s)&&u.side!=='neutral'&&['ally','enemy'].includes(u.side));
  }
  if(!labels.includes(c.tab))c.tab='概要';
  // Keep keyboard focus and the moving underline between page changes.
  // A different layout is only needed when the available tabs change.
  if(!c.pages||c.pages.length!==labels.length||labels.some((v,i)=>v!==c.pages[i])){
   c.pages=labels;
   tabs.replaceChildren(...labels.map(v=>btn(v,()=>{
    if(c.tab===v)return;
    c.tab=v;body.scrollTop=0;render(c);
    if(!reduced())changePage(body);
   })));
   if(!own)tabs.append(el('span','識別済み · 公開情報のみ','uc-public'));
  }
  for(let i=0;i<labels.length;i++){
   const key=tabs.children[i],pressed=String(c.tab===labels[i]);
   if(key.getAttribute('aria-pressed')!==pressed)key.setAttribute('aria-pressed',pressed);
  }
  body.replaceChildren();
  const add=text=>body.append(el('div',text,'uc-line'));
  // Equipment can contain hundreds of records. Only index on tabs that use it.
  const equipment=c.tab==='概要'||c.tab==='航空'?null:new Map((u.snapshot.equipmentSnapshots??[]).map(t=>[t.id,t]));
  const open=(selector,id,squadron)=>document.querySelector(selector)?.dispatchEvent(new CustomEvent('deck-open',{detail:squadron?{id,squadron}:id}));
  function weapon(g){
   const e=equipment.get(g.equipmentId),d=el('details');
   const summary=el('summary');
   const status=sim?equipmentStatus(g):'';
   const ammo=sim?g.remainingAmmo:e?.ammo;
   summary.append(el('small',g.position),el('strong',e?.name??g.equipmentId),el('span',groupLabel(g)),el('span',ammo!=null?(sim?'残 ':'弾 ')+ammo:'—'),el('i',status||'⌄',sim&&status!=='正常'?'uc-warn':''));
   d.append(summary);
   if(e?.kind==='weapon'){
    try{
     const arc=firingArcDefinition(u,g.position);
     d.append(el('p','射界 '+(arc.kind==='sides'?'両舷 · 片舷別':arc.half===180?'全周':(arc.center?'後方':'前方')+arc.half*2+'°')));
    }catch{d.append(el('p','射界 未設定'))}
   }
   if(e)d.append(el('p',[e.guidance,e.range!=null?'射程 '+e.range:'',e.penetration!=null?'貫通 '+e.penetration:'',e.maxOrder?'次序 '+e.maxOrder:'',e.ceilingU!=null?'射高 '+e.ceilingU:''].filter(Boolean).join(' / ')));
   if(sim&&e?.kind==='weapon'&&/^(order-|pas)/.test(s.turn.phaseId))d.append(btn('攻撃設定へ',()=>{select(c.id);deck.weapon(u,g.id)}));
   body.append(d);
  }
  if(c.tab==='概要'){

   const stats=el('div','','uc-stats');body.append(stats);
   for(const line of basic(u,s,sim)){
    const match=/^([^：　]{1,12})[：　](.+)$/.exec(line);
    if(match&&match[2].length<18&&(!sim||match[1].length<=8)){
     const cell=el('div'),value=el('strong',match[2]);
     if(!/^(なし|無し|无|未設定|—|0|正常)$/.test(match[2].trim())){
       if(match[1]==='火災')cell.dataset.hazard='fire';
       if(match[1]==='浸水')cell.dataset.hazard='flood';
     }
     if(/^[+−-]?[0-9.]+$/.test(match[2]))cell.className='uc-numeric';
     cell.append(el('small',match[1]),value);stats.append(cell);
    }else add(line);
   }
   if(u.aircraftState){const a=u.aircraftState,h=unit(a.hostId??a.sortieHomeId);
    if(h){const distance=Math.hypot(u.x-h.x,u.y-h.y);add('母艦・基地 '+h.name+' · 距離 '+fmt(distance)+' マス');
     if(a.mission==='airborne')add('直線帰投後の残り航続 '+fmt(a.remainingEndurance-distance)+' マス（着陸条件は管制盤で確認）');
    }}
  }else if(c.tab==='装備'){
   for(const g of sim?gear(u):u.snapshot.mounts??[])weapon(g);
  }else if(c.tab==='損害'||c.tab==='区画'){
   damage(c,u,sim,()=>render(c),weapon);
  }else if(c.tab==='航空'&&!sim){
   add('駐機枠 '+supportCapacity(u,'parking-stand')+'　整備区 '+supportCapacity(u,'preparation-area')+'　射出機 '+supportCapacity(u,'catapult'));
   for(const item of u.snapshot.aviationComplement??[]){
    const plane=u.snapshot.aircraftSnapshots?.find(a=>a.id===item.unitId);
    add([item.formationId||item.groupId,plane?.name??item.unitId,'×'+item.count].filter(Boolean).join('  ·  '));
   }
   if(!u.snapshot.aviationComplement?.length)add('搭載機未設定');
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
    body.append(btn('攻撃取消 · '+(group?group.position+' '+(equipment.get(group.equipmentId)?.name??'')+' '+groupLabel(group):cmd.groupId),()=>store.cancelAttackCommands({unitId:c.id,groupIds:[cmd.groupId]},plan.revision)));
   }
   for(const task of s.supportRuntime.tasks)if(task.status==='active'&&task.providerId===c.id&&['movement','special'].includes(s.turn.phaseId))body.append(btn('支援中止 · '+unit(task.targetId)?.name,()=>store.cancelSupport(task.id)));
   for(const command of s.airCombatRuntime?.commands??[])if(command.actorIds?.includes(c.id))body.append(btn('空戦計画を取消',()=>store.cancelAirCombat(command.id)));
   const base=u.aircraftState?.hostId??u.aircraftState?.sortieHomeId;
   if(base)body.append(btn('航空管制盤',()=>open('.aviation-board-open',base,u.aircraftState.formationId)));
  }
  if(!body.childElementCount)add('該当なし');
  body.scrollTop=old;
  refreshCard(c,u,labels,leader,reduced);
 }
 // Embedded editors stay mounted when the menu language changes.
 listen(document,'ama-language',()=>{
  for(const c of cards){
   const u=c.template??unit(c.id);
   if(c.closing||!u||!c.pages)continue;
   prepareCardControls(...c.controls);
   refreshCard(c,u,c.pages,leader,reduced);
  }
 });
 const unsubscribe=store.subscribe(()=>{
  if(indexedRows&&indexedRows!==scene().instances)indexedRows=byId=lastRead=null;
  if(side!==getObservationSide(scene())){side=getObservationSide(scene());for(const c of cards)remove(c);current='';find.close()}
  if(current&&!unit(current))current='';
  focus(current);
  for(const c of cards)render(c);
  if(find.open)list();
 });
 return {select(id){focus(id,!!id&&explicit===id)},show,
  refreshPlates(){for(const card of cards)card.optics?.refreshPrint()},
  destroy(){unsubscribe();abort.abort();observer.disconnect();clearTimeout(timer);link.remove();cancelAnimationFrame(frame);for(const c of cards)remove(c);find.remove();mini?.remove();entry.remove()}};
}
