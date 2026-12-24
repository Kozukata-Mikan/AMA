import {getPhaseLabel} from './simulation-rulebook.js?v=visual-support-bridge-1';

// The phase feed uses only the same observed events as the animation.
// Completed rounds must come from the store's side-filtered report.
export function journalEntries(events,units,side,resultClock,launchClock){
  const entries=[];
  for(const [i,event] of events.entries()){
    const a=units.get(event.actorId),b=units.get(event.targetId);
    const launch=launchClock?.(event);
    const resultAt=resultClock?.(event);
    if(!b&&event.blast){
      const {x,y,z}=event.blast.center;
      entries.push({own:a.side===side,t:launch??.02,title:event.weapon,text:a.name+' → X '+x+' / Y '+y+' / Z '+z},
        {own:a.side===side,t:resultAt??.7,title:'爆心',text:'確認できた対象なし'});
      continue;
    }
    const own=a.side===side,recipient=b.side===side;
    const pair=a.name+' → '+b.name;
    const result=event.hits?'命中 '+event.hits:'未命中';
    const delay=.12*i/events.length;
    entries.push({own,t:launch??.02+delay,title:event.weapon,text:pair});
    if(!event.pendingImpact){
      entries.push({own:recipient,t:launch==null?.28+delay:Math.min(resultAt??.7,launch+.12),title:'被攻撃 · '+b.name,text:a.name+' / '+event.weapon});
      const arrival=resultAt??(.7+delay);
      entries.push({own:recipient,t:arrival,title:result,text:pair,hit:event.hits>0});
      if(own!==recipient)entries.push({own,t:arrival,title:result,text:pair,hit:event.hits>0});
    }
  }
  return entries.sort((a,b)=>a.t-b.t);
}

export function mountJournal(left,right,entries){
  let cursor=0;
  const nodes=[];
  return t=>{
    // Seeking back keeps the still-valid prefix of each observed feed.
    const pending=new Map();
    while(cursor&&entries[cursor-1].t>t){
      const feed=entries[--cursor].own?left:right;
      feed.lastElementChild.remove();
      pending.set(feed,null);
    }
    while(cursor<entries.length&&entries[cursor].t<=t){
      const e=entries[cursor++],feed=e.own?left:right;
      let item=nodes[cursor-1];
      if(!item){
        item=nodes[cursor-1]=document.createElement('div');
        const label=document.createElement('b');
        label.textContent=e.title;
        if(e.hit)label.className='replay-hit';
        item.append(label,document.createTextNode(e.text));
      }
      if(!pending.get(feed))pending.set(feed,document.createDocumentFragment());
      pending.get(feed).append(item);
    }
    for(const [feed,batch] of pending)if(batch)feed.append(batch);
    for(const feed of pending.keys())feed.scrollTop=1e8;
  };
}

export function roundJournal(store){
  const {rounds}=store.getRoundBattleReportStatus();
  const details=document.createElement('details'),title=document.createElement('summary');
  title.textContent='ラウンド戦闘記録 · '+rounds.length;
  details.append(title);
  if(!rounds.length){
    details.append('現在参照できる終了済みラウンドはありません。');
    return details;
  }
  const select=document.createElement('select'),rows=document.createElement('div');
  select.setAttribute('aria-label','記録ラウンド');
  for(const number of [...rounds].reverse())select.add(new Option('R'+number,String(number)));
  function render(){
    const report=store.getRoundBattleReport(Number(select.value));
    rows.replaceChildren();
    function add(text){const p=document.createElement('p');p.textContent=text;rows.append(p);}
    add('第'+report.day+'日 '+report.time+' · 攻撃と損害');
    for(const e of report.attacks)add([getPhaseLabel(e.phase),e.actor+' → '+e.target,e.weapon,e.hits?'命中 '+e.hits:'未命中'].filter(Boolean).join('　'));
    for(const e of report.damage)add(getPhaseLabel(e.phase)+'　'+e.target+'　耐性損失 '+e.damage);
    if(!report.attacks.length&&!report.damage.length)add('攻撃・損害の記録なし');
  }
  details.ontoggle=()=>{if(details.open)render();};
  select.onchange=render;
  details.append(select,rows);
  return details;
}
