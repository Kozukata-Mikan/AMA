// Build on demand from observer-filtered events, not the reduced set of visible projectiles.
import {locale,t} from '../js/locale.js';
import {getPhaseLabel} from './simulation-rulebook.js?v=5930r41';
import {getGuidanceLabel} from './weapon-profile-runtime.js?v=visual-support-bridge-1';
import {roundJournal} from './replay-journal.js?v=5924';

export const tr=(zh,ja,en)=>locale==='zh'?zh:locale==='en'?en:ja;
const unidentified=u=>['shadow','classified'].includes(u?.observationLevel);
export const visibleName=u=>!u||unidentified(u)?tr('未识别','未識別','Unknown'):u.name;
function node(tag,text,cls){
 const n=document.createElement(tag);
 if(cls)n.className=cls;
 if(text!=null)n.textContent=text;
 return n;
}
const time=at=>(at/1000).toFixed(2).padStart(5,'0');
export function journalRows(events,record,plan){
 return events.map(e=>{
  const a=record.units.get(e.actorId),b=record.units.get(e.targetId);
  const at=plan.eventTime(e);
  const hidden=e.pendingImpact||unidentified(b)||!b;
  const center=e.blast?.center;
  const target=!b&&center?'X '+center.x+' / Y '+center.y+' / Z '+center.z:visibleName(b);
  const pass=!hidden&&a&&!unidentified(a)?e.passShot:null;
  const heads=pass?.heads;
  const score=heads&&(pass.leftSide&&pass.leftSide!==record.side?[heads[1],heads[0]]:heads);
  const weapon=!a||unidentified(a)?tr('未识别','未識別','Unknown'):
   pass?(pass.counter?tr('自卫','自衛','Defense'):tr('主攻','主攻','Attack')):e.ram?tr('冲撞','衝突','Ram'):t(getGuidanceLabel(e.guidance)??e.guidance??'');
  return {e,at,...(score?{score}:{}),ms:at?.arrival??plan.last,from:visibleName(a),target,own:a?.side===record.side,
   weapon,detail:!a||unidentified(a)?'':e.weapon,sourceSide:unidentified(a)?'':a?.side,
   targetSide:unidentified(b)?'':b?.side,hits:hidden?null:e.hits};
 }).sort((a,b)=>a.ms-b.ms);
}

