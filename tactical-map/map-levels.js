export function mapLevel(scale,lock='auto'){
 return lock==='auto'?(scale<.4?0:scale<1.2?1:scale<4?2:3):Number(lock);
}
export const category=u=>u.snapshot?.special?'special':u.branch;
export function formations(scene){
 const byId=new Map(scene.instances.map(u=>[u.instanceId,u]));
 const groups=new Map(scene.groups.map(g=>[g.id,g]));
 return u=>{
  if(['shadow','classified'].includes(u.observationLevel)||u.branch==='building')return [];
  const a=u.aircraftState,host=byId.get(a?.hostId??a?.sortieHomeId),fid=a?.formationId;
  const path=[],seen=new Set();
  function chain(key){
   while(key&&groups.has(key)&&!seen.has(key)){
    const g=groups.get(key);seen.add(key);path.push(g);key=g.parentId;
   }
  }
  if(fid&&!groups.has(fid))path.push({id:JSON.stringify(['flight',host?.instanceId??u.side,fid]),name:fid});
  chain(fid);chain(u.groupId);
  if(host&&(!path.length||path.every(g=>g.kind==='cluster'||g.id===fid||!groups.has(g.id))))chain(host.groupId);
  return path;
 };
}
// Keep outlying detachments separate, including aircraft of the same wing.
export function aggregate(rows,level){
 const singles=[],groups=new Map();
 const teams=level===0?aggregate(rows,1).piles.map(c=>c.rows):rows.map(r=>[r]);
 if(level===0)singles.push(...rows.filter(r=>!r.path.length||r.lost));
 for(const team of teams){
  const row=team[0];
  const {u,path}=row,g=level===0?path.at(-1):path[0];
  if(level>1||!g||row.lost){singles.push(row);continue}
  const key=JSON.stringify([g.id,u.side,category(u),row.locked]);
  if(!groups.has(key))groups.set(key,[]);
  const cells=groups.get(key);
  let cell=cells.find(c=>Math.hypot(c.first.u.x-u.x,c.first.u.y-u.y)<=(level===0?250:100));
  if(!cell){cell={first:row,group:g,rows:[]};cells.push(cell)}
  cell.rows.push(...team);
 }
 return {singles,piles:[...groups.values()].flat().map(c=>{
  const flagship=c.rows.find(r=>r.u.isOverallFlagship)??c.rows.find(r=>r.u.isFormationFlagship);
  const avg=k=>c.rows.reduce((sum,r)=>sum+r[k],0)/c.rows.length;
  return {...c,x:flagship?.x??avg('x'),y:flagship?.y??avg('y'),rep:flagship??c.first};
 })};
}
// Screen-space bins bound collision searches without changing label order.
export function labelIndex(rects){
 if(rects.length<96)return rects;
 const cells=new Map(),wide=[];
 function scan(a,b,w,h,visit){
  const x0=Math.floor(a/96),x1=Math.floor((a+w)/96);
  const y0=Math.floor(b/64),y1=Math.floor((b+h)/64);
  for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++)if(visit(x+','+y))return true;
  return false;
 }
 function push(r){
  if(r.w>1536||r.h>1024){wide.push(r);return}
  scan(r.a,r.b,r.w,r.h,key=>{
   if(!cells.has(key))cells.set(key,[]);
   cells.get(key).push(r);
  });
 }
 rects.forEach(push);
 return {push,overlap(a,b,w,h,hit){
  if(w>1536||h>1024){
   for(const bucket of cells.values())if(bucket.some(hit))return true;
   return wide.some(hit);
  }
  return wide.some(hit)||scan(a-3,b-2,w+6,h+4,key=>cells.get(key)?.some(hit));
 }};
}

// A caption is anchored on the left, right, or middle of its box. Widening
// it never frees a slot that was already blocked at the minimum width.
// Probe without reserving space before creating SVG text for a crowded field.
export function placeLabel(x,y,w,h,taken,priority,room=false,reserve=true){
 const offsets=room?[[34,-h-22],[-w-34,-h-22],[34,22],[-w-34,22],[24,-h-8],[-w-24,-h-8],[14,8],[-w-14,8]]:[[14,-h-8],[14,8],[-w-14,-h-8],[-w-14,8],[-w/2,-h-32],[-w/2,32],[38,-h-34],[-w-38,-h-34]];
 for(const [dx,dy] of offsets){
  const a=x+dx,b=y+dy;
  const hit=r=>a<r.a+r.w+3&&a+w+3>r.a&&b<r.b+r.h+2&&b+h+2>r.b;
  if(taken.overlap?taken.overlap(a,b,w,h,hit):taken.some(hit))continue;
  if(reserve)taken.push({a,b,w,h});
  return [dx,dy];
 }
 return priority?offsets[0]:null;
}
export function inBand(u,z,p){
 const surface=['building','army'].includes(u.branch)||u.snapshot?.naval?.kind==='land';
 switch(p.band){
 case 'high':return !surface&&z>=80;
 case 'mid':return !surface&&z>=30&&z<80;
 case 'low':return !surface&&z>0&&z<30;
 case 'land':return surface||z===0;
 case 'sea':return !surface&&z<=0;
 case 'under':return !surface&&z<0;
 case 'custom':return z>=Math.min(p.min,p.max)&&z<=Math.max(p.min,p.max);
 default:return true;
 }
}

export function subtype(u){
 if(['shadow','classified'].includes(u.observationLevel)||u.snapshot?.special)return null;
 if(u.branch==='air')return 'plane-'+u.snapshot.aircraft?.type;
 if(u.branch==='navy')return 'ship-'+(u.snapshot.naval?.kind??(u.underwater?'submarine':'surface'));
 if(u.branch==='building')return 'site-'+u.snapshot.building?.kind;
 return null;
}

// On a translation the contents of an unchanged clip set can stay composited.
// Cache the padded bounds, not unit objects or unrevealed coordinates.
export function panWindow(left,top,right,bottom){
 const rows=[];
 function inside(x,y,pad){
  return x>=left-pad&&x<=right+pad&&y>=top-pad&&y<=bottom+pad;
 }
 return {
  add(x,y,pad){
   const visible=inside(x,y,pad);
   rows.push({x,y,pad,visible});return visible;
  },
  changed(dx,dy){
   for(const r of rows)if(r.visible!==inside(r.x+dx,r.y+dy,r.pad))return true;
   return false;
  }
 };
}
