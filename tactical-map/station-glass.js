import {locale} from '../js/locale.js';
import {counterState} from './formation-board.js?v=5930r44';

// Pre-computed etchings. Nothing here reads per-frame map or battle state.
const image=(size,ink,body,width=1.2)=>'url("data:image/svg+xml,'+encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+size+' '+size+'" fill="none" stroke="'+ink+'" stroke-width="'+width+'" stroke-linejoin="round">'+body+'</svg>')+'")';
const line=(d,a=1,dash='')=>'<path d="'+d+'" opacity="'+a+'" stroke-dasharray="'+(dash||'none')+'"/>';
const circle=(r,x=0,y=0,a=1)=>'<circle r="'+r+'" cx="'+x+'" cy="'+y+'" opacity="'+a+'"/>';
const series=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const at=(x,y,body,rot=0)=>'<g transform="translate('+x+' '+y+') rotate('+rot+')">'+body+'</g>';
const ticks=(r,n)=>series(n,i=>at(0,0,line('M0 -'+r+'v'+(i%5?4:12),i%5?.75:1),360*i/n));
const node=(x,y)=>circle(7,x,y)+circle(2,x,y);
const plates=new Map();
export function etching(key){
  if (plates.has(key)) return plates.get(key);
  let d='';
  switch(key){
    case 'attack':
      d=at(316,284,circle(62)+circle(114,0,0,.6)+circle(147)+ticks(146,120)
        +line('M-256 0h222m68 0H100M0-218v187m0 62v90M-92-18v36M-18-93h36')
        +line('M-216 -117L0 0 -70 -254',.9,'8 4')+circle(186,0,0,.4)
        +line('M-90-90l-15-15m15 0h-15v15M-14-14H14V14H-14Z'));
      break;
    case 'movement':
      d=line('M-3 368 112 286 213 280 291 149 412 78')+node(112,286)+node(213,280)+node(291,149)
        +line('M-10 344 106 267 204 262 277 138 398 66',.75,'7 7')
        +at(250,218,line('M0-22 10 12 0 5 -10 12Z')+circle(51,0,0,.53)+circle(46,0,0,.48),30)
        +line('M293 40V340M168 149H384',.6,'2 5');
      break;
    case 'progress':
      d=at(285,323,circle(172)+ticks(171,100)+circle(141)+circle(96,0,0,.6)
        +line('M-132-12l14 12-14 12m-17-24l14 12-14 12M0-192V-80M0 0L-120-120M-14-172l14 20 14-20Z')
        +circle(23)+circle(7),15);
      break;
    case 'units':
      d=at(278,276,circle(165)+series(4,i=>'<ellipse rx="'+(35+i*35)+'" ry="165"/>')
        +series(4,i=>'<ellipse rx="165" ry="'+(31+i*31)+'"/>')
        +line('M-206 0H164M0-206V164',.7,'12 6')+node(-103,-35)+node(-59,-85),-22);
      break;
    case 'formations':
      d=at(266,187,line('M0 0V49M-102 49H102M-102 124V49M0 49V124M102 49V124')
        +circle(33)+circle(25)+line('M-12 8 0-11 12 8 0 4Z')
        +series(3,i=>at(i*102-102,124,circle(30)+line('M-10 7 0-10 10 7 0 3Z')))
        +line('M-152-53H153V182H-152Z',.65,'6 9'),22);
      break;
    case 'reference':
      d=series(9,i=>at(286,268,'<g transform="scale('+(1+i*.14)+')">'+line('M-64 10Q-48-67-17-43T25-68T89-52Q96-12 64 45T-19 64T-64 10Z',i%3?.6:1)+'</g>',i*2))
        +line('M68 264H372M270 90V372',.76,'6 5')+node(270,264);
      break;
    case 'aviation':
      d=at(234,140,line('M-38-258V266M38-258V266M-30-258V266M30-258V266')
        +line('M0-266V266',1,'14 8')+series(5,i=>line('M-23 '+(-65+5*i)+'h46M-23 '+(65+5*i)+'h46'))
        +line('M-80 130H80M-80-130H80',.7,'3 6'),53);
      break;
    case 'support':
      d=at(280,261,circle(141)+circle(104,0,0,.75)+circle(42)
        +line('M-10 -25H10V-10H25V10H10V25H-10V10H-25V-10H-10Z')
        +series(5,i=>at(0,0,line('M0-42V-130',1,'5 5')+node(0,-141)+circle(16,0,-141),i*72+26)));
  }
  const plate=image(360,'#cbeafb','<g opacity="0.115">'+d+'</g>',1.1);
  plates.set(key,plate);
  return plate;
}

