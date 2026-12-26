import * as T from 'three';
import {artColor} from '../../tactical-map/guidance-art.js';
import {replayMs} from '../../tactical-map/salvo-clock.js';
import {beamStart} from './replay-flight.js';

// Cover the disclosed firing corridors with actual trajectories. Start a new
// corridor for each guidance/leg, then take the path least well represented.
// Endpoints separate parallel fronts; heading separates opposing fire even
// over very short distances. This runs once, not during camera motion.
function overview(rows){
 if(rows.length<=48)return rows;
 const bounds=new T.Box3();
 for(const row of rows){
  bounds.expandByPoint(row.a).expandByPoint(row.b);
  row.heading=new T.Vector3().subVectors(row.b,row.a).normalize();
  row.distance=Infinity;
 }
 const span2=bounds.max.distanceToSquared(bounds.min);
 const chosen=[];
 let next=rows[0];
 while(next&&chosen.length<36){
  const anchor=next;
  chosen.push(anchor);
  next=null;
  let farthest=span2*.08**2;
  for(const row of rows){
   if(row.group===anchor.group){
    const ends=Math.max(anchor.a.distanceToSquared(row.a),anchor.b.distanceToSquared(row.b));
    const turn=anchor.heading.distanceToSquared(row.heading);
    row.distance=Math.min(row.distance,ends+turn*span2*.08);
   }
   if(row.distance>farthest){next=row;farthest=row.distance}
  }
 }
 return chosen;
}

// Invert the flight portion of salvoTime. A ray has no guide during charge,
// including when its entire flight is scheduled in the extended replay tail.
function revealAt(shot){
 if(shot.kind!=='ray')return -1;
 if(!shot.timing)return replayMs(beamStart);
 const {start,arrival}=shot.timing;
 return start+(arrival-start)*(beamStart-.085)/.615;
}

export function replayGuides(curves,framing,segments,undisclosed){
 const unique=new Map();
 for(const {a,b,i,shot} of curves){
  if(shot.ram||shot.skipFlash||undisclosed.has(shot.actorId)||undisclosed.has(shot.targetId))continue;
  if(shot.pendingImpact&&!(shot.large&&shot.kind==='inertial'))continue;
  const group=[shot.kind,!!shot.large,!!shot.underwater,!!shot.reentry,!!shot.pendingImpact,
    !!shot.hotRay,!!shot.railgun,shot.releaseSide||0].join(':');
  const key=[a.x,a.y,a.z,b.x,b.y,b.z,group,shot.deflection||0].join(':');
  const at=revealAt(shot);
  if(unique.has(key)&&unique.get(key).at<=at)continue;
  unique.set(key,{index:i*(segments+1)*3,shot,a,b,group,at});
 }
 if(!unique.size)return null;
 // A static buffer shared by WebGL and Canvas. Each range fits the Canvas
 // limit independently, so the overview can keep smooth, full-sample arcs.
 const vertices=[],colors=[],tint=new T.Color();
 function append(rows){
  const start=vertices.length/3,beams=[];
  const budget=Math.min(segments,Math.max(1,Math.floor(4000/rows.length)));
  rows.sort((a,b)=>a.at-b.at);
  for(const {index,shot,at} of rows){
   const count=vertices.length/3-start;
   if(count/2+budget>4000)break;
   if(shot.kind==='ray')beams.push({at,count});
   tint.set(artColor({...shot,id:shot.kind}));
   for(let step=0;step<budget;step++){
    const first=index+3*Math.round(segments*step/budget);
    const last=index+3*Math.round(segments*(step+1)/budget);
    if(shot.underwater&&step%2&&step<budget-1)continue;
    vertices.push(framing[first],framing[first+1],framing[first+2],framing[last],framing[last+1],framing[last+2]);
    colors.push(tint.r,tint.g,tint.b,tint.r,tint.g,tint.b);
   }
  }
  return {start,count:vertices.length/3-start,beams};
 }
 const all=Array.from(unique.values()),selected=overview(all);
 const wide=append(selected),full=selected===all?wide:append(all);
 const geometry=new T.BufferGeometry();
 geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
 geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));
 const material=new T.LineBasicMaterial({vertexColors:true,transparent:true,opacity:.22,depthTest:false,depthWrite:false});
 const layer=new T.LineSegments(geometry,material);
 layer.renderOrder=4;layer.name='replay-flight-guides';
 // A guide is a viewer overlay and must not create a second line on the sea.
 layer.layers.set(1);
 const normal=.22*Math.min(1,Math.sqrt(18/unique.size));
 const grouped=Math.min(.12,.22*Math.sqrt(18/Math.sqrt(selected.length*unique.size)));
 let near=false;
 function update(t,inspected,range=1,elapsed=replayMs(t)){
  near=inspected||range<(near ? .68 : .56);
  const batch=near?full:wide;
  material.opacity=inspected ? Math.min(.045,normal) : batch===full?normal:grouped;
  const {beams,start,count}=batch;
  let lo=0,hi=beams.length;
  while(lo<hi){
   const mid=(lo+hi)>>1;
   if(beams[mid].at<=elapsed)lo=mid+1;
   else hi=mid;
  }
  geometry.setDrawRange(start,beams[lo]?.count??count);
 }
 update(0,false);
 return {layer,update};
}
