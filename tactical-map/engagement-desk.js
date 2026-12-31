import {locale} from '../js/locale.js';
import {intensity} from './visual-settings.js?v=5930r49';
import art from './engagement-icons.js';
import {categories,roster,segments} from './engagement-roster.js';

const labels={
  zh:['交战开始','战果确认','我方','敌方','其他接触','特殊','航空机','舰船','陆军','设施','上一个','播放','重播','关闭','下一个','战斗记录','小破','重创','大破','摧毁','撤退','混乱','集群余量','未识别','参战','点击查看战斗记录','无伤','接触目标'],
  ja:['交戦開始','戦果確認','味方','敵','その他の目標','特殊','航空機','艦船','陸軍','施設','前へ','再生','再生し直す','閉じる','次へ','戦闘記録','小破','中破','大破','撃破','撤退','混乱','集群残数','未識別','参加','クリックで戦闘記録を表示','無傷','接触目標'],
  en:['Engagement','Battle results','Allies','Enemy','Other contacts','Special','Aircraft','Ships','Army','Sites','Previous','Play','Replay','Close','Next','Combat log','Light','Moderate','Heavy','Destroyed','Retreat','Confused','Cluster strength','Unknown','Engaged','Open combat log','Intact','Contacts']
};
const paths={
  journal:'M4 4H20V20H4ZM8 8H16 M8 12H16 M8 16H12',
  prev:'M4 5V19 M18 5L10 12 18 19',next:'M20 5V19 M6 5L14 12 6 19',close:'M6 6L18 18 M6 18L18 6',
  right:'M8 5L15 12 8 19',play:'M6 4L20 12 6 20Z',replay:'M4 11A8 8 0 1 1 6 17 M4 4V11H10'
};
function icon(key){return '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="'+(key==='play'?'currentColor':'none')+'" d="'+paths[key]+'"/></svg>'}
// The approach and roster compass share three paths for all 64 ticks.
// Only their enclosing groups are animated, regardless of the roster size.
const ticks=['','',''];
for(let k=0;k<64;k++){
  const band=k%8===0?0:k%4===0?1:2;
  const a=k*Math.PI/32;
  const point=r=>(Math.sin(a)*r).toFixed(3)+' '+(-Math.cos(a)*r).toFixed(3);
  ticks[band]+='M'+point(50)+'L'+point([40,44,47][band]);
}
const marks=ticks.map((d,i)=>'<path d="'+d+'" stroke-width="'+(i?'.65':'1.6')+'" opacity="'+(i?'.58':'1')+'"/>').join('');
const compass='<svg viewBox="-64 -64 128 128" aria-hidden="true"><g class="rim">'+marks+'<circle r="54" stroke-width=".8" stroke-dasharray="36 6.411" opacity=".75"/><circle r="40" stroke-width=".7" opacity=".5"/><path d="M-4 -61L0 -55L4 -61M-4 61L0 55L4 61M-61 4L-55 0L-61 -4M61 4L55 0L61 -4" stroke-width="2.4"/></g>';
const emblem=(final)=>compass+'<g class="arcs">'+
 ['#8ee3ff','#ffae72'].map((c,i)=>'<g class="half" stroke="'+(final?'#ffeac4':c)+'" color="'+c+'"><path d="M-15 -32A35.34 35.34 0 0 0 -15 32" stroke-width="2.65"/><path d="M-22 -33L-15 -23M-22 33L-15 23"/><path d="'+(final?'M0 -26L8 0L0 -5L-8 0Z':'M-25 0L-13 -6L-2 0L-13 6Z')+'" fill="'+(final?'#ffeac4':c)+'" stroke-width="1.5"/></g>').join('')+'</g><path d="M0 -12V12M-12 0H12" stroke-width="1.25"/><circle r="2.1" fill="#ffe7a9"/></svg>';
