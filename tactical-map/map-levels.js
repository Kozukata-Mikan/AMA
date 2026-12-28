export function mapLevel(scale,lock='auto'){
 return lock==='auto'?(scale<.4?0:scale<1.2?1:scale<4?2:3):Number(lock);
}
export const category=u=>u.snapshot?.special?'special':u.branch;
export function formations(scene,byId=new Map(scene.instances.map(u=>[u.instanceId,u]))){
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
// A few separated detachments are cheaper to scan directly. For larger
// formations index just their original anchors. The first matching anchor
// in input order wins, even if another bucket is closer.
function detachmentIndex(cells,range){
 const bins=new Map(),span=range*2;
 function add(i){
  const {x,y}=cells[i].first.u,key=Math.floor(x/span)*1048576+Math.floor(y/span);
  const list=bins.get(key);
  if(list)list.push(i);else bins.set(key,[i]);
 }
 for(let i=0;i<cells.length;i++)add(i);
 function find(u){
  const x=Math.floor(u.x/span),y=Math.floor(u.y/span);
  let best=cells.length;
  for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++){
   const list=bins.get((x+dx)*1048576+(y+dy));
   if(!list)continue;
   for(const i of list){
    if(i>=best)break;
    const at=cells[i].first.u;
    if(Math.hypot(at.x-u.x,at.y-u.y)<=range){best=i;break}
   }
  }
  return cells[best];
 }
 return {add,find};
}
// Keep outlying detachments separate, including aircraft of the same wing.
export function aggregate(rows,level){
 if(level>1)return {singles:rows,piles:[]};
 const singles=[],groups=new Map(),indices=new Map(),range=level===0?250:100;
 const teams=level===0?aggregate(rows,1).piles.map(c=>c.rows):rows.map(r=>[r]);
 if(level===0)singles.push(...rows.filter(r=>!r.path.length||r.lost));
 for(const team of teams){
  const row=team[0];
  const {u,path}=row,g=level===0?path.at(-1):path[0];
  if(!g||row.lost){singles.push(row);continue}
  const key=JSON.stringify([g.id,u.side,category(u),row.locked]);
  if(!groups.has(key))groups.set(key,[]);
  const cells=groups.get(key);
  let index=indices.get(cells);
  if(!index&&cells.length>=24){
   index=detachmentIndex(cells,range);
   indices.set(cells,index);
  }
  let cell=index?index.find(u):cells.find(c=>Math.hypot(c.first.u.x-u.x,c.first.u.y-u.y)<=range);
  if(!cell){
   cell={first:row,group:g,rows:[]};cells.push(cell);
   index?.add(cells.length-1);
  }
  cell.rows.push(...team);
 }
 return {singles,piles:[...groups.values()].flat().map(c=>{
  const flagship=c.rows.find(r=>r.u.isOverallFlagship)??c.rows.find(r=>r.u.isFormationFlagship);
  const avg=k=>c.rows.reduce((sum,r)=>sum+r[k],0)/c.rows.length;
  return {...c,x:flagship?.x??avg('x'),y:flagship?.y??avg('y'),rep:flagship??c.first};
 })};
}
// Formation flags compete for a 46 px disk. Preserve the original placement
// sequence (centre, down, up, …) and skip slots that an earlier flag at this
// exact origin has already tested. Entries are never moved during a pass.
export function pilePositions(scale){
 const cells=new Map(),origins=new Map();
 function occupied(x,y,col,row){
  for(let i=col-1;i<=col+1;i++)for(let j=row-1;j<=row+1;j++){
   const bucket=cells.get(i*1048576+j);
   if(bucket)for(const point of bucket){
    if(Math.hypot(x-point.x,y-point.y)*scale<46)return true;
   }
  }
  return false;
 }
 return (x,y)=>{
  const key=x+','+y,col=Math.floor(x*scale/48);
  let step=origins.get(key)??0;
  for(;;step++){
   const next=step===0?y:y+(step%2?1:-1)*Math.ceil(step/2)*48/scale;
   const row=Math.floor(next*scale/48);
   if(occupied(x,next,col,row))continue;
   const bin=col*1048576+row;
   let bucket=cells.get(bin);
   if(!bucket)cells.set(bin,bucket=[]);
   bucket.push({x,y:next});
   origins.set(key,step+1);
   return next;
  }
 };
}

// Each cell covers roughly one icon. Use numeric keys so dense fleets do
// not allocate strings or arrays for every one of eight candidate offsets.
// Even if distant coordinates share a key, the exact overlap test below
// still decides visibility.
export function labelIndex(rects){
 if(rects.length<96)return rects;
 const cells=new Map(),wide=[];
 function push(r){
  if(r.w>1536||r.h>1024){wide.push(r);return}
  const x0=Math.floor(r.a/32),x1=Math.floor((r.a+r.w)/32);
  const y0=Math.floor(r.b/32),y1=Math.floor((r.b+r.h)/32);
  for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++){
   const key=x*1048576+y,bucket=cells.get(key);
   if(bucket)bucket.push(r);else cells.set(key,[r]);
  }
 }
 for(const r of rects)push(r);
 function overlap(a,b,w,h){
  const x0=Math.floor((a-3)/32),x1=Math.floor((a+w+3)/32);
  const y0=Math.floor((b-2)/32),y1=Math.floor((b+h+2)/32);
  if(hits(wide,a,b,w,h))return true;
  if(w>1536||h>1024){
   for(const bucket of cells.values())if(hits(bucket,a,b,w,h))return true;
  }else{
   for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++){
    const bucket=cells.get(x*1048576+y);
    if(bucket&&hits(bucket,a,b,w,h))return true;
   }
  }
  return false;
 }
 return {push,overlap};
}
function hits(bucket,a,b,w,h){
 for(let i=0;i<bucket.length;i++){
  const r=bucket[i];
  if(a<r.a+r.w+3&&a+w+3>r.a&&b<r.b+r.h+2&&b+h+2>r.b)return true;
 }
 return false;
}

// Slots are evaluated in the original, deterministic reading order.
// A dry width-12 probe only rejects slots that a wider label cannot fit.
export function placeLabel(x,y,w,h,taken,priority,room=false,reserve=true){
 const low=-h-8,high=-h-22;
 function slot(dx,dy){
  const a=x+dx,b=y+dy;
  if(taken.overlap?taken.overlap(a,b,w,h):hits(taken,a,b,w,h))return null;
  if(reserve)taken.push({a,b,w,h});
  return [dx,dy];
 }
 const pos=room?
  slot(34,high)||slot(-w-34,high)||slot(34,22)||slot(-w-34,22)||
  slot(24,low)||slot(-w-24,low)||slot(14,8)||slot(-w-14,8):
  slot(14,low)||slot(14,8)||slot(-w-14,low)||slot(-w-14,8)||
  slot(-w/2,-h-32)||slot(-w/2,32)||slot(38,-h-34)||slot(-w-38,-h-34);
 return pos||(priority?(room?[34,high]:[14,low]):null);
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
