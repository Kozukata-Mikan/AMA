import * as T from 'three';

// Clock-driven effects can be replayed backwards without accumulating particles.
export function effects(root,capacity){
  const geo=new T.IcosahedronGeometry(1),mat=new T.MeshBasicMaterial({transparent:true,opacity:.9,depthTest:false});
  const cloud=new T.InstancedMesh(geo,mat,Math.max(1,Math.min(30000,capacity)));
  cloud.count=0;cloud.frustumCulled=false;cloud.renderOrder=7;root.add(cloud);
  const dummy=new T.Object3D(),color=new T.Color();
  function puff(x,y,z,r,tint,stretch=1){
    if(r<=0||cloud.count>=cloud.instanceMatrix.count)return;
    dummy.position.set(x,y,z);dummy.scale.set(r,r*stretch,r);dummy.updateMatrix();
    cloud.setMatrixAt(cloud.count,dummy.matrix);
    cloud.setColorAt(cloud.count++,color.set(tint));
  }
  return {
    begin(){cloud.count=0;},
    damage(p,s,time,heavy,fire){
      if(heavy)for(let i=0;i<5;i++){
        const a=(time*.45+i/5)%1;
        puff(p.x+a*3*s,p.y+(.7+a*9)*s,p.z,s*(.6+1.35*a)*(1-a**8),i%2?0x272c33:0x39404a);
      }
      if(fire)for(let i=0;i<9;i++){
        const a=(time*1.7+i/9)%1;
        puff(p.x+Math.cos(i*17+a)*s*.75,p.y+(.6+a*2.9)*s,p.z+Math.sin(i*7)*s*.74,
          s*(1-a)*.7,a<.32?0xffec84:a<.62?0xff8d16:0xe84114,2.3);
      }
    },
    launch(p,s,t,water){
      if(t<0||t>=.32)return;
      const a=t/.32;
      if(!water&&a<.3)puff(p.x,p.y+s*.8,p.z,2.2*s*(1-a/.3),0xffdf7b);
      for(let i=0;i<10;i++){
        const h=a*(.5+i/15);
        puff(p.x+Math.cos(i*2.4)*s*h*2,p.y+s*h*4,p.z+Math.sin(i*2.4)*s*h*2,
          s*(1-a)*(water ? .38 : .52+a),water?0x98edff:0x979698);
      }
    },
    puff,
    finish(){
      cloud.instanceMatrix.needsUpdate=true;
      if(cloud.instanceColor)cloud.instanceColor.needsUpdate=true;
    },
    dispose(){root.remove(cloud);cloud.dispose();mat.dispose();geo.dispose();}
  };
}
