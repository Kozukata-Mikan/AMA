import {projectMap} from './map-display.js';
export function drawRoads(parent,grid){
  const data=[];
  const xy=v=>{const p=projectMap(v.x,v.y,v.z);return p.x+','+p.y};
  grid.forEach((row,r)=>row.forEach((v,c)=>{
    if(!v.road)return;
    data.push('M'+xy(v)+'l.01 0');
    for(const n of [row[c+1],grid[r+1]?.[c],grid[r+1]?.[c+1],grid[r+1]?.[c-1]]){
      if(n?.road)data.push('M'+xy(v)+'L'+xy(n));
    }
  }));
  if(!data.length)return;
  const path=document.createElementNS('http://www.w3.org/2000/svg','path');
  for(const [k,v] of Object.entries({d:data.join(''),fill:'none',class:'chart-road',stroke:'#f4c478','stroke-width':3,'stroke-linecap':'round','vector-effect':'non-scaling-stroke','pointer-events':'none'}))path.setAttribute(k,v);
  parent.append(path);
}
