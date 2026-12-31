// Work from the disclosed playback records only. Each cluster is anchored on
// a real detonation. Never move a projectile or change its terminal cue.
export function prepareImpacts(curves,scale){
 const buckets=new Map(),cell=Math.max(.001,scale*2.6);
 const order=curves.filter(c=>c.shot.timing?.mass&&!c.shot.pendingImpact)
   .sort((a,b)=>a.shot.timing.arrival-b.shot.timing.arrival||a.i-b.i);
 for(const c of order){
  const {shot,b}=c;
  if(shot.large||shot.ram||shot.blast||shot.kind==='ray'||shot.skipFlash)continue;
  const medium=b.y<0||shot.underwater?'wet':Math.abs(b.y)<.01?'sea':'dry';
  const family=shot.kind==='inertial'||shot.kind==='computer'?shot.kind:'shell';
  const tag=[medium,family,shot.hits>0,shot.cue??'impact'].join('/')+'/';
  const x=Math.floor(b.x/cell),z=Math.floor(b.z/cell);
  let join;
  for(let i=x-1;i<=x+1&&!join;i++)for(let j=z-1;j<=z+1&&!join;j++){
   const prior=buckets.get(tag+i+','+j);
   if(prior&&shot.timing.arrival-prior.shot.timing.arrival<=112&&b.distanceToSquared(prior.b)<=cell*cell)join=prior;
  }
  if(join)c.sharedImpact=join;
  else buckets.set(tag+x+','+z,c);
 }
}

// Nearby light has a shared bloom budget. A clear sky and an isolated shot
// retain the original core. Rebuild from this frame, including on reverse seek.
export function crowdLight(){
 const light=new Map();
 return (active,project,zoom)=>{
  light.clear();
  for(const c of active){
   const t=c.time;
   c.overlap=1;
   if(t>=1||!c.shot.timing?.mass)continue;
   const p=t>=.7?c.b:t<.085?c.a:c.curve.getPoint(c.progress,project.point);
   const key=c.tile=project.tile(p);
   light.set(key,(light.get(key)??0)+1);
  }
  for(const c of active){
   if(c.time>=1||!c.shot.timing?.mass)continue;
   const k=c.tile;
   const direct=light.get(k)-1;
   const near=(light.get(k-1)??0)+(light.get(k+1)??0)+(light.get(k-4096)??0)+(light.get(k+4096)??0);
   c.overlap=1/Math.sqrt(1+zoom*(direct*.54+near*.12));
  }
 };
}

export function labelBudget(total,limit,width,height,ratio){
 if(total<=18)return limit;
 const area=Math.max(.36,Math.min(2,width*height/(1280*720)));
 return Math.min(limit,Math.max(5,Math.round(11*Math.sqrt(area)/Math.max(.24,ratio))));
}

// The exact salvoTime gate in replay.js covers local [.04, 1.57]. Broad
// time buckets conservatively include the launch lead and residue on each
// side. Preserve original order (including identical timestamps) and avoid
// a linear search from zero on reverse seek. No clock assumptions for old
// unsequenced clips. Bound index growth even for malformed replay timings.
export function shotWindows(curves){
 const all=()=>curves;
 if(curves.length<64)return all;
 const windows=new Map(),empty=[];
 const step=500;
 for(const curve of curves){
  const timing=curve.shot.timing;
  if(!timing||!Number.isFinite(timing.start)||!Number.isFinite(timing.arrival)||
     timing.start<0||timing.arrival<timing.start||timing.arrival>3600000||
     timing.arrival-timing.start>8000)return all;
  const from=Math.floor((timing.start-80)/step);
  const to=Math.floor((timing.arrival+3069)/step);
  for(let i=from;i<=to;i++){
   let bucket=windows.get(i);
   if(!bucket)windows.set(i,bucket=[]);
   bucket.push(curve);
  }
 }
 return ms=>windows.get(Math.floor(ms/step))??empty;
}
