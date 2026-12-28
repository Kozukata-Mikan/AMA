import {lightLayer} from './focus-light.js?v=5930r44';
import {flightPoint} from './guidance-art.js';
import {getGuidanceKind} from './weapon-profile-runtime.js?v=visual-support-bridge-1';
import {drawUnitIcon} from './unit-icon-renderer.js?v=5922';
import {district} from './focus-scenery.js';
const set=(el,attrs)=>{for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);return el};
function add(parent,tag,attrs={}){
  const el=set(document.createElementNS('http://www.w3.org/2000/svg',tag),attrs);
  parent.append(el);return el;
}
const at=p=>'translate('+p.x+' '+p.y+')';

const clamp=f=>Math.max(0,Math.min(1,f));
export function focusScene(svg,units,events,project,options={}){
  const byId=new Map(units.map(u=>[u.id,u]));
  const pos=u=>project(u.x,u.y,u.z);
  const world=add(svg,'g',{'pointer-events':'none',class:'focus-replay'});
  let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;
  function include(p){x0=Math.min(x0,p.x);x1=Math.max(x1,p.x);y0=Math.min(y0,p.y);y1=Math.max(y1,p.y);return p}
  for(const u of units){include(pos(u));include(project(u.x,u.y,u.surface??0))}
  const paths=events.map(e=>{
    const a=byId.get(e.actorId),b=e.blast?.center??byId.get(e.targetId);
    const kind=getGuidanceKind(e.guidance)??{id:'direct'};
    const points=Array.from({length:33},(_,i)=>include(pos(flightPoint(a,b,kind,i/32))));
    if(e.blast)for(let i=0;i<4;i++)include(project(b.x+e.blast.radius*Math.cos(i*Math.PI/2),b.y+e.blast.radius*Math.sin(i*Math.PI/2),b.z));
    return {a,b,points,kind,e};
  });
  const span=Math.max(100,x1-x0,y1-y0),pad=span*.16;
  const bounds=[x0-pad,y0-pad,x1-x0+2*pad,y1-y0+2*pad].join(' ');
  const scale=options.scale??span/690;
  if(options.fit!==false)svg.setAttribute('viewBox',bounds);
  const terrain=add(world,'g'),symbols=add(world,'g');
  const active=new Set(events.flatMap(e=>[e.actorId,e.targetId]));
  const markers=units.map(u=>{
    const p=pos(u),base=project(u.x,u.y,u.surface??0);
    const anchor=add(symbols,'g',{transform:at(p),color:u.color});
    const known=!['shadow','classified'].includes(u.observationLevel);
    if(known&&u.branch==='building')district(add(terrain,'g',{transform:at(p)}),u,u.z,project);
    if(base.y!==p.y){
      add(anchor,'path',{d:'M0 0L0 '+(base.y-p.y),stroke:u.color,'stroke-width':scale,opacity:.36});
      add(anchor,'ellipse',{cy:base.y-p.y,rx:7*scale,ry:3*scale,stroke:u.color,fill:'none','stroke-width':scale});
    }
    const icon=add(anchor,'g',{transform:'scale('+scale+')'});
    const body=add(icon,'g',{transform:'scale(2.3)'});
    if(known)drawUnitIcon({...u,filled:false},body);
    else add(body,'ellipse',{rx:5,ry:3,stroke:'#bbc1ce',fill:'none'});
    const name=add(icon,'text',{x:13,y:24,fill:'#b0c5d5','font-size':12,'font-family':'system-ui,sans-serif',stroke:'#070e18','stroke-width':2.4,'paint-order':'stroke'});
    const engaged=active.has(u.id);
    const zLabel=add(icon,'text',{x:13,y:38,fill:u.color,'font-size':10,'font-family':'monospace'});
    if(known&&u.z)zLabel.textContent='Z '+(u.z>0?'+':'')+u.z;
    name.textContent=u.name;
    const smoke=add(icon,'g'),flame=add(icon,'path',{fill:'#ffb245',d:'M-4 0Q-5 -7 2 -15L1 -7L5 -9Q7 1 -4 0'});
    const water=add(icon,'path',{d:'M-10 7q5 -4 10 0t10 0m-20 4q5 -4 10 0t10 0',stroke:'#73ceff',fill:'none','stroke-width':1.6});
    const wreck=add(icon,'path',{d:'M-8 -8L8 8M8 -8L-8 8',stroke:'#ff655e','stroke-width':2.5});
    const lean=zone=>{
      const len=({front:.44,'middle-1':.19,'middle-2':-.07,rear:-.24,tail:-.33})[zone]??0;
      const r=len*24*(1+(u.sizeLevel-1)*.5)*.275*2.3,angle=(u.heading??0)*Math.PI/180;
      if(!r)return '';
      const v=project(u.x+r*Math.sin(angle),u.y-r*Math.cos(angle),u.z);
      return 'translate('+(v.x-p.x)+' '+(v.y-p.y)+') ';
    };
    const zones=[lean(u.beforeZone),lean(u.zone)];
    const puffs=Array.from({length:7},(_,i)=>add(smoke,'circle',{fill:i%2?'#33404f':'#060811'}));
    return t=>{
      const dim=clamp(t*12)*clamp((1-t)*5);
      anchor.style.opacity=String(engaged?.92+.08*dim:.8-.42*dim);
      name.style.opacity=String(.94-.24*dim);
      const status=t<.59?u.beforeStatus:u.status;
      const lost=known&&['sunk','destroyed','rebuilding'].includes(status);
      const f=lost?clamp((t-.59)/.36):0;
      const fall=u.branch==='air'||u.navalKind==='air';
      const dy=fall?(base.y-p.y)*f*f:u.branch==='navy'&&u.navalKind!=='land'?f*24*scale:0;
      set(icon,{transform:'translate(0 '+(fall?dy:0)+') scale('+scale+')'});
      set(body,{opacity:1-f,transform:'translate(0 '+(fall?0:dy/scale)+') scale(2.3)'});
      wreck.style.display=f===1?'':'none';
      const burning=known&&(t<.59?u.beforeFire:u.fire)&&f<1;
      flame.style.display=burning?'':'none';
      const zone=zones[t<.59?0:1];
      const size=(t<.59?u.beforeSevere:u.severe)?1.65:1;
      if(burning)set(flame,{transform:zone+'scale('+size+' '+size*(.9+.22*Math.sin(t*140))+')'});
      water.style.display=known&&(t<.59?u.beforeFlood:u.flood)&&f<1?'':'none';
      const heavy=known&&(burning||status==='heavy'||(fall&&lost))&&f<1;
      smoke.style.display=heavy?'':'none';
      if(heavy)set(smoke,{transform:burning?zone:""});
      if(heavy)puffs.forEach((el,i)=>{
        const q=(t*3+i/7)%1;
        set(el,{cx:q*15,cy:-6-q*28-(fall?dy/scale*q*.6:0),r:3+q*7,opacity:.47-q*.46});
      });
    }
  });
  const light=lightLayer(world,paths,project);
  return {bounds,hide:light.hide,paint(t,tail){light.paint(t,tail);for(const update of markers)update(t)},remove(){light.remove();world.remove()}};
}
