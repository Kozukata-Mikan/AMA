import {fallPlan,lossWindowMs} from './loss-clock.js';
// A film is a view over one committed, observer-filtered phase. Never read
// the battle store, infer targets, or write a presentation clock to the save.
import {chartBasis,chartLens} from './engagement-geography.js';
import {locale} from '../js/locale.js';
import {representativeSalvo,salvoKey} from './representative-salvo.js?v=5930r45';

const labels={
 overview:['全景','全景','Overview'],opening:['発射','开火','Opening'],
 strike:['航空攻撃','空中打击','Air strike'],air:['航空戦','空战','Air'],sea:['海戦','海战','Naval'],ground:['陸戦','陆战','Ground'],
 volley:['交戦','交火','Exchange'],ray:['光線','射线','Beam'],
 torpedo:['水中兵器','水下武器','Underwater'],ascent:['弾道弾発射','弹道发射','Ascent'],
 heavy:['慣性（大型）','惯性（大型）','Heavy'],return:['再突入','再入','Reentry'],
 closing:['終景','收镜','Aftermath']
};
const unit=v=>Math.min(1,Math.max(0,v));
const lerp=(a,b,t)=>a+(b-a)*t;
const ease=v=>{v=unit(v);return v*v*(3-2*v)};
const atClock=ms=>ms<1242?ms*.7/1242:.7+(ms-1242)*.3/1058;
const sighted=u=>u?.observationLevel==='identified'&&!u.symbol?.shadow;
const lost=u=>u.status==='destroyed'||u.status==='sunk'||u.status==='rebuilding';
const groupKey=s=>s.blast?'area:'+s.blast.index:salvoKey(s);
const empty=[];
const flashLead=.045*1242/.7;
function typeOf(s,a,b){
 if(s.underwater)return 'torpedo';
 if(s.large)return s.pendingImpact?'ascent':s.reentry?'return':'heavy';
 if(s.kind==='ray')return 'ray';
 if(a.branch==='air'||b.branch==='air'||s.ram)return 'air';
 if(a.navalKind==='land'||b.navalKind==='land'||a.branch==='army'||b.branch==='army'||b.branch==='building')return 'ground';
 if(b.branch==='navy')return 'sea';
 return 'volley';
}
function travel(key,count){
 switch(key){
 case 'ray':return count>1?2700:1950;
 case 'torpedo':return 3250;
 case 'ascent':case 'return':return 3200;
 case 'heavy':return 4210;
 default:return 2200+Math.min(950,Math.round(Math.sqrt(count)*77));
 }
}
function duration(key,s){
 if(key==='ray')return 1080;
 if(key==='torpedo')return 2140;
 if(key==='heavy')return 3240;
 if(key==='ascent'||key==='return')return 2300;
 return s.kind==='computer'||s.kind==='lobbed'?1280:1040;
}

// Representative lanes can share an observed salvo, or one blast may stand
// for several journal rows. Index once so playback never scans the log.
function clocks(raw,visual,lanes,shots){
 const byEvent=new Map(),byGroup=new Map();
 const lookup=e=>byEvent.has(e)?byEvent.get(e):byGroup.get(groupKey(e));
 for(const [i,s] of shots.entries()){
  const range=s.timing&&{start:s.timing.start,arrival:s.timing.arrival,index:i};
  if(!s.eligible)byEvent.set(lanes[i],range);
  if(!range||(!s.eligible&&!s.blast))continue;
  const key=groupKey(s),old=byGroup.get(key);
  if(!old)byGroup.set(key,range);
  else{
   old.start=Math.min(old.start,range.start);
   old.arrival=Math.max(old.arrival,range.arrival);
  }
 }
 for(const [i,e] of raw.entries())if(visual[i])byEvent.set(visual[i],lookup(e));
 const launchClock=e=>{
  const r=lookup(e);
  if(r)return atClock(r.start-(shots[r.index].kind==='ray'||e.reentry?0:flashLead));
 };
 const resultClock=e=>{
  const r=lookup(e);
  if(r&&!e.pendingImpact)return atClock(r.arrival);
 };
 return {launchClock,resultClock,eventTime:lookup};
}