// The camera already owns the flight clock and abort signal. Render the
// incoming dial inside its receiver so there is no second camera or timer.
export function leadIn(dialog,duration){
 if(!dialog.open||!intensity()||document.documentElement.dataset.motion==='off')return;
 const lead=el(dialog,'div','approach');
 lead.setAttribute('aria-hidden','true');
 lead.style.animationDelay=Math.max(0,duration-280)+'ms';
 lead.innerHTML=compass+'</svg>';
 return lead;
}
function plume(heavy){
 // A graphic cutout matching the light and shadow facets in the baked silhouettes.
 const a=heavy?'#11192a':'#ebf4f8',s=heavy?'#405066':'#aec3d3',edge=heavy?'#b0bac8':'#f4fbff';
 return '<svg class="plume'+(heavy?' ash':'')+'" viewBox="0 0 32 32" aria-hidden="true">'+
 '<path d="M28 31L25 25 17 23 14 19 8 17 6 12 1 5 10 6 14 9 20 10 25 16 24 20 29 25Z" fill="'+a+'" stroke="'+edge+'" stroke-width="'+(heavy?1.4:.45)+'" stroke-linejoin="miter"/>'+
 '<path d="M28 30L22 21 15 20 11 16 16 16 6 8 19 13 22 17 20 19 26 24Z" fill="'+s+'" stroke="none"/>'+
 '<path d="M13 1L20 3 23 7 17 6Z M3 16L7 18 9 22 5 20Z" fill="'+(heavy?'#8694a7':'#deebfa')+'" opacity=".78" stroke="none"/></svg>'
}
function morale(state){
 if(!state)return '';
 const paths=state==='retreat'?'M11 4L3 12 11 20 M21 4L13 12 21 20':'M2 5H6L17 19H22M18 15L22 19 18 23 M2 19H6L10 14 M14 10L18 5H22M18 1L22 5 18 9';
 return '<svg class="signal '+state+'" aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths+'" stroke-linejoin="miter" stroke-linecap="square" stroke-width="2.5"/></svg>'
}

function el(parent,tag,cls,text){
  const e=document.createElement(tag);
  e.className='ad-'+cls;
  if(text!=null)e.textContent=text;
  parent.append(e);return e;
}
function control(parent,action,text,callback,svg,after=false){
  const e=el(parent,'button',action,text);
  e.type='button';e.dataset.action=action;
  e.disabled=typeof callback!=='function';
  if(!e.disabled)e.onclick=()=>callback();
  if(svg)e.insertAdjacentHTML(after?'beforeend':'afterbegin',icon(svg));
  return e;
}
// Extra silhouettes for contacts and projectiles not present in the rehearsal.
// No visible class or geometry is reconstructed from a shadow.
const glyphs={
  unknown:'M3 12L12 3 21 12 12 21Z M8 12H16',
  sub:'M1 16L3 14H9V11H11V8H12V11H14V14L20 15H21V13H22V18H21V16L17 17H3Z',
  missile:'M1 12L7 9 19 10 23 8 22 12 23 16 19 14 7 15Z'
};
function figure(card,s){
  if(glyphs[card.key]){
    const span=document.createElement('span');
    span.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+glyphs[card.key]+'" fill="'+(card.hidden?'none':'currentColor')+'" stroke-width="'+(card.hidden?1.5:.25)+'"/></svg>';
    return span;
  }
  const img=document.createElement('img');
  img.src=art[card.key][s];img.alt='';img.draggable=false;
  return img;
}
function bars(parent,card,large){
  if(!card.base)return;
  const box=el(parent,'div',large?'detail':'line');
  for(const {cap,left} of segments(card.base,card.alive)){
    const bar=el(box,'i','bar',large?(left===cap?cap:left+'/'+cap):'');
    bar.style.setProperty('--ad-fill',left/cap*100+'%');
    bar.dataset.left=left;
  }
  if(!large)el(box,'b','count',card.alive+'/'+card.base);
}
function rowSizes(n,cols){
  if(!n)return [];
  const rows=Math.ceil(n/cols);
  const sizes=Array(rows).fill(Math.floor(n/rows));
  for(let i=0;i<n%rows;i++)sizes[i%2?rows-1-Math.floor(i/2):i/2]++;
  return sizes;
}
function layout(wings,small){
  const layers=[];
  for(const br of categories){
    const count=Math.max(...wings.map(p=>p.rows.get(br).length));
    if(!count)continue;
    const base={special:8,air:10,navy:6,army:10}[br];
    const cols=small?3:Math.min(Math.ceil(base*1.62),Math.max(base,Math.ceil(base*Math.sqrt(count/(base*(br==='navy'?3:2))))));
    const rows=Math.ceil(count/cols);
    const weight=br==='special'?12:br==='navy'?9.6:12.5;
    layers.push({br,cols,weight:weight*Math.min(rows,5)});
  }
  return layers;
}
function cardTitle(c,t){
  const state=[];
  if(c.base)state.push(c.alive+'/'+c.base);
  if(c.loss)state.push(t[15+c.loss]);
  if(c.retreat)state.push(t[20]+(c.base?' ×'+c.retreat:''));
  if(c.confused)state.push(t[21]+(c.base?' ×'+c.confused:''));
  return state.join('　');
}

