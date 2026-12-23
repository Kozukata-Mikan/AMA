import * as T from 'three';

// Clock-driven effects can be replayed backwards without accumulating particles.
export function effects(root,capacity){
  const geo=new T.IcosahedronGeometry(1),mat=new T.MeshBasicMaterial({transparent:true,opacity:.9,depthTest:false});
  const cloud=new T.InstancedMesh(geo,mat,Math.max(1,Math.min(30000,capacity)));
  cloud.count=0;cloud.frustumCulled=false;cloud.renderOrder=7;root.add(cloud);
  const dummy=new T.Object3D(),color=new T.Color();
  cloud.instanceMatrix.setUsage(T.DynamicDrawUsage);
  let density=1,limit=cloud.instanceMatrix.count;
  function upload(attr){
    if(!attr||!cloud.count)return;
    attr.clearUpdateRanges();attr.addUpdateRange(0,attr.itemSize*cloud.count);attr.needsUpdate=true;
  }
  function puff(x,y,z,r,tint,stretch=1){
    if(r<=0||cloud.count>=limit)return;
    dummy.position.set(x,y,z);dummy.scale.set(r,r*stretch,r);dummy.updateMatrix();
    cloud.setMatrixAt(cloud.count,dummy.matrix);
    cloud.setColorAt(cloud.count++,color.set(tint));
  }
  return {
    begin(factor=1,cap=cloud.instanceMatrix.count){
      cloud.count=0;density=factor;limit=Math.min(cloud.instanceMatrix.count,cap);
    },
    get count(){return cloud.count},
    get full(){return cloud.count>=limit},
    damage(p,s,time,heavy,fire,heading=null){
      if(cloud.count>=limit||(!heavy&&!fire))return;
      const az=(heading??0)*Math.PI/180;
      const black=Math.ceil(5*density),orange=Math.ceil(9*density);
      if(heavy)for(let i=0;i<black;i++){
        const a=(time*.45+i/black)%1;
        puff(p.x+(heading==null?a*3:-Math.sin(az)*a*10)*s,p.y+(.7+a*(heading==null?9:1.6))*s,p.z+(heading==null?0:Math.cos(az)*a*10*s),s*(.6+1.35*a)*(1-a**8),i%2?0x272c33:0x39404a);
      }
      if(fire)for(let i=0;i<orange;i++){
        const a=(time*1.7+i/orange)%1;
        puff(p.x+Math.cos(i*17+a)*s*.75,p.y+(.6+a*2.9)*s,p.z+Math.sin(i*7)*s*.74,
          s*(1-a)*.7,a<.32?0xffec84:a<.62?0xff8d16:0xe84114,2.3);
      }
    },
    launch(p,s,t,water){
      if(t<0||t>=.32||cloud.count>=limit)return;
      const a=t/.32;
      if(!water&&a<.3)puff(p.x,p.y+s*.8,p.z,2.2*s*(1-a/.3),0xffdf7b);
      const n=Math.ceil(10*density);
      for(let i=0;i<n;i++){
        const h=a*(.5+i/(n*1.5));
        puff(p.x+Math.cos(i*2.4)*s*h*2,p.y+s*h*4,p.z+Math.sin(i*2.4)*s*h*2,
          s*(1-a)*(water ? .38 : .52+a),water?0x98edff:0x979698);
      }
    },
    puff,
    finish(){
      cloud.visible=cloud.count>0;upload(cloud.instanceMatrix);upload(cloud.instanceColor);
    },
    dispose(){root.remove(cloud);cloud.dispose();mat.dispose();geo.dispose();}
  };
}
