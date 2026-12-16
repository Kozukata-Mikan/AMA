import {blastWaves} from './wave.js';
import {unitLayer} from './unit-marker.js';
import {effects} from './effects.js';
import * as T from 'three';

// Presentation only. Endpoints come from the visible phase snapshot.
export function mountReplay({scene,camera,controls,view,renderer,schedule,units,shots}) {
  const positions=new Map(units.map(u=>[u.id,new T.Vector3(u.x,u.z,u.y)]));
  const bounds=new T.Box3().setFromPoints([...positions.values()]);
  const centerOf=({x,y,z})=>new T.Vector3(x,z,y);
  for(const {blast} of shots)if(blast){
    const c=centerOf(blast.center);
    bounds.expandByPoint(c.clone().addScalar(blast.radius));
    bounds.expandByPoint(c.clone().subScalar(blast.radius));
  }
  const span=Math.max(6,bounds.getSize(new T.Vector3()).length());
  const root=new T.Group();
  scene.add(root);
  const paths=[],colors=[],labels=[];
  function segment(a,b,color){
    paths.push(...a.toArray(),...b.toArray());
    colors.push(...color.toArray(),...color.toArray());
  }
  const markers=unitLayer(root,units),fx=effects(root,units.length*24+shots.length*11);
  const scale=span*.013;
  units.forEach(u=>{
    const p=positions.get(u.id);
    if((u.status==='destroyed'&&u.branch==='air')||(u.status==='sunk'&&u.navalKind==='air'))bounds.expandByPoint(new T.Vector3(p.x,u.surface??0,p.z));
    if(p.y!==0) {
      const base=new T.Vector3(p.x,0,p.z);
      segment(p,base,new T.Color(0x7eafbd));bounds.expandByPoint(base);
    }
    const label=document.createElement('div');
    label.style.cssText='position:absolute;left:0;top:0;pointer-events:none;padding:3px 6px;background:#091a28eb;border-radius:4px;white-space:nowrap;font:12px system-ui;color:'+u.color;
    label.textContent=u.name+'  ·  '+u.level;
    view.append(label);labels.push({label,p:p.clone(),origin:p,u});
  });
  // A single line buffer for all paths, including submerged paths below the sea plane.
  const curves=shots.map((shot,i)=>{
    const a=positions.get(shot.actorId),b=shot.blast?centerOf(shot.blast.center):positions.get(shot.targetId);
    if(shot.blast){
      const tint=new T.Color(0xffcb71),s=span*.018;
      for(const step of [new T.Vector3(s,0,0),new T.Vector3(0,s,0),new T.Vector3(0,0,s)])
        segment(b.clone().sub(step),b.clone().add(step),tint);
    }
    const mid=a.clone().lerp(b,.5);
    const length=Math.max(a.distanceTo(b),span*.04);
    const color=new T.Color(shot.underwater?0x70ecff:shot.kind==='ray'?0xe4acff:0xffd078);
    if(shot.underwater) mid.y=Math.min(a.y,b.y)-length*.06;
    else if(shot.kind==='lobbed'||shot.large) mid.y+=length*.52;
    else if(shot.kind==='inertial') mid.y+=length*.16;
    else if(['radar','computer'].includes(shot.kind)){
      mid.x-=(b.z-a.z)*.19;mid.z+=(b.x-a.x)*.19;mid.y+=length*.12;
    }
    const curve=new T.QuadraticBezierCurve3(a,mid,b);
    const samples=curve.getPoints(32);
    samples.forEach((p,j)=>{
      bounds.expandByPoint(p);
      if(j&&(!shot.underwater||j%2))segment(samples[j-1],p,color);
    });
    return {curve,shot,a,b,i};
  });
  const wave=blastWaves(root,curves,span);
  function geometry(points,colors){
    const geom=new T.BufferGeometry();
    geom.setAttribute('position',new T.Float32BufferAttribute(points,3));
    geom.setAttribute('color',new T.Float32BufferAttribute(colors,3));
    return geom;
  }
  const lines=new T.LineSegments(geometry(paths,colors),new T.LineBasicMaterial({vertexColors:true,transparent:true,opacity:.76,depthTest:false}));
  lines.renderOrder=5;root.add(lines);
  const count=Math.max(1,Math.min(24,Math.floor(24000/curves.length)));
  const particles=new T.Points(geometry(new Float32Array(count*curves.length*3),new Float32Array(count*curves.length*3)),
    new T.PointsMaterial({vertexColors:true,size:3.5,sizeAttenuation:false,depthTest:false,transparent:true,blending:T.AdditiveBlending}));
  particles.frustumCulled=false;particles.renderOrder=8;root.add(particles);
  const center=bounds.getCenter(new T.Vector3()),radius=bounds.getBoundingSphere(new T.Sphere()).radius;
  function home(){
    const d=Math.max(6,radius*1.32/Math.sin(Math.atan(Math.tan(camera.fov*Math.PI/360)*Math.min(1,view.clientWidth/view.clientHeight))));
    controls.target.copy(center);
    camera.position.copy(center).addScaledVector(new T.Vector3(.5,.65,1).normalize(),d);
    controls.minDistance=.8;controls.maxDistance=Math.max(d*5,200);
    camera.far=Math.max(10000,d*12);camera.updateProjectionMatrix();controls.update();schedule();
  }
  home();
  const point=new T.Vector3();
  function paint(t){
    const {position,color}=particles.geometry.attributes;
    const flight=Math.min(1,t/.7),impact=Math.max(0,(t-.7)/.3);
    wave(impact);
    const sink=Math.min(1,impact/.91),motion=sink*sink*(3-2*sink);
    markers.begin(1-motion);fx.begin();
    for(const [index,{label,p,origin,u}] of labels.entries()){
      p.copy(origin);
      const status=t<.7?u.beforeStatus:u.status;
      const fire=t<.7?u.beforeFire:u.fire;
      let size=scale,pitch=0,wreck=false;
      const crashed=status==='sunk'&&u.navalKind==='air';
      if(status==='sunk'&&u.navalKind==='land'){
        wreck=true;
      }else if(status==='sunk'&&!crashed){
        wreck=sink>=1||u.beforeStatus==='sunk';
        if(!wreck){
          p.y-=motion*scale*5;
          size*=1-motion*.35;
          pitch=-.9*motion;
        }
      }else if(crashed||status==='destroyed'&&u.branch==='air'){
        const ground=u.surface??0;
        const fall=(where,f)=>{
          const a=(u.heading??0)*Math.PI/180;
          where.copy(origin);
          where.x+=Math.sin(a)*scale*6*f;
          where.z-=Math.cos(a)*scale*6*f;
          where.y+=(ground-origin.y)*f*f;
        };
        fall(p,sink);
        pitch=-1.25*sink;
        for(let k=1;k<=10;k++){
          const f=sink-k*.054;
          if(f<0)break;
          fall(point,f);
          fx.puff(point.x,point.y,point.z,scale*(.34+k*.055)*(1-impact),k%2?0x343940:0x515359);
        }
        if(sink>=1){if(crashed)wreck=true;else size=0;}
      }else if(p.y>=0){
        fx.damage(p,scale,t*6,status==='heavy',fire);
      }
      markers.set(index,p,size,pitch,wreck);
      label.textContent=u.name+'  ·  '+(wreck?(crashed?'墜落':u.navalKind==='land'?'損壊':'沈没'):!size?'墜落':p.y===origin.y?u.level:(p.y<0?'深度 ':'高度 ')+Math.abs(p.y).toFixed(1));
    }
    markers.finish();
    let n=0;
    for(const {curve,shot,a,b,i} of curves){
      if(!shot.skipFlash)fx.launch(a,scale,t,shot.underwater);
      if(impact>0&&shot.pendingImpact)continue;
      for(let j=0;j<count;j++){
        if(!impact){
          curve.getPoint(Math.max(0,flight-j*.003),point);
          const f=1-j/count;
          color.setXYZ(n,f,f,shot.underwater?1:f*.54);
        }else{
          const angle=j*2.4+i, h=1-2*(j+.5)/count, r=Math.sqrt(1-h*h);
          point.set(Math.cos(angle)*r,h,Math.sin(angle)*r).multiplyScalar(span*(shot.hits ? .065 : .027)*Math.sqrt(impact)).add(b);
          point.y-=span*.03*impact*impact;
          const f=1-impact;
          color.setXYZ(n,shot.hits?f:f*.4,shot.hits?f*.48:f*.8,shot.hits?f*.05:f);
        }
        position.setXYZ(n++,point.x,point.y,point.z);
      }
    }
    fx.finish();
    particles.geometry.setDrawRange(0,n);position.needsUpdate=color.needsUpdate=true;schedule();
  }
  function names(){
    const w=view.clientWidth,h=view.clientHeight,occupied=new Set();
    for(const {label,p} of labels){
      point.copy(p).project(camera);
      const x=Math.max(0,Math.min(w-label.offsetWidth,(1+point.x)*w/2+14));
      let y=(1-point.y)*h/2-22;
      const k=Math.floor(x/120);
      while(occupied.has(k+':'+Math.floor(y/24)))y+=24;
      occupied.add(k+':'+Math.floor(y/24));
      label.style.visibility=Math.abs(point.x)>1||Math.abs(point.y)>1||Math.abs(point.z)>1||y>h?'hidden':'visible';
      label.style.transform='translate('+x+'px,'+Math.max(0,y)+'px)';
    }
  }
  return {paint,names,home,dispose:()=>{fx.dispose();markers.dispose();controls.dispose();renderer.dispose();renderer.forceContextLoss();}};
}