// Insert the engagement desk as a sibling of the receiver. Unit IDs, names and cluster
// labels only pass through DOM text/attribute APIs. The observer controls
// whether a click opens the full log or the recordings of one roster entry.
export function showDesk(host,{battle,units,side,final=false,brief=false,prev,next,play,close,log}){
  const t=labels[locale]??labels.ja;
  const desk=document.createElement('div');
  desk.className='ama-desk';desk.translate=false;desk.lang=locale;
  desk.dataset.final=String(final);
  let safety;
  if(!intensity()||document.documentElement.dataset.motion==='off'||matchMedia('(prefers-reduced-motion: reduce)').matches)desk.classList.add('ad-static');
  else{
    desk.classList.add('ad-wave');
    if(brief)desk.classList.add('ad-brief');
    if(final){
      // One paint at the confirmation beat, even with hundreds of casualties.
      desk.classList.add('ad-inspect');
      const stamp=e=>{
        if(e&&e.animationName!=='ad-verify')return;
        clearTimeout(safety);
        desk.classList.remove('ad-inspect');
        desk.removeEventListener('animationstart',stamp);
      };
      desk.addEventListener('animationstart',stamp);
      // If styles load late or accessibility settings change during the
      // cut, the resolved loss information must still become visible.
      safety=setTimeout(stamp,760);
    }
  }
  const book=new WeakMap();
  const title=el(desk,'div','heading');el(title,'span','caption',t[+final]);title.setAttribute('role','heading');title.setAttribute('aria-level','2');
  const wings=roster(battle,units,side,final);
  const small=wings.every(w=>w.rows.get('navy').length<=3&&w.rows.get('navy').length===w.units&&!w.facilities&&!w.special);
  const layers=layout(wings,small);
  desk.classList.toggle('ad-small',small);
  const nameOf=c=>c.hidden?t[23]:c.name||t[23];
  for(const [seat,panel] of wings.entries()){
    const wing=el(desk,'div','wing');wing.classList.add(seat?'ad-opp':'ad-own');
    const flag=el(wing,'div','flag',t[seat?(panel.unknown?(panel.foreign?27:4):3):2]);
    el(flag,'b','total',String(panel.units).padStart(2,'0'));
    const extras=[panel.special&&panel.special+' '+t[5],panel.facilities&&panel.facilities+' '+t[9]].filter(Boolean);
    if(extras.length)el(flag,'small','extra','＋ '+extras.join(' · '));
    for(const {br,cols,weight} of layers){
      const band=el(wing,'div','band');band.dataset.kind=br;band.style.flexGrow=weight;
      const rows=el(band,'div','rows');
      const list=panel.rows.get(br);
      const header=el(band,'div','category',t[5+categories.indexOf(br)]);
      const n=list.reduce((sum,c)=>sum+(c.fixed?0:c.ids.length),0);
      el(header,'b','total',String(n).padStart(2,'0'));
      const sizes=rowSizes(list.length,cols);
      const total=Math.max(...sizes,1);
      const width=small?100/total:100/Math.max(br==='navy'?3:5,total);
      for(let first=0,i=0;i<sizes.length;i++){
        const row=el(rows,'div','row');
        for(const c of list.slice(first,first+=sizes[i])){
          const cell=el(row,'div','unit');
          cell.style.width=width*(c.base?1.4:1)+'%';
          cell.classList.add('ad-loss'+c.loss);
          if(c.fixed)cell.classList.add('ad-site');
          if(c.contact)cell.classList.add('ad-neutral');
          if(c.base)cell.classList.add('ad-group');
          cell.dataset.id=c.id;
          cell.tabIndex=0;
          if(final)cell.setAttribute('role','button');
          cell.setAttribute('aria-label',[nameOf(c),cardTitle(c,t),final?t[15]:''].filter(Boolean).join(' '));
          book.set(cell,c);
          const shape=el(cell,'div','shape');
          const img=figure(c,seat);shape.append(img);
          if(c.loss===4)shape.append(img.cloneNode(true));
          if(c.loss===2||c.loss===3)cell.insertAdjacentHTML('beforeend',plume(c.loss===3));
          if(c.retreat)cell.insertAdjacentHTML('beforeend',morale('retreat'));
          if(c.confused)cell.insertAdjacentHTML('beforeend',morale('confused'));
          bars(cell,c,false);
          if(small)el(cell,'span','name',nameOf(c));
        }
      }
    }
  }
  const dial=el(desk,'div','dial');dial.innerHTML=emblem(final);dial.setAttribute('aria-hidden','true');
  if(final){
    const all=()=>log?.(null,'');
    dial.onclick=all;
    const logButton=control(desk,'log',t[15],all,'journal');
    logButton.insertAdjacentHTML('beforeend',icon('right'));
    if(!small){
      const legend=el(desk,'div','legend');
      ['━',plume(false),plume(true),'<span class="ad-break">◢ ◤</span>',morale('retreat'),morale('confused')].forEach((svg,i)=>{
        const item=el(legend,'span','label',t[16+i]);item.insertAdjacentHTML('afterbegin','<i>'+svg+'</i>');
      });
      if(wings.some(w=>[...w.rows.values()].some(list=>list.some(c=>c.base)))){
        const label=el(legend,'span','clusterkey',t[22]);label.insertAdjacentHTML('afterbegin','<i>'+'<em></em>'.repeat(6)+'</i>');
      }
    }
  }
  const controls=el(desk,'div','controls');
  control(controls,'prev',t[10],prev,'prev');
  const starter=control(controls,'play',final?t[12]:t[11],play,final?'replay':'play');
  control(controls,'close','',close,'close').setAttribute('aria-label',t[13]);
  control(controls,'next',t[14],next,'next',true);
  const note=el(desk,'div','note');note.hidden=true;
  let last;
  function hide(){last=null;note.hidden=true}
  function hover(e){
    const cell=e.target.closest('.ad-unit'),c=book.get(cell);
    if(!c)return hide();
    if(cell===last)return;
    last=cell;
    const rect=desk.getBoundingClientRect(),r=cell.getBoundingClientRect();
    const x=(r.left+r.width/2-rect.left)/rect.width;
    note.style.left=Math.max(.12,Math.min(.88,x))*100+'%';
    const below=(r.top-rect.top)<rect.height*.25;
    note.style.top=((below?r.bottom:r.top)-rect.top)/rect.height*100+'%';
    note.style.transform=below?'translate(-50%,5%)':'';
    note.style.setProperty('--ad-color',c.contact?'#ced4e0':x<.5?'#8edfff':'#ffae76');
    note.replaceChildren();el(note,'b','tipname',nameOf(c));
    const tag=cardTitle(c,t);
    if(tag)note.append(document.createTextNode(tag));
    bars(note,c,true);
    if(c.base&&c.base>c.ids.length)el(note,'small','sub',t[24]+' '+c.ids.length);
    if(final)el(note,'small','sub',t[25]);
    note.hidden=false;
  }
  function select(cell){
    const c=book.get(cell);
    if(c){hide();log?.(c.ids,nameOf(c))}
  }
  desk.addEventListener('pointerover',hover);
  desk.addEventListener('pointerdown',hover);
  desk.addEventListener('focusin',hover);
  desk.addEventListener('pointerleave',hide);
  desk.addEventListener('focusout',hide);
  desk.addEventListener('scroll',hide,true);
  if(final){
    desk.addEventListener('click',e=>select(e.target.closest('.ad-unit')));
    desk.addEventListener('keydown',e=>{
      if(!book.has(e.target)||!['Enter',' '].includes(e.key))return;
      e.preventDefault();e.stopPropagation();select(e.target);
    });
  }
  host.append(desk);
  starter.focus({preventScroll:true});
  return ()=>{clearTimeout(safety);desk.remove()};
}
