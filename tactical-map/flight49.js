// The deck follows each host’s actual equipment groups and airborne roster.
import {locale, t} from '../js/locale.js';
import {supportCapacity} from './support-equipment.js?v=visual-support-bridge-1';
export const tr=(zh,ja,en)=>locale==='zh'?zh:locale==='en'?en:ja;
const e=(tag,c,v='')=>{const el=document.createElement(tag);el.className=c;el.textContent=v;return el;};
const fmt=n=>String(n).padStart(2,'0');
const plane='<path d="M0-30Q-3-30-4-10L-29 5V10L-4 4L-2 21L-12 27V30L0 28L12 30V27L2 21L4 4L29 10V5L4-10Q3-30 0-30Z" fill="currentColor" fill-opacity=".16"/><path d="M-1-15Q0-22 1-15M-12-5v9m24-9v9M0 14V26"/>';
const lodge='<path d="M41 65V31L76 15L112 31V65M41 31L77 46L112 31M78 46V80L41 65M78 80L112 65M49 68V42L72 52V78M49 46L72 56M49 51L72 61M49 56L72 66M49 61L72 71M56 25L91 40M65 21L100 36M88 74V48L104 41V68M15 79L54 59M74 95L114 75"/>';
const drawings={
 hangar:lodge,
 preparation:'<g transform="translate(80 51) rotate(22) scale(1.2)">'+plane+'</g><path d="M33 31V14H51M33 72V88H51M129 31V14H110M129 72V88H110M46 50H114M80 5V97" stroke-dasharray="4 3" opacity=".65"/><circle cx="80" cy="51" r="41" stroke-dasharray="2 6"/>',
 airborne:'<g transform="translate(80 52)"><circle r="41"/><circle r="31" stroke-dasharray="2 4"/><circle r="22"/><path d="M-61 0H61M0-51V51M-33 24L0 0 22-35" opacity=".6"/><g transform="translate(13 -7) scale(.55) rotate(34)">'+plane+'</g><path d="M-37 33Q24 55 57-18" stroke-dasharray="5 3"/></g>',
 runway:'<path d="M8 78L120 21 153 29 41 88Z" fill="currentColor" fill-opacity=".12"/><path d="M13 79L124 22M37 86L149 28M8 84L40 94M121 16L153 24"/><path stroke-width="3" d="M18 79l10-5m-6 7 10-5m-5 6 10-5m-5 6 10-5M123 25l-10 5m15-4-10 5m15-4-10 5m15-4-10 5"/><path stroke-dasharray="7 5" d="M49 69L111 38"/><path d="M28 62L111 19M51 90L133 47" stroke-dasharray="1.3 4" stroke-width="2.8"/>',
 vertical:'<g transform="translate(80 52)"><circle r="38"/><circle r="33" stroke-dasharray="4 3"/><path d="M-13-18V18M13-18V18M-13 0H13" stroke-width="6"/><path d="M-55 0H-26M26 0H55M0-49V-26M0 26V49"/></g>',
 catapult:'<path d="M12 78L137 15M22 85L147 22M17 82L142 18M20 68L35 75M88 58l23-11m-6-5 6 5-4 9" stroke-width="2"/><g transform="translate(70 54) rotate(64)">'+plane+'</g>',
 water:'<path d="M20 77q10 8 20 0t20 0t20 0t20 0t20 0t20 0M30 87q10 8 20 0t20 0t20 0t20 0t20 0"/><g transform="translate(80 42) rotate(65)">'+plane+'</g>'
};
export function airportEmblem(){
 const badge=e('span','a49-emblem');badge.setAttribute('aria-hidden','true');
 badge.innerHTML='<svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="2"><g transform="translate(40 40) rotate(36)">'+plane+'</g><path d="M10 8H27M10 8V25M70 55V72H53M5 40H18M62 40H75"/></svg>';return badge;
}
function emptyArt(kind){
 const art=e('div','a49-art');
 art.setAttribute('aria-hidden','true');
 art.innerHTML='<svg viewBox="0 0 160 102" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round">'+(drawings[kind]||drawings.runway)+'</svg>';return art
}
export function deckInstruments(stats,data){
 if(!data)return;
 const lanes=data.zones.filter(z=>z.laneId),active=lanes.filter(z=>z.operational);
 const series=[
  [tr('占用机位','駐機枠','Parking'),data.occupied,data.parking],
  [tr('本轮整备','今R整備','Serviced'),data.preparedUsed,data.preparation],
  [tr('起降区可用','使用可能区画','Open lanes'),active.length,lanes.length]
 ];
 for(const [name,n,m] of series){
  const bar=e('div','a49-meter'),v=e('strong','',String(n));v.append(e('i','',' / '+m));
  bar.append(e('small','',name),v,e('span','a49-track'));
  bar.style.setProperty('--amt',(m?Math.min(1,n/m):0)*100+'%');stats.append(bar);
 }
}
function standHint(z){
 if(z.operational===false)return tr('设施停用','設備停止','Closed');
 if(z.kind==='water')return tr('水上机 · 无需跑道','水上機専用・滑走路不要','Seaplanes only');
 const used=z.use?.count??0,op=z.use?.kind==='landing'?tr('降落','着陸','Land'):z.use?.kind==='takeoff'?tr('起飞','離陸','Launch'):tr('本轮','今R','This turn');
 const suffix=z.kind==='vertical'?tr('旋翼机 · 即时','回転翼機・即時','Rotor · instant'):z.kind==='catapult'?tr('RATO · 即时','RATO・即時','RATO · instant'):tr('起降各 1 轮','離着陸各 1R','1 turn');
 return op+' '+used+' / '+(z.capacity??'—')+'　'+suffix
}
export function invalidStand(zone,planes){
 if(zone.operational===false)return tr('设施已停用','設備停止','Closed');
 if(planes.some(p=>!['parked','ready'].includes(p.aircraftState.mission)))return tr('只能调动地面待机的飞机','地上待機機のみ移動可能','Only parked or ready aircraft can move');
 if(!zone.laneId)return '';
 if(planes.some(p=>!p.aircraftState.prepared||p.aircraftState.status!=='operational'||p.currentHp<p.snapshot.maxHp))return tr('请先完成整备','先に整備を完了','Service first');
 if(planes.some(p=>(p.snapshot.aircraft.type==='rotorcraft')!==(zone.kind==='vertical')))return tr('旋翼机需使用专用区','回転翼機は専用発着区へ','Rotorcraft require the vertical pad');
 if(planes.some(p=>zone.kind==='water'&&p.snapshot.aircraft.type!=='seaplane'||zone.kind==='runway'&&p.snapshot.aircraft.type==='seaplane'))return tr('机种不匹配','機種不適合','Incompatible type');
 if(zone.kind==='catapult'&&planes.some(p=>!supportCapacity(p,'rato')))return tr('需要 RATO','RATO 必須','RATO required');
 if(zone.kind!=='water'&&(zone.use?.kind==='landing'||zone.cards.some(c=>c.mission==='landing')))return tr('降落占用','着陸使用中','Landing in progress');
 return '';
}
// Compute once when the selection or filter changes, then answer in O(1)
// for any runway. Aircraft in the other three columns stay visible throughout.
export function selectionVisibility(cards,selected){
 if(!selected.size)return ()=>0;
 let hidden=selected.size;
 const byLane=new Map();
 for(const c of cards){
  let count=0;
  for(const p of c.planes)if(selected.has(p.instanceId))count++;
  if(c.zone.startsWith('lane:'))byLane.set(c.zone,(byLane.get(c.zone)||0)+count);
  else hidden-=count;
 }
 return id=>hidden-(byLane.get('lane:'+id)||0);
}
const stripName=z=>t(z.name);
export function paintFlightFlow({board,data,visibleCards,limits,drawCard,selectZone,renderBoard,drop,selectLane,currentLane}){
 const visible=new Set(visibleCards.map(c=>c.key));
 const lanes=data.zones.filter(z=>z.laneId);
 let showLane=null;
 function column(num,title,zones){
   const group=e('div','a49-group a49-group-'+num),titleRow=e('div','a49-row');
   const total=e('span','a49-total',String(zones.reduce((s,z)=>s+z.count,0)));
   titleRow.append(e('span','a49-index',fmt(num)),e('h3','',title),total);
   group.append(titleRow);board.append(group);
   const body=e('div','a49-body');
   if(num===3&&zones.length>1){
    const rack=e('div','a49-rack');
    rack.setAttribute('role','tablist');rack.setAttribute('aria-label',title);
    body.id='a49-lane-panel';body.setAttribute('role','tabpanel');body.tabIndex=0;
    const indexes=new Map();
    let active=-1;
    for(const [n,z] of zones.entries()){
     const quick=e('button','a49-strip',fmt(n+1));quick.type='button';
     indexes.set(z.laneId,n);
     quick.id='a49-tab-'+n;
     quick.setAttribute('role','tab');quick.setAttribute('aria-controls',body.id);
     quick.title=stripName(z)+'　×'+z.count+'　'+standHint(z);
     quick.setAttribute('aria-label',fmt(n+1)+'　'+quick.title);
     quick.setAttribute('aria-selected','false');quick.tabIndex=-1;
     quick.classList.toggle('contains',z.count>0);
     quick.classList.toggle('stopped',!z.operational);
     quick.onclick=()=>selectLane(z.laneId);
     quick.onkeydown=ev=>{
       const count=zones.length;
       const i={ArrowLeft:(n+count-1)%count,ArrowRight:(n+1)%count,Home:0,End:count-1}[ev.key];
       if(i===undefined)return;
       ev.preventDefault();ev.stopPropagation();selectLane(zones[i].laneId);
       rack.children[i].focus({preventScroll:true});
     };
     drop(quick,z);rack.append(quick);
    }
    group.append(rack);
    // Leave the other three columns mounted. Their quantity fields, selection,
    // drag sources and scroll positions must survive a runway change.
    showLane=id=>{
     const n=indexes.get(id)??0;
     if(active===n)return;
     if(active>=0){
       const old=rack.children[active];
       old.tabIndex=-1;old.setAttribute('aria-selected','false');
     }
     const tab=rack.children[n],zone=zones[n];
     tab.tabIndex=0;tab.setAttribute('aria-selected','true');
     body.setAttribute('aria-labelledby',tab.id);
     total.textContent=String(zone.count);total.title=stripName(zone);
     body.replaceChildren();body.scrollTop=0;
     drawZone(zone);
     if(active>=0&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
       body.firstElementChild.animate([{opacity:.55},{opacity:1}],{duration:145,easing:'ease-out'});
     }
     active=n;
     const top=tab.offsetTop,bottom=top+tab.offsetHeight;
     if(top<rack.scrollTop)rack.scrollTop=top;
     else if(bottom>rack.scrollTop+rack.clientHeight)rack.scrollTop=bottom-rack.clientHeight;
    };
   }
   group.append(body);
   if(!zones.length)body.append(e('p','aviation-zone-empty',tr('没有起降设施','発進設備なし','No launch equipment')));
   if(num===3&&showLane)showLane(currentLane);
   else for(const z of zones)drawZone(z);
   function drawZone(z){
     const sec=e('section','aviation-deck-zone'+(z.operational===false?' stopped':''));
     sec.dataset.deckZone=z.id;sec.dataset.zoneKind=z.kind;
     const cards=z.cards.filter(c=>visible.has(c.key)),limit=limits.get(z.id)??60;
     const hint=z.laneId?standHint(z):z.kind==='preparation'?tr('移入后仍需确认整备','移動後に整備を確定','Confirm service after moving'):z.kind==='hangar'?tr('总机位含整备及待命机','整備区・発進場所を含む','Parking includes all ground zones'):tr('可接收返航与转场机','帰投・他基地からの受入','Returning or transferring');
     if(z.laneId){
       const info=e('div','a49-stripMeta');
       const icon=emptyArt(z.kind);icon.className='a49-stripIcon';
       info.append(icon,e('span','a49-stripName',stripName(z)));
       sec.append(info);
     }
     const meta=e('div','a49-hint');meta.append(e('p','aviation-zone-note',hint));
     if(z.laneId)sec.title=hint;
     if(z.ready>0&&z.kind!=='water')meta.firstChild.title=tr('降落前须先移走待命机','着陸前に待機機を移動','Move ready aircraft before landing');
     if(cards.length){
      const choose=e('button','a49-all',tr('全选','全選択','All'));
      choose.type='button';choose.title=tr('选中本区筛选结果','この区画の絞り込み結果を選択','Select this filtered zone');choose.onclick=()=>selectZone(cards);
      meta.append(choose)
     }
     sec.append(meta);
     for(const card of cards.slice(0,limit))drawCard(card,sec);
     if(!cards.length){
      const cap=z.count?tr('无匹配项','該当機なし','No matches'):z.kind==='airborne'?tr('暂无滞空机','飛行中の機体なし','No aircraft aloft'):z.operational===false?tr('设施停用','設備停止','Closed'):z.laneId?tr('拖入已整备机','整備済み機をドラッグ','Drop ready aircraft'):tr('拖入机队','カードをドラッグ','Drop aircraft');
      const space=e('div','a49-empty');
      space.append(emptyArt(z.kind),e('p','aviation-zone-empty',cap));sec.append(space);
     }
     if(cards.length>limit){
      const more=e('button','a49-more',tr('显示更多','さらに表示','Show more')+'　+'+(cards.length-limit));more.type='button';
      more.onclick=()=>{limits.set(z.id,limit+60);renderBoard()};sec.append(more)
     }
     if(['hangar','preparation'].includes(z.kind)||z.laneId)drop(sec,z);
     body.append(sec);
   }
 }
 column(1,tr('机库','格納庫','Hangar'),data.zones.filter(z=>z.kind==='hangar'));
 column(2,tr('整备区','整備区','Service'),data.zones.filter(z=>z.kind==='preparation'));
 column(3,tr('起降区','発着区','Launch & landing'),lanes);
 column(4,tr('空中 / 待降','飛行中・着陸待機','Airborne'),data.zones.filter(z=>z.kind==='airborne'));
 return showLane;
}
