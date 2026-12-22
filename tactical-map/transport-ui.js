import {boats,landingCost,readyBoats,landingError,suggestShore} from './landing-craft.js';
import {supportCapacity,inSupportRange} from './support-equipment.js?v=visual-support-bridge-1';
import {usedSpace,airborneHost,cargoSize,transportOptions,isCargoPort} from './transport-hold.js';

function el(tag,text=''){const n=document.createElement(tag);n.textContent=text;return n;}
export function mountTransportUI(store,container,selectedUnit){
 const panel=el('details'),body=el('div'),message=el('p');
 message.setAttribute('role','status');panel.open=true;panel.append(el('summary','輸送庫'),body,message);container.append(panel);
 let point,mode='load',receiverId='',busy=false;const checked=new Set();
 function sync(){
  const scene=store.getSceneSnapshot(),units=scene.instances.filter(u=>u.observationOwn),byId=new Map(units.map(u=>[u.instanceId,u]));
  const host=byId.get(selectedUnit());body.replaceChildren();if(!host)return;
  if(supportCapacity(host,'pontoon')&&scene.turn.phaseId==='movement'){
    const targets=units.filter(t=>t.armyState&&t.currentHp>0&&!t.armyState.disorder&&t.armyState.bridgeTurn!==scene.turn.number&&inSupportRange(host,t));
    const pick=el('select');for(const t of targets)pick.append(new Option(t.name,t.instanceId));
    const bridge=el('button','浮橋を設置（今ラウンド）');bridge.type='button';bridge.disabled=!targets.length;
    bridge.onclick=async()=>{try{await store.operateTransport({operation:'bridge',hostId:host.instanceId,unitIds:[pick.value]});message.textContent='渡河可能になりました。'}catch(e){message.textContent=e.message}};
    body.append(pick,bridge);
  }
  const options=transportOptions(units,host,id=>byId.get(id)?.transportManifest??[]);
  body.append(el('strong',options.port?'港内保管 · '+options.cargo.length:`輸送庫 · ${usedSpace(options.cargo)} / ${options.capacity}`));
  if(!options.port&&!options.capacity&&!options.cargo.length){body.append(el('p','使用可能な輸送庫がありません。'));return;}
  const tabs=el('div');tabs.className='support-tabs';body.append(tabs);
  const craft=Object.entries(boats).filter(([type])=>supportCapacity(host,type)>0);
  if(Object.hasOwn(boats,mode)&&!craft.some(([type])=>type===mode))mode='load';
  const landing=Object.hasOwn(boats,mode);
  const remaining=landing?readyBoats(host,mode,scene.turn.number).length:0;
  for(const [key,label] of [['load','積み込み'],['transfer','移送'],...craft.map(([type,name])=>[type,name+'上陸']),...(airborneHost(host)&&options.cargo.some(c=>c.assault)?[['drop','空挺降下']]:[]),...(options.port?[['unload','陸上へ荷下ろし']]:[])]){
   const tab=el('button',label);tab.type='button';tab.setAttribute('aria-pressed',String(mode===key));
   tab.onclick=()=>{mode=key;point=undefined;checked.clear();message.textContent='';sync();};tabs.append(tab);
  }
  if(mode==='drop'&&!airborneHost(host))mode='load';
  const rows=mode==='load'?options.load.map(u=>({id:u.instanceId,name:u.name,space:cargoSize(u)})):options.cargo.filter(c=>mode!=='drop'||c.assault);
  const visible=new Set(rows.map(r=>r.id));for(const id of checked)if(!visible.has(id))checked.delete(id);
  if(mode==='transfer'){
   const dest=el('select');dest.setAttribute('aria-label','移送先');dest.append(new Option('移送先を選択',''));
   for(const u of options.receivers)dest.append(new Option(u.name+(isCargoPort(u)?'（港）':''),u.instanceId));
   if(options.receivers.some(u=>u.instanceId===receiverId))dest.value=receiverId;else receiverId='';
   dest.onchange=()=>{receiverId=dest.value;sync();};body.append(dest);
  }
  const summary=el('p');
  if(landing){
    point??=suggestShore(scene.terrain,host)??{x:NaN,y:NaN};
    body.append(el('p',mode==='boat'?'現在耐性2ごとに1組（部隊ごとに切り上げ）':'体型1～4のみ、耐性不問で1部隊1組'));
    const coords=el('div');coords.className='support-tabs';
    const inputs={};
    for(const axis of ['x','y']){
      const label=el('label','上陸先 '+axis.toUpperCase()+' '),input=el('input');
      input.type='number';input.step='any';input.style.width='8em';
      if(Number.isFinite(point[axis]))input.value=point[axis];
      input.oninput=()=>{point[axis]=input.valueAsNumber;update()};
      inputs[axis]=input;label.append(input);coords.append(label);
    }
    const auto=el('button','最寄りの陸地');auto.type='button';
    auto.onclick=()=>{
      point=suggestShore(scene.terrain,host)??{x:NaN,y:NaN};
      for(const axis of ['x','y'])inputs[axis].value=Number.isFinite(point[axis])?point[axis]:'';
      update();
    };
    coords.append(auto);body.append(coords,el('small','半径12.5マス以内 · 使用した組は次ラウンドに復帰'));
  }
  if(!rows.length)body.append(el('p',mode==='load'?'積載可能な陸軍が範囲内にいません。':'積荷はありません。'));
  const list=el('div');list.className='transport-list';body.append(list);
  for(const row of rows){
   const label=el('label'),input=el('input');input.type='checkbox';input.checked=checked.has(row.id);
   const cost=landing?landingCost(mode,row):0;
   input.disabled=!Number.isFinite(cost);
   const detail=landing?'体型 '+row.sizeLevel+' · 耐性 '+row.currentHp+' · '+(input.disabled?'対象外':cost+'組'):(row.space??1)+'枠';
   input.onchange=()=>{if(input.checked)checked.add(row.id);else checked.delete(row.id);update();};label.append(input,row.name+" · "+detail);list.append(label);
  }
  const apply=el('button');apply.type='button';body.append(summary,apply);
  function update(){
   if(landing){
     const need=rows.reduce((n,r)=>n+(checked.has(r.id)?landingCost(mode,r):0),0);
     const error=landingError(scene,host,point);
     const distance=Math.hypot(point.x-host.x,point.y-host.y);
     summary.textContent='必要 '+need+'組 / 残り '+remaining+'組 · '+(error||'距離 '+distance.toFixed(2)+'マス')+(need>remaining?' · 舟艇不足':'');
     apply.textContent='上陸（'+checked.size+'部隊）';
     apply.disabled=busy||!options.active||scene.turn.phaseId!=='special'||!checked.size||need>remaining||!!error;
     return;
   }
   apply.textContent=`${({load:'積載',transfer:'移送',unload:'荷下ろし',drop:'空挺降下'})[mode]}（${checked.size}）`;
   apply.disabled=busy||!options.active||scene.turn.phaseId!=='special'||!checked.size||mode==='transfer'&&!receiverId;
  }
  update();if(scene.turn.phaseId!=='special')body.append(el('small','輸送操作は特殊段階'));
  apply.onclick=async()=>{if(mode==='drop'&&!confirm('直下に降下します。陸地以外では壊滅します。続けますか？'))return;busy=true;update();try{await store.operateTransport({operation:mode,point:landing?{...point}:undefined,hostId:host.instanceId,receiverId,unitIds:[...checked]});checked.clear();message.textContent='輸送を完了しました。';}catch(error){message.textContent=error.message;}finally{busy=false;sync();}};
 }
 const unsubscribe=store.subscribe(sync);sync();return ()=>{unsubscribe();panel.remove();};
}