export function openLog(host,store,record,rows,until,ids,label,onClose,onReview){
 const focus=document.activeElement;
 const subset=ids?new Set(ids):null;
 const matches=rows.filter(r=>r.ms<=until);
 const pane=node('div',null,'es-archive');
 pane.setAttribute('role','dialog');pane.setAttribute('aria-modal','true');
 pane.setAttribute('aria-label',tr('战斗记录','戦闘記録','Combat log'));pane.translate=false;
 const book=node('div',null,'es-book');
 const head=node('div',null,'es-loghead'),filters=node('div',null,'es-filters');
 const entries=node('div',null,'es-entries'),foot=node('div',null,'es-foot');
 function button(text,click){
  const b=node('button',text);b.type='button';b.onclick=click;return b
 }
 const close=button('×',dismiss);
 close.className='es-dismiss';close.setAttribute('aria-label',tr('关闭','閉じる','Close'));
 head.append(node('h2',pane.getAttribute('aria-label')),node('small',t(getPhaseLabel(record.data.phaseId))+(Number.isFinite(until)?'　·　'+time(until)+' s':'')));
 if(store.getRoundBattleReportStatus?.()?.rounds?.length){
  const rounds=roundJournal(store);rounds.translate=true;head.append(rounds);
 }
 head.append(close);
 let side=-1,group=subset,visible=[],cursor=0;
 const options=[tr('双方','両軍','Both'),tr('我方发射','自軍発射','Friendly'),tr('敌方发射','敵軍発射','Opposing')];
 const tabs=options.map((name,i)=>button(name,()=>{side=i-1;refresh()}));
 const type=node('select');type.setAttribute('aria-label',tr('筛选武器','兵装を絞り込む','Filter weapon'));
 type.add(new Option(tr('全部武器','全兵装','All weapons'),''));
 for(const name of new Set(matches.map(r=>r.weapon)))if(name)type.add(new Option(name,name));
 const only=node('input');only.type='checkbox';only.checked=!ids&&matches.some(r=>r.hits>0);
 const check=node('label');check.append(only,' '+tr('仅命中','命中のみ','Hits only'));
 type.onchange=only.onchange=refresh;
 filters.append(...tabs,type,check);
 const columns=node('div',null,'es-columns');
 const dogfight=matches.some(r=>r.score);
 for(const item of [tr('抵达 / s','到達 / s','Time / s'),tr('攻击方','攻撃側','Attacker'),'',
   tr('目标','目標','Target'),dogfight?tr('武器 / 机动对决','兵装 / 機動対決','Weapon / Duel'):tr('武器','兵装','Weapon'),tr('结果','結果','Result')])columns.append(node('span',item));
 const sum=node('span',null,'es-sum');
 const selected=button((label||'')+' ×',()=>{group=null;selected.hidden=true;refresh()});
 selected.hidden=!group;selected.title=tr('清除单位筛选','部隊の選択を解除','Clear unit');
 foot.append(selected,node('small',tr('选择记录回看对应时刻','記録を選択して再生','Select an event to replay')),sum);
 function append(){
  const fragment=document.createDocumentFragment(),end=Math.min(cursor+48,visible.length);
  for(;cursor<end;cursor++){
   const r=visible[cursor];
   const item=button('',()=>{if(!r.at)return;const filter={side,only:only.checked,weapon:type.value,scroll:entries.scrollTop,group:!!group};dismiss(false);onReview(r,filter)});
   item.disabled=!r.at;
   item.className='es-row';item.title=(r.score?tr('小队对决','小隊戦','Duel')+' '+(r.e.passShot.duel+1)+'　'+
    tr('机动（我方 / 敌方）','機動（自軍 / 敵軍）','Maneuver (friendly / enemy)')+' '+r.score.join(' / ')+'　':'')+[r.from+' → '+r.target,r.detail,r.weapon].filter(Boolean).join(' · ');
   const result=r.hits==null?(r.e.pendingImpact?tr('未确认','未確認','Pending'):'—'):
     r.hits?tr('命中 ','命中 ','Hit ')+r.hits:tr('未命中','未命中','Miss');
   item.append(node('time',r.at?time(r.ms):'—'),node('span',r.from,'es-'+r.sourceSide),
    node('span','→'),node('span',r.target,'es-'+r.targetSide),node('span',r.score?r.weapon+' · '+r.score.join('∶'):r.weapon),
    node('span',result,r.hits?'es-scored':''),node('span',r.at?'▸':''));
   fragment.append(item);
  }
  entries.append(fragment);
 }
 entries.onscroll=()=>{if(cursor<visible.length&&entries.scrollTop+entries.clientHeight>=entries.scrollHeight-120)append()};
 function refresh(){
  const list=matches.filter(r=>(!group||group.has(r.e.actorId)||group.has(r.e.targetId))&&
    (side<0||r.own===(side===0))&&(!type.value||type.value===r.weapon));
  const hits=list.reduce((a,r)=>a+(r.hits||0),0);
  sum.textContent=hits+tr(' 命中　/　',' 命中　/　',' hits / ')+list.length+tr(' 条记录',' 件',' events');
  tabs.forEach((tab,i)=>tab.setAttribute('aria-pressed',side===i-1));
  visible=only.checked?list.filter(r=>r.hits):list;
  entries.replaceChildren();entries.scrollTop=0;cursor=0;append();
  if(!visible.length)entries.append(node('p',tr('暂无符合条件的记录','該当する記録はありません','No matching events')));
 }
 const siblings=[...host.children].filter(e=>!e.inert);
 function dismiss(resume=true){
  pane.remove();for(const n of siblings)n.inert=false;
  if(resume)focus?.focus?.({preventScroll:true});onClose(resume!==false)
 }
 pane.onclick=e=>{if(e.target===pane)dismiss()};
 book.append(head,filters,columns,entries,foot);pane.append(book);
 for(const n of siblings)n.inert=true;
 host.append(pane);refresh();close.focus({preventScroll:true});
 return {dismiss,restore(s){
  if(!s)return;
  if(!s.group){group=null;selected.hidden=true}
  side=s.side;only.checked=s.only;type.value=s.weapon;refresh();
  while(cursor<visible.length&&entries.scrollHeight<entries.clientHeight+s.scroll)append();
  entries.scrollTop=s.scroll;
 }};
}
