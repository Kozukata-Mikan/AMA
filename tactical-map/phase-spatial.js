// Broad phase only. Keep input order (including ties) for target choice and dice.
// The caller owns one synchronous pass and must not move entries during it.
export function spatialCandidates(rows, cell=128, global=()=>false) {
  if(rows.length<64)return ()=>rows;
  const cells=new Map(),always=[];
  rows.forEach((row,i)=>{
    if(global(row)||!Number.isFinite(row.x)||!Number.isFinite(row.y)){
      always.push(i);return;
    }
    const key=Math.floor(row.x/cell)+','+Math.floor(row.y/cell);
    if(!cells.has(key))cells.set(key,[]);
    cells.get(key).push(i);
  });
  return (center,r)=>{
    if(!(r>=0&&Number.isFinite(r)))return rows;
    const bounds=[center.x-r,center.x+r,center.y-r,center.y+r].map(v=>Math.floor(v/cell));
    if(!bounds.every(Number.isSafeInteger))return rows;
    const [left,right,top,bottom]=bounds;
    if((right-left+1)*(bottom-top+1)>rows.length)return rows;
    const ids=always.slice();
    for(let x=left;x<=right;x++)for(let y=top;y<=bottom;y++){
      const list=cells.get(x+','+y);
      if(list)for(const i of list)ids.push(i);
    }
    if(ids.length>rows.length*.7)return rows;
    return ids.sort((a,b)=>a-b).map(i=>rows[i]);
  };
}

// Observers have very different ranges. Bin their maximum possible reach
// once per synchronous visibility query. Target lookups preserve source order,
// including unlimited grades and remembered contacts on damaged bridges.
export function observersByReach(rows,reach,cell=256){
  if(rows.length<64)return ()=>rows;
  const grid=new Map(),global=[],merged=new Map();
  for(let i=0;i<rows.length;i++){
    const row=rows[i],r=reach(row);
    const left=Math.floor((row.x-r)/cell),right=Math.floor((row.x+r)/cell);
    const top=Math.floor((row.y-r)/cell),bottom=Math.floor((row.y+r)/cell);
    if(![left,right,top,bottom].every(Number.isSafeInteger)||(right-left+1)*(bottom-top+1)>144){
      global.push(i);continue;
    }
    for(let x=left;x<=right;x++)for(let y=top;y<=bottom;y++){
      const key=x+','+y;
      let ids=grid.get(key);
      if(!ids)grid.set(key,ids=[]);
      ids.push(i);
    }
  }
  const unbounded=global.map(i=>rows[i]);
  // Bound retained references on maps with many unlimited observers.
  let remaining=65536;
  return target=>{
    const ids=grid.get(Math.floor(target.x/cell)+','+Math.floor(target.y/cell));
    if(!ids)return unbounded;
    if(!merged.has(ids)){
      const result=[];
      let i=0;
      for(const id of ids){
        while(i<global.length&&global[i]<id)result.push(unbounded[i++]);
        result.push(rows[id]);
      }
      while(i<global.length)result.push(unbounded[i++]);
      if(result.length>remaining)return result;
      remaining-=result.length;
      merged.set(ids,result);
    }
    return merged.get(ids);
  };
}
