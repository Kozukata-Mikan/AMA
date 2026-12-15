import * as T from 'three';

export function supportLines(scene,units,links){
  if(!links.length)return;
  const points=new Map(units.map(u=>[u.id,new T.Vector3(u.x,(u.z??0)+.6,u.y)]));
  const vertices=[];
  for(const [from,to] of links){
    const a=points.get(from),b=points.get(to);
    if(!a||!b)continue;
    const delta=b.clone().sub(a),len=delta.length();
    if(!len)continue;
    const at=t=>a.clone().addScaledVector(delta,t);
    const n=Math.max(4,Math.min(48,Math.ceil(len/3)));
    for(let i=0;i<n;i++) vertices.push(at(i/n),at((i+.65)/n));
    const normal=new T.Vector3(-delta.z,0,delta.x);
    if(!normal.lengthSq())normal.x=1;
    normal.normalize().multiplyScalar(len*.065);
    vertices.push(at(.52).add(normal),at(.64),at(.64),at(.52).sub(normal));
  }
  const lines=new T.LineSegments(new T.BufferGeometry().setFromPoints(vertices),
    new T.LineBasicMaterial({color:0x50ffd0,transparent:true,depthTest:false}));
  lines.renderOrder=5;scene.add(lines);
  return ()=>{scene.remove(lines);lines.geometry.dispose();lines.material.dispose();};
}
