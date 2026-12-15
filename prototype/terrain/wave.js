import * as T from 'three';

// Shared impact clock: the outer rim stops at the recorded radius, in map cells.
export function blastWaves(root,curves,span){
  const impacts=curves.filter(c=>c.shot.blast);
  if(!impacts.length)return ()=>{};
  const mesh=(geometry,color,order)=>{
    const material=new T.MeshBasicMaterial({color,transparent:true,depthTest:false,depthWrite:false,
      side:T.DoubleSide,blending:T.AdditiveBlending});
    const batch=new T.InstancedMesh(geometry,material,impacts.length);
    batch.frustumCulled=false;batch.renderOrder=order;root.add(batch);
    return batch;
  };
  const rim=mesh(new T.RingGeometry(.94,1,64).rotateX(-Math.PI/2),0xffcf80,10);
  const shell=mesh(new T.SphereGeometry(1,20,12),0xff9c40,9);
  const flash=mesh(new T.SphereGeometry(1,12,8),0xffedaa,11);
  const matrix=new T.Matrix4();
  const place=(batch,i,point,size)=>batch.setMatrixAt(i,matrix.makeScale(size,size,size).setPosition(point));
  for(const [i,{shot}] of impacts.entries()){
    if(shot.underwater||shot.blast.center.z<0){
      rim.setColorAt(i,new T.Color(0x56eaff));shell.setColorAt(i,new T.Color(0x2695ff));
      flash.setColorAt(i,new T.Color(0xabfaff));
    }
  }
  // Instance colours default to white. Use neutral materials for mixed water/surface events.
  for(const batch of [rim,shell,flash])if(batch.instanceColor){
    for(const [i,{shot}] of impacts.entries())if(!shot.underwater&&shot.blast.center.z>=0)batch.setColorAt(i,batch.material.color);
    batch.material.color.set(0xffffff);
  }
  return impact=>{
    const alpha=1-impact;
    rim.material.opacity=alpha**.55;shell.material.opacity=.19*alpha;
    flash.material.opacity=Math.max(0,1-impact*2.7);
    for(const [i,{shot,b}] of impacts.entries()){
      const r=shot.blast.radius*Math.sqrt(Math.min(1,impact*1.35));
      place(rim,i,b,r);place(shell,i,b,r);
      place(flash,i,b,impact>0?Math.max(span*.012,shot.blast.radius*.26)*(1+impact):0);
    }
    for(const batch of [rim,shell,flash])batch.instanceMatrix.needsUpdate=true;
  };
}
