const el=(tag,text='',className='')=>{const n=document.createElement(tag);n.textContent=text;n.className=className;return n;};
export function mountFleetStatusUI(store,{onSelect=()=>{}}={}){
 const css=el('link');css.rel='stylesheet';css.href=new URL('./fleet-status.css',import.meta.url).href;document.head.append(css);
 const open=el('button','','fleet-status-open');open.type='button';open.setAttribute('aria-label','部隊状態一覧');open.title='観察中の陣営の部隊状態';
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');const path=document.createElementNS(ns,'path');path.setAttribute('d','M12 5C8 2 4 3 2 4v15c4-2 7-1 10 1 3-2 6-3 10-1V4c-2-1-6-2-10 1Zm0 0v15M5 7l4 1M15 8l4-1M5 11l4 1M15 12l4-1');svg.append(path);open.append(svg,el('span','部隊状態'));document.querySelector('header').append(open);
 const dialog=el('dialog','','fleet-status-dialog');dialog.setAttribute('aria-label','部隊状態一覧');const head=el('div','','fleet-status-head'),title=el('h2','部隊状態一覧'),close=el('button','閉じる');close.type='button';const report=el('button','直近のラウンド記録');report.type='button';report.addEventListener('click',()=>{dialog.close();document.getElementById('showRoundBattleReport')?.click();});head.append(title,report,close);const info=el('p','','fleet-status-info'),tools=el('div','','fleet-status-tools'),search=el('input'),group=el('select'),attention=el('input');search.type='search';search.placeholder='名称・状態・任務を検索';search.setAttribute('aria-label','部隊状態を検索');group.setAttribute('aria-label','編隊で絞り込み');attention.type='checkbox';const label=el('label');label.append(attention,el('span','要対応のみ'));tools.append(search,group,label);const body=el('div','','fleet-status-body'),more=el('button','次の100件を表示');more.type='button';dialog.append(head,info,tools,body,more);document.body.append(dialog);
 const compare=new Intl.Collator("ja").compare;
 let data=null,limit=100,visible=[],matches=[],index,section;
 function makeCard(r){
  const card=el('article','','fleet-status-card'),name=el('button',r.name,'fleet-status-name');
  name.type='button';name.addEventListener('click',()=>{dialog.close();onSelect(r.id)});
  const status=el('span',r.status,'fleet-status-badge'+(r.attention?' attention':''));
  const line=el('div','','fleet-status-card-title');
  line.append(name,status);
  if(r.flagship)line.append(el('span',r.flagship,'fleet-status-flag'));
  card.append(line,el('p',`耐性 ${r.hp} / ${r.maxHp}${r.airTime===null?'':` / 残り滞空 ${r.airTime}R`}`),
   el('p',r.effects.length?r.effects.join(' / '):'火災・浸水・恐慌なし','fleet-status-effects'),
   el('p',r.actions.join(' / '),'fleet-status-actions'));
  return card;
 }
 function showPage(){
  const total=matches.length,count=Math.min(total,limit);
  info.textContent=`${({ally:'味方',enemy:'敵',neutral:'中立'})[data.side]}視点 / ラウンド${data.round} / ${total}ユニット（${count}件表示）`;
  more.hidden=total<=limit;
  // A page extension keeps every existing card and its section. Only append
  // new rows when typing leaves the visible prefix unchanged as well.
  if(!visible.length||count<visible.length||!visible.every((row,i)=>row===matches[i])){
   body.replaceChildren();visible=[];section=null;
  }
  if(!count){
   body.append(el('p','該当する自陣営のユニットはありません。'));return;
  }
  const fragment=document.createDocumentFragment();
  while(visible.length<count){
   const row=matches[visible.length];
   if(!section||row.groupId!==visible.at(-1)?.groupId){
    section=el('section');section.append(el('h3',row.groupName));fragment.append(section);
   }
   section.append(makeCard(row));visible.push(row);
  }
  if(fragment.firstChild)body.append(fragment);
 }
 function filter(){
  if(!data)return;
  const q=search.value.trim().toLocaleLowerCase(),id=group.value,alerts=attention.checked;
  if(q)index??=data.rows.map(r=>
   `${r.name} ${r.groupName} ${r.status} ${r.effects.join(' ')} ${r.actions.join(' ')}`.toLocaleLowerCase());
  matches=data.rows.filter((r,i)=>
   (id==='__ungrouped'?!r.groupId:!id||r.groupId===id)&&(!alerts||r.attention)&&(!q||index[i].includes(q)));
  showPage();
 }
 function sync(){
  if(!dialog.open)return;
  const reportButton=document.getElementById('showRoundBattleReport');
  report.disabled=!reportButton||reportButton.disabled||reportButton.hidden;
  if(!data){
   data=store.getFleetStatus();
   data.rows.sort((a,b)=>compare(a.groupName,b.groupName)||compare(a.name,b.name));
   const old=group.value,seen=new Set(),options=document.createDocumentFragment();
   options.append(new Option('すべての編隊',''));
   for(const r of data.rows)if(!seen.has(r.groupId)){
    seen.add(r.groupId);options.append(new Option(r.groupName,r.groupId||'__ungrouped'));
   }
   group.replaceChildren(options);
   if(old&&(old==='__ungrouped'?seen.has(''):seen.has(old)))group.value=old;
  }
  filter();
 }
 open.addEventListener('click',()=>{limit=100;dialog.showModal();sync()});
 close.addEventListener('click',()=>dialog.close());
 for(const input of [search,group,attention])input.addEventListener('input',()=>{limit=100;filter()});
 more.addEventListener('click',()=>{limit+=100;showPage()});
 const unsubscribe=store.subscribe(()=>{
  if(!data&&!dialog.open)return;
  // Invalidate the search text and page even if the observer switched sides
  // while the dialog was closed.
  data=null;index=null;matches=[];visible=[];section=null;
  body.replaceChildren();sync();
 });
 return()=>{unsubscribe();open.remove();dialog.remove();css.remove()};
}
