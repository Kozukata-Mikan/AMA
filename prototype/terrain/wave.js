import * as T from 'three';

// Shared impact clock. Visible blast waves end at the recorded radius, in cells.
export function blastWaves(root,curves,span,limit=Infinity){
  const impacts=curves.filter(c=>c.shot.blast);
  if(!impacts.length)return ()=>{};
  const capacity=Math.min(impacts.length,limit);
  const mesh=(geometry,order)=>{
    const material=new T.MeshBasicMaterial({transparent:true,depthTest:false,depthWrite:false,
      side:T.DoubleSide,blending:T.AdditiveBlending});
    const batch=new T.InstancedMesh(geometry,material,capacity);
    batch.count=0;batch.instanceMatrix.setUsage(T.DynamicDrawUsage);
    batch.frustumCulled=false;batch.renderOrder=order;root.add(batch);
    return batch;
  };
  const rim=mesh(new T.RingGeometry(.94,1,64).rotateX(-Math.PI/2),10);
  const shell=mesh(new T.SphereGeometry(1,20,12),9);
  const flash=mesh(new T.SphereGeometry(1,12,8),11);
  const matrix=new T.Matrix4(),sphere=new T.Sphere();
  const sea=[0x56eaff,0x2695ff,0xabfaff].map(c=>new T.Color(c));
  const land=[0xffcf80,0xff9c40,0xffedaa].map(c=>new T.Color(c));
  const place=(batch,i,point,size,tint)=>{
    batch.setMatrixAt(i,matrix.makeScale(size,size,size).setPosition(point));
    batch.setColorAt(i,tint);
  };
  const timed=impacts.some(c=>c.shot.timing?.mass);
  const color=new T.Color();
  return (impact,frustum,elapsed,disabled=false)=>{
    const alpha=1-impact;
    rim.material.opacity=alpha**.55;shell.material.opacity=.19*alpha;
    flash.material.opacity=Math.max(0,1-impact*2.7);
    if(timed)rim.material.opacity=shell.material.opacity=flash.material.opacity=1;
    let n=0;
    const global=impact;
    if(!disabled&&(timed||impact>0&&impact<1))for(const {shot,b} of impacts){
      const impact=timed&&shot.timing?(elapsed-shot.timing.arrival)/1058:global;
      if(shot.pendingImpact||!(impact>0&&impact<1))continue;
      const r=shot.blast.radius*Math.sqrt(Math.min(1,impact*1.35));
      const pulse=Math.max(span*.012,shot.blast.radius*.26)*(1+impact);
      if(frustum&&!frustum.intersectsSphere(sphere.set(b,Math.max(r,pulse))))continue;
      const tint=shot.underwater||shot.blast.center.z<0?sea:land;
      if(timed){
        const fade=1-impact;
        place(rim,n,b,r,color.copy(tint[0]).multiplyScalar(fade**.55));
        place(shell,n,b,r,color.copy(tint[1]).multiplyScalar(.19*fade));
        const strength=Math.max(0,1-impact*2.7);
        place(flash,n,b,strength?pulse:0,color.copy(tint[2]).multiplyScalar(strength));
      }else{
        place(rim,n,b,r,tint[0]);place(shell,n,b,r,tint[1]);place(flash,n,b,pulse,tint[2]);
      }
      if(++n===capacity)break;
    }
    for(const batch of [rim,shell,flash]){
      batch.count=n;batch.visible=n>0&&batch.material.opacity>0;
      if(batch.visible)batch.instanceMatrix.needsUpdate=batch.instanceColor.needsUpdate=true;
    }
  };
}
