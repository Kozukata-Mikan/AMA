import {word} from './focus-words.js';
import {el,btn} from './workbench.js';
import {counterIcon,counterState} from './formation-board.js';
import {category} from './map-levels.js?v=5920';
import {kinds} from './map-layers.js';

export function formationCard({cards,roster,zoom,close,selectUnit}){
 const panel=el('section','','ml-card'),handle=el('header'),title=el('strong'),summary=el('div','','ml-summary'),list=el('div','','ml-list'),footer=el('footer');
 handle.append(el('span','⠿'),title,btn('×',close));panel.append(handle,summary,list,footer);
 document.body.append(panel);panel.hidden=true;
 handle.onpointerdown=e=>{
  if(e.button||e.target.closest('button'))return;
  const dx=e.clientX-panel.offsetLeft,dy=e.clientY-panel.offsetTop;
  handle.setPointerCapture(e.pointerId);
  handle.onpointermove=m=>{
   panel.style.left=Math.max(0,Math.min(innerWidth-panel.offsetWidth,m.clientX-dx))+'px';
   panel.style.top=Math.max(0,Math.min(innerHeight-panel.offsetHeight,m.clientY-dy))+'px';
  };
 };
 handle.onlostpointercapture=()=>handle.onpointermove=null;
 function render(rows,group,side){
  const members=rows.filter(r=>r.u.side===side&&r.path.some(g=>g.id===group.id));
  if(!members.length){close();return}
  if (roster && panel.hidden) {
    // An explicitly opened formation card shares the unit-card corner.
    const unitDepth = [...document.querySelectorAll('body > .uc-card')].map(card => Number(card.style.zIndex) || 0);
    panel.style.zIndex = String(Math.max(35, ...unitDepth) + 1);
  }
  panel.hidden=false;
  const selectable=members.filter(r=>!r.locked&&!r.lost).flatMap(r=>r.members).filter(u=>u.observationOwn);
  const units=members.flatMap(r=>r.members),alive=units.filter(u=>counterState(u)!=='lost');
  const chain=members[0].path.slice(members[0].path.findIndex(g=>g.id===group.id)).reverse();
  title.textContent=chain.map(g=>g.name).join(' / ');
  const label=el('div','表示中 '+units.length+'　／　残存 '+alive.length);
  const leader=alive.find(u=>u.isOverallFlagship)??alive.find(u=>u.isFormationFlagship);
  if(leader)label.append(el('small',(leader.isOverallFlagship?'♚ 総旗艦　':'分旗艦　')+leader.name,'ml-leader'));
  const totals=el('div','','ml-totals');
  for(const [key,name] of Object.entries(kinds)){
   const n=units.filter(u=>category(u)===key).length;
   if(n)totals.append(el('span',name+'　'+n));
  }
  const fire=alive.filter(u=>u.shipState?.effects?.fire||u.observedEffects?.fire).length;
  const water=alive.filter(u=>u.shipState?.effects?.flooding||u.observedEffects?.flooding).length;
  summary.replaceChildren(label,totals,el('small','大破 '+alive.filter(u=>counterState(u)==='heavy').length+'　火災 '+fire+'　浸水 '+water+'　喪失 '+(units.length-alive.length)));
  const old=list.scrollTop;list.replaceChildren();
  const buckets=new Map();
  for(const r of members){
   const key=r.path[0];
   if(!buckets.has(key))buckets.set(key,[]);
   buckets.get(key).push(...r.members);
  }
  for(const [key,items]of buckets){
   list.append(el('h4',key.name+'　·　'+items.length));
   for(const u of items){
    const b=btn('',()=>{close();cards.show(u.instanceId)});
    const n=el('div');n.append(el('strong',u.name),el('small','X '+Math.round(u.x)+'　Y '+Math.round(u.y)));
    const health=u.currentHp!=null&&u.snapshot?.maxHp?u.currentHp+' / '+u.snapshot.maxHp:'—';
    b.append(counterIcon(u),n,el('span',health));b.dataset.state=counterState(u);
    if(roster&&u.observationOwn&&u.observationLevel==='identified'&&!u.aviationStored&&!u.projectileState&&Number.isFinite(u.x)&&Number.isFinite(u.y)&&counterState(u)!=='lost'){
     const row=el('div','','ml-member');
     const aid=btn('支援',()=>{close();document.dispatchEvent(new CustomEvent('ama-support-designate',{detail:{id:u.instanceId}}))});
     aid.className='ml-receive';aid.title=word('选为支援对象 · ')+u.name;
     aid.dataset.unit=u.instanceId;
     row.append(b,aid);list.append(row);
    }else list.append(b);
   }
  }
  list.scrollTop=old;
  footer.replaceChildren(btn('戦術表示へ',()=>zoom(members)));
  if(roster&&alive.some(u=>!u.observationOwn&&u.observationLevel==='identified'&&u.branch==='navy')){
    footer.append(btn(word('选为目标'),()=>{
      close();
      document.dispatchEvent(new CustomEvent('ama-designate',{detail:{id:group.id,kind:'group'}}));
    }));
  }
  if(roster&&selectable.length)footer.append(btn('一括選択 · '+selectable.length,()=>{roster.pick(selectable);selectUnit(selectable[0].instanceId);cards.select('')}));
 }
 return {panel,render};
}
