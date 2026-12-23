// Presentation limits only. No simulation state or target visibility is changed.
export const profiles = Object.freeze({
 low:Object.freeze({name:'low',density:.44,dpr:1,terrain:96,terrainSlots:2,reflection:0,shadow:0,
   detail:0,medium:96,nearPx:Infinity,midPx:18,wrecks:200,labels:42,
   weather:640,puffs:512,trails:2500,waves:48,segments:12,farHz:6}),
 standard:Object.freeze({name:'standard',density:1,dpr:1.45,terrain:190,terrainSlots:3,reflection:384,shadow:1,
   detail:144,medium:384,nearPx:18,midPx:8,wrecks:420,labels:82,
   weather:2400,puffs:2304,trails:10000,waves:144,segments:24,farHz:10}),
 high:Object.freeze({name:'high',density:1.5,dpr:1.8,terrain:288,terrainSlots:3,reflection:640,shadow:2,
   detail:320,medium:800,nearPx:11,midPx:6,wrecks:800,labels:130,
   weather:4200,puffs:4800,trails:24000,waves:320,segments:36,farHz:15})
});
export function qualitySettings(name){
 return Object.hasOwn(profiles,name)?profiles[name]:profiles.standard;
}

// Render cadence is independent of model, shadow and weather quality.
// Advance by whole periods instead of rounding each period to RAF ticks.
// This preserves 60 Hz on e.g. a 90 Hz panel and skips missed deadlines.
export function framePacer(){
 let interval=0,next=0;
 return {
  reset(rate,now){
   interval=rate==='display'?0:1000/(+rate===30?30:+rate===120?120:60);
   next=now+interval;
  },
  due(now){
   if(!interval)return true;
   const elapsed=now+.5-next; // allow sub-ms RAF timestamp jitter
   if(elapsed<0)return false;
   next+=(Math.floor(elapsed/interval)+1)*interval;
   return true;
  }
 };
}

// Tier by projected size, prioritising selected and central units. Budget only
// visible units, so a distant swarm cannot lower detail at the camera.
export function visibleChart(items,{basis,center,width,height,vertical,zoom},profile){
 const {s,c,k,up,down}=basis,scale=k*zoom;
 const visible=[],ranked=[],wrecks=[];
 for(const u of items){
  const z=u.z*vertical,dx=u.x-center.x,dy=u.y-center.y;
  const px=(dx*c-dy*s)*scale,py=((dx*s+dy*c)*down-z*up)*scale;
  const extent=Math.max(1,u.form?.length??1)*u.size*scale;
  const pad=extent*3+3;
  if(Math.abs(px)>width/2+pad||Math.abs(py)>height/2+pad)continue;
  // Evaluate the ranking once per projected item, not twice per sort comparison.
  const rank=(u.selected?1e6:0)+extent/(1+Math.abs(px)/width+Math.abs(py)/height);
  const v={...u,px,py,worldY:z,lod:'far',extent,far:true,rank};
  if(u.wreck){wrecks.push(v);continue}
  visible.push(v);
  if(u.form&&!u.symbol?.shadow&&(u.selected||extent*2.8>=profile.midPx))ranked.push(v);
 }
 // Selection first. Ties follow the stable order of the observation.
 ranked.sort((a,b)=>b.rank-a.rank);
 let detailed=0,medium=0;
 for(const v of ranked){
  if(detailed>=profile.detail&&medium>=profile.medium)break;
  const city=v.form.kind==='city';
  if(detailed<profile.detail&&(v.selected||v.extent*2.8>=profile.nearPx)&&(!city||profile.shadow===2)){
   v.lod='near';detailed++;
  }else if(medium<profile.medium&&(!city||profile.shadow>0)){
   v.lod='medium';medium++;
  }else continue;
  v.far=false;
 }
 // Only consolidate wreck marks competing for screen pixels. The complete
 // wreck records, history, hit targets and positions stay in the simulation.
 let kept=0;
 if(wrecks.length){
  const cells=new Set();
  wrecks.sort((a,b)=>b.rank-a.rank);
  for(const u of wrecks){
   const bin=Math.floor(u.px/10)+':'+Math.floor(u.py/10);
   if(!u.selected&&(kept>=profile.wrecks||cells.has(bin)))continue;
   cells.add(bin);visible.push(u);kept++;
  }
 }
 return {visible,detailed,medium,wrecks:kept,culled:items.length-visible.length};
}

// Retain the extent and both boundaries when stepping down an oversized grid.
export function sampleGrid(grid,max){
 const h=grid.length,w=grid[0]?.length??0;
 if(w<=max+1&&h<=max+1)return grid;
 const rowCount=Math.min(h-1,max),colCount=Math.min(w-1,max);
 return Array.from({length:rowCount+1},(_,r)=>{
  const row=grid[Math.round(r*(h-1)/(rowCount||1))];
  return Array.from({length:colCount+1},(_,c)=>row[Math.round(c*(w-1)/(colCount||1))]);
 });
}

export function windowCache(){
 const store=new Map();
 let owner,hits=0;
 function clear(){
  for(const entry of store.values())for(const geometry of entry)geometry.dispose();
  store.clear();owner=undefined;
 }
 function get(source,key,slots,make){
  if(owner!==source){clear();owner=source}
  let item=store.get(key);
  if(item){hits++;store.delete(key)}else item=make();
  store.set(key,item);
  while(store.size>slots){
   const oldest=store.keys().next().value;
   for(const geometry of store.get(oldest))geometry.dispose();
   store.delete(oldest);
  }
  return item;
 }
 return {get,clear,get hits(){return hits}};
}
