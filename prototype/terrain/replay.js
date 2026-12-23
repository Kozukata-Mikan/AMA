import {receiverHud} from '../../tactical-map/receiver-hud.js';
import {attackEffects,flightProgress} from './combat-fx.js';
import {profiles} from './quality.js';
import {artColor,flightPoint} from '../../tactical-map/guidance-art.js';
import {blastWaves} from './wave.js';
import {unitLayer} from './unit-marker.js';
import {effects} from './effects.js';
import * as T from 'three';

// Presentation only. Endpoints come from the visible phase snapshot.
export function mountReplay({scene,camera,controls,view,renderer,schedule,units,shots,reflections,weather,strength=.7,profile=profiles.standard}) {
  const motionPreference=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
  const undisclosed=new Set(units.filter(u=>u.symbol?.shadow||['shadow','classified'].includes(u.observationLevel)).map(u=>u.id));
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
    paths.push(a.x,a.y,a.z,b.x,b.y,b.z);
    colors.push(color.r,color.g,color.b,color.r,color.g,color.b);
  }
  const hasChanges=units.some(u=>u.form&&u.beforeLayout&&JSON.stringify(u.form.layout)!==JSON.stringify(u.beforeLayout));
  const beforeUnits=hasChanges?units.map(u=>u.form&&u.beforeLayout?{...u,form:{...u.form,layout:u.beforeLayout}}:u):units;
  let post=0,relayout=true,clock=0,tailClock=Infinity;
  const markers=unitLayer(root,[]);
  const fx=effects(root,profile.puffs);
  const scale=span*.013;
  units.forEach(u=>{
    const p=positions.get(u.id);
    const known=!u.symbol?.shadow&&!['shadow','classified'].includes(u.observationLevel);
    const surface=u.surface??0;
    if(known&&p.y!==surface) {
      const base=new T.Vector3(p.x,surface,p.z);
      segment(p,base,new T.Color(0x7eafbd));bounds.expandByPoint(base);
    }
    labels.push({p:p.clone(),origin:p,u,known,visible:false});
  });
  // A single line buffer for all paths, including submerged paths below the sea plane.
  const splashes=new Map();
  const curves=shots.map((shot,i)=>{
    const a=positions.get(shot.actorId);
    let b=shot.blast?centerOf(shot.blast.center):positions.get(shot.targetId);
    if(shot.blast){
      const tint=new T.Color(0xffcb71),s=span*.018;
      for(const step of [new T.Vector3(s,0,0),new T.Vector3(0,s,0),new T.Vector3(0,0,s)])
        segment(b.clone().sub(step),b.clone().add(step),tint);
    }
    // Only the anonymous observed path is allowed for an unclassified contact.
    if(undisclosed.has(shot.actorId))shot={...shot,skipFlash:true,kind:'direct',large:false,underwater:false};
    if(undisclosed.has(shot.targetId)&&!shot.blast)shot={...shot,pendingImpact:true};
    // An observed near miss finishes alongside the hull. Keep all copies of
    // one splash together and never move a recorded blast centre or a unit.
    if(!shot.hits&&!shot.blast&&!shot.ram&&!shot.pendingImpact&&Math.abs(b.y)<.01){
      if(!splashes.has(b)){
        const offset=new T.Vector3(a.z-b.z,0,b.x-a.x);
        if(!offset.lengthSq())offset.x=1;
        splashes.set(b,b.clone().addScaledVector(offset.normalize(),span*.079));
      }
      b=splashes.get(b);
    }
    const kind={...shot,id:shot.kind};
    const color=new T.Color(artColor(kind));
    const start={x:a.x,y:a.z,z:a.y},end={x:b.x,y:b.z,z:b.y};
    const curve={getPoint(f,v=new T.Vector3()){
      const p=flightPoint(start,end,kind,f);
      return v.set(p.x,p.z,p.y);
    }};
    const box=new T.Box3();
    let previous=curve.getPoint(0),next=new T.Vector3();
    box.expandByPoint(previous);
    for(let j=1;j<=profile.segments;j++){
      curve.getPoint(j/profile.segments,next);
      box.expandByPoint(next);
      if(!shot.underwater||j%2)segment(previous,next,color);
      const temp=previous;previous=next;next=temp;
    }
    bounds.union(box);
    return {curve,shot,a,b,i,box:box.expandByScalar(span*.10)};
  });
  const wave=blastWaves(root,curves,span,profile.waves);
  function geometry(points,colors){
    const geom=new T.BufferGeometry();
    geom.setAttribute('position',new T.Float32BufferAttribute(points,3));
    geom.setAttribute('color',new T.Float32BufferAttribute(colors,3));
    return geom;
  }
  const lines=new T.LineSegments(geometry(paths,colors),new T.LineBasicMaterial({vertexColors:true,transparent:true,opacity:.34,depthTest:false}));
  lines.renderOrder=5;root.add(lines);
  const gain=Math.min(1,Math.max(0,strength))/.7;
  const bursts=attackEffects(root,profile,curves.length,gain);
  const center=bounds.getCenter(new T.Vector3()),radius=bounds.getBoundingSphere(new T.Sphere()).radius;
  function home(){
    inspected=null;lines.material.opacity=.34;
    // Frame the actual projected flight paths. A bounding sphere alone wastes
    // most of the viewport on a wide screen, particularly in a two-ship duel.
    const facing=new T.Vector3(.5,.65,1).normalize();
    if(units.length===2){
      const d=labels[1].origin.clone().sub(labels[0].origin);d.y=0;
      if(d.lengthSq()>.01){
        d.normalize();
        facing.set(-d.z,0,d.x);
        if(facing.z<0)facing.negate();
        facing.addScaledVector(d,-.32);facing.y=.61;facing.normalize();
      }
    }
    const right=new T.Vector3().crossVectors(camera.up,facing).normalize();
    const up=new T.Vector3().crossVectors(facing,right);
    const half=Math.tan(camera.fov*Math.PI/360),v=new T.Vector3();
    const margin=Math.max(1.2,span*(units.length===2?.151:.105));
    let d=Math.max(6,radius*1.26);
    function include(x,y,z){
      v.set(x,y,z).sub(center);
      d=Math.max(d,v.dot(facing)+Math.max((Math.abs(v.dot(right))+margin)/(.89*half*camera.aspect),
       (Math.abs(v.dot(up))+margin)/(.85*half)));
    }
    for(let i=0;i<paths.length;i+=3)include(paths[i],paths[i+1],paths[i+2]);
    for(const {origin:p} of labels)include(p.x,p.y,p.z);
    if(shots.some(c=>c.blast))d=Math.max(d,1.12*radius/Math.sin(Math.atan(half*Math.min(1,camera.aspect))));
    controls.target.copy(center);
    camera.position.copy(center).addScaledVector(facing,d);
    controls.minDistance=.8;controls.maxDistance=Math.max(d*5,200);
    camera.far=Math.max(10000,d*12);camera.updateProjectionMatrix();controls.update();schedule();
  }
  // Side-list inspection operates only on an already identified, drawn model.
  // Keep the same clock and world-space origin when orbiting a close-up.
  let inspected=null;
  function inspect(id){
    const subject=labels.find(e=>e.u.id===id);
    if(!subject?.known||!subject.u.form?.layout?.plan)return;
    const {p,u}=subject;
    inspected=id;lines.material.opacity=.06;
    const size=scale*Math.max(1,u.form.length);
    const azimuth=2.1-(u.heading||0)*Math.PI/180;
    const offset=new T.Vector3(Math.sin(azimuth),.68,Math.cos(azimuth)).normalize();
    const radius=Math.max(1.2,size*(u.branch==='army'?4.9:3.65)/Math.min(1,camera.aspect*.73));
    controls.target.copy(p);
    if(u.branch!=='air')controls.target.y+=scale*.34;
    camera.position.copy(controls.target).addScaledVector(offset,radius);
    controls.update();schedule();
  }
  home();
  const point=new T.Vector3();
  const frustumMatrix=new T.Matrix4(),vp=new T.Matrix4(),sphere=new T.Sphere(),frustum=new T.Frustum();
  const projected=new T.Vector3(),active=[];
  let hud;
  function visible(p,radius){
    return frustum.intersectsSphere(sphere.set(p,radius));
  }
  function configureModels(){
    const current=post===2?units:beforeUnits;
    const ranked=[];
    const pixelsPerRadian=(view.clientHeight||1)*camera.projectionMatrix.elements[5]/2;
    const items=current.map((u,i)=>{
      // Only flying stores are released in flight. Ships and army formations
      // retain their observed complement until the impact frame.
      if(post===1&&u.branch==='air')u=units[i];
      const v={...u,lod:'far'};
      const origin=labels[i].origin;
      const size=scale*Math.max(1,u.form?.length??1);
      if(!u.form||u.symbol?.shadow||!visible(origin,size*3))return v;
      projected.copy(origin).applyMatrix4(camera.matrixWorldInverse);
      const extent=2.8*size*pixelsPerRadian/Math.max(.1,-projected.z);
      if(extent>=profile.midPx)ranked.push({v,extent});
      return v;
    });
    ranked.sort((a,b)=>b.extent-a.extent);
    let near=0,medium=0;
    for(const {v,extent} of ranked){
      const city=v.form.kind==='city';
      if(near<profile.detail&&extent>=profile.nearPx&&(!city||profile.shadow===2)){
        v.lod='near';near++;
      }else if(medium<profile.medium&&(!city||profile.shadow>0)){
        v.lod='medium';medium++;
      }
    }
    markers.configure(items,profile.shadow);relayout=false;
    for(const [i,u] of items.entries())labels[i].far=u.lod==='far';
  }
  function paint(t,notify=true,tail=Infinity){
    clock=t;tailClock=tail;
    camera.updateMatrixWorld();
    const old=frustumMatrix;
    vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
    if(!old.equals(vp)){relayout=true;old.copy(vp)}
    frustum.setFromProjectionMatrix(vp);
    const reduced=!!motionPreference?.matches;
    const flight=flightProgress(t),impact=Math.max(0,(t-.7)/.3);
    wave(reduced||!gain?0:impact,frustum);
    const sink=Math.min(1,impact/.91),motion=sink*sink*(3-2*sink);
    const stage=t>=.7?2:t>=.32?1:0;
    if(hasChanges&&post!==stage){post=stage;relayout=true}
    if(relayout)configureModels();
    markers.begin(1-motion);fx.begin(profile.density);
    let wrecks=0;
    for(const [index,entry] of labels.entries()){
      const {p,origin,u,known}=entry;
      p.copy(origin);
      const status=known?(t<.7?u.beforeStatus:u.status):undefined;
      const fire=known&&(t<.7?u.beforeFire:u.fire);
      let size=scale,pitch=0,wreck=false;
      const crashed=status==='sunk'&&u.navalKind==='air';
      if(status==='destroyed'&&u.branch!=='air'||status==='rebuilding'){
        // A destroyed ground unit fades to the same X as the focus replay.
        size*=1-motion;wreck=sink>=1;
        if(wreck)size=scale;
      }else if(status==='sunk'&&u.navalKind==='land'){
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
          // The visual fall ends at the map coordinate. There is no rule-based drift.
          where.copy(origin);
          where.y+=(ground-origin.y)*f*f;
        };
        fall(p,sink);
        pitch=-1.25*sink;
        if(visible(p,scale*12))for(let k=1;k<=10;k++){
          const f=sink-k*.054;
          if(f<0)break;
          fall(point,f);
          fx.puff(point.x,point.y,point.z,scale*(.34+k*.055)*(1-impact),k%2?0x343940:0x515359);
        }
        if(sink>=1){wreck=true;pitch=0}
      }else if(p.y>=0&&visible(p,scale*12)){
        const time=entry.far?Math.floor(t*6*profile.farHz)/profile.farHz:t*6;
        fx.damage(p,scale,time,status==='heavy',fire,u.branch==='air'?u.heading??0:null);
      }
      entry.visible=visible(p,scale*3*Math.max(1,u.form?.length??1));
      if(!entry.visible)continue;
      if(!wreck||wrecks++<profile.wrecks)markers.set(index,p,size,pitch,wreck);
      const loss=crashed||u.branch==='air'?'墜落':status==='sunk'&&u.navalKind!=='land'?'沈没':'損壊';
      entry.text=known?u.name+'  ·  '+(wreck?loss:p.y===origin.y?u.level:(p.y<0?'深度 ':'高度 ')+Math.abs(p.y).toFixed(1)):u.name;
    }
    markers.finish();markers.animate(t*6);
    if(renderer?.domElement&&renderer.domElement.dataset.fieldModels!==String(markers.models))
      renderer.domElement.dataset.fieldModels=markers.models;
    active.length=0;
    for(const c of curves){
      if(!frustum.intersectsBox(c.box))continue;
      if(t>=.7&&(c.shot.pendingImpact||!visible(c.b,span*.18)))continue;
      if(t<.7&&c.shot.kind!=='ray'&&!visible(c.curve.getPoint(flight,point),span*.23)
        &&(t>=.47||!visible(c.a,span*.13)))continue;
      active.push(c);
    }
    bursts.paint(active,t,scale,visible,reduced,tail);
    // Only already visible launches and confirmed hits can light the water.
    if(reflections){
      let n=0;
      const release=t<.7,energy=release?Math.max(0,1-Math.max(0,t-.10)/.14):Math.max(0,1-(t-.70)/.13);
      if(!reduced&&gain&&energy>0&&t>=.04)for(const {a,b,shot} of active){
        const source=release?a:b;
        if(shot.underwater||Math.abs(source.y)>.02||!visible(source,scale*10)||
          (release?shot.skipFlash:(!shot.hits||shot.pendingImpact)))continue;
        if(reflections.slice(0,n).some(l=>l.x===source.x&&l.y===source.z))continue;
        reflections[n++].set(source.x,source.z,scale*(release?9:13),energy*gain);
        if(n>=reflections.length)break;
      }
      for(;n<reflections.length;n++)reflections[n].w=0;
    }
    fx.finish();
    if(notify)schedule();
  }
  function names(){
    const w=view.clientWidth,h=view.clientHeight;
    hud??=receiverHud(view,true);
    hud.start(w,h,weather,{x:controls.target.x,y:controls.target.z},profile.labels);
    for(const {text,p,u,visible,known} of labels){
      if(!visible)continue;
      point.copy(p).project(camera);
      if(Math.abs(point.x)>1||Math.abs(point.y)>1||Math.abs(point.z)>1)continue;
      const px=(1+point.x)*w/2,py=(1-point.y)*h/2;
      const clear=labels.length<=8?Math.min(71,h*.125):24;
      hud.caption(px,py,text,known?u.side:'unknown',clear,inspected===u.id);
    }
    hud.finish();
  }
  function refresh(){paint(clock,false,tailClock)}
  return {paint,names,home,inspect,refresh,lighting:markers.lighting,dispose(){
    fx.dispose();markers.dispose();controls.dispose();
    hud?.dispose();
    root.traverse(obj=>{obj.geometry?.dispose();obj.material?.dispose();if(obj.isInstancedMesh)obj.dispose()});
    scene.remove(root);
  }};
}
