import * as T from 'three';

// Local map paths use M/L/Q/Z only. Extrude closed silhouettes and give
// open strokes (rotors, facility emblems, etc.) their own narrow ribbons.
function contours(d) {
  const tokens=d.trim().split(/\s+/), result=[];
  let line;
  for(let i=0;i<tokens.length;){
    const op=tokens[i++], point=()=>new T.Vector2(+tokens[i++],+tokens[i++]);
    if(op==='M'){line=[point()];result.push(line);}
    else if(op==='L')line.push(point());
    else if(op==='Q')line.push(...new T.QuadraticBezierCurve(line.at(-1),point(),point()).getPoints(8).slice(1));
    else if(op==='Z'){line.closed=true;line.push(line[0]);}
    else throw Error('Unsupported map path: '+op);
  }
  return result;
}

export function unitGeometry(symbol) {
  const parts=symbol?.parts??[{d:'M 0 -12 L 10 0 L 0 12 L -10 0 Z',fill:'currentColor'}];
  if(symbol?.shadow)return new T.TorusGeometry(1.6,.16,6,24).scale(1,.5,1).rotateX(Math.PI/2);
  const shapes=[];
  for(const part of parts)for(const path of contours(part.d)){
    if(path.closed&&part.fill==='currentColor')shapes.push(new T.Shape(path));
    else for(let i=1;i<path.length;i++){
      const a=path[i-1],b=path[i],normal=new T.Vector2(a.y-b.y,b.x-a.x).normalize().multiplyScalar(.85);
      shapes.push(new T.Shape([a.clone().add(normal),b.clone().add(normal),b.clone().sub(normal),a.clone().sub(normal)]));
    }
  }
  const geo=new T.ExtrudeGeometry(shapes,{depth:1,bevelEnabled:false});
  geo.computeBoundingBox();
  const size=geo.boundingBox.getSize(new T.Vector3());
  const scale=symbol?.mapScale??(5/Math.max(1,size.x,size.y));
  return geo.center().scale(scale,scale,.85).rotateX(Math.PI/2);
}

const cross={parts:[{d:'M -9 -9 L 9 9 M -9 9 L 9 -9'}]};
const uniform=new T.Vector3();
export function setUnitMatrix(matrix,position,heading,scale=1) {
  const angle=Number.isFinite(heading) ? heading : 0;
  return matrix.makeRotationY(-angle*Math.PI/180).scale(uniform.setScalar(scale)).setPosition(position);
}

// One instanced draw per distinct map silhouette, not per participant.
export function unitLayer(root,units) {
  const groups=new Map(),matrix=new T.Matrix4(),tilt=new T.Matrix4();
  const material=new T.MeshBasicMaterial({transparent:true,depthTest:false,side:T.DoubleSide});
  const fading=material.clone();
  const slots=units.map(u=>{
    const fade=u.status==="sunk"&&u.beforeStatus!=="sunk";
    const key=JSON.stringify([u.symbol,fade]);
    if(!groups.has(key))groups.set(key,{symbol:u.symbol,count:0,fade});
    const group=groups.get(key);
    return {group,index:group.count++};
  });
  function mesh(symbol,count,fade=false){
    const m=new T.InstancedMesh(unitGeometry(symbol),fade?fading:material,count);
    m.frustumCulled=false;m.renderOrder=6;root.add(m);return m;
  }
  for(const group of groups.values())group.mesh=mesh(group.symbol,group.count,group.fade);
  const wrecks=mesh(cross,units.length),red=new T.Color('#ff635c');
  wrecks.count=0;
  units.forEach((u,i)=>{
    const {group,index}=slots[i];
    group.mesh.setColorAt(index,new T.Color(u.color??(u.side==='ally'?0x68bdff:u.side==='enemy'?0xf6a466:0xc9d2db)));
  });
  return {
    begin(opacity=1){fading.opacity=opacity;wrecks.count=0;},
    set(i,pos,scale,pitch=0,wreck=false){
      const {group,index}=slots[i];
      setUnitMatrix(matrix,pos,units[i].heading,wreck?0:scale);
      if(pitch)matrix.multiply(tilt.makeRotationX(pitch));
      group.mesh.setMatrixAt(index,matrix);
      if(wreck){
        const k=wrecks.count++;
        wrecks.setMatrixAt(k,setUnitMatrix(matrix,pos,0,scale));
        wrecks.setColorAt(k,red);
      }
    },
    finish(){
      for(const group of groups.values())group.mesh.instanceMatrix.needsUpdate=true;
      wrecks.instanceMatrix.needsUpdate=true;
      if(wrecks.instanceColor)wrecks.instanceColor.needsUpdate=true;
    },
    dispose(){
      for(const m of [wrecks,...Array.from(groups.values(),g=>g.mesh)]){
        root.remove(m);m.geometry.dispose();m.dispose();
      }
      material.dispose();fading.dispose();
    }
  };
}
