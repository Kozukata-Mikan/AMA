import * as T from 'three';
import {artColor} from '../../tactical-map/guidance-art.js';
import {beamStart} from './replay-flight.js';

// One static buffer for the whole engagement, shared by WebGL and Canvas.
// Use the points already sampled for camera framing, including near misses
// and the observed half of a two-turn ballistic flight.
export function replayGuides(curves,framing,segments,undisclosed){
 const paths=[],beams=[],unique=new Set();
 for(const {a,b,i,shot} of curves){
  if(shot.ram||shot.skipFlash||undisclosed.has(shot.actorId)||undisclosed.has(shot.targetId))continue;
  if(shot.pendingImpact&&!(shot.large&&shot.kind==='inertial'))continue;
  const key=[a.x,a.y,a.z,b.x,b.y,b.z,shot.kind,!!shot.large,!!shot.underwater,!!shot.reentry,shot.deflection||0].join(':');
  if(unique.has(key))continue;
  unique.add(key);
  (shot.kind==='ray'?beams:paths).push({index:i*(segments+1)*3,shot});
 }
 if(!unique.size)return null;
 // The compatibility renderer accepts 4,000 segments. Keep whole paths
 // within the budget instead of cutting off the last arc mid-flight.
 const maxSegments=4000;
 const budget=Math.min(segments,Math.max(1,Math.floor(maxSegments/unique.size)));
 const vertices=[],colors=[],tint=new T.Color();
 function append(rows){
  for(const {index,shot} of rows){
   if(vertices.length/6+budget>maxSegments)break;
   tint.set(artColor({id:shot.kind,large:shot.large,underwater:shot.underwater}));
   for(let step=0;step<budget;step++){
    const first=index+3*Math.round(segments*step/budget);
    const last=index+3*Math.round(segments*(step+1)/budget);
    if(shot.underwater&&step%2&&step<budget-1)continue;
    vertices.push(framing[first],framing[first+1],framing[first+2],framing[last],framing[last+1],framing[last+2]);
    colors.push(tint.r,tint.g,tint.b,tint.r,tint.g,tint.b);
   }
  }
 }
 append(paths);
 const beforeBeam=vertices.length/3;
 append(beams);
 const geometry=new T.BufferGeometry();
 geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
 geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));
 const material=new T.LineBasicMaterial({vertexColors:true,transparent:true,opacity:.22,depthTest:false,depthWrite:false});
 const layer=new T.LineSegments(geometry,material);
 layer.renderOrder=4;layer.name='replay-flight-guides';
 // A guide is a viewer overlay and must not create a second line on the sea.
 layer.layers.set(1);
 const normal=.22*Math.min(1,Math.sqrt(18/unique.size));
 function update(t,inspected){
  material.opacity=inspected ? Math.min(.045,normal) : normal;
  geometry.setDrawRange(0,t<beamStart?beforeBeam:vertices.length/3);
 }
 update(0,false);
 return {layer,update};
}