// Reuse each command's own icon and share its background with the matching
// card tab. Only tab changes should touch these custom properties.
export function mountStationGlass(){
  const pane=document.querySelector('aside.tool-sidebar');
  const tabs=pane?.querySelector('.tool-tabs');
  const badges=new Map();
  const boards=document.querySelectorAll('dialog.aviation-board');
  function sync(){
    const key=tabs.querySelector('[aria-selected=true]')?.id.replace('tool-tab-simulation-','')||'reference';
    if(pane.dataset.etch===key)return;
    if(!badges.has(key)){
      const d=document.querySelector('.cd-rail [data-command="'+key+'"] svg > path')?.getAttribute('d')||'';
      const badge=image(32,'#ffebbd',line('M1 10V2H9M23 30H31V22',.77)+at(4,4,line(d)),1.35);
      badges.set(key,badge);
    }
    pane.dataset.etch=key;
    pane.style.setProperty('--gm-print',etching(key));
    pane.style.setProperty('--gm-badge',badges.get(key));
    pane.toggleAttribute('data-etch-even');
  }
  const observer=new MutationObserver(sync);
  if(tabs){
    observer.observe(tabs,{subtree:true,attributes:true,attributeFilter:['aria-selected']});
    sync();
  }
  for(const el of boards){
    el.style.setProperty('--gm-print',etching(el.matches('.support-board')?'support':'aviation'));
  }
  return ()=>{
    observer.disconnect();
    if(pane){
      pane.removeAttribute('data-etch');
      pane.removeAttribute('data-etch-even');
      pane.style.removeProperty('--gm-badge');
      pane.style.removeProperty('--gm-print');
    }
    for(const el of boards)el.style.removeProperty('--gm-print');
  };
}

const tips={
  prev:{zh:'上一个单位',ja:'前の部隊',en:'Previous unit'},
  next:{zh:'下一个单位',ja:'次の部隊',en:'Next unit'},
  close:{zh:'关闭单位卡',ja:'部隊カードを閉じる',en:'Close unit card'},
  moderate:{zh:'海图上的黄色圆环表示中破',ja:'海図上の黄色の輪は中破を示します',en:'A yellow ring on the chart indicates moderate damage.'},
  heavy:{zh:'海图上的橙红色圆环表示大破',ja:'海図上の朱色の輪は大破を示します',en:'An orange-red ring on the chart indicates heavy damage.'},
  sinking:{zh:'海图上的灰色虚线圆环表示濒临沉没',ja:'海図上の灰色の破線の輪は沈没寸前を示します',en:'A dashed grey ring on the chart indicates imminent sinking.'}
};
export function prepareCardControls(previous,next,lock,close){
  previous?.classList.add('uc-prev');
  next?.classList.add('uc-next');
  lock.classList.add('uc-pin');
  if(!lock.hasAttribute('aria-pressed'))lock.setAttribute('aria-pressed','false');
  for(const [button,key] of [[previous,'prev'],[next,'next'],[close,'close']]){
    if(!button)continue; // Catalogue comparisons have no sibling arrows.
    button.title=tips[key][locale];
    button.setAttribute('aria-label',button.title);
  }
}

const marks={'概要':'movement','装備':'attack','損害':'support','区画':'reference','航空':'aviation','命令':'formations'};
// The five English labels do not fit equal cells on a compact carrier
// card. Derive both the grid and the moving underline from the same widths
// without measuring text or forcing layout while the card is being resized.
const englishTabs={4:[26,30,22,22],5:[24,29,17,12,18]};
const editorTabs={3:[33,37,30],4:[26,30,23,21]};
const phase={id:'card-ink',easing:'cubic-bezier(.2,.71,.25,1)',fill:'backwards'};
const moving=new WeakMap();
function paint(target,frames,duration,delay=0){
  if(!target?.animate)return;
  moving.get(target)?.cancel();
  moving.set(target,target.animate(frames,{...phase,duration,delay}));
}
function accent(c,cable){
  const {head,root}=c;
  if(!root.isConnected||root.dataset.cardView!=='data')return;
  if(root.classList.contains('uc-current'))paint(cable,[{strokeDashoffset:'100'},{strokeDashoffset:'0'}],245);
  paint(head.querySelector('.uc-title'),[{translate:'-5px 0',opacity:.47},{translate:'0 0',opacity:1}],200,25);
  paint(head.querySelector('.uc-track'),[{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0 0 0)'}],265,58);
  paint(c.tabs,[{opacity:.3,translate:'0 -2px'},{opacity:1,translate:'0 0'}],175,78);
}
export function refreshCard(c,u,labels,cable,reduced){
  const {root,tabs}=c;
  const changed=c.shownUnit!==c.id;
  const status=counterState(u);
  if(root.dataset.indicator!==status)root.dataset.indicator=status;
  if(c.optics&&tips[status]){
    const condition=c.head.querySelector('.uc-title b');
    if(condition)condition.title=tips[status][locale];
  }
  const print=marks[c.tab]||'units';
  if(root.dataset.plateKey!==print){
    root.dataset.plateKey=print;
    root.style.setProperty('--card-print',etching(print));
  }
  const resized=c.indicatorCount!==labels.length||c.indicatorLocale!==locale;
  if(resized||changed||c.shownTab!==c.tab){
    const widths=locale==='en'&&(c.optics?englishTabs:editorTabs)[labels.length],index=labels.indexOf(c.tab);
    if(resized){
      tabs.style.setProperty('--tab-columns',widths?widths.join('% ')+'%':'repeat('+labels.length+',minmax(0,1fr))');
      tabs.classList.toggle('uc-single',labels.length===1);
      c.indicatorCount=labels.length;c.indicatorLocale=locale;
    }
    const offset=widths?widths.slice(0,index).reduce((a,b)=>a+b,0):index*100/labels.length;
    tabs.style.setProperty('--tab-start',offset+'%');
    tabs.style.setProperty('--tab-span',widths?widths[index]/100:1/labels.length);
    c.shownTab=c.tab;
  }
  if(changed){
    c.shownUnit=c.id;
    if(document.documentElement.dataset.motion==='on'&&!reduced())accent(c,cable);
  }
}
