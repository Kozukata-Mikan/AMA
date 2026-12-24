import {getTimePeriod} from './environment-data.js?v=5918';
import {sides} from './campaign-goals.js';
import {mountResultChart} from './result-chart.js?v=5926c';
import {confirmResult} from './result-return.js?v=5926c';
import {resultHorizon,projectHorizon} from './result-horizon.js?v=5926c';
import {receive,signalStrength} from '../js/menu-signal.js?v=5925';

const branchNames={navy:'艦船',air:'航空機',army:'陸軍',special:'特殊',building:'施設'};
const damageGuide={
 navy:'大破・沈没寸前の艦船', air:'耐性を失ったままの航空機と大破機。駐機中も含む',
 army:'耐性を半分より多く失った生存部隊', special:'大破・沈没寸前の特殊部隊', building:'破壊・再建中の施設のみ'
};
const base='<svg class="cr-brand" viewBox="-17 -1 392 107" role="img" aria-label="AMA" fill="currentColor"><path d="M0 104 50 0H54L105 104H90L47 15 5 104ZM127 104V0H130L183 85 232 0H235V104H222V25L177 104H175L132 32V104ZM253 104 303 0H307L358 104H343L300 15 258 104Z"/><path d="M-17 69H375M19 73H76M271 73H329" stroke="currentColor" stroke-width="1.5"/></svg>';
const art={
 close:'M5 5l14 14M19 5 5 19',book:'M4 3h15v18H4zM8 3v18m3-12h5m-5 4h4',arrow:'M3 12h17m-6-6 6 6-6 6',
 fit:'M3 9V4h5m8 0h5v5M3 15v5h5m8 0h5v-5M9 12h6m-3-3v6',
 plus:'M4 12h16M12 4v16',minus:'M4 12h16',
 won:'M4 12l5 5L20 6',safe:'M4 12l5 5L20 6',failed:'M5 5l14 14M19 5 5 19',
 expired:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6v6l4 2',pending:'M5 12h14',
 star:'M12 1.6 15 8l7 1-5.1 5 .98 7.2L12 18l-6.2 3.2L7 14 1.9 9 9 8Z',
 navy:'M12 2 19 19l-7 3-7-3zM12 15v2',air:'M12 2 22 19 12 15 2 19z',
 army:'M2 5h20v14H2zM2 5l20 14M2 19 22 5',special:'M12 1.6 15 8l7 1-5.1 5 .98 7.2L12 18l-6.2 3.2L7 14 1.9 9 9 8Z',
 building:'M2 21h20M4 21V9h7v12M11 9V3h9v18M6 13h2M6 17h2M14 7h3m-3 4h3m-3 4h3'
};
const icon=(key,solid=false)=>'<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" fill="'+(solid?'currentColor':'none')+'" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.55"><path d="'+art[key]+'"/></svg>';
function make(tag,cls='',text=''){
 const node=document.createElement(tag);node.className=cls;node.textContent=text;return node;
}
function button(label,click,html){
 const b=make('button');b.type='button';b.title=label;b.setAttribute('aria-label',label);
 b.innerHTML=html;b.onclick=click;return b;
}
const statusText={won:'達成',failed:'敗北',expired:'期限切れ',safe:'回避',pending:'未成立'};
// A partial arc along the outside glass, using the same split pointer as
// the focus display. It deliberately has no heading or targeting function.
function rim(){
 const arc=make('div','cr-rim');
 arc.setAttribute('aria-hidden','true');
 let lines='';
 for(let i=-16;i<=16;i++){
   if(i===0)continue;
   const x=6+.075*i*i,y=250+14*i;
   lines+='<path d="M'+x+' '+y+'h'+(i%4?4:11)+'" opacity="'+(i%4?.38:.88)+'"/>';
 }
 arc.innerHTML='<svg viewBox="0 0 40 500" fill="none" stroke="currentColor" preserveAspectRatio="none">'+
   '<path d="M25.2 26Q-13.2 250 25.2 474" opacity=".48"/>'+lines+
   '<path d="M2 250L11 247 21 250 11 253Z" stroke="var(--gold)"/><path d="M2 250L11 253 21 250Z" fill="var(--gold)" stroke="none"/></svg>';
 return arc;
}
function objective(row){
 const item=make('li','cr-task '+row.status);
 const mark=make('span','cr-mark');mark.innerHTML=icon(row.status);
 const name=make('span','cr-task-name',row.text);
 const progress=make('span','cr-count',row.count+' / '+row.total);
 const round=make('span','cr-turn',row.round?'R'+row.round:'');
 item.append(mark,name,progress,round,make('span','cr-state',statusText[row.status]));
 return item;
}
function objectives(rows){
 const list=make('div','cr-missions');
 if(!rows.length)list.append(make('p','cr-empty','目標は設定されていません。'));
 for(const loss of [false,true]){
   const group=rows.filter(r=>r.loss===loss);
   if(!group.length)continue;
   const head=make('div','cr-head');
   head.append(make('h3','',loss?'敗北条件':'勝利目標'));
   if(!loss){
     const n=group.filter(r=>r.status==='won').length;
     const rating=make('span','cr-stars');
     rating.innerHTML=group.map((_,i)=>icon('star',i<n)).join('');
     rating.append(make('span','',n+' / '+group.length));
     head.append(rating);
   }
   const items=make('ul');
   items.append(...group.map(objective));list.append(head,items);
 }
 return list;
}
function losses(summary){
 const block=make('div','cr-losses');
 const title=make('div','cr-head');
 title.append(make('h3','','損害'),make('span','cr-key','喪失 - 大破'));
 const cells=make('div','cr-totals');
 for(const [key,label] of Object.entries(branchNames)){
   const {lost,heavy}=summary[key],cell=make('div','cr-cell');
   cell.title=key==='building'?damageGuide[key]:'大破に含む部隊　'+damageGuide[key];
   const caption=make('span');caption.innerHTML=icon(key);caption.append(label);
   const value=make('b','',String(lost));
   if(lost)value.classList.add('cr-lost');
   const pair=make('span','cr-pair');pair.append(value);
   if(key!=='building')pair.append(make('span','','-'),make('b',heavy?'cr-heavy':'',String(heavy)));
   cell.setAttribute('aria-label',label+'　喪失 '+lost+(key==='building'?'':'　大破 '+heavy));
   cell.append(caption,pair);cells.append(cell);
 }
 block.append(title,cells);return block;
}