// Bound the number of camera cuts by the types of action in the phase.
// Keep the entire timeline seekable and never create a firing or return leg.
export function directEngagement(raw,spatial,visual=raw){
 const units=new Map(spatial.map(u=>[u.instanceId??u.id,u]));
 const lanes=representativeSalvo(raw,spatial);
 const actions=new Map(),tracks=[];
 let visible=0;
 for(const [i,s] of lanes.entries()){
  const a=units.get(s.actorId),target=units.get(s.targetId);
  const b=s.blast?.center??target;
  if(!sighted(a)||!b||(!s.blast&&!sighted(target))||(s.skipFlash&&!s.ram)||
     (s.pendingImpact&&!s.large))continue;
  const key=typeOf(s,a,b);
  const ids=[s.actorId];
  if(sighted(target)&&target!==a)ids.push(s.targetId);
  // Choose a readable axis among disclosed paths. Reports and damage
  // totals do not change the shot order, avoiding an early outcome cue.
  const flat=Math.hypot(b.x-a.x,b.y-a.y);
  if(!Number.isFinite(flat))continue;
  const score=(s.slot?0:2)+(s.railgun?2:0)+Math.min(1,flat*.028)
    +flat/(1+flat+Math.abs((a.z??0)-(b.z??0)));
  const row={a,b,ids,i,key,score};
  tracks[i]=row;
  if(!actions.has(key))actions.set(key,[]);
  actions.get(key).push(row);
  visible++;
 }
 const chapters=[],shots=lanes.slice();
 const crowd=visible>=16||spatial.filter(sighted).length>=12;
 const quick=actions.get('air')?.some(r=>lanes[r.i].passShot);
 // Aircraft support in the same engagement keeps its own travel time.
 // Only the actual squad exchange gets the short crossing window.
 if(quick){
  const air=actions.get('air'),strikes=air.filter(r=>!lanes[r.i].passShot);
  if(strikes.length){
   actions.set('air',air.filter(r=>lanes[r.i].passShot));
   actions.set('strike',strikes);
  }
 }
 const soloPass=quick&&actions.size===1;

 let cursor=0,last=quick?0:1242,final=null,first=null;
 function add(key,ms,subject=null){
  chapters.push({at:cursor,end:cursor+ms,key,label:labels[key][locale==='en'?2:locale==='zh'?1:0],subject});
  cursor+=ms;
 }
 const serial=['air','strike','sea','ground','volley','ray','torpedo','ascent','heavy','return'];
 const lastKey=serial.findLast(key=>actions.has(key));
 const offset=quick?(crowd?1170:788):crowd?1480:1190;
 add(crowd||!visible?'overview':'opening',visible?offset:1242);
 for(const key of serial){
  const rows=actions.get(key);
  if(!rows)continue;
  if(key==='air'&&quick){
   // Reserve a single cut for the crossing, then stay with the contact.
   // Independent squadrons overlap. A later return shot waits for its
   // actual predecessor and never creates a new engagement.
   const pick=rows.reduce((r,v)=>{
    const rank=x=>{
     const meta=lanes[x.i].passShot;
     return meta?(meta.kill?10:0)+(meta.wave===2?3:0)-Math.abs(x.b.y-x.a.y)*.025+(x.a.side==='ally'?.15:0):0;
    };
    return rank(v)>rank(r)?v:r;
   });
   first??=pick;final=pick;
   for(const row of rows){
    const s=lanes[row.i],pulse=s.passShot||{wave:0,j:0};
    const start=(crowd?640:825)+pulse.wave*318+(pulse.j%3)*31+(pulse.counter?81:0);
    const arrival=start+(crowd?212:236)+(pulse.kill?24:0);
    shots[row.i]={...s,timing:{mass:true,start,arrival},featured:row===pick};
    last=Math.max(last,arrival);
   }
   add(key,Math.max(780,last+355-cursor),pick);
   continue;
  }
  const span=travel(key,rows.length);
  const priority=r=>r.score+(lanes[r.i].hits&&lost(r.b)?(r.b.navalKind==='air'?9:5):0);
  const focus=rows.reduce((best,r)=>priority(r)>priority(best)?r:best);
  first??=focus;
  const count=rows.length;
  // For a counter-beam, show the first opposing discharge at full detail
  // without making rapid-fire turrets generate an extra camera cut each.
  const reply=key==='ray'&&rows.find(r=>r.a.side!==focus.a.side);
  final=reply||focus;
  const order=[focus];
  if(reply)order.push(reply);
  for(const r of rows)if(r!==focus&&r!==reply)order.push(r);
  const sole=actions.size===1;
  for(const [j,r] of order.entries()){
   const s=lanes[r.i];
   const featured=j===0||r===reply||key==='torpedo'&&j<3;
   const flight=duration(key,s);
   const normal=key==='sea'||key==='air'||key==='strike'||key==='ground'||key==='volley';
   const lead=normal&&!crowd&&cursor===offset?-230:key==='ray'?138:310;
   let start;
   if(!j)start=cursor+lead;
   else if(r===reply)start=cursor+1100;
   else if(featured)start=cursor+lead+j*125;
   else{
    // Golden-ratio spacing interleaves adjacent members of a battery.
    // The synthetic phase is deterministic across replay and seeking.
    const width=normal?Math.min(sole?1040:1340,span*.49):290;
    const head=normal&&crowd?-460:normal?-145:85;
    start=cursor+head+Math.round((j*.61803398875%1)*width);
   }
   const dt=featured?flight:normal?Math.round(flight*(.70+.24*(j*17%29)/29)):flight;
   const arrival=start+dt;
   const missing=!s.hits&&!s.blast&&!s.ram&&!s.pendingImpact;
   const spread=(s.spread?Math.sign(s.spread):j%2?1:-1)*(.18+.036*(j%5));
   shots[r.i]={...s,timing:{mass:true,start,arrival},...(featured?{featured:true}:{}),
     ...(missing?{spread}:{} )};
   last=Math.max(last,arrival);
  }
  // Allow the second ignition to read before the next weapon family.
  // One bounded extension per featured exchange, never per casualty.
  let extra=0;
  if(key!==lastKey&&lost(final.b)){
   const hold=lossWindowMs(final.b);
   if(hold>0)for(const r of rows){
    const s=shots[r.i];
    if(r.b===final.b&&s.hits&&!s.pendingImpact&&!s.blast)
      extra=Math.max(extra,Math.min(620,s.timing.arrival+hold-220-(cursor+span)));
   }
  }
  add(key,span+extra,focus);
  // Let the first impact read before cutting to the return beam. At most
  // one reverse shot per exchange, even if both fleets carry many beams.
  if(reply)chapters.at(-1).reverse={at:shots[focus.i].timing.arrival+142,subject:reply};
 }
 if(!crowd)chapters[0].subject=first;
 // Keep the last impact in the picture. Only after all the observed hits
 // and sink animations can we cut back to a surviving participant. This
 // avoids a long hold on empty water and never previews a casualty.
 const timing=clocks(raw,visual,lanes,shots);
 let survivor=null,readUntil=0;
 for(const row of tracks){
  if(!row||!lost(row.b))continue;
  const s=shots[row.i];
  if(!s.hits||s.pendingImpact||s.blast)continue;
  const hold=lossWindowMs(row.b);
  if(hold)readUntil=Math.max(readUntil,(timing.eventTime(s)?.arrival??s.timing.arrival)+hold);
  if(row.a.projectileState||lost(row.a)||row.a.side===row.b.side)continue;
  if(!survivor||s.timing.arrival>shots[survivor.i].timing.arrival)survivor=row;
 }
 if(soloPass&&!lost(first.a))survivor=first;
 // Reserve actual screen time for the returning formation. Its run-in and
 // exchange keep their frame times. Concurrent losses share one tail.
 const reverseAt=Math.max(cursor,readUntil,soloPass?
   Math.max(last+1050,shots[first.i].timing.arrival+1450):last+1100);
 const outroMs=soloPass?1190:survivor?.a.branch==='air'?1390:1470;
 const nominal=soloPass?Math.max(last+1810,shots[first.i].timing.arrival+2080):
   Math.max(last+2460,cursor+1430);
 const durationMs=Math.max(nominal,survivor?reverseAt+outroMs:readUntil+450);
 add('closing',durationMs-cursor,final);
 if(survivor)chapters.at(-1).reverse={at:reverseAt,subject:survivor};
 const points=spatial.slice();
 for(const shot of shots)if(shot.blast?.center)points.push(shot.blast.center);
 const aim=makeAim(shots,tracks,chapters,timing,crowd,points);
 return {shots,last,mainMs:last+1058,durationMs,chapters,mass:!!visible,
   staggered:!!visible,aim,...timing};
}

