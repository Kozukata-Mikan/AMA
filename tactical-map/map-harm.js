import {word} from './focus-words.js';
// Only consume the projected observation. Presence-only fire reports have no
// level. Aggregation is a maximum, so a number never means a count of ships.
const severity = {small:1,light:1,medium:2,large:3,heavy:3,uncontrolled:4};
const description = {
 fire:[word('起火'),word('小火'),word('中火'),word('大火'),word('火势失控')],
 flooding:[word('进水'),word('轻度进水'),word('中度进水'),word('重度进水'),word('进水失控')],
 damage:[word('设备损伤')], disorder:[word('部队混乱或撤退')], smoke:[word('大破冒烟')]
};
export function readHarm(members){
 let fire=-1,water=-1,damage=false,disorder=false,smoke=false;
 for(const u of members){
  if(u.observationLevel!=='identified'||u.shipState?.status==='sunk')continue;
  if(u.observedEffects?.fire)fire=Math.max(fire,0);
  if(u.branch==='navy'&&u.shipState?.status==='heavy'&&!u.underwater)smoke=true;
  if(!u.observationOwn)continue;
  const fx=u.shipState?.effects;
  if(fx?.fire)fire=Math.max(fire,severity[fx.fire.level]||0);
  if(fx?.flooding)water=Math.max(water,severity[fx.flooding.level]||0);
  for(const slot of u.buildingState?.slots??[]){
   if(slot.effects?.fire)fire=Math.max(fire,severity[slot.effects.fire.level]||0);
  }
  if(u.equipmentState?.groups?.some(g=>g.damaged||g.destroyed))damage=true;
  if(u.armyState?.disorder)disorder=true;
 }
 if(fire<0&&water<0&&!damage&&!disorder&&!smoke)return null;
 const badges=[];
 function push(effect,level=0){
  badges.push({effect,level,title:description[effect][level],width:level?18:11});
 }
 if(fire>=0)push('fire',fire);
 if(water>=0)push('flooding',water);
 if(damage)push('damage');
 if(disorder)push('disorder');
 if(smoke)push('smoke');
 return {
  badges,
  label:(members.length>1?word('编队内最严重状态 · '):'')+badges.map(v=>v.title).join('，'),
  width:badges.reduce((sum,b)=>sum+3+b.width,-3)
 };
}
const shapes = {
 fire:'M5 .2C9.8 3 6.9 5 8 5.9Q9.1 5.2 9 3.5C12.6 8.2 9.8 12.9 5.5 13S-1 9 2.4 4Q2.2 5.8 3.6 6.5Q3 4 5 .2ZM5.8 7C3 9.4 4 11.7 5.6 11.7C7.2 11.7 8.1 10.3 5.8 7Z',
 flooding:'M5.5 .3Q6.6 2.4 9.5 6.3A4.7 4.7 0 1 1 1.5 6.3Q4.3 2.5 5.5 .3ZM2.1 8.2Q3.5 7 5.5 8.1T8.8 8V9.8Q7.2 10.9 5.4 9.8T2.1 10Z',
 damage:'M7.2 1.1L5.6 3.6L7.2 5.2L10 3.2Q10.9 7 6.7 7.8L2.7 12Q.2 12.5 .3 10L4.1 6Q3.2 1.6 7.2 1.1Z',
 disorder:'M1 1H7L5 5H10L2 13L4.5 7H0Z',
 smoke:'M1 11C-.3 8.3 1.5 6 4 6C3.2 4 6 2 7 4.2C10.2 2.6 12.4 8.2 8.2 9C9 11.3 6.4 13.5 4.5 12Z M3.4 .5A1.4 1.4 0 1 1 3.4 3.3A1.4 1.4 0 1 1 3.4 .5Z'
};
const ns='http://www.w3.org/2000/svg';
function svg(parent,tag,attributes){
 const n=document.createElementNS(ns,tag);
 for(const [key,v] of Object.entries(attributes))n.setAttribute(key,v);
 parent.append(n);return n;
}
// Work in the existing label plane, using the same scale and collision
// index. No CSS filter, text measurement or permanent animation per mark.
export function drawHarm(item,scale,index){
 const {g,alarm,pile,row}=item;
 const w=alarm.width,h=14,px=item.x*scale,py=item.y*scale;
 const hasFlag=pile?!!g.querySelector('.ml-emblem'):row.flagged;
 const gap=hasFlag?12:4;
 const high=pile?-36:-29;
 const left=-gap-w;
 const places=[[left,high],[gap,high],[-w/2,hasFlag?high-21:high-8],[left,17],[gap,17],[-w/2,32]];
 if(pile){
  const top=hasFlag?-50:-39;
  places.unshift([-w/2,top],[-w/2+9,top],[-w/2-9,top]);
 }
 if(item.inspect){
  const radius=item.inspectRadius;
  const above=-Math.round(radius*.64)-41;
  places.unshift([-w/2,above],[-w/2-10,above],[-w/2+10,above],[-w/2,-above-h]);
 }
 const clear=([x,y])=>{
  const a=px+x,b=py+y;
  return index.overlap?!index.overlap(a,b,w,h):!index.some(r=>
   a<r.a+r.w+3&&a+w+3>r.a&&b<r.b+r.h+2&&b+h+2>r.b);
 };
 const [x,y]=places.find(clear)??places[0];
 index.push({a:px+x,b:py+y,w,h});
 const strip=svg(g,'g',{class:'ml-harm-row',transform:'translate('+x+' '+y+')',role:'img','aria-label':alarm.label,'pointer-events':'none'});
 let offset=0;
 for(const {effect,level,title,width} of alarm.badges){
  const badge=svg(strip,'g',{class:'ml-harm','data-effect':effect,transform:'translate('+offset+' 0)'});
  svg(badge,'title',{}).textContent=title;
  svg(badge,'path',{d:shapes[effect],'fill-rule':'evenodd'});
  if(level){
   badge.setAttribute('data-level',level);
   svg(badge,'text',{x:11.2,y:11.3}).textContent=String(level);
  }
  offset+=width+3;
 }
}
