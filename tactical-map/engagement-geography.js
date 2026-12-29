// The chart has an affine projection before the screen glass is applied.
// Recover its exact axes (including the player's vertical setting), without
// applying any screen curvature or height exaggeration to world coordinates.
import {projectDisplayPoint} from './relief-display.js';
import {makeTerrainRenderGrid} from './terrain-render-grid.js?v=5930r44';
import {sampleTerrain} from './terrain-data.js';

export function chartBasis(){
  const o=projectDisplayPoint(0,0),x=projectDisplayPoint(1,0);
  const y=projectDisplayPoint(0,1),h=projectDisplayPoint(0,0,1);
  const k=Math.hypot(x.x-o.x,y.x-o.x);
  const c=(x.x-o.x)/k,s=(o.x-y.x)/k;
  const depth=Math.hypot(x.y-o.y,y.y-o.y),height=o.y-h.y;
  const length=Math.hypot(depth,height);
  return {c,s,down:depth/length,up:height/length,ratio:length/k};
}

export function chartLens(view,points,basis){
  const {camera,controls}=view;
  const {c,s,down,up,ratio}=basis;
  const center=controls.target.clone(),eye=camera.position.clone();
  const half=Math.tan(camera.fov*Math.PI/360);
  let l=Infinity,r=-Infinity,b=Infinity,t=-Infinity,n=Infinity,f=-Infinity;
  for(const p of points){
    const x=p.x*c-p.y*s,along=p.x*s+p.y*c;
    const y=(p.z??0)*up-along*down,z=(p.z??0)*down+along*up;
    l=Math.min(l,x);r=Math.max(r,x);b=Math.min(b,y);
    t=Math.max(t,y);n=Math.min(n,z);f=Math.max(f,z);
  }
  const a=(l+r)/2,v=(b+t)/2,w=(n+f)/2,h=w*up-v*down;
  center.set(c*a+s*h,v*up+w*down,c*h-s*a);
  const margin=Math.max(1.8,(view.modelScale||1)*4);
  const width=(r-l)/2+margin,height=(t-b)/2+margin;
  const distance=Math.max(5,width/(half*camera.aspect*.85),height*ratio/(half*.73),(f-n)*.72+margin);
  eye.set(s*up,down,c*up);
  camera.far=Math.max(camera.far,distance*5);
  controls.maxDistance=Math.max(controls.maxDistance||0,distance*4);
  let changed=false;
  function reset(){
    if(!changed)return;
    changed=false;
    camera.updateProjectionMatrix();
  }
  function apply(perspective=0){
    controls.target.copy(center);
    camera.position.copy(center).addScaledVector(eye,distance);
    camera.lookAt(center);camera.updateMatrixWorld();
    // Parallel projection at p=0. As the camera takes over, interpolate
    // clip W continuously. The near and far planes stay fixed in eye space.
    const p=perspective,q=(1-p)*distance;
    camera.updateProjectionMatrix();
    const e=camera.projectionMatrix.elements,near=camera.near,far=camera.far;
    e[5]*=ratio+(1-ratio)*p;
    e[10]=-((far+near)*p+2*q)/(far-near);
    e[11]=-p;e[14]=near*e[10]-(near*p+q);e[15]=q;
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    changed=true;
  }
  return {apply,reset};
}

// Reserve natural resolution around this engagement. Keep both world edges
// so a free camera can still see the horizon. Never allocate the entire map.
export function replayAxis(coords,extent,count,budget){
  const last=count-1;
  if(last<=budget)return Array.from({length:count},(_,i)=>i);
  const positions=coords.filter(Number.isFinite).map(v=>Math.min(last,Math.max(0,(v/extent+.5)*last)));
  if(!positions.length)return Array.from({length:budget+1},(_,i)=>Math.round(last*i/budget));
  let lo=last,hi=0;
  const anchors=new Set([0,last]);
  for(const v of positions){
    const i=Math.min(last-1,Math.floor(v));
    lo=Math.min(lo,i);hi=Math.max(hi,i+1);
    anchors.add(i);anchors.add(i+1);
  }
  const pad=Math.max(12,Math.ceil((hi-lo)*.80));
  const left=Math.max(0,lo-pad),right=Math.min(last,hi+pad);
  const size=budget+1;
  const result=new Set([0,last]);
  if(anchors.size<=size*.80)for(const i of anchors)result.add(i);
  const reserve=Math.min(10,Math.ceil(budget*.09));
  const fill=(a,b,end)=>{
    if(a>=b||result.size>=end)return;
    result.add(a);if(result.size<end)result.add(b);
    // Bisect the longest remaining intervals first. This also handles
    // repeated coordinates and short clipped windows at map boundaries.
    let row=[...result].filter(i=>i>=a&&i<=b).sort((i,j)=>i-j);
    while(result.size<end&&row.length<b-a+1){
      const spans=[];
      for(let j=1;j<row.length;j++){
        const gap=row[j]-row[j-1];
        if(gap>1)spans.push([gap,row[j-1]+Math.floor(gap/2)]);
      }
      spans.sort((x,y)=>y[0]-x[0]);
      if(!spans.length)break;
      for(const [,mid] of spans){result.add(mid);if(result.size>=end)break}
      row=[...result].filter(i=>i>=a&&i<=b).sort((i,j)=>i-j);
    }
  };
  if(anchors.size>size*.8)fill(lo,hi,Math.floor(size*.74));
  fill(left,right,size-reserve);
  fill(0,last,size);
  return [...result].sort((a,b)=>a-b);
}

export function engagementGrid(terrain,points,limit){
  const grid=makeTerrainRenderGrid(terrain,{
    cols:replayAxis(points.map(p=>p.x),terrain.width,terrain.cols,limit),
    rows:replayAxis(points.map(p=>p.y),terrain.height,terrain.rows,limit)
  });
  // Near misses use the simulation's original triangles even on low detail.
  grid.surfaceAt=(x,y)=>{
    const p=sampleTerrain(terrain,x,y);
    return p.inside?p.surface:Infinity;
  };
  grid.waterAt=(x,y)=>sampleTerrain(terrain,x,y).surface===0;
  return grid;
}