// Use the same Three objects (and hence the same coordinate frame) as the
// active receiver. The software renderer and WebGL use this exact camera.
function makeAim(shots,tracks,chapters,timing,crowd,points){
 const basis=chartBasis();
 let lens,sourcePose,targetPose;
 let holder,camera,target,sample,widePosition,wideTarget,aspect;
 let chapter=chapters[0];
 return function aim(viewer,ms,mode='auto',reviewEvent=null){
  if(!viewer?.camera)return empty;
  if(mode==='manual'){lens?.reset();return empty}
  if(viewer!==holder||aspect!==viewer.camera.aspect){
   if(viewer===holder)viewer.home?.();
   holder=viewer;
   camera=viewer.camera;
   target=viewer.controls.target;
   aspect=camera.aspect;
   sample=target.clone();sourcePose=target.clone();targetPose=target.clone();
   lens=camera.projectionMatrix&&points.length?chartLens(viewer,points,basis):null;
   widePosition=camera.position.clone();wideTarget=target.clone();
  }
  if(!chapter||ms<chapter.at||ms>=chapter.end)
    chapter=chapters.find(c=>ms<c.end)??chapters.at(-1);
  const review=reviewEvent&&timing.eventTime(reviewEvent);
  const reversing=chapter.reverse&&ms>=chapter.reverse.at;
  const track=review?tracks[review.index]:reversing?chapter.reverse.subject:chapter.subject;
  // Match the chart before cutting to a close-up. The player can hold
  // this projection at any point with the wide-view control.
  const intro=!reviewEvent&&(chapter.key==='overview'||(chapter.key==='opening'&&ms<(track&&shots[track.i].passShot?365:540)));
  if(lens&&(mode==='wide'||intro||!track)){
   const p=mode!=='wide'&&chapter.key==='overview'&&track==null ? .32*ease((ms-580)/900) : 0;
   lens.apply(p);
   return empty;
  }
  lens?.reset();
  if(!track||mode==='wide'){
   target.copy(wideTarget);camera.position.copy(widePosition);
   if(track==null&&chapter.key==='overview'&&mode==='auto'&&!reviewEvent){
    const offset=1-ease(ms/chapter.end);
    const distance=widePosition.distanceTo(wideTarget);
    camera.position.addScaledVector(camera.up,offset*distance*.095);
    camera.position.lerp(target,-.11*offset);
   }
   camera.lookAt(target);camera.updateMatrixWorld();
   return empty;
  }
  const {a,b,i,ids,key}=track,shot=shots[i],{start,arrival}=shot.timing;
  const open=!review&&chapter.key==='opening';
  const finish=!review&&chapter.key==='closing'&&reversing;
  const progress=unit((ms-start)/(arrival-start));
  const rise=ease(progress),land=ease((ms-arrival)/1420);
  const tail=ease((ms-arrival-1120)/1410);
  const slide=unit((ms-start+460)/(arrival-start+1680));
  // Look up the same analytic pose used for meshes and weapon endpoints.
  const src=a.branch==='air'&&viewer.airPosition?.(shot.actorId,sourcePose,ms);
  const dst=!shot.blast&&b.branch==='air'&&viewer.airPosition?.(shot.targetId,targetPose,ms);
  const ax=src?src.x:a.x,ay=src?src.y:a.z??0,az=src?src.z:a.y;
  const bx=dst?dst.x:b.x,by=dst?dst.y:b.z??0,bz=dst?dst.z:b.y;
  const dx=bx-ax,dy=by-ay,dz=bz-az,ground=Math.hypot(dx,dz);
  const gap=Math.hypot(ground,dy);
  const m=Math.max(.025,viewer.modelScale||gap*.013);
  // Keep the action axis stable through a counter-shot. Coincident units
  // and vertical launches use a deterministic off-axis left-hand view.
  // Frame each exchange from the chart-facing side of its axis. Keep
  // the corner case of a due-vertical screen bearing stable on return fire.
  // When opposing flights pass through each other the instantaneous
  // separation reverses. Preserve the axis chosen at first contact.
  const cross=shot.passShot||a.pass;
  const framingX=cross?b.x-a.x:dx,framingZ=cross?b.y-a.y:dz;
  const base=Math.hypot(framingX,framingZ);
  const right=framingX*basis.c-framingZ*basis.s;
  const hand=Math.sign(Math.abs(right)>1e-7?right:framingX*basis.s+framingZ*basis.c)||1;
  const vx=base>.0001?framingX/base:0;
  const vz=base>.0001?framingZ/base:1;
  const fit=1/Math.min(1,Math.max(.35,aspect*.68));
  const air=b.branch==='air',coast=b.branch==='army'||b.branch==='building';
  const high=key==='ascent'||key==='heavy'||key==='return';
  const spread=Math.max(gap*.016,m);
  const close=Math.max(m*(air?11.3:coast||b.navalKind==='land'?13.6:10.5),(shot.blast?.radius??0)*2.75,1.28);
  // Aim slightly above the surface. Read the target against water or ground
  // while leaving room above tall superstructures for smoke and spray.
  let cx=bx,cy=by+m*.5,cz=bz;
  let radius=close,elevation=.40,angle=0;
  if(open||finish){
   // Ease to rest just before the receiver changes signal. The camera
   // continues tracking a moving squadron throughout this brief hold.
   const opening=finish?1-ease((ms-chapter.reverse.at)/(chapter.end-chapter.reverse.at-135)):ease(ms/chapter.end);
   cx=ax+vx*m*.89;cy=ay+m*.5;cz=az+vz*m*.89;
   radius=m*(a.branch==='navy'?8.9:7.8)*(1.18-.18*opening);
   angle=-.52+.32*opening;
   elevation=(a.branch==='air'?.42:.29)-.084*opening;
   if(a.pass){
    const dir=(a.heading??90)*Math.PI/180;
    cx=ax+Math.sin(dir)*m*1.45;cz=az-Math.cos(dir)*m*1.45;
    radius=m*(finish?10.9:9.6)*(1.13-.13*opening);
    angle=(finish?.38:-.50)+.31*opening;elevation=.65-.18*opening;
   }
  }else if(high){
   const focus=ease((progress-.03)/.15)*(1-ease((progress-.74)/.25));
   const p=viewer.trackShot?.(i,sample,ms);
   if(p){
    cx=p.x;cy=p.y+m*(.58-1.65*focus);cz=p.z;
   }else{
    cx=ax+dx*progress;cy=ay+dy*progress;cz=az+dz*progress;
   }
   const distance=Math.max(m*9,gap*.16);
   radius=lerp(close,distance,focus)+close*(.23*land+.52*tail);
   angle=lerp(-.66,.38,rise)-.21*tail;
   elevation=lerp(.27,.67,rise)-.41*land+.29*tail;
   if(shot.pendingImpact){elevation=.31;radius*=1+.84*land}
  }else if(key==='torpedo'){
   const p=viewer.trackShot?.(i,sample,ms);
   const follow=ease((progress-.11)/.36)*(1-ease((progress-.58)/.40));
   const along=.12+.87*rise;
   cx=lerp(ax+dx*along,p?.x??ax+dx*progress,follow);
   cz=lerp(az+dz*along,p?.z??az+dz*progress,follow);
   cy=Math.max(0,ay+dy*rise)+.29*m;
   radius=Math.max(m*8.4,gap*.50*(1-follow*.68))*(1-.22*land)+m*tail*3;
   radius=Math.max(radius,close*(.86+.17*land));
   angle=-.74+.83*rise-.18*land;
   elevation=.60+.16*rise-.37*land+.12*tail;
  }else{
   // A beam needs both endpoints in frame at discharge. In artillery
   // volleys, land on the receiving side just ahead of the first splash.
   const ray=key==='ray';
   const hold=ray&&!review&&chapter.key==='ray'&&chapter.reverse&&!reversing;
   const settle=shot.passShot?ease((ms-start-35)/(arrival-start+135)):hold?0:ray?ease((ms-arrival)/720):ease((progress-.28)/.70);
   const along=lerp(.45+.055*slide,1,settle);
   cx=ax+dx*along;cy=ay+dy*along+m*(.38+(shot.kind==='lobbed'?1.26:0)*(1-settle));cz=az+dz*along;
   const frame=Math.max(close*1.38,ground*(.83+.10*fit)+m*6,Math.abs(dy)*2.15+m*5);
   radius=lerp(frame,close,settle)+close*tail*.69;
   if(shot.passShot){
    radius+=m*(crowd?5:6.8)*(1-ease((ms-arrival)/410));
    // Let the survivors cross frame while the target loses altitude.
    const drift=1-ease((ms-arrival-50)/230);
    if(ms>=arrival)cy+=m*.46*drift;
   }
   elevation=lerp(.47,air?.78:coast?.68:.34,settle)+.14*tail;
   angle=-.26+.38*slide+.16*tail;
   if(ray)elevation=.29+.20*tail;
  }
  // A stable, gently receding terminal framing works for misses and
  // launches too. Never pan towards an unobserved future destination.
  if(!open&&!finish&&(air||b.navalKind==='air')&&lost(b)&&shot.hits&&b.replayHitMs!=null&&ms>=b.replayHitMs){
   const height=by-(b.surface??0),{time,distance}=fallPlan(b,height,m);
   const f=unit((ms-b.replayHitMs)/(time*1000)),theta=(b.heading??0)*Math.PI/180;
   const d=distance*f*(1.27-.27*f);
   cx+=Math.sin(theta)*d;cz-=Math.cos(theta)*d;
   cy-=height*f*f;
   radius+=(air?m*4.8:m*5.6)*ease(f);
   elevation+=.09*ease(f);
  }
  if(crowd&&!high&&!open)elevation+=.09;
  radius=Math.max(1.1,radius)*fit;
  target.set(cx,cy,cz);
  const along=Math.sin(angle)*radius;
  const across=Math.cos(angle)*radius*hand;
  camera.position.set(cx+vx*along-vz*across,
   Math.max(spread*.55,cy+radius*elevation),cz+vz*along+vx*across);
  camera.lookAt(target);camera.updateMatrixWorld();
  return ids;
 };
}
