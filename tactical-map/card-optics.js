import {word} from './focus-words.js';
import {printSpec,drawPrint} from './model-print.js';
import {labels} from './catalog-form.js';
import {watchUnit} from './optic.js?v=5930r47b';
import {el,btn} from './workbench.js';

const outline='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" fill="none">';
const icons={
 camera:'<path d="M2 7h5l2-3h6l2 3h5v13H2z"/><circle cx="12" cy="13" r="4"/><path d="M18 10h2"/>',
 data:'<path d="M5 3h14v18H5zM8 8h8M8 12h8M8 16h4"/>',
 attack:'<circle cx="12" cy="12" r="8"/><path d="M12 1v6m0 10v6M1 12h6m10 0h6"/><circle cx="12" cy="12" r="1"/>',
 help:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>'
};
const dial='<svg class="plate-compass" viewBox="-100 -100 200 200" aria-hidden="true" fill="none" stroke="currentColor" stroke-width=".72"><circle r="87"/><circle r="77" stroke-dasharray="2 5"/><path d="M-97 0H97M0 -97V97"/>'+Array.from({length:120},(_,i)=>'<path d="M0 -87v'+(i%10===0?10:i%5===0?6:3)+'" transform="rotate('+3*i+')"/>').join('')+'</svg>';
function put(button,icon,text){
 button.innerHTML=outline+icons[icon]+'</svg>';button.append(el('span',text));button.translate=false;
}
let active=null;
export function addOptics(card,handle,store,height,reduced){
 const {root,head,foot}=card;
 const modeBox=el('section','','uc-vision');
 const camera=btn('',()=>switchTo(mode==='camera'?'data':'camera'));
 const back=btn(word('返回资料'),()=>switchTo('data'));
 back.className='uc-return';camera.className='uc-camera';
 handle.append(camera,back);
 const content=el('div','','uc-image'),hud=el('div','','uc-hud'),clock=el('span','','uc-clock');
 const label=el('span','','uc-live'),guide=el('div','','uc-manual');
 hud.append(label,clock);modeBox.append(content,hud,guide);root.insertBefore(modeBox,foot);
 modeBox.translate=back.translate=false;
 let thumbnail,thumbnailViews;
 let mode='data',stop=null,u,s,spec,key='',unmount=false;
 function clear(){
  if(active===deactivate)active=null;
  stop?.();stop=null;key='';
  content.replaceChildren();content.removeAttribute('data-signal');
 }
 function deactivate(){switchTo('data')}
 function dissolve(target){
  if(!reduced()&&target.isConnected)target.animate([{opacity:.3,translate:'0 6px'},{opacity:1,translate:'0 0'}],{duration:240,easing:'cubic-bezier(.2,.7,.25,1)'});
 }
 function switchTo(next){
  if(!u||unmount)return;
  if(next==='camera'&&active&&active!==deactivate)active();
  clear();mode=next;paint();
  if(mode==='data')dissolve(card.body);
 }
 function paint(){
  const live=mode==='camera',plate=mode==='plate',available=Number.isFinite(u.x)&&Number.isFinite(u.y)&&!u.aviationStored;
  const title=head.querySelector('.uc-title');
  root.dataset.cardView=mode;
  camera.hidden=!available;back.hidden=!plate;
  const labelText=live?word('资料'):word('遥望');
  if(camera.textContent!==labelText)put(camera,live?'data':'camera',labelText);
  camera.title=live?word('返回单位资料'):word('在卡内观察此单位及周边环境');
  camera.setAttribute('aria-pressed',String(live));
  let preview=title.querySelector('.uc-print');
  if(preview&&!spec){preview.remove();preview=null}
  if(spec&&!preview){
   if(!thumbnail)thumbnail=btn('',()=>switchTo(mode==='plate'?'data':'plate'));
   preview=thumbnail;preview.className='uc-print';
   if(thumbnailViews!==spec.views){drawPrint(preview,spec);thumbnailViews=spec.views}
   title.insertBefore(preview,title.lastElementChild);
  }
  if(preview){
   preview.title=plate?word('返回单位资料'):word('查看图鉴剪影');
   preview.setAttribute('aria-label',preview.title);preview.setAttribute('aria-pressed',String(plate));
  }
  if(mode==='data')return;
  clock.textContent=live?'DAY '+String(s.environment.day).padStart(2,'0')+'   '+s.environment.time:({navy:word('舰船'),air:word('航空机'),army:word('陆军')})[spec.branch];
  const signature=JSON.stringify([mode,u.instanceId,plate?spec.key:'']);
  if(key===signature)return;
  clear();key=signature;guide.replaceChildren();modeBox.dataset.kind=live?'camera':'model';
  if(live){
   active=deactivate;
   label.textContent=word('遥望 · 实时');guide.textContent=word('拖动旋转　·　滚轮缩放　·　双击复位');
   stop=watchUnit(content,{store,id:u.instanceId,height});
   if(!reduced()){
    // The receiver settles only once, after the first usable observation.
    const beam=el('i','','uc-flash');content.append(beam);
    const pulse=beam.animate([{opacity:0,scale:'1 .01'},{opacity:.75,scale:'1 .1',offset:.28},{opacity:.26,scale:'1 1',offset:.63},{opacity:0,scale:'1 1'}],{duration:290,easing:'ease-out'});
    pulse.onfinish=()=>beam.remove();
   }
  }else{
   const image=el('div','','plate-hull'),scale=el('div','','plate-scale');
   const tabs=el('div','','print-source');
   label.textContent=word('图鉴剪影');
   const list=spec.branch==='army'?['angle','side','top']:['side','top'];
   function draw(direction){
    if(image.dataset.view===direction)return;
    image.dataset.view=direction;
    drawPrint(image,spec,direction);
    for(const button of tabs.children)button.setAttribute('aria-pressed',String(button.dataset.view===direction));
    dissolve(image);
   }
   for(const view of list){
    const control=btn(word(labels[view]),()=>draw(view));
    control.dataset.view=view;control.title=word(labels[view]);
    tabs.append(control);
   }
   content.innerHTML=dial;content.append(image,scale);
   guide.replaceChildren(tabs);draw(spec.preferred);
  }
 }
 function refresh(unit,scene,own,hostile){
  u=unit;s=scene;spec=printSpec(unit);
  const placed=!u.aviationStored&&Number.isFinite(u.x)&&Number.isFinite(u.y);
  if((mode==='plate'&&!spec)||(mode==='camera'&&!placed)){clear();mode='data'}
  paint();
  if(placed&&(own||hostile)){
   const choice=btn('',()=>document.dispatchEvent(new CustomEvent(own?'ama-support-designate':'ama-designate',{detail:{id:u.instanceId}})));
   choice.className=own?'uc-aid':'uc-target';
   put(choice,own?'help':'attack',own?word('支援对象'):word('选为目标'));
   choice.title=own?word('选为支援对象，查看支援范围与可用单位'):word('在地图上查看能攻击此目标的单位和编队');
   foot.append(choice);
  }
 }
 function refreshPrint(){
  if(!unmount&&u&&!spec&&(spec=printSpec(u)))paint();
 }
 return {refresh,refreshPrint,dispose(){unmount=true;clear()}};
}
