import {word} from './focus-words.js';
import {mountSightMarks} from './sight.js';
import {supportOption} from './simulation-support-ui.js?v=5928';
import {needsSupport} from './simulation-support.js?v=visual-support-bridge-1';
import {supportActive,supportRadius,inSupportRange} from './support-equipment.js?v=visual-support-bridge-1';
import {sampleTerrain} from './terrain-data.js';
import {getVerticalExaggeration,projectDisplayPoint,tacticalCamera} from './relief-display.js';

const names={rescue:word('救助'),'damage-control':word('外部损管'),supply:word('补给'),'harbor-net':word('防雷网')};
const located=u=>u?.observationOwn&&u.observationLevel==='identified'&&!u.projectileState&&!u.aviationStored&&Number.isFinite(u.x)&&Number.isFinite(u.y);
const describe=row=>row.kinds.map(k=>names[k]).join(' · ');
const distance=v=>String(Math.round(v*100)/100);
const vector=tag=>document.createElementNS('http://www.w3.org/2000/svg',tag);

// Reuse the support board's predicate on the observer's own units. Restrict
// checks to active tasks involving the two units and avoid any simulated write.
export function aidCandidates(scene,id){
 const target=scene.instances.find(u=>u.instanceId===id);
 if(!located(target))return null;
 const result={target,rows:[],special:scene.turn.phaseId==='special',notice:'',distant:null};
 const side=scene.controls.enemyAutonomy?'ally':scene.controls.observationSide;
 if(target.side!==side){result.notice=word('当前观察方无法指挥该单位');return result}
 const active=supportActive(scene);
 if(target.shipState?.rescueTaskId||active.some(t=>t.targetId===id||t.providerId===id)){
  result.notice=word('已有支援或救助任务，需先结束当前任务');return result;
 }
 const needs=Object.keys(names).filter(k=>needsSupport(target,k));
 if(!needs.length){
  result.notice=target.shipState?.status==='sunk'?word('已沉没，无法接受救助'):word('当前无适用的救助、损管、补给或防雷网任务');
  return result;
 }
 const busy=new Map();
 for(const t of active){
  for(const member of [t.providerId,t.targetId]){
   if(!busy.has(member))busy.set(member,[]);
   busy.get(member).push(t);
  }
 }
 let nearest=null;
 for(const u of scene.instances){
  if(!located(u)||u.side!==target.side)continue;
  const range=supportRadius(u),d=Math.hypot(u.x-target.x,u.y-target.y);
  const inside=inSupportRange(u,target);
  if(!inside&&(result.rows.length||nearest?.gap<=d-range))continue;
  const ownTasks=busy.get(u.instanceId)??[];
  const kinds=needs.filter(k=>supportOption(u,k,ownTasks).matches(target));
  if(!kinds.length)continue;
  const row={id:u.instanceId,name:u.name,range,d,kinds,x:u.x,y:u.y};
  row.title=u.name+' · '+describe(row)+'　'+distance(d)+' / '+range+word(' 格');
  if(inside)result.rows.push(row);
  else nearest={...row,gap:d-range};
 }
 if(result.rows.length){
  result.rows.sort((a,b)=>needs.indexOf(a.kinds[0])-needs.indexOf(b.kinds[0])||a.d-b.d);
 }else if(nearest){
  result.distant=nearest;
  result.notice=nearest.name+word(' 的支援圈还差 ')+distance(nearest.gap)+word(' 格');
 }else result.notice=needs.length===1&&needs[0]==='harbor-net'?
  word('当前无需救助、损管或补给，也没有可用的防雷网'):word('没有符合条件且尚有空位的支援单位');
 return result;
}

