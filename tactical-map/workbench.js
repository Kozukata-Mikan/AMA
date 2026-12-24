import {sourceText} from '../js/locale-dom.js';
import {missingDeploymentAmmo} from './equipment-runtime.js?v=5930';
import {editGoals} from './campaign-goals-ui.js';
import {rotateFormationPoint} from './formation-layout.js?v=fleet-cohesion-6';
import {supportCapacity} from './support-equipment.js?v=visual-support-bridge-1';
export const el=(tag,text='',className='')=>Object.assign(document.createElement(tag),{textContent:text,className});
export function btn(text,fn){
 const b=el('button',text);b.type='button';
 b.onclick=async e=>{try{await fn(e)}catch(err){alert(err.message)}};
 return b;
}
export function readPref(key,d){try{return JSON.parse(localStorage.getItem('ama322.'+key))??d}catch{return d}}
export function writePref(key,v){localStorage.setItem('ama322.'+key,JSON.stringify(v))}
export function groupUnits(scene,id){
 const ids=new Set([id]);
 const children=new Map();
 for(const g of scene.groups){if(!children.has(g.parentId))children.set(g.parentId,[]);children.get(g.parentId).push(g.id)}
 for(const key of ids)for(const child of children.get(key)??[])ids.add(child);
 return scene.instances.filter(u=>ids.has(u.groupId));
}
export function offsets(n,kind,spacing,heading,custom){
 const points=Array.from({length:n},(_,i)=>{
  if(custom)return custom[i];
  if(kind==='横陣')return {x:i,y:0};
  if(kind==='複縦陣')return {x:i%2,y:Math.floor(i/2)};
  if(kind==='梯形陣')return {x:i*Math.SQRT1_2,y:i*Math.SQRT1_2};
  if(kind==='輪形陣'&&n>1){const a=i*2*Math.PI/n,r=.5/Math.sin(Math.PI/n);return{x:r*Math.sin(a),y:-r*Math.cos(a)}}
  return{x:0,y:i};
 });
 const x=points.reduce((a,b)=>a+b.x,0)/n,y=points.reduce((a,b)=>a+b.y,0)/n;
 return points.map(p=>rotateFormationPoint({x:(p.x-x)*spacing,y:(p.y-y)*spacing},heading));
}
export function inspectScene(scene,catalog,spatial){
 const templates=new Set(catalog.map(t=>t.id)),groups=new Map(scene.groups.map(g=>[g.id,g])),names=new Set(),issues=[];
 for(const u of scene.instances){
  const warn=(message,block=false)=>issues.push({u,message,block});
  const k=JSON.stringify([u.side,u.candidateName??u.name]);
  if(names.has(k))warn('候補名の重複');names.add(k);
  if(u.x==null||u.y==null)warn('未配置',true);
  else {const v=spatial(u);if(!v.valid)warn(v.reason,true)}
  const g=groups.get(u.groupId);
  if(u.groupId&&(!g||g.side&&g.side!==u.side))warn('所属編隊の陣営を確認');
  const s=u.snapshot;
  if(!templates.has(u.unitId))warn('現図鑑に未登録（保存資料を使用）');
  if(!s.aviationComplement?.length)continue;
  let slots=0;
  for(const entry of s.aviationComplement){
   const a=s.aircraftSnapshots?.find(t=>t.id===entry.unitId)?.aircraft;
   if(!a)warn('搭載機資料が不足');else slots+=entry.count*a.engines;
  }
  if(slots>supportCapacity(u,'parking-stand'))warn('駐機枠超過',true);
  if(!supportCapacity(u,'preparation-area'))warn('整備区なし');
 }
 try{
  for(const {unit,item} of missingDeploymentAmmo(scene,catalog)){
   issues.push({u:unit,block:true,equipmentId:item.id,message:
    `「${item.name||item.id}」の予備弾数が未登録 · 図鑑で編集`});
  }
 }catch(error){
  issues.push({block:true,message:error.message});
 }
 return issues;
}
export function mountWorkbench(store,catalog,board,api){
 const {svg,spatial,pick,draw,clear,focus,select}=api,editor=document.querySelector('#editor');
 const bar=document.querySelector('.controls'),abort=new AbortController();
 const listen=(n,event,fn)=>n.addEventListener(event,fn,{signal:abort.signal,capture:true,passive:false});
 const get=store.getSceneSnapshot,check=el('dialog','','wb-dialog'),tools=el('div','','wb-tools'),tray=el('div','','wb-tray');
 document.body.append(check,tray);bar.prepend(tools);tray.hidden=true;
 function panel(key){
  cancel();board.open(false,false);editor.hidden=false;
  document.getElementById('tool-tab-custom-'+key).click();
 }
 function locate(u){select(u.instanceId);if(u.x!=null)focus([u]);else panel('units')}
 function review(){
  const scene=get(),issues=inspectScene(scene,catalog,spatial),blocks=issues.filter(i=>i.block).length;
  const title=el('h2');
  title.append(el('span','作戦確認','station-heading'),' · '+scene.instances.length+' 部隊');
  check.replaceChildren(btn('閉じる',()=>check.close()),title,
   el('p','要修正 '+blocks+' 件　注意 '+(issues.length-blocks)+' 件'));
  for(const {u,message,block,equipmentId} of issues){
   const label=(block?'要修正':'注意')+' · '+(u?u.name+'　':'')+message;
   const b=u?btn(label,()=>{
    check.close();
    if(equipmentId)api.editAmmo(equipmentId);
    else locate(u);
   }):el('p',label);
   b.className=block?'wb-error':'wb-note';check.append(b);
  }
  check.append(btn('保存・書き出し',()=>{check.close();panel('operation')}),btn('推演設定へ',()=>{check.close();panel('simulation')}));
  check.showModal();
 }
 listen(document,'ama-review-deployment',review);
 const undo=btn('↶ 戻す',store.undo),redo=btn('↷ やり直す',store.redo);
 function sync(){const h=store.historyState();undo.disabled=!h.undo;redo.disabled=!h.redo;cancel()}
 const unsubscribe=store.subscribe(sync);
 const env=editor.querySelector('.environment-editor');
 if(env){
  const details=el('details','','editor-disclosure tool-section');
  details.append(el('summary','時間と天候','editor-disclosure-title'),env);
  document.getElementById('tool-pane-custom-operation').append(details);
 }

 tools.append(btn('地形',()=>panel('terrain')),board.launcher,btn('作戦設定',()=>panel('operation')),btn('戦役目標',()=>editGoals(store)),btn('確認',review),undo,redo,
 btn('地図のみ',()=>{board.open(false,false);editor.hidden=true}));
 board.launcher.textContent='編成・配置';
 editor.querySelector('.tool-search').append(btn('×',()=>editor.hidden=true));
 function stopPaint(){if(svg.classList.contains('terrain-editing'))editor.querySelector('.terrain-editor input[type=checkbox]')?.click()}
 board.launcher.addEventListener('click',stopPaint);
 tools.addEventListener('click',e=>{if(e.target.tagName==='BUTTON'&&sourceText(e.target)!=='地形')stopPaint()});
 let active=null,frame;
 function cancel(){cancelAnimationFrame(frame);frame=null;active=null;clear();tray.hidden=true}
 function deploy(units,existing){
  stopPaint();cancel();
  if(!units.length)throw Error('未配置の部隊はありません。');
  const n=units.length,kind=el('select'),gap=el('input'),angle=el('input'),info=el('span'),templates=readPref('layouts',[]);
  const custom=existing?.positions?.length===n?units.map(u=>existing.positions.find(p=>p.id===u.instanceId)):null;
  for(const k of ['単縦陣','複縦陣','横陣','輪形陣','梯形陣'])kind.add(new Option(k,k));
  if(custom?.every(Boolean))kind.add(new Option('編隊の陣形','custom'));
  templates.forEach((v,i)=>{if(v.points.length===n)kind.add(new Option(v.name,'t'+i))});
  gap.type=angle.type='number';gap.min='1.1';gap.step='0.1';gap.value='8';angle.value='0';angle.step='1';
  let center=null,updates=[],points=[],heading=0,locked=false;
  function paint(){
   frame=null;apply.disabled=true;clear();updates=[];
   if(!center||angle.value===''||!(gap.valueAsNumber>=1.1)){info.textContent='地図で中心を指定 · 間隔は1.1以上';return}
   heading=(angle.valueAsNumber%360+360)%360;
   const saved=templates[Number(kind.value.slice(1))];
   const raw=kind.value==='custom'?custom:saved?.points;
   points=offsets(n,kind.value,raw?1:gap.valueAsNumber,heading,raw);
   let bad='';
   units.forEach((u,i)=>{
    const x=+(center.x+points[i].x).toFixed(3),y=+(center.y+points[i].y).toFixed(3);
    const candidate={...u,x,y,heading},result=spatial(candidate);
    if(!result.valid)bad||=u.name+' · '+result.reason;
    else updates.push({instanceId:u.instanceId,patch:{x,y,heading}});
    draw(candidate,result,true);
   });
   info.textContent=updates.length+' / '+n+'　'+(bad||(locked?'位置固定 · 再クリックで変更':'クリックで固定'));
   apply.disabled=!!bad||!locked;
  }
  kind.onchange=()=>{gap.disabled=kind.value==='custom'||kind.value.startsWith('t');angle.value=kind.value==='custom'?existing.heading??0:templates[Number(kind.value.slice(1))]?.heading??0;paint()};
  gap.oninput=angle.oninput=paint;
  const apply=btn('配置を確定',async()=>{if(!apply.disabled)await store.updateUnits(updates)});
  const save=btn('陣形を保存',()=>{
   if(points.length!==n)throw Error('地図でプレビューしてください。');
   const name=prompt('陣形名（同じ部隊数で再利用）');if(!name?.trim())return;
   templates.push({name,heading,points:points.map(p=>rotateFormationPoint(p,-heading))});writePref('layouts',templates);
   kind.add(new Option(name,'t'+(templates.length-1)));
  });
  tray.replaceChildren(kind,'間隔',gap,'方位',angle,save,info,btn('取消',cancel),apply);
  tray.hidden=false;active={move(e,lock){if(locked&&!lock)return;center=pick(e,units[0]);locked=lock;
   if(lock){cancelAnimationFrame(frame);paint()}else if(!frame)frame=requestAnimationFrame(paint)},
   rotate(e){angle.value=+angle.value+Math.sign(e.deltaY)*(e.shiftKey?1:15);paint()}};
  paint();
 }
 board.left.addEventListener('ama-deploy',e=>{try{deploy(e.detail.units,e.detail.formation)}catch(err){alert(err.message)}});
 board.left.addEventListener('ama-focus',e=>focus(e.detail));
 for(const type of ['pointerdown','pointermove','pointerup','click','wheel','contextmenu'])listen(document,type,e=>{
  if(!svg.contains(e.target))return;
  if(!active)return;e.preventDefault();e.stopImmediatePropagation();
  if(type==='contextmenu')cancel();
  if(type==='pointermove'||type==='click')active.move(e,type==='click');
  if(type==='wheel')active.rotate(e);
 });
 listen(document,'keydown',e=>{
  if(e.key==='Escape'&&active)cancel();
  if(!e.ctrlKey||e.target.closest('input,textarea,select,[contenteditable],dialog')||document.querySelector('dialog[open]'))return;
  if(['y','z'].includes(e.key.toLowerCase())){e.preventDefault();(e.key.toLowerCase()==='y'||e.shiftKey?redo:undo).click()}
 });
 sync();
 return ()=>{cancel();abort.abort();unsubscribe();check.remove();tray.remove();tools.remove()};
}
