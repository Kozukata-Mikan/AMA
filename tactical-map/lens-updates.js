// Bucket opacity only affects paint while both values are positive.
// A preset, lock, altitude band or hidden contact can change which
// symbols participate in layout, so all other changes need a full pass.
const densities=new Set(['navy','army','air','building','special','lost','fade']);
export function opacityChange(before,after){
 if(!before||Object.keys(before).length!==Object.keys(after).length)return null;
 let mode=null;
 for(const key of Object.keys(after)){
  if(before[key]===after[key])continue;
  if(key==='terrain'){mode??='terrain';continue}
  if(!densities.has(key)||!(before[key]>0&&after[key]>0))return null;
  mode='symbols';
 }
 return mode;
}

// 'base' contains freshly painted marks. Preserve the remaining sibling
// nodes in the requested stacking order without re-inserting stable text.
// Remove obsolete labels first, so losing one doesn't move all its peers.
export function placeCaptions(parent,base,keep){
 let n=base.nextSibling;
 while(n){
  const next=n.nextSibling;
  if(!keep.has(n))n.remove();
  n=next;
 }
 n=base.nextSibling;
 for(const node of keep){
  if(node===n)n=n.nextSibling;
  else parent.insertBefore(node,n);
 }
}
