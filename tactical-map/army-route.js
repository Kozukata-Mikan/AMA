import {sampleTerrain} from './terrain-data.js';
const vehicles=new Set(['motor','tank','heavy','cruiser','spg']);
const tracked=new Set(['tank','heavy','spg']);
const eps=1e-8;
export function groundRoute(terrain,unit,route,turn){
  const type=unit.snapshot.army.type,amphibious=type==='marine';
  let cost=0,slope=false;
  for(let i=1;i<route.length;i++){
    const a=route[i-1],b=route[i],dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy);
    if(!sampleTerrain(terrain,b.x,b.y).inside)throw Error('地図の範囲外です。');
    if(!len)continue;
    const cuts=new Set([0,1]);
    // Split at terrain triangle edges and nearest-vertex boundaries.
    const x=(a.x/terrain.width+.5)*(terrain.cols-1),y=(a.y/terrain.height+.5)*(terrain.rows-1);
    const u=dx/terrain.width*(terrain.cols-1),v=dy/terrain.height*(terrain.rows-1);
    function split(p,d){
      if(!d)return;
      for(let k=Math.ceil(Math.min(p,p+d));k<Math.max(p,p+d);k++){
        const t=(k-p)/d;if(t>0&&t<1)cuts.add(t);
      }
    }
    split(2*x,2*u);split(2*y,2*v);split(x-y,u-v);
    const at=t=>sampleTerrain(terrain,a.x+dx*t,a.y+dy*t);
    const ts=[...cuts].sort((a,b)=>a-b);
    const band=h=>Math.max(0,Math.floor((h+eps)/terrain.contourInterval));
    for(let j=1;j<ts.length;j++){
      const start=ts[j-1],end=ts[j];
      if(end-start<eps)continue;
      const l=at(start),r=at(end),m=at((start+end)/2);
      if(!l.inside||!r.inside||[l,r,m].some(s=>s.kind==='sea'||s.kind==='shallow'&&!amphibious))throw Error('陸軍の経路に通行できない水域があります。');
      if(!m.road){
        if(m.kind==='river'&&!amphibious&&(turn==null||unit.armyState?.bridgeTurn!==turn))throw Error('渡河には道路または浮橋が必要です。');
        if(band(l.height)!==band(r.height)){
          if(tracked.has(type))throw Error('この兵種は道路のない等高線を越えられません。');
          if(type!=='mountain')slope=true;
        }
      }
      cost+=len*(end-start)*(!m.road&&vehicles.has(type)?2:1);
    }
  }
  return cost*(slope?2:1);
}
