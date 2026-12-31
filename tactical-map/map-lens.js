import {confirmOrder} from './confirm-order.js?v=5930r413';
import {chartInput} from './chart-surface.js?v=5930r46';
import {opacityChange,placeCaptions} from './lens-updates.js?v=5930r44';
import {nameFont} from './names.js';
import {readHarm,drawHarm} from './map-harm.js';
import {lensProjection} from './lens-projection.js?v=5930r3';
import {localEnvironment} from './environment-data.js?v=5918';
import {el,btn} from './workbench.js';
import {unprojectDisplayPoint} from './relief-display.js';
import {levels,mountLayers} from './map-layers.js';
import {panWindow,mapLevel,subtype,formations,aggregate,pilePositions,category,inBand,labelIndex,placeLabel} from './map-levels.js?v=5930r44';
import {formationCard} from './formation-card.js';
import {counterIcon,counterState} from './formation-board.js?v=5930r44';
import {getFlagshipMarks} from './flagship-display.js?v=343';
import {getReconConditions} from './ship-runtime.js?v=5918';
import {reconRange} from './recon-range.js';
import {attackFocus,drawAttackPlanLines} from './attack-plan-lines.js?v=5911';
const ns='http://www.w3.org/2000/svg';
function add(parent,tag,attrs={},text){
 const n=document.createElementNS(ns,tag);
 for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);
 if(text!=null)n.textContent=text;
 parent.append(n);return n;
}
function status(members){
 const flags=new Set();
 for(const u of members){
  if(['shadow','classified'].includes(u.observationLevel))continue;
  const fx=u.shipState?.effects??u.observedEffects;
  if(fx?.fire||u.buildingState?.slots?.some(s=>s.effects?.fire))flags.add('火');
  if(fx?.flooding)flags.add('浸');
  if(u.equipmentState?.groups?.some(g=>g.damaged||g.destroyed))flags.add('!');
  if(u.armyState?.disorder)flags.add('乱');
 }
 return [...flags].join(' ');
}
function drawFlags(parent,members,p,y){
 if(!p.flags)return;
 const marks=getFlagshipMarks({clusterMembers:members});
 if(marks){
  const t=add(parent,'text',{x:0,y,'text-anchor':'middle',class:'ml-emblem'});
  if(marks.includes('♚'))add(t,'tspan',{fill:'#ffd063'},'♚');
  if(marks.replace('♚','').trim())add(t,'tspan',{fill:'currentColor'},marks.replace('♚',''));
 }
}
const colors={ally:'#88d9ff',enemy:'#ff9b65',neutral:'#ffe354'};
const round=n=>Math.round(n*10)/10;
export function mountLens({store,svg,viewport,view,cards,height,project,updateView,roster,selectUnit,stationaryFrame}){
 const units=svg.querySelector('#unitLayer'),sim=!!roster;
 let lastClick,drag,pending,selection,previous,side,lastScale,rows=[],picked=new Set(),lastPicked;
 let redraw=false;
 const queue=()=>{if(!pending)pending=requestAnimationFrame(render)};
 const schedule=()=>{redraw=true;queue()};
 let opticalId='',sightActor='',actorId='',draft=null,measureBox;
 const attackActor=sim&&document.getElementById('attackActor');
 function changeActor(){
  draft=null;actorId=attackActor.value;schedule();
 }
 function changeAim({detail}){
  draft=detail?.id&&detail.actor?detail:null;
  actorId=detail?.actor||'';schedule();
 }
 if(sim){
  document.addEventListener('glass-aim',changeAim);
  attackActor?.addEventListener('change',changeActor);
 }
 function changeLock({detail}){
  const id=detail?.id||'';
  if(draft&&draft.id!==id){draft=null;actorId='';schedule()}
  if(!draft&&id!==actorId)actorId='';
  if(opticalId===id)return;
  opticalId=id;schedule();
 }
 if(sim)document.addEventListener('ama-lock',changeLock);
 let filterChanged=false,panOrigin=null,unitsChanged=true,ordersChanged=true;
 let overview=[],arrangement,lastLevel;
 // Per-observation caches. Discard membership and measurements when the
 // observer, visibility filters or the backing unit layer changes.
 const selectedRows=new Set(),byNode=new WeakMap();
 let layout=0,lastLayoutScale;
 // Owned by the current observation only. Never retain labels from another
 // scene or observer. Font loads and viewport changes invalidate measurements.
 let typography=0;
 const projection=lensProjection(svg,viewport);
 function remeasure(){projection.invalidate();typography++;schedule()}
 function unitsUpdated(){unitsChanged=true;schedule()}
 svg.addEventListener('chartunitsupdated',unitsUpdated);
 window.addEventListener('scroll',projection.invalidate,true);
 window.addEventListener('resize',projection.invalidate);
 const {p,tag,destroy}=mountLayers(sim,()=>{filterChanged=true;queue()});
 let lastFilters;
 const markerRows=new WeakMap();
 // Draft marks and newly measured text precede the already measured
 // captions in the original paint order. Keep that stable tail attached.
 const plane=add(viewport,'g',{class:'ml-overlay','pointer-events':'none'});
 const overlay=add(plane,'g');
 const card=formationCard({cards,roster,zoom,close,selectUnit});
 const menu=el('div','','ml-menu');menu.hidden=true;document.body.append(menu);
 function dismiss(e){if(!menu.contains(e.target))menu.hidden=true}
 function escape(e){if(e.key==='Escape')menu.hidden=true}
 document.addEventListener('pointerdown',dismiss,true);
 document.addEventListener('keydown',escape);
 function context(e,pile){
  e.preventDefault();e.stopPropagation();
  const u=pile.rep.u,group=pile.group;
  const addAction=(label,fn)=>menu.append(btn(label,()=>{menu.hidden=true;return fn()}));
  menu.replaceChildren(el('strong',group.name));
  addAction('編隊情報',()=>pick(group,u));
  addAction('この位置を拡大',()=>zoom(pile.rows));
  if(sim&&batch(pile).length){
   const select=()=>{const members=batch(pile);roster.pick(members);selectUnit(members[0].instanceId);pick(group,u)};
   addAction('編隊を一括選択',select);
   addAction('編隊管制',()=>{select();document.querySelector('#openFormationBoard').click()});
   if(store.getSceneSnapshot().turn.phaseId==='movement')addAction('編隊の移動を取消',async()=>{
    if(!await confirmOrder('cancelPlan',group.name+' の移動計画を取り消しますか？'))return;
    select();document.querySelector('#status').textContent=await roster.command(null);
   });
  }
  menu.hidden=false;menu.style.left=Math.min(e.clientX,innerWidth-menu.offsetWidth-5)+'px';menu.style.top=Math.min(e.clientY,innerHeight-menu.offsetHeight-5)+'px';
 }
 function close(){selection=null;card.panel.hidden=true;schedule()}
 function zoom(items){
  if(!items.length)return;
  const x=items.reduce((v,r)=>v+r.x,0)/items.length,y=items.reduce((v,r)=>v+r.y,0)/items.length;
  const box=svg.viewBox.baseVal;
  view.scale=Math.max(1.5,view.scale);view.x=box.width*.4-x*view.scale;view.y=box.height*.5-y*view.scale;
  if(mapLevel(view.scale,p.level)<2){p.level='auto';document.querySelector('[data-layer=level]').value='auto'}
  updateView();schedule();
 }
 function pick(group,u){
  selection={group,side:u.side};
  cards.select('');card.render(rows,group,u.side);schedule();
 }
 function matching(r){return selection&&r.u.side===selection.side&&r.path.some(g=>g.id===selection.group.id)}
 function trackSelection(row){
  if(row.node.classList.contains('selected'))selectedRows.add(row);
  else selectedRows.delete(row);
 }
 function readRows(s){
  selectedRows.clear();
  clearTip();
  for(const r of rows)byNode.delete(r.node);
  const byId=new Map(s.instances.map(u=>[u.instanceId,u])),path=formations(s,byId),result=[];
  for(const node of units.querySelectorAll('.unit[data-instance-id]')){
   const u=byId.get(node.dataset.instanceId);
   if(!u||u.x==null||u.aviationStored||!node.transform.baseVal.length)continue;
   const members=(node.rosterMembers??[u.instanceId]).map(id=>byId.get(id)).filter(Boolean);
   const state=counterState(u),lost=state==='lost',k=lost?'lost':category(u),z=height(u,s);
   const inside=inBand(u,z,p);
   const opacity=p[subtype(u)]===false?0:p[k]*(inside?1:p.fade/100)/100;
   const locked=!!p[k+'Lock']||!inside;
   node.classList.toggle('ml-locked',locked);
   node.style.opacity=opacity===1?'':String(opacity);
   if(!opacity)node.style.display='none';
   node.setAttribute('tabindex',locked||!opacity?'-1':'0');
   if(!opacity)continue;
   const {e:x,f:y}=node.transform.baseVal.getItem(0).matrix;
   const tags=[...node.querySelectorAll('.ship-name tspan')].map(t=>t.firstChild?.textContent).filter(Boolean);
   const flagged=p.flags&&members.some(m=>m.isOverallFlagship||m.isFormationFlagship);
   const row={node,u,members,x,y,z,kind:k,inside,path:path(u),lost,locked,opacity,alarm:p.status?(sim?readHarm(members):status(members)):'',state,tags,flagged,shown:node.style.display!=='none'};
   byNode.set(node,row);trackSelection(row);
   result.push(row);
  }
  return result;
 }
 function batch(pile){
  return rows.filter(r=>matchingPile(r,pile)&&!r.locked&&!r.lost).flatMap(r=>r.members).filter(u=>u.observationOwn);
 }
 function matchingPile(r,pile){return r.u.side===pile.rep.u.side&&r.path.some(g=>g.id===pile.group.id)}
 function startDrag(e,pile){
  e.stopPropagation();
  if(e.button||!sim||store.getSceneSnapshot().turn.phaseId!=='movement'||!pile.rep.u.observationOwn)return;
  const point=ev=>unprojectDisplayPoint(DOMPoint.fromPoint(chartInput(svg,ev)).matrixTransform(viewport.getScreenCTM().inverse()));
  const start=point(e),g=e.currentTarget;
  const id=e.pointerId;g.setPointerCapture(id);
  const guide=add(plane,'line',{x1:pile.x,y1:pile.y,x2:pile.x,y2:pile.y,stroke:'#85e5df','stroke-width':2,'vector-effect':'non-scaling-stroke'});
  const info=add(plane,'text',{class:'ml-guide'});
  drag={id};
  let delta;
  g.onpointermove=m=>{
   if(m.pointerId!==id||Math.hypot(m.clientX-e.clientX,m.clientY-e.clientY)<5&&!delta)return;
   const end=point(m);
   delta={x:end.x-start.x,y:end.y-start.y};
   const q=project(delta.x,delta.y),origin=project(0,0);
   const x=pile.x+q.x-origin.x,y=pile.y+q.y-origin.y;
   guide.setAttribute('x2',x);guide.setAttribute('y2',y);
   info.setAttribute('transform','translate('+x+' '+y+') scale('+1/viewport.getScreenCTM().a+')');
   info.textContent='　'+batch(pile).length+' 部隊 · '+round(Math.hypot(delta.x,delta.y))+' マス';
  };
  g.onlostpointercapture=()=>{drag=null;guide.remove();info.remove();g.onpointermove=null;g.onpointerup=null;schedule()};
  g.onpointerup=async m=>{
   if(!delta||m.pointerId!==id)return;
   m.stopPropagation();g.onclick=null;
   const members=batch(pile);
   if(!members.length||previous!==store.getSceneSnapshot())return;
   roster.pick(members);
   try{const message=await roster.command(delta);document.querySelector('#status').textContent=message}
   catch(err){alert(err.message)}
  };
 }
 function pileMark(pile,scale){
  const {rep,group,x,y}=pile,u=rep.u,members=pile.rows.flatMap(r=>r.members);
  const g=add(overlay,'g',{class:'ml-pile',transform:'translate('+x+' '+y+') scale('+1/scale+')',color:['shadow','classified'].includes(u.observationLevel)?'#b7bdcf':colors[u.side],opacity:rep.opacity,role:'button',tabindex:rep.locked?-1:0,'aria-label':group.name,'data-group':group.id});
  markerRows.set(g,rep);
  const active=pile.rows.some(matching);
  if(active||members.some(m=>picked.has(m.instanceId)))add(g,'circle',{r:24,class:'ml-ring'});
  if(members.length>1)add(g,'rect',{x:-12,y:-20,width:32,height:32,rx:6,fill:'#112e40',stroke:'currentColor'});
  add(g,'rect',{x:-16,y:-16,width:32,height:32,rx:6,fill:active?'#1f5459':'#102b3f',stroke:'currentColor'});
  const icon=counterIcon(u);for(const [k,v]of Object.entries({x:-13,y:-13,width:26,height:26}))icon.setAttribute(k,v);g.append(icon);
  drawFlags(g,members,p,-24);
  const alarm=p.status?(sim?readHarm(members):status(members)):'';
  if(alarm&&!sim)add(g,'text',{x:-18,y:-14,class:'ml-alert'},alarm);
  if(p.count)add(g,'text',{x:12,y:19,class:'ml-number'},members.length);
  if(!rep.locked){
   g.style.pointerEvents='all';
   g.onpointerdown=e=>startDrag(e,pile);
   g.onclick=e=>{
    e.stopPropagation();
    if(lastClick?.id===group.id&&lastClick.side===u.side&&performance.now()-lastClick.time<380){
     zoom(pile.rows);lastClick=null;return;
    }
    lastClick={id:group.id,side:u.side,time:performance.now()};pick(group,u);
   };
   g.onkeydown=e=>{if(e.key==='Enter')pick(group,u)};
   g.oncontextmenu=e=>context(e,pile);
  }
  return {g,x,y,alarm,priority:active?5:2,label:p.groupNames?group.name:'',pile};
 }
 function marker(r,scale,root=overlay){
  const {u,x,y}=r;
  const g=add(root,'g',{transform:'translate('+x+' '+y+') scale('+1/scale+')',opacity:r.opacity,color:['shadow','classified'].includes(u.observationLevel)?'#b7bdcf':colors[u.side]});
  markerRows.set(g,r);return g;
 }
 // Keep one set of input handlers per chart. Rows already belong to the
 // current observation. They can associate a symbol and its caption without
 // another per-marker index, per-caption WeakRef, or an O(n) DOM search.
 const input=new AbortController(),signal=input.signal;
 svg.contactCaption=node=>byNode.get(node)?.box;
 function forward(e){
  const box=e.target.closest('.ml-caption');
  if(!box)return;
  const row=markerRows.get(box.parentElement);
  if(!row||row.locked||row.box!==box)return;
  e.stopPropagation();
  if(e.type==='pointerdown')return;
  e.preventDefault();
  row.node.dispatchEvent(new MouseEvent(e.type,{bubbles:true,clientX:e.clientX,clientY:e.clientY}));
 }
 for(const type of ['pointerdown','click','dblclick','contextmenu'])plane.addEventListener(type,forward,{signal});
 let tipOwner,tipHost;
 function clearTip(){
  tipHost?.remove();tipHost=tipOwner=null;
 }
 function hiddenName(item,scale){
  const r=item.row;
  r.box=null;r.tip=item.label||item.extra;r.scale=scale;
 }
 function revealTip(node){
  const r=byNode.get(node);
  if(!r?.tip||!r.shown||r.locked)return;
  clearTip();tipOwner=r;
  tipHost=marker(r,r.scale,plane);
  add(tipHost,'text',{x:15,y:-16,class:'ml-tip'},r.tip).style.display='block';
 }
 if(sim)svg.contactTip=node=>node?revealTip(node):clearTip();
 // In focus mode contact.js uses the curved hit coordinate for both
 // labels and symbols. The editor and reduced-effects fallback use DOM hits.
 units.addEventListener('pointerenter',e=>{
  if(!sim||document.documentElement.dataset.motion!=='on')revealTip(e.target);
 },{capture:true,signal});
 units.addEventListener('pointerleave',e=>{
  if(tipOwner?.node===e.target&&(!sim||document.documentElement.dataset.motion!=='on'))clearTip();
 },{capture:true,signal});
 function caption(r,level){
  const {u,members,z,tags}=r;
  const detail=level===3,extra=[];
  if(!['shadow','classified'].includes(u.observationLevel)){
   if(p.type)extra.push(u.snapshot?.name);
   if((p.hp||detail)&&u.currentHp!=null)extra.push('耐 '+u.currentHp+'/'+u.snapshot.maxHp);
   if(p.course||detail){
    const speed=u.snapshot?.naval?.speedKnots??u.snapshot?.aircraft?.speedKnots;
    if(speed)extra.push('最大 '+speed+'kt');
    if(Number.isFinite(u.heading))extra.push(round(u.heading)+'°');
   }
   if(p.coords)extra.push('X '+round(u.x)+' Y '+round(u.y));
   if(p.coords||detail)extra.push('Z '+round(z));
  }
  if(tags.length)extra.push(...tags);
  // A formation marker carries its own name. An individual contact does not
  // inherit any part of the chain even with both label options enabled.
  const formation=members.length>1&&r.path[0];
  const name=formation?formation.name+(p.count?' ×'+members.length:''):u.name;
  const label=(formation?p.groupNames:p.names)?name:'';
  return {name,label,level,extra:extra.filter(Boolean).join('　')};
 }
 function single(r,scale,level){
  const {node,u,x,y,members,alarm,state}=r;
  const focus=matching(r)||picked.size&&members.some(m=>picked.has(m.instanceId));
  let g;
  if(focus&&!selectedRows.has(r))add(g=marker(r,scale),'circle',{r:20,class:'ml-ring'});
  const stroke={moderate:'#ffcd69',heavy:'#ff705c',sinking:'#c3c8cb'}[state];
  if(p.status&&stroke)add(g??=marker(r,scale),'circle',{r:15,fill:'none',stroke,'stroke-width':2,'stroke-dasharray':state==='sinking'?'4 3':'none'});
  if(alarm&&sim)g??=marker(r,scale);
  else if(alarm)add(g??=marker(r,scale),'text',{x:-15,y:-11,'text-anchor':'end',class:'ml-alert'},alarm);
  if(r.flagged)drawFlags(g??=marker(r,scale),members,p,-20);
  const {name,label,extra}=r.caption?.level===level?r.caption:(r.caption=caption(r,level));
  // Only known contacts may supply a short code, bearing, or card action.
  if(sim&&(opticalId===u.instanceId||sightActor===u.instanceId)&&!r.locked&&u.observationLevel==='identified'){
   if(sightActor===u.instanceId&&opticalId!==sightActor){
    add(g??=marker(r,scale),'path',{d:'M-42 -14v-8h8 M34 -22h8v8 M42 14v8h-8 M-34 22h-8v-8',fill:'none',stroke:'currentColor','stroke-width':1.5});
   }
   const type=u.snapshot?.naval?.type||({army:'陸軍',building:'施設',air:'航空機',special:'特殊'})[u.branch]||'';
   const course=Number.isFinite(u.heading)?String(((Math.round(u.heading)%360)+360)%360).padStart(3,'0')+'°':'';
   const subtitle=[type,course].filter(Boolean).join('　');
   return {g,row:r,node,x,y,alarm,priority:10,label,extra:label?subtitle:'',inspect:u.instanceId};
  }
  return {g,row:r,node,x,y,alarm,priority:focus?6:alarm?4:u.isOverallFlagship||u.isFormationFlagship?3:r.lost?0:1,label,extra};
 }
 function selectedPosition(row,w,h,index,scale,mat){
  const {x,y,inspectRadius:rad}=row;
  const d=Math.ceil(rad+18),hi=-Math.round(.64*rad)-28;
  const right=d,left=-w-d;
  const px=x*scale,py=y*scale;
  const candidates=[[right,hi],[left,hi],[right,12],[left,12],[right,-h/2],[left,-h/2]];
  // Keep both nameplates outside the selected attack vector when possible.
  if(measureBox&&px<measureBox.a+measureBox.w/2)candidates.unshift([left,hi]);
  const score=([dx,dy])=>{
   const a=px+dx,b=py+dy,X=a+mat.e,Y=b+mat.f;
   const clip=Math.max(0,6-X)+Math.max(0,X+w-innerWidth+8)+Math.max(0,63-Y)+Math.max(0,Y+h-innerHeight+72);
   const hit=r=>a<r.a+r.w+3&&a+w+3>r.a&&b<r.b+r.h+2&&b+h+2>r.b;
   return clip*10+((index.overlap?index.overlap(a,b,w,h):index.some(hit))?160:0)+(X<160&&Y>156&&Y<innerHeight-123?105:0);
  };
  const [dx,dy]=candidates.sort((a,b)=>score(a)-score(b))[0];
  index.push({a:px+dx,b:py+dy,w,h});return [dx,dy];
 }
 function expansion(box,w,id){
  const tri=add(box,'g',{class:'uc-expand',role:'button',tabindex:0,'aria-label':'部隊情報を開く','data-id':id,transform:'translate('+(w-13)+' 11)'});
  add(tri,'rect',{x:-13,y:-13,width:27,height:30,fill:'transparent'});
  add(tri,'path',{d:'M-3 -5.5 L5 0 L-3 5.5 Z',fill:'currentColor'});
  for(const type of ['pointerdown','pointerup','dblclick','contextmenu'])tri.addEventListener(type,e=>{e.stopPropagation();e.preventDefault()});
  const open=e=>{
   e.stopPropagation();e.preventDefault();
   if(opticalId===id||sightActor===id)cards.show(id);
  };
  tri.addEventListener('click',open);
  tri.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&!e.repeat)open(e)});
 }
 const lineEnd=(dx,dy,w,h)=>'M0 0L'+(dx>0?dx:dx+w)+' '+(dy+h/2);
 // Keep only ordinary labels that were visible in the preceding draw. Rows
 // are replaced on a new observation, so neither text nor event targets can
 // cross a perspective switch. Reattach in fresh priority/collision order.
 let plainCaptions=new Map();
 // On an editor commit the renderer retains unchanged markers. Transfer the
 // associated plain label to the fresh row, never the old unit or its status.
 // Caption placement still checks text, font, size, priority and collisions.
 function keepEditorCaptions(before,scale){
  const next=new Map();
  for(const old of before){
   if(!old.metric||old.metric.scale!==scale)continue;
   const row=byNode.get(old.node);
   if(!row||row.u.instanceId!==old.u.instanceId||row.u.side!==old.u.side||
      row.locked!==old.locked||row.opacity!==old.opacity||row.x!==old.x||row.y!==old.y)continue;
   row.metric=old.metric;
   const entry=plainCaptions.get(old);
   if(entry)next.set(row,entry);
  }
  plainCaptions=next;
 }
 function captions(items,scale,matrix,editing){
  const lastCaptions=plainCaptions,front=new Set();
  plainCaptions=new Map();
  // The dry slot test only depends on icon geometry and static caption
  // height. Selection can change priority and reserve different label slots
  // but cannot make a blocked position fit. Remember this proof only when
  // no moving measurement, pile displacement or card can enter the index.
  const reusable=!measureBox&&card.panel.hidden&&!arrangement.piles.length;
  const taken=items.map(({x,y})=>({a:x*scale-10,b:y*scale-10,w:20,h:20}));
  if(measureBox)taken.push(measureBox);
  if(!card.panel.hidden){
   const b=card.panel.getBoundingClientRect();
   taken.push({a:b.left-matrix.e-12,b:b.top-matrix.f,w:b.width+12,h:b.height});
  }
  const index=labelIndex(taken),labels=[];
  // A badge needs the selected radius before placement. For an undamaged
  // target defer this read to the same layout pass as the new glyphs.
  function measureRadius(item){
   // A chart translation or a change of selection does not rescale the
   // icon. Never sample into the cache during a temporary CSS zoom.
   const stable=!svg.parentElement.style.transform,metric=item.row.radius;
   if(stable&&metric?.scale===scale&&metric.typography===typography)item.inspectRadius=metric.value;
   else{
    const box=item.node.querySelector('.unit-icon')?.getBoundingClientRect();
    item.inspectRadius=box?Math.max(33,Math.min(108,Math.max(box.width*.615,box.height*.64)+6)):34;
    if(stable&&box?.width)item.row.radius={scale,typography,value:item.inspectRadius};
   }
  }
  if(sim){
   for(const item of items)if(item.inspect&&item.alarm)measureRadius(item);
   for(const item of items)if(item.alarm)drawHarm(item,scale,index);
  }
  function showName(r){
   if(r?.tip)r.tip='';
  }
  for(const item of items.sort((a,b)=>b.priority-a.priority)){
   const {x,y,row,label,extra,priority,pile,inspect}=item;
   if(!label&&!extra&&!inspect){showName(row);continue}
   const h=extra&&label?(inspect?43:36):21;
   const room=sim&&item.node&&scale>=2.1;
   // Visible labels can only consume more space. A guaranteed collision
   // needs neither a measurement nor a persistent hidden tooltip.
   if(!pile&&priority<4){
    let blocked;
    if(reusable&&row.layout===layout)blocked=row.blocked;
    else{
     blocked=!placeLabel(x*scale,y*scale,12,h,index,false,room,false);
     if(reusable){row.layout=layout;row.blocked=blocked}
    }
    if(blocked){hiddenName(item,scale);continue}
   }
   const old=inspect?row?.inspectMetric:row?.metric;
   const w=old?.typography===typography&&old.label===label&&old.extra===extra&&old.inspect===inspect?old.w:0;
   const entry={item,h,room,w,plain:!item.g&&!inspect&&!pile};
   if(!w)entry.text=makeText(item);
   labels.push(entry);
  }
  function makeText(item){
   const {label,extra,inspect}=item;
   const g=item.g??=marker(item.row,scale);
   const text=add(g,'text',{class:inspect?'ml-name orbit-name':'ml-name'},label||extra);
   if(inspect&&label)text.style.setProperty('--whole-name',nameFont(window.amaTranslate?.(label)??label));
   if(extra&&label)add(text,'tspan',{x:0,dy:inspect?22:16,class:'ml-sub'},extra);
   return text;
  }
  // Measure only new strings, in a single read pass. Each marker has one
  // bounded entry, in screen pixels independent of chart zoom.
  for(const entry of labels)if(!entry.w){
   const {item:{inspect,label,extra,row},text}=entry;
   entry.w=Math.ceil(text.getBBox().width)+(inspect?31:12);
   if(row&&entry.w>(inspect?31:12))row[inspect?'inspectMetric':'metric']={typography,label,extra,inspect,w:entry.w,scale};
  }
  // Keep nearby names clear of the selected contact's compass and flag.
  if(sim)for(const item of items)if(item.inspect){
   if(!item.alarm)measureRadius(item);
   const r=item.inspectRadius;
   index.push({a:item.x*scale-r-3,b:item.y*scale-r-9,w:2*r+6,h:2*r+15});
  }
  // The curved control rail stays fixed as the map moves. Reserve this
  // space after the reusable dry test, so panning releases blocked labels.
  if(sim&&!document.body.matches('.cd-clean,.gaze-only')){
   const folded=document.body.classList.contains('cd-fold');
   const x=folded?innerWidth*.047:0;
   index.push({a:x-matrix.e,b:innerHeight*.204-matrix.f,w:folded?innerWidth*.085:85,h:innerHeight*.569});
  }
  for(const {item,text:measured,w,h,room,plain} of labels){
   const {x,y,label,extra,priority,pile}=item;
   const pos=item.inspect?selectedPosition(item,w,h,index,scale,matrix):placeLabel(x*scale,y*scale,w,h,index,priority>=4,room);
   if(!pos&&!pile){
    measured?.remove();
    if(item.g&&!item.g.childElementCount)item.g.remove();
    hiddenName(item,scale);
    continue;
   }
   showName(item.row);
   let [dx,dy]=pos??[22,10];if(pile)dx=dx<0?Math.min(dx,-w-25):Math.max(dx,25);
   if(plain&&!measured){
    const prior=lastCaptions.get(item.row);
    if(prior&&prior.w===w&&prior.h===h&&prior.label===label&&prior.extra===extra){
     // Same observed row and lettering. Zoom changes the inverse scale,
     // and a collision can move just the text and the end of its leader.
     if(prior.scale!==scale){
      prior.scale=scale;
      prior.g.setAttribute('transform','translate('+x+' '+y+') scale('+(1/scale)+')');
     }
     if(prior.dx!==dx||prior.dy!==dy){
      prior.dx=dx;prior.dy=dy;
      prior.box.setAttribute('transform','translate('+dx+' '+dy+')');
      prior.line.setAttribute('d',lineEnd(dx,dy,w,h));
     }
     if(!item.row.locked&&item.row.box!==prior.box){
      markerRows.set(prior.g,item.row);
      item.row.box=prior.box;
     }
     front.add(prior.g);
     plainCaptions.set(item.row,prior);
     continue;
    }
   }
   const newGroup=!item.g;
   const text=measured??makeText(item),g=item.g;
   if(newGroup||(editing&&plain))front.add(g);
   const box=add(g,'g',{transform:'translate('+dx+' '+dy+')'});
   if(item.node&&!item.row.locked){
    item.row.box=box;
    box.classList.add('ml-caption');
    box.contactSymbol=item.node;
    box.style.pointerEvents='all';box.style.cursor='pointer';
   }
   if(item.inspect){
    box.classList.add('ml-identified');
    add(box,'rect',{width:w,height:h,fill:'transparent'});
    const left=dx>0,edge=left?dx+2:dx+w-3,Y=dy+22;
    if(label){
     const dist=Math.max(1,Math.hypot(edge,Y)),trim=Math.min(.82,1-15/dist);
     const d='M'+(edge*trim)+' '+(Y*trim)+'L'+edge+' '+Y+'h'+(left?w-5:5-w);
     g.prepend(add(g,'path',{d,fill:'none',stroke:'currentColor','stroke-width':.95,'stroke-opacity':.61,'pointer-events':'none'}));
     text.setAttribute('transform','translate(4 16)');box.append(text);
    }else text.remove();
    expansion(box,w,item.inspect);
    continue;
   }
   add(box,'rect',{width:w,height:h,rx:4,fill:'#081a29','fill-opacity':.91});
   text.setAttribute('transform','translate(6 15)');box.append(text);
   const line=add(g,'path',{d:lineEnd(dx,dy,w,h),stroke:'currentColor','stroke-opacity':.45});
   if(plain)plainCaptions.set(item.row,{g,box,line,scale,dx,dy,w,h,label,extra});
   g.prepend(line);
  }
  placeCaptions(plane,overlay,front);
 }
 const terrainVisibility={road:'path[stroke="#f4c478"]',coast:'.chart-coast,.chart-coast-halo',contour:'.chart-contour',river:'.chart-river'};
 function layers(s,scale,refresh){
  const activeIds=selection?new Set([...picked,...rows.filter(matching).flatMap(r=>r.members.map(m=>m.instanceId))]):picked;
  const active=id=>activeIds.has(id);
  const show=(selector,value)=>{for(const n of svg.querySelectorAll(selector))n.classList.toggle('ml-off',!value)};
  if(refresh){
   for(const [key,selector]of Object.entries({formation:'.formation-overview',coverage:'.weapon-coverage-overlay',supportArea:'.unit-support-circle',altitude:'.altitude-label,.altitude-reference,.altitude-foot',...terrainVisibility,lighting:'#sceneAtmosphereLayer'}))show(selector,p[key]);
   document.body.classList.toggle('ml-no-link',!p.link);
   for(const n of svg.querySelectorAll('#terrainLayer,#terrainOverviewLayer,#gridLayer'))n.style.opacity=p.terrain/100;
  }else if(!p.coverage)show('.weapon-coverage-overlay',false);
  sightActor='';measureBox=null;
  if(sim&&p.attack!=='off'){
   const {records,primary}=attackFocus(store.getAttackPlanLines(),rows,{
    draft,selectedId:opticalId,activeIds,actorId,onlySelected:p.attack==='selected'
   });
   sightActor=primary?.actorId||'';
   measureBox=drawAttackPlanLines(overlay,records,project,{scale,primary});
  }
  for(const n of overlay.querySelectorAll('.attack-plan-radius'))n.classList.toggle('ml-off',!p.radius);
  // The attack overlay is new every draw. Other order nodes are reused
  // across camera-only changes unless the layer filters depend on selection.
  for(const n of overlay.querySelectorAll('.attack-plan-overlay'))n.style.opacity=p.orderOpacity/100;
  if(refresh||ordersChanged){
   show('#movementFeatureLayer polygon',p.moveArea&&p.preset!=='地図のみ');
   for(const node of svg.querySelectorAll('.support-plan-line,.support-direction,.flight-mission-overlay,#movementFeatureLayer polyline,#movementFeatureLayer circle'))node.style.opacity=p.orderOpacity/100;
  }
  for(const [key,selector] of Object.entries({support:'.support-plan-line,.support-direction',flight:'.flight-mission-overlay>*',move:'#movementFeatureLayer polyline,#movementFeatureLayer circle,#routeLayer'})){
   if(!refresh&&!ordersChanged&&p[key]!=='selected')continue;
   for(const n of svg.querySelectorAll(selector))n.classList.toggle('ml-off',p[key]==='off'||p[key]==='selected'&&!active(n.dataset.owner));
  }
  ordersChanged=false;
  if(p.range==='off')return;
  for(const r of rows){
   const {u}=r;if(!picked.has(u.instanceId)||sim&&!u.observationOwn)continue;
   const profile=u.snapshot.naval??u.snapshot.army??u.snapshot.aircraft??u.snapshot.special??{};
   const grade=u.electronicState?.seaAirGradeE&&p.range!=='aswRecon'?'E':profile[p.range];
   if(!grade&&!['close','flight'].includes(p.range))continue;
   const radius=p.range==='flight'?u.aircraftState?.remainingEndurance/2:p.range==='close'?100:reconRange(grade,getReconConditions(localEnvironment(s.environment,u)));
   if(!Number.isFinite(radius))continue;
   const points=Array.from({length:96},(_,i)=>{
    const a=i*Math.PI/48,dx=Math.cos(a),dy=Math.sin(a);
    let distance=radius;
    if(s.environment?.climate?.fronts.length&&radius>100&&p.range!=='flight'){
     let lo=100,hi=radius;
     for(let j=0;j<14;j++){
      const d=(lo+hi)/2;
      const local=localEnvironment(s.environment,u,{x:u.x+d*dx,y:u.y+d*dy});
      if(d<=reconRange(grade,getReconConditions(local)))lo=d;else hi=d;
     }
     distance=lo;
    }
    const q=project(u.x+distance*dx,u.y+distance*dy,r.z);
    return q.x+','+q.y;
   });
   add(overlay,'polygon',{points:points.join(' '),fill:'#62ceff12',stroke:'#85e0f1','stroke-dasharray':'6 5','vector-effect':'non-scaling-stroke'});
  }
 }
 // Positive opacity edits keep the slice of visible rows, piles,
 // hit targets, label collisions and measured text intact. Crossing
 // zero or changing another filter still goes through full validation.
 function tint(terrainOnly){
  if(lastFilters.terrain!==p.terrain){
   for(const n of svg.querySelectorAll('#terrainLayer,#terrainOverviewLayer,#gridLayer'))n.style.opacity=p.terrain/100;
  }
  if(!terrainOnly){
   for(const row of rows){
    const value=p[row.kind]*(row.inside?1:p.fade/100)/100;
    if(row.opacity===value)continue;
    row.opacity=value;row.node.style.opacity=value===1?'':String(value);
   }
   for(const group of [plane,overlay])for(const n of group.children){
    const row=markerRows.get(n);
    if(row&&n.getAttribute('opacity')!==String(row.opacity))n.setAttribute('opacity',row.opacity);
   }
  }
 }
 function render(){
  pending=null;if(drag)return;lastScale=view.scale;
  const s=store.getSceneSnapshot(),level=mapLevel(view.scale,p.level);
  if(filterChanged){
   const edit=!redraw&&!unitsChanged&&!ordersChanged&&previous===s&&opacityChange(lastFilters,p);
   if(edit)tint(edit==='terrain');
   lastFilters={...p};
   if(edit){filterChanged=false;return}
  }
  redraw=false;
  if(tag.textContent!==levels[level])tag.textContent=levels[level];
  if(previous!==s){
   menu.hidden=true;
   if(previous){draft=null;actorId=''}
  }
  if(side!==s.controls?.observationSide){side=s.controls?.observationSide;close()}
  const {matrix,bounds}=projection.read(stationaryFrame?.()),scale=matrix?.a||view.scale;
  if(sim&&scale>0){
   const fs=(12/scale).toFixed(3)+'px';
   if(units.style.getPropertyValue('--ama-alt-size')!==fs)units.style.setProperty('--ama-alt-size',fs);
  }
  const refresh=unitsChanged||previous!==s||filterChanged;
  if(!lastFilters)lastFilters={...p};
  if(level!==lastLevel||filterChanged||(refresh&&sim)){
   plainCaptions.clear();
   if(plane.childElementCount>1)plane.replaceChildren(overlay);
  }
  overlay.replaceChildren();
  if(refresh){
   unitsChanged=false;
   const before=rows;
   rows=readRows(s);
   if(!sim&&!filterChanged&&level===lastLevel)keepEditorCaptions(before,scale);
   overview=units.querySelectorAll('.formation-overview');
  }
  if(filterChanged&&roster?.selected.size){
   const eligible=rows.filter(r=>!r.locked).flatMap(r=>r.members).filter(u=>roster.selected.has(u.instanceId));
   if(eligible.length!==roster.selected.size)roster.pick(eligible);
  }
  filterChanged=false;
  picked=new Set(roster?.selected??[]);
  for(const r of selectedRows)picked.add(r.u.instanceId);
  if(selection&&!card.panel.hidden){
   const member=rows.find(matching);
   if(!member)close();
   else if(previous!==s||selection.rows!==rows.length||selection.layer!==JSON.stringify(p)){
    selection.layer=JSON.stringify(p);
    selection.group=member.path.find(g=>g.id===selection.group.id);
    selection.rows=rows.length;card.render(rows,selection.group,selection.side);
   }
  }
  previous=s;
  layers(s,scale,refresh);
  if(refresh||lastLevel!==level||scale!==lastLayoutScale){layout++;lastLayoutScale=scale}
  // Aggregate and select the entire formation first. Clip only display work.
  panOrigin=matrix&&rows.length>=128&&bounds.width&&bounds.height?
    {x:view.x,y:view.y,factor:scale/view.scale,
     clip:panWindow(bounds.left,bounds.top,bounds.right,bounds.bottom)}:null;
  let clipped=false;
  function visible({x,y,u}){
   if(!panOrigin)return true;
   const pad=180+(u?.branch==='building'?50*scale:0);
   const sx=x*scale+matrix.e,sy=y*scale+matrix.f;
   const show=panOrigin.clip.add(sx,sy,pad);
   if(!show)clipped=true;
   return show;
  }
  svg.classList.toggle('ml-hide-names',!p.names);
  if(refresh||lastLevel!==level){
   lastLevel=level;
   arrangement=aggregate(rows,level);
   if(overview.length){
    const groups=new Set();
    if(p.formation&&level>=2)for(const row of rows)for(const g of row.path)groups.add(g.id);
    for(const old of overview)old.classList.toggle('ml-off',!groups.has(old.dataset.formationId));
   }
  }
  const {singles,piles}=arrangement;
  const items=[];
  for(const r of singles){
   const show=visible(r);
   if(show!==r.shown){
    r.shown=show;r.node.style.display=show?'':'none';
    if(!show)r.box=null;
    layout++;
   }
   if(show)items.push(single(r,scale,level));
  }
  const placePile=piles.length?pilePositions(scale):null;
  for(const source of piles){
   const pile={...source}; // Collision offsets apply to this frame only.
   for(const r of pile.rows)if(r.shown){r.shown=false;r.box=null;r.node.style.display='none'}
   if(!visible(pile))continue;
   const x=pile.x,y=pile.y;
   pile.y=placePile(x,y);
   if(pile.y!==y)add(overlay,'line',{x1:x,y1:y,x2:x,y2:pile.y,stroke:'#aac6d6','vector-effect':'non-scaling-stroke'});
   items.push(pileMark(pile,scale));
  }
  captions(items,scale,matrix,refresh&&!sim);
  svg.chartClipped=clipped;
  svg.dispatchEvent(new Event("layerspainted"));
  lastPicked=selection;
 }
 const obs=new MutationObserver(entries=>{
  for(const e of entries){
   if(e.target===movement)ordersChanged=true;
   if(e.target===viewport||e.target===movement||unitsChanged)continue;
   if(e.type==='childList'){
    // A selected ship's weapon sector is independent of unit membership.
    if(e.target===units&&[...e.addedNodes,...e.removedNodes].every(n=>n.classList?.contains('weapon-coverage-overlay')))continue;
    if(!e.target.closest('.weapon-coverage-overlay'))unitsChanged=true;
   }else if(e.attributeName==='transform'&&e.target.classList.contains('unit'))unitsChanged=true;
   else if(e.attributeName==='class'){
    const row=byNode.get(e.target);
    if(row)trackSelection(row);
   }
  }
  // Repaint captions with a small chart's scale change, before the
  // browser rasterizes that viewport. Avoid invalidating its tiles a
  // second time on the next animation frame. Heavy rosters stay batched.
  if(!pending && !unitsChanged && !filterChanged && rows.length<128 &&
     lastScale!==view.scale && entries.every(e=>e.target===viewport) && stationaryFrame?.()){
   render();
   return;
  }
  // A following compositor gesture can move the cached chart another
  // 132 px. Leave that much room within the 180 px clip pad across drags.
  const tolerance=svg.chartClipped?40:88;
  if(entries.some(e=>e.target!==viewport||lastScale!==view.scale)||
     panOrigin&&Math.max(Math.abs(view.x-panOrigin.x),Math.abs(view.y-panOrigin.y))*panOrigin.factor>tolerance&&
      (!card.panel.hidden||panOrigin.clip.changed((view.x-panOrigin.x)*panOrigin.factor,(view.y-panOrigin.y)*panOrigin.factor)))schedule();
 });
 obs.observe(units,{childList:true,subtree:true,attributes:true,attributeFilter:['class','transform']});
 obs.observe(viewport,{attributes:true,attributeFilter:['transform']});
 const movement=svg.querySelector('#movementFeatureLayer');if(movement)obs.observe(movement,{childList:true});
 // Panning can replace terrain tiles independently of the observed units.
 const terrainObserver=new MutationObserver(entries=>{
  for(const [key,selector] of Object.entries(terrainVisibility)){
   if(p[key])continue;
   for(const layer of new Set(entries.map(e=>e.target))){
    for(const node of layer.querySelectorAll(selector))node.classList.add('ml-off');
   }
  }
 });
 for(const layer of svg.querySelectorAll('#terrainLayer,#terrainOverviewLayer'))terrainObserver.observe(layer,{childList:true});
 const resize=new ResizeObserver(remeasure);resize.observe(svg);
 document.fonts?.addEventListener('loadingdone',remeasure);
 const clear=e=>{if(!e.target.closest('.ml-pile')&&lastPicked)close()};
 svg.addEventListener('pointerdown',clear,true);
 document.addEventListener('roster-selection-change',schedule);
 svg.classList.add('ml-enabled');schedule();
 return ()=>{
  input.abort();clearTip();
  delete svg.contactCaption;
  if(sim){
   delete svg.contactTip;
   document.removeEventListener('glass-aim',changeAim);
   attackActor?.removeEventListener('change',changeActor);
  }
  svg.removeEventListener('chartunitsupdated',unitsUpdated);
  window.removeEventListener('scroll',projection.invalidate,true);
  window.removeEventListener('resize',projection.invalidate);
  delete svg.chartClipped;
  terrainObserver.disconnect();
  document.fonts?.removeEventListener('loadingdone',remeasure);
  document.removeEventListener('ama-lock',changeLock);menu.remove();document.removeEventListener('pointerdown',dismiss,true);document.removeEventListener('keydown',escape);obs.disconnect();resize.disconnect();cancelAnimationFrame(pending);destroy();plane.remove();card.panel.remove();svg.classList.remove('ml-enabled');svg.removeEventListener('pointerdown',clear,true);document.removeEventListener('roster-selection-change',schedule)};
}