// A support radius is measured in map cells, not CSS pixels. An orthographic
// ground-plane circle projects to an ellipse. Keep it under the existing
// counters and do not introduce any new order or route lines.
function mountRadii(svg,viewport){
 const layer=vector('g');layer.classList.add('aid-ranges');
 layer.setAttribute('pointer-events','none');
 let previousCamera,previousZ,rows=[];
 function paint(){
  const camera=tacticalCamera(),vertical=getVerticalExaggeration();
  if(previousCamera===camera&&previousZ===vertical)return;
  previousCamera=camera;previousZ=vertical;
  for(const {row,ring,z} of rows){
   const p=projectDisplayPoint(row.x,row.y,z);
   const a=projectDisplayPoint(row.x+row.range,row.y,z),b=projectDisplayPoint(row.x,row.y+row.range,z);
   for(const [k,v] of Object.entries({cx:p.x,cy:p.y,rx:Math.hypot(a.x-p.x,b.x-p.x),ry:Math.hypot(a.y-p.y,b.y-p.y)}))ring.setAttribute(k,v);
  }
 }
 function clear(){
  svg.removeEventListener('layerspainted',paint);rows=[];layer.remove();layer.replaceChildren();
  previousZ=previousCamera=undefined;
 }
 function set(candidates,terrain,distant){
  clear();
  const drawn=new Set();
  for(const row of candidates.length?candidates:distant?[distant]:[]){
   const key=[row.x,row.y,row.range].join('/');
   if(drawn.has(key))continue;
   drawn.add(key);
   const ring=vector('ellipse');
   ring.dataset.source=row.id;
   if(distant)ring.classList.add('aid-distant');
   rows.push({row,ring,z:sampleTerrain(terrain,row.x,row.y).surface});
   layer.append(ring);
  }
  if(rows.length){
   viewport.insertBefore(layer,viewport.querySelector(':scope > #unitLayer'));
   svg.addEventListener('layerspainted',paint);paint();
  }
 }
 return {set,clear};
}
export function mountAidSight({store,svg,viewport,selectUnit,unitCards}){
 const abort=new AbortController(),on=(name,fn,capture=false)=>document.addEventListener(name,fn,{signal:abort.signal,capture});
 const ui=(cls,tag='button')=>{
  const n=document.createElement(tag);
  if(tag==='button')n.type='button';
  n.className='sight-'+cls;
  return n;
 };
 const dock=ui('dock','section'),target=ui('target'),modes=ui('modes','div'),count=ui('count'),close=ui('close'),tip=ui('tip','small'),list=ui('list','div');
 dock.classList.add('aid-dock');dock.setAttribute('aria-label',word('指定支援对象'));
 target.title=word('查看受援单位');tip.setAttribute('role','status');count.title=word('可支援单位列表');
 close.textContent='×';close.title=word('取消支援圈 · Esc');close.setAttribute('aria-label',close.title);
 dock.hidden=list.hidden=true;dock.append(target,modes,count,close,tip,list);document.body.append(dock);
 const marks=mountSightMarks({svg,viewport,store,tone:'support',pick}),radii=mountRadii(svg,viewport);
 let ref='',result,mode='',shown=[],turn;
 function collapse(){list.hidden=true;count.setAttribute('aria-expanded','false');list.replaceChildren()}
 function stop(){
  if(!ref)return;
  ref=mode='';result=null;shown=[];
  marks.destroy();radii.clear();collapse();modes.replaceChildren();dock.hidden=true;
  document.body.classList.remove('aid-active');
 }
 function expand(rows){
  collapse();
  for(const row of rows){
   const choice=ui('pick'),num=ui('number','small');
   choice.dataset.source=row.id;choice.title=row.title;
   num.textContent=distance(row.d)+' / '+row.range+word(' 格');
   choice.append(row.name,num);choice.onclick=()=>pick(row);
   list.append(choice);
  }
  list.hidden=false;count.setAttribute('aria-expanded','true');list.scrollTop=0;
 }
 function pick(row,pile){
  if(pile?.length>1){expand(pile);return}
  const button=document.querySelector('[data-workflow-panel="support"] button');
  if(!button||!ref||!row.kinds.includes(mode))return;
  const detail={providerId:row.id,targetId:ref,kind:mode};
  stop();
  button.dispatchEvent(new CustomEvent('deck-open',{detail}));
 }
 function choose(kind){
  mode=kind;collapse();
  shown=result.rows.filter(row=>row.kinds.includes(mode));
  for(const b of modes.children)b.setAttribute('aria-pressed',String(b.dataset.kind===mode));
  count.textContent=word('可支援 ')+String(shown.length).padStart(2,'0')+(shown.length?'  ▾':'');
  count.disabled=!shown.length;
  const phase=result.special?'':word(' · 特殊阶段可下令');
  tip.textContent=(result.notice||word('点选青绿色十字，预填')+names[mode]+word('任务'))+phase;
  radii.set(shown,store.getSceneSnapshot().terrain,result.distant);
  marks.set(shown);
 }
 function render(){
  const scene=store.getSceneSnapshot();
  if(scene.turn.number!==turn||store.getSimulationStatus().ended)return stop();
  result=aidCandidates(scene,ref);
  if(!result)return stop();
  target.textContent=word('支援对象  ')+result.target.name;
  const kinds=Object.keys(names).filter(k=>result.rows.some(row=>row.kinds.includes(k)));
  modes.replaceChildren();
  for(const k of kinds){
   const b=ui('mode');b.textContent=names[k];b.dataset.kind=k;b.onclick=()=>choose(k);
   modes.append(b);
  }
  dock.hidden=false;document.body.classList.add('aid-active');
  choose(kinds.includes(mode)?mode:kinds[0]??'');
 }
 function begin({detail}){
  stop();
  if(!detail?.id)return;
  ref=detail.id;turn=store.getSceneSnapshot().turn.number;
  render();
  if(ref)selectUnit(ref);
 }
 count.onclick=()=>list.hidden?expand(shown):collapse();
 close.onclick=stop;
 target.onclick=()=>{collapse();selectUnit(ref);unitCards.show(ref)};
 on('ama-support-designate',begin);
 on('ama-sight-start',stop);on('ama-designate',stop);
 on('pointerdown',e=>{if(ref&&!list.hidden&&!dock.contains(e.target))collapse()},true);
 on('keydown',e=>{
  if(!ref||e.key!=='Escape'||document.querySelector('dialog[open]')||e.isComposing)return;
  e.preventDefault();e.stopPropagation();
  if(list.hidden)stop();else collapse();
 },true);
 const unsubscribe=store.subscribe(()=>{if(ref)render()});
 return ()=>{stop();unsubscribe();abort.abort();dock.remove()};
}
