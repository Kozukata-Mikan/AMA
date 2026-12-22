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
