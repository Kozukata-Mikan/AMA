import {sides,actions,typesOf,eligible,goalText,startGoals,normalizeGoals} from './campaign-goals.js';

const el=(tag,text='',cls='')=>Object.assign(document.createElement(tag),{textContent:text,className:cls});
const button=(name,fn,cls='')=>Object.assign(el('button',name,cls),{type:'button',onclick:fn});
function choose(options,initial){
 const s=el('select');
 for(const [value,name] of Object.entries(options))s.add(new Option(name,value));
 s.value=initial;return s;
}
function dialog(title){
 const d=el('dialog','','ama-goals');
 const h=el('header');h.append(el('h2',title),button('閉じる',()=>d.close()));
 d.append(h);document.body.append(d);d.onclose=()=>d.remove();return d;
}
function label(name,field){const l=el('label',name+' ');l.append(field);return l}
function number(min){return Object.assign(el('input'),{type:'number',min,value:min,step:1})}
function row(...nodes){const r=el('div','','goals-row');r.append(...nodes);return r}
const modes={destroy:'指定対象を撃破',destroyCount:'種類別の撃破数',capture:'指定施設を占領',captureCount:'施設の占領数',identify:'指定対象を完全識別',hold:'ラウンド防衛',timed:'期限付きの任務'};
const losses={destroy:'指定対象の喪失',destroyCount:'種類別の喪失数',capture:'指定施設の被占領',captureCount:'施設の被占領数',identify:'相手による完全識別',defend:'期限内に防衛失敗',timed:'期限までに任務未達'};
export function editGoals(store){
 const scene=store.getSceneSnapshot();
 const list=structuredClone(scene.campaignGoals??[]);
 const names=new Map(scene.instances.map(u=>[u.instanceId,u.name]));
 const d=dialog('戦役目標'),side=choose(sides,'ally'),body=el('section'),msg=el('p','','goals-error');
 const save=button('目標を保存',async()=>{
   try{
     save.disabled=true;
     startGoals({initialScene:{...scene,campaignGoals:normalizeGoals(list)}});
     await store.setCampaignGoals(list);d.close();
   }catch(e){msg.textContent=e.message;save.disabled=false}
 },'goals-primary');
 function render(){
   msg.textContent='';body.replaceChildren();side.disabled=save.disabled=false;
   for(const loss of [false,true]){
     const entries=list.filter(g=>g.side===side.value&&g.loss===loss);
     const add=button('＋ 追加',()=>form(loss));add.disabled=entries.length>=5;
     body.append(row(el('h3',(loss?'敗北条件':'勝利目標')+'　'+entries.length+' / 5'),add));
     body.append(el('p',loss?'いずれか1件で全陣営の推演が終了します。':'達成ごとに★を1つ獲得。全達成後も続行できます。'));
     if(loss&&entries.length&&entries.every(g=>g.action==='defend'))body.append(el('p','防衛失敗は他の敗北条件がないと発動しません。','goals-error'));
     for(const g of entries){
       const idx=list.indexOf(g);
       body.append(row(el('span',goalText(g,names)),button('編集',()=>form(loss,idx)),button('削除',()=>{list.splice(idx,1);render()})));
     }
   }
 }
 function form(loss,index=-1){
   side.disabled=save.disabled=true;msg.textContent='';
   const old=list[index],mode=choose(loss?losses:modes,old?.limit&&actions[old.action]?'timed':(old?.action??'destroy')+(old?.types.length?'Count':''));
   const action=choose(actions,old?.action??'destroy'),over=number(0),limit=number(1);
   over.value=old?.over??0;limit.value=old?.limit||1;
   const query=el('input'),box=el('div','','goals-items'),info=el('p'),extra=el('div'),counter=el('small');
   query.placeholder='部隊名・種類を検索';query.type='search';
   let choices=[],selected;
   function read(){
     const kind=mode.value,byType=kind.endsWith('Count');
     const g={side:side.value,loss,action:kind==='timed'?action.value:kind.replace('Count',''),
       limit:['timed','hold','defend'].includes(kind)?limit.valueAsNumber:0,
       over:byType?over.valueAsNumber:0,ids:[],types:[]};
     if(!['hold','defend'].includes(kind))g[byType?'types':'ids']=[...selected];
     return g;
   }
   function show(){
     const term=query.value.toLowerCase().trim();box.replaceChildren();
     const filtered=choices.filter(([,name])=>name.toLowerCase().includes(term));
     function page(from){
       for(const [id,name] of filtered.slice(from,from+120)){
         const c=Object.assign(el('input'),{type:'checkbox',checked:selected.has(id)});
         c.onchange=()=>{if(c.checked)selected.add(id);else selected.delete(id);count()};
         const line=el('label');line.append(c,document.createTextNode(name));box.append(line);
       }
       if(from+120<filtered.length)box.append(button('さらに表示',e=>{e.target.remove();page(from+120)}));
     }
     page(0);if(!filtered.length)box.append(el('p','対象がありません。配置と所属を確認してください。'));
     count();
   }
   function count(){counter.textContent=selected.size+' 件選択中 / '+choices.length+' 件'}
   function refresh(init=false){
     selected=new Set();query.value='';msg.textContent='';
     const g=read(),kind=mode.value,byType=kind.endsWith('Count');
     extra.replaceChildren();
     if(kind==='timed')extra.append(label('任務',action));
     if(['timed','hold','defend'].includes(kind))extra.append(label('ラウンド数',limit));
     if(byType)extra.append(label('合計がこの数を超える',over));
     info.textContent=kind==='hold'?'指定ラウンド終了まで敗北しなければ達成。':kind==='defend'?'期間中に自陣営の他の敗北条件が成立すると防衛失敗。単独では発動しません。':byType?'選択した種類の合計。重複する部隊は1回だけ数えます。':'複数選択時は全対象が条件を満たすと成立。偵察は完全識別のみ。';
     query.hidden=box.hidden=counter.hidden=['hold','defend'].includes(kind);
     if(['hold','defend'].includes(kind))return;
     const units=scene.instances.filter(u=>eligible(g,u));
     choices=byType?[...new Set(units.flatMap(typesOf))].map(t=>[t,t]):units.map(u=>[u.instanceId,u.name+' · '+typesOf(u).at(-1)+' · '+sides[u.side]]);
     if(init&&old)selected=new Set(choices.map(([id])=>id).filter(id=>(byType?old.types:old.ids).includes(id)));
     show();
   }
   mode.onchange=action.onchange=()=>refresh();query.oninput=show;
   body.replaceChildren(row(el('h3',loss?'敗北条件':'勝利目標'),mode),extra,info,row(query,counter),box,
     row(button('戻る',render),button('確定',()=>{
       try{
         const [g]=normalizeGoals([read()]);
         startGoals({initialScene:{...scene,campaignGoals:[g]}});
         if(index<0)list.push(g);else list[index]=g;render();
       }catch(e){msg.textContent=e.message}
     },'goals-primary')));
   refresh(true);
 }
 side.onchange=render;d.append(row(label('陣営',side),save),body,msg);render();d.showModal();
}
export function mountGoals(store,openResult){
 const menu=document.querySelector('.cd-more > div');
 let shown=false,result;
 const open=()=>{
   const {ended}=store.getSimulationStatus(),rows=store.getCampaignGoals();
   if(ended){
     if(!result?.open){
       result=openResult(rows);
       result.addEventListener('close',e=>{if(e.target===result)result=null},{once:true});
     }
     return;
   }
   const d=dialog('戦役目標');
   for(const [side,name] of Object.entries(sides)){
     const group=rows.filter(r=>r.side===side);
     if(!group.length)continue;
     const wins=group.filter(r=>!r.loss),stars=wins.filter(r=>r.status==='won').length;
     const failed=group.some(r=>r.status==='failed');
     d.append(row(el('h3',name+(failed?'　敗北':''),failed?'goals-error':''),el('strong',wins.length?'★'.repeat(stars)+'☆'.repeat(wins.length-stars)+'　'+stars+' / '+wins.length:'勝利目標なし','goals-gold')));
     for(const r of group){
       const state={won:'★ 達成',failed:'敗北',expired:'期限切れ',safe:'回避',pending:'進行中'}[r.status];
       d.append(row(el('span',(r.loss?'敗北条件　':'勝利目標　')+r.text),
         el('small',r.count+' / '+r.total),el('b',state+(r.round?' · R'+r.round:''),r.status==='failed'?'goals-error':r.status==='won'?'goals-gold':'')));
     }
   }
   if(!rows.length)d.append(el('p','目標は設定されていません。'));
   d.showModal();
 };
 const entry=button('戦役目標',open);menu.append(entry);
 let stars,side;
 function sync(){
   const ended=store.getSimulationStatus().ended;
   const observer=store.getSceneSnapshot().controls.observationSide;
   const visible=store.getCampaignGoals().filter(r=>r.side===observer);
   const won=visible.filter(r=>r.status==='won'&&!r.loss).length;
   if(side===observer&&won>stars&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
     const toast=el('div','★  戦役目標達成　'+won,'goal-star');
     document.body.append(toast);setTimeout(()=>toast.remove(),1900);
   }
   stars=won;side=observer;
   document.body.classList.toggle('goal-failure',ended&&visible.some(r=>r.loss&&r.status==='failed'));
   entry.textContent=ended?'戦役結果':'戦役目標';
   if(ended&&!shown){
     shown=true;queueMicrotask(open);
   }
 }
 const stop=store.subscribe(sync);sync();return ()=>{stop();result?.close();entry.remove()};
}