// All sides share one final map. The last observer only selects the
// initial tab for objectives and losses.
export function showResult(store,rows,height){
 const scene=store.getResultSceneSnapshot(),initialSide=scene.controls.observationSide;
 const env=scene.environment,failures=rows.filter(r=>r.loss&&r.status==='failed');
 const d=make('dialog');d.id='campaignResult';d.setAttribute('aria-labelledby','crName');
 d.dataset.period=getTimePeriod(env.time).id;
 const chart=make('div','cr-chart'),canvas=make('canvas');
 canvas.tabIndex=0;canvas.setAttribute('aria-label','終局図　ドラッグか矢印キーで移動、ホイールか＋と－で拡大縮小、Homeで全体表示');
 const signature=make('div','cr-signature');signature.innerHTML=base+'<span>終局図</span>';
 const scale=make('div','cr-scale');
 const controls=make('div','cr-camera');
 const legend=make('div','cr-legend');
 for(const [side,label] of Object.entries(sides))legend.append(make('span',side,label));
 legend.append(make('span','cr-cross','× 喪失'));
 chart.append(canvas,rim(),signature,scale,legend,controls);
 const info=make('div','cr-info');
 const top=make('div','cr-top');
 const close=button('終局図を閉じて戦場に戻る',()=>d.close(),icon('close'));

 const day='DAY '+String(env.day||1).padStart(2,'0')+'　'+env.time;
 top.append(make('span','cr-heading','戦役結果'),make('span','cr-time',day),close);
 const name=make('h2','',scene.name);name.id='crName';name.tabIndex=-1;
 const verdict=make('div','cr-verdict');
 const end=store.getSimulationStatus();
 const round=failures.length?Math.min(...failures.map(r=>r.round)):(end.endedTurnNumber??scene.turn.number);
 const failedSides=new Set(failures.map(r=>sides[r.side]));
 verdict.append(make('span','cr-r','R'+round),
   make('span',failures.length?'cr-defeat':'',failures.length?[...failedSides].join('・')+'　敗北':'手動終了'));
 const nav=make('nav','cr-sides');nav.setAttribute('aria-label','陣営別の戦果');
 const readout=make('div','cr-readout');readout.setAttribute('aria-live','polite');
 const report=button('戦闘記録を開く',()=>document.getElementById('showBattleReport').click(),
  icon('book')+'<span>戦闘記録を開く</span>');
 report.className='cr-report';
 const summaries=new Map();
 function select(side){
   if(!summaries.has(side))summaries.set(side,store.getResultLosses(side));
   for(const b of nav.children)b.setAttribute('aria-pressed',b.dataset.side===side);
   readout.replaceChildren(objectives(rows.filter(r=>r.side===side)),losses(summaries.get(side)));
   readout.scrollTop=0;
   if(d.open)receive(nav.querySelector('[aria-pressed="true"]'));
 }
 for(const [key,title] of Object.entries(sides)){
   const b=button(title,()=>select(key),title);b.dataset.side=key;nav.append(b);
 }
 select(initialSide);
 const title=make('div','cr-title');title.append(name,verdict);
 const plate=make('div','cr-plate');
 const actions=make('footer','cr-actions');
 const confirm=button('確定してメインメニューへ戻る',()=>confirmResult(d,plate),
   '<span>確定</span>'+icon('arrow'));
 confirm.className='cr-confirm';
 const sync=()=>{confirm.disabled=!!store.isSaving?.()};
 sync();
 const unsubscribe=store.subscribeSaving?.(sync);
 actions.append(report,confirm);
 const art=make('div','cr-horizon');art.setAttribute('aria-hidden','true');
 info.append(art,top,title,nav,readout,actions);
 plate.append(chart,info);d.append(plate);
 document.body.append(d);d.showModal();name.focus({preventScroll:true});
 let camera,stopHorizon;
 const exit=new AbortController();
 const frame=requestAnimationFrame(async()=>{
   if(!d.open)return;
   try{
     const sky=await resultHorizon(env.time,{signal:exit.signal});
     if(!d.open)return;
     stopHorizon=projectHorizon(art,sky,signalStrength()>0);
   }catch(error){
     if(!exit.signal.aborted)console.warn('終局図の風景を描画できません。',error);
   }
 });
 d.onclose=()=>{
   cancelAnimationFrame(frame);exit.abort();stopHorizon?.();
   unsubscribe?.();camera?.destroy();d.remove();
 };
 camera=mountResultChart(canvas,scene,height,scale);
 controls.append(button('縮小',()=>camera.zoom(1/1.4),icon('minus')),
    button('拡大',()=>camera.zoom(1.4),icon('plus')),
    button('地図全体を表示',camera.all,icon('fit')),
    button('部隊を表示',camera.reset,'部隊位置'));
 receive(name);

 return d;
}
