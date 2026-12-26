import {glassOffset} from './engagement-dock.js?v=5930r35';

const number=n=>String(n).padStart(2,'0');
const norm=s=>s.normalize('NFKC').toLowerCase();
const node=(tag,text='')=>Object.assign(document.createElement(tag),{textContent:text});

// Only use the filtered recording. Never look up the scenario's live roster,
// even when searching, and don't disclose results in the list.
export function describeEngagement(battle,units,index,translate=s=>s){
  const first=battle.events[0]??{};
  function label(id){
    const u=units.get(id);
    if(!u||['shadow','classified'].includes(u.observationLevel))
      return {text:translate('未識別'),side:'unknown'};
    return {text:translate(u.name),side:u.side};
  }
  const left=label(first.actorId);
  const right=first.targetId==null&&first.blast?{text:translate('攻撃地点'),side:'unknown'}:label(first.targetId);
  const extra=battle.unitIds.filter(id=>id!==first.actorId&&id!==first.targetId).map(id=>label(id).text);
  const names=[left.text,right.text,...extra];
  return {index,left,right,extra:extra.length,description:names.join(' · '),key:norm(names.join(' '))};
}

// One picker follows the counter between the map and the modal top layer.
export function mountEngagementIndex(trigger,history,choose,hold){
  const menu=node('section'),head=node('div'),heading=node('span'),total=node('b');
  const filter=node('input'),rows=node('div'),empty=node('div','該当する交戦はありません');
  const abort=new AbortController(),signal=abort.signal;
  menu.className='engagement-index';menu.id='engagementIndex';menu.hidden=true;
  menu.setAttribute('aria-label','交戦一覧');
  head.className='engagement-index-head';rows.className='engagement-rows';empty.className='engagement-no-match';
  filter.type='search';filter.placeholder='番号・部隊名';filter.setAttribute('aria-label',filter.placeholder);
  filter.autocomplete='off';filter.spellcheck=false;
  head.append(heading,total,filter);menu.append(head,rows,empty);
  trigger.setAttribute('aria-expanded','false');trigger.setAttribute('aria-controls',menu.id);
  trigger.title='交戦一覧';
  let items=[],active=-1;
  function position(){
    const rect=trigger.getBoundingClientRect();
    const top=rect.bottom+5;
    const width=Math.min(392,innerWidth-24);
    const bottom=Math.min(innerHeight-20,top+424);
    const modal=trigger.closest('dialog');
    const blocks=modal?[]:[...document.querySelectorAll('body>.uc-card,body>.ml-card,body>.ml-panel,.workspace>aside.tool-sidebar')]
      .filter(card=>card.offsetWidth).map(card=>card.getBoundingClientRect());
    let left=(rect.left+rect.right-width)/2;
    if(blocks.some(b=>b.top<bottom&&b.bottom>top&&b.right>left-8&&b.left<left+width+8)){
      const offset=glassOffset(innerWidth,{top,bottom,width},blocks);
      if(offset!==undefined)left=(innerWidth-width)/2+offset;
    }
    menu.style.top=top+'px';
    menu.style.left=Math.min(innerWidth-width-12,Math.max(12,left))+'px';
    menu.style.width=width+'px';
    const k=Number(document.getElementById('glassCurve')?.value??100)/100;
    menu.style.setProperty('--index-tilt',(-6*k)+'deg');
    menu.style.setProperty('--index-yaw',(k*11*(1-(2*left+width)/innerWidth))+'deg');
    menu.style.setProperty('--index-arc',(5*k)+'px');
  }
  function close(focus=false){
    if(menu.hidden)return;
    menu.hidden=true;menu.remove();rows.replaceChildren();items=[];
    trigger.setAttribute('aria-expanded','false');hold(false);
    if(focus&&trigger.isConnected)trigger.focus({preventScroll:true});
  }
  function scrollToRow(row,center=false){
    if(!row)return;
    const y=row.offsetTop,h=row.offsetHeight;
    if(center)rows.scrollTop=y-(rows.clientHeight-h)/2;
    else if(y<rows.scrollTop)rows.scrollTop=y;
    else if(y+h>rows.scrollTop+rows.clientHeight)rows.scrollTop=y+h-rows.clientHeight;
  }
  function render(){
    const q=norm(filter.value.trim());
    const hits=q?items.filter(item=>item.key.includes(q)||number(item.index+1).includes(q)) : items;
    const frag=document.createDocumentFragment();
    total.textContent=(q?hits.length+' / ':'')+number(items.length);
    let current;
    for(const item of hits){
      const row=node('button');row.type='button';row.dataset.engagement=String(item.index);
      const title=node('span',item.left.text),target=node('span',item.right.text);
      title.dataset.side=item.left.side;target.dataset.side=item.right.side;
      title.translate=target.translate=false;
      row.title=item.description;
      row.append(node('b',number(item.index+1)),title,node('i','→'),target,node('small',item.extra?'+'+item.extra:''));
      if(item.index===active){row.setAttribute('aria-current','true');current=row}
      frag.append(row);
    }
    empty.hidden=!!hits.length;
    rows.replaceChildren(frag);
    rows.scrollTop=0;
    if(!q)scrollToRow(current,true);
  }
  function open(){
    const entry=history.current;
    if(!entry||document.body.matches('.engagement-busy,.engagement-sequence'))return;
    const {data,units}=entry.record;
    active=history.position;
    const t=window.amaTranslate??(s=>s);
    items=data.battles.map((battle,i)=>describeEngagement(battle,units,i,t));
    heading.textContent='交戦一覧';filter.value='';filter.hidden=items.length<8;
    trigger.setAttribute('aria-expanded','true');
    (trigger.closest('dialog')||document.body).append(menu);
    menu.hidden=false;hold(true);
    position();render();
  }
  function pick(button){
    if(!button)return;
    const index=Number(button.dataset.engagement);
    close(true);choose(index);
  }
  trigger.addEventListener('click',()=>menu.hidden?open():close(true),{signal});
  filter.addEventListener('input',render,{signal});
  rows.addEventListener('click',e=>pick(e.target.closest('[data-engagement]')),{signal});
  document.addEventListener('pointerdown',e=>{
    if(!menu.hidden&&!menu.contains(e.target)&&!trigger.contains(e.target))close();
  },{capture:true,signal});
  document.addEventListener('focusin',e=>{
    if(!menu.hidden&&!menu.contains(e.target)&&!trigger.contains(e.target))close();
  },{signal});
  window.addEventListener('resize',()=>close(),{signal});
  window.addEventListener('keydown',e=>{
    if(menu.hidden||e.altKey||e.metaKey||e.ctrlKey||e.isComposing)return;
    const el=e.target;
    if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();close(true);return}
    if(el===filter&&!['Enter','ArrowUp','ArrowDown','Tab'].includes(e.key))return;
    if(el===filter&&e.key==='Enter'){
      e.preventDefault();e.stopImmediatePropagation();
      const n=norm(filter.value.trim());
      const exact=/^\d+$/.test(n)?rows.querySelector('[data-engagement="'+(Number(n)-1)+'"]'):null;
      pick(exact??rows.firstElementChild);return;
    }
    if(e.key==='Tab'&&el===trigger&&!e.shiftKey){
      const first=filter.hidden?rows.firstElementChild:filter;
      if(first){e.preventDefault();first.focus({preventScroll:true});scrollToRow(rows.contains(first)?first:null)}
      return;
    }
    if(!['ArrowDown','ArrowUp','Home','End'].includes(e.key))return;
    e.preventDefault();e.stopImmediatePropagation();
    const focus=el.closest('[data-engagement]')??rows.querySelector('[aria-current]');
    const item=e.key==='Home'?rows.firstElementChild:e.key==='End'?rows.lastElementChild:
      e.key==='ArrowDown'?focus?.nextElementSibling??rows.firstElementChild:
      focus?.previousElementSibling??rows.lastElementChild;
    item?.focus({preventScroll:true});scrollToRow(item);
  },{capture:true,signal});
  return {close,destroy(){close();abort.abort()}};
}
