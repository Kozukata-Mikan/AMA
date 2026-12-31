import {grounded,terminal,lossPose} from './battle-loss.js';
import {flightPose} from './replay-aircraft.js';
import {salvoTime,replayMs} from '../../tactical-map/salvo-clock.js';
import {receiverHud} from '../../tactical-map/receiver-hud.js';
import {attackEffects,flightProgress} from './combat-fx.js';
import {profiles} from './quality.js';
import {replayCurve,renderImpulse,cameraImpulse,beamStart} from './replay-flight.js';
import {prepareImpacts,crowdLight,labelBudget,shotWindows} from './replay-density.js';
import {blastWaves} from './wave.js';
import {unitLayer} from './unit-marker.js';
import {effects} from './effects.js';
import * as T from 'three';

// Presentation only. Endpoints come from the visible phase snapshot.
export function mountReplay({scene,camera,controls,view,viewport=view,renderer,schedule,units,shots,reflections,weather,grid,strength=.7,profile=profiles.standard}) {
  const directed=view.dataset?.directed==='1';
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
  const paths=[],colors=[],labels=[],framing=[],missiles=new Map();
  function segment(a,b,color){
    paths.push(a.x,a.y,a.z,b.x,b.y,b.z);
    colors.push(color.r,color.g,color.b,color.r,color.g,color.b);
  }
  // Compare immutable loadouts once and reuse the original descriptor
  // when no mount changed. Large squadrons frequently share one layout.
  const changedLayouts=[];
  let beforeUnits=units;
  for(let i=0;i<units.length;i++){
    const u=units[i];
    if(!u.form||u.projectileState||!u.beforeLayout||u.form.layout===u.beforeLayout||
       JSON.stringify(u.form.layout)===JSON.stringify(u.beforeLayout))continue;
    if(beforeUnits===units)beforeUnits=units.slice();
    beforeUnits[i]={...u,form:{...u.form,layout:u.beforeLayout}};
    changedLayouts.push(i);
  }
  const hasChanges=changedLayouts.length>0;
  let post=0,relayout=true,clock=0,tailClock=Infinity;
  // Only legacy simultaneous hits share a global opacity ramp. Directed
  // and staggered losses keep the same solid hull as surviving units.
  const mass=shots.some(s=>s.timing?.mass);
  const fadeSunk=!mass&&!directed;
  const waterline=directed&&units.some(u=>!undisclosed.has(u.id)&&u.status==='sunk'&&
    u.branch==='navy'&&!grounded(u)&&u.navalKind!=='submarine'&&!u.projectileState);
  const markers=unitLayer(root,[],{fadeSunk,waterline});
  const fx=effects(root,profile.puffs);
  const losses=[];
  const dense=units.length>50;
  const scale=span*(dense?.0085:.013);
  const byId=new Map();
  const crowd=crowdLight();
  let homeDistance=1,ratio=1,elapsed=0;
  units.forEach(u=>{
    const p=positions.get(u.id);
    const known=!u.symbol?.shadow&&!['shadow','classified'].includes(u.observationLevel);
    const surface=u.surface??0;
    if(!directed&&known&&!u.projectileState&&p.y!==surface) {
      const base=new T.Vector3(p.x,surface,p.z);
      segment(p,base,new T.Color(0x7eafbd));bounds.expandByPoint(base);
    }
    const entry={p:p.clone(),origin:p,u,known,visible:false,index:labels.length,priority:0};
    if(directed&&known)entry.flight=flightPose(u,p,scale,grid?.surfaceAt);
    labels.push(entry);byId.set(u.id,entry);
  });
  // Keep the sampled bounds for the camera. Only the elapsed flight is drawn.
  // An observed near miss may land on the shore beside a vessel.
  // Resolve the visual endpoint against the same sampled grid as the renderer.
  function oceanAt(p){
    if(directed&&grid?.waterAt)return grid.waterAt(p.x,p.z);
    if(!grid?.length||!grid[0]?.length)return true;
    const find=(axis,last,entry)=>{
      const sign=entry(0)<=entry(last)?1:-1;
      let lo=0,hi=last;
      while(hi-lo>1){
        const mid=(lo+hi)>>1;
        if(sign*entry(mid)<sign*axis)lo=mid;else hi=mid;
      }
      return Math.abs(entry(lo)-axis)<Math.abs(entry(hi)-axis)?lo:hi;
    };
    const row=find(p.z,grid.length-1,i=>grid[i][0].y);
    const col=find(p.x,grid[row].length-1,i=>grid[row][i].x);
    const cell=grid[row][col];
    return cell.z<=0&&cell.kind!=='land';
  }
  const splashes=new Map(),wingSides=new Map();
  const flying=()=>directed&&view.dataset.chartLocked!=='1'&&
    (!motionPreference?.matches||view.dataset.allowFx==='1');
  // Build immutable ballistic paths from the pose at release to the pose
  // at arrival. Keep the original path for chart view and reduced motion.
  const curves=shots.map((shot,i)=>{
    const a=positions.get(shot.actorId);
    let b=shot.blast?centerOf(shot.blast.center):positions.get(shot.targetId);
    if(shot.blast&&!shot.reentry){
      const tint=new T.Color(0xffcb71),s=span*.018;
      for(const step of [new T.Vector3(s,0,0),new T.Vector3(0,s,0),new T.Vector3(0,0,s)])
        segment(b.clone().sub(step),b.clone().add(step),tint);
    }
    // Only the anonymous observed path is allowed for an unclassified contact.
    if(undisclosed.has(shot.actorId))shot={...shot,skipFlash:true,kind:'direct',large:false,underwater:false,
      kickTier:0,railgun:false,hotRay:false};
    if(shot.kind==='computer'&&byId.get(shot.actorId)?.u.branch==='air'){
      const side=-(wingSides.get(shot.actorId)??-1);
      wingSides.set(shot.actorId,side);
      shot={...shot,airLaunch:true,releaseSide:side};
    }
    if(undisclosed.has(shot.targetId)&&!shot.blast)shot={...shot,pendingImpact:true};
    // An observed near miss finishes alongside the hull. Keep all copies of
    // one splash together and never move a recorded blast centre or a unit.
    const target=byId.get(shot.targetId)?.u;
    const surfaceHull=target?.branch==='navy'&&!target.projectileState&&target.navalKind!=='land'&&target.navalKind!=='air';
    let seaContact=surfaceHull&&Math.abs(b.y)<.01;
    let landContact=directed&&!shot.pendingImpact&&grounded(target)&&
      (!shot.blast||Math.abs(b.y-(grid?.surfaceAt?.(b.x,b.z)??target.surface??0))<.03);
    // An observed miss has a distinct impact point. Re-sample the actual
    // shore under the offset, without changing hit counts or recorded blasts.
    if(landContact&&!shot.hits&&!shot.blast&&!shot.ram){
      const side=new T.Vector3(a.z-b.z,0,b.x-a.x);
      if(!side.lengthSq())side.x=1;
      const offset=Number.isFinite(shot.spread)?shot.spread:((i%2?1:-1)*(.69+(i*17%11)*.04));
      b=b.clone().addScaledVector(side.normalize(),scale*5*offset);
      const y=grid?.surfaceAt?.(b.x,b.z);
      if(Number.isFinite(y))b.y=y;
      seaContact=!oceanAt(positions.get(shot.targetId))&&oceanAt(b);
      landContact=!seaContact;
    }else if(!shot.hits&&!shot.blast&&!shot.ram&&!shot.pendingImpact&&seaContact){
      const key=Number.isFinite(shot.spread)?shot:b;
      if(!splashes.has(key)){
        const offset=new T.Vector3(a.z-b.z,0,b.x-a.x);
        if(!offset.lengthSq())offset.x=1;
        splashes.set(key,b.clone().addScaledVector(offset.normalize(),span*(Number.isFinite(shot.spread) ? .095*shot.spread : .079)));
      }
      b=splashes.get(key);
      seaContact=oceanAt(b);
      if(directed&&!seaContact){
        landContact=true;
        b.y=grid?.surfaceAt?.(b.x,b.z)??b.y;
      }
    }else if(seaContact&&shot.underwater&&shot.hits&&!shot.blast&&!shot.pendingImpact){
      // Place the burst on the visible facing hull, not through the centre.
      const theta=(target.heading||0)*Math.PI/180;
      const toward=new T.Vector3(a.x-b.x,0,a.z-b.z).normalize();
      const across=toward.x*Math.cos(theta)+toward.z*Math.sin(theta);
      const edge=Math.min(scale*2.65,scale*.67/Math.max(.01,Math.abs(across)),b.distanceTo(a)*.36);
      b=b.clone().addScaledVector(toward,edge);
    }
    const curve=replayCurve(a,b,shot),box=new T.Box3(),sample=new T.Vector3();
    for(let j=0;j<=profile.segments;j++){
      curve.getPoint(j/profile.segments,sample);
      box.expandByPoint(sample);framing.push(sample.x,sample.y,sample.z);
    }
    bounds.union(box);
    const item={curve,shot,a,b,i,seaContact,landContact,box:box.expandByScalar(span*.10)};
    const launch=byId.get(shot.actorId)?.flight;
    const receive=!shot.blast&&byId.get(shot.targetId)?.flight;
    if((launch||receive)&&shot.timing){
      const source=launch?launch(shot.timing.start,a.clone()):a;
      const end=receive?receive(shot.timing.arrival,b.clone()):b;
      const beam=shot.kind==='ray';
      const moving=beam?{getPoint:(f,out=new T.Vector3())=>out.lerpVectors(source,end,f)}:
        replayCurve(source,end,shot);
      item.poses={fixed:{a,b,curve},mobile:{a:source,b:end,curve:moving},launch,receive,beam};
      const swept=new T.Box3();
      for(let j=0;j<=profile.segments;j++){
        moving.getPoint(j/profile.segments,sample);
        swept.expandByPoint(sample);
      }
      // A moving beam spans both endpoints throughout its illumination.
      if(beam&&launch)swept.expandByPoint(launch(shot.timing.arrival,sample));
      if(beam&&receive)swept.expandByPoint(receive(shot.timing.start,sample));
      item.box.union(swept.expandByScalar(span*.10)).expandByScalar(Math.min(2,scale*2.5));
    }
    if(shot.large&&(shot.pendingImpact||shot.reentry))
      missiles.set(shot.reentry?shot.actorId:shot.targetId,item);
    return item;
  });
  for(const e of labels)if(e.known&&e.u.projectileState)e.leg=missiles.get(e.u.id);
  const missileEntries=labels.filter(e=>e.leg);
  if(mass)prepareImpacts(curves,scale);
  const eligible=shotWindows(curves);
  // The visible unit has one final damage snapshot. Apply it after the last
  // confirmed hit, so the hull cannot sink before its projectiles arrive.
  const finalHit=new Map();
  for(const {shot} of curves)if(shot.timing&&shot.hits>0&&!shot.pendingImpact)
    finalHit.set(shot.targetId,Math.max(finalHit.get(shot.targetId)??0,shot.timing.arrival));
  for(const {shot} of curves)if(!shot.timing&&shot.hits>0&&finalHit.has(shot.targetId))
    finalHit.set(shot.targetId,Math.max(finalHit.get(shot.targetId),1242));
  // Area hits can have multiple victims sharing one rendered shell.
  // A return salvo of the same phase must leave the launcher before it sinks.
  const discharge=new Map();
  if(mass){
    for(const u of units)if(Number.isFinite(u.replayHitMs))finalHit.set(u.id,u.replayHitMs);
    for(const {shot} of curves)if(shot.timing?.mass&&!shot.skipFlash){
      const {start,arrival}=shot.timing;
      const at=shot.kind==='ray'?start+(beamStart-.085)*(arrival-start)/.615:start;
      discharge.set(shot.actorId,Math.max(discharge.get(shot.actorId)??0,at));
    }
    for(const u of units)if(['sunk','destroyed','rebuilding'].includes(u.status)&&discharge.has(u.id))
      finalHit.set(u.id,Math.max(finalHit.get(u.id)??1242,discharge.get(u.id)));
  }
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
  // A high, isolated ballistic leg can leave the whole fleet smaller than
  // one caption. Follow that leg only until the viewer takes over the orbit.
  const solo=curves.length===1&&missiles.size===1?labels.find(e=>e.leg):null;
  const chase=new T.Vector3(),aim=new T.Vector3();
  let tracking=false;
  function release(){tracking=false}
  controls.addEventListener?.('start',release);
  function follow(){
    if(!solo||!tracking||directed||motionPreference?.matches)return;
    const {curve,shot}=solo.leg;
    const f=flightProgress(clock,shot);
    curve.getPoint(f,aim);
    const high=shot.reentry?1-f*f:f*(2-f);
    const zoom=high*high*(3-2*high);
    // Leave headroom for the ascent and space for the descending front.
    aim.y+=span*(shot.reentry?-.082*Math.sin(Math.PI*f):.105*(1-high));
    const distance=span*((shot.reentry?1.26:.91)*(1-zoom)+.51*zoom);
    controls.target.copy(aim);
    camera.position.copy(aim).addScaledVector(chase,distance/Math.min(1,camera.aspect));
    camera.lookAt(aim);
  }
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
    for(let i=0;i<framing.length;i+=3)include(framing[i],framing[i+1],framing[i+2]);
    for(const {origin:p} of labels)include(p.x,p.y,p.z);
    if(shots.some(c=>c.blast))d=Math.max(d,1.12*radius/Math.sin(Math.atan(half*Math.min(1,camera.aspect))));
    homeDistance=d;controls.target.copy(center);
    camera.position.copy(center).addScaledVector(facing,d);
    controls.minDistance=.8;controls.maxDistance=Math.max(d*5,200);
    camera.far=Math.max(10000,d*12);camera.updateProjectionMatrix();
    if(solo){
      tracking=true;
      const {a,b}=solo.leg;
      chase.set(a.z-b.z,0,b.x-a.x);
      if(chase.z<0)chase.negate();
      if(!chase.lengthSq())chase.z=1;
      chase.normalize();chase.y=.88;chase.normalize();
      follow();
    }
    controls.update();schedule();
  }
  // Side-list inspection operates only on an already identified, drawn model.
  // Keep the same clock and world-space origin when orbiting a close-up.
  let inspected=null;
  function inspect(id){
    const subject=labels.find(e=>e.u.id===id);
    if(!subject?.known||!subject.u.form?.layout?.plan)return;
    const {p,u}=subject;
    release();inspected=id;lines.material.opacity=.06;
    const size=scale*Math.max(1,u.form.length);
    const azimuth=2.1-(u.heading||0)*Math.PI/180;
    const offset=new T.Vector3(Math.sin(azimuth),.68,Math.cos(azimuth)).normalize();
    const distance=subject.leg?(subject.leg.shot.reentry?66:23):u.branch==='army'?4.9:3.65;
    const radius=Math.max(1.2,size*distance/Math.min(1,camera.aspect*.73));
    controls.target.copy(p);
    if(u.branch!=='air')controls.target.y+=scale*.34;
    camera.position.copy(controls.target).addScaledVector(offset,radius);
    controls.update();schedule();
  }
  home();
  const point=new T.Vector3(),tangent=new T.Vector3();
  let kick=0;
  const frustumMatrix=new T.Matrix4(),vp=new T.Matrix4(),sphere=new T.Sphere(),frustum=new T.Frustum();
  const projected=new T.Vector3(),active=[];
  let tileWidth,tileHeight;
  const candidates=[];
  const project={
    point:new T.Vector3(),
    tile(p){
      projected.copy(p).applyMatrix4(vp);
      return Math.floor((1+projected.x)*tileWidth/112)+4096*Math.floor((1-projected.y)*tileHeight/112);
    }
  };
  let hud;
  function visible(p,radius){
    return frustum.intersectsSphere(sphere.set(p,radius));
  }
  const changes=[];
  if(mass)for(const i of changedLayouts){
    const u=units[i];
    const at=u.branch==='air'?(discharge.get(u.id)??568):(finalHit.get(u.id)??1242);
    changes.push({i,at});
  }
  const visibleUnits=changes.length?beforeUnits.slice():null;
  // Unit snapshots are immutable for this replay. Reuse descriptors and
  // rebuild the batches only when a tier or a visible store layout changed.
  const descriptors=units.map((_,i)=>({i,extent:0,source:null,lod:'far',next:'far'}));
  const ranked=[],items=new Array(units.length);
  const nearBudget=dense?Math.min(profile.detail,renderer?.software?7:profile.name==='high'?48:26):profile.detail;
  const midBudget=dense?Math.min(profile.medium,renderer?.software?(units.length<=60?54:48):profile.medium):profile.medium;
  // Sample current transforms before assigning detail. One pass also
  // handles direct seeks, camera cuts and stationary cameras with moving units.
  const animated=directed?labels.filter(e=>e.known&&!e.leg&&!e.u.projectileState&&
    (e.flight||terminal(e.u.status)||terminal(e.u.beforeStatus))):[];
  for(const e of animated)e.animated=true;
  function sampleAnimated(moving,reduced){
    for(const e of animated){
      const {u,p,origin}=e;
      const arrival=finalHit.get(u.id)??1242;
      e.frameLoss=null;
      e.pitch=e.bank=0;
      if(moving&&e.flight)e.flight(u.status==='destroyed'?Math.min(elapsed,arrival):elapsed,p,e);
      else p.copy(origin);
      if(terminal(elapsed<arrival?u.beforeStatus:u.status)){
        const age=terminal(u.beforeStatus)||reduced?Infinity:Math.max(0,(elapsed-arrival)*.001);
        e.frameLoss=lossPose(e,age,scale,grid,oceanAt,moving,e.pitch,e.bank);
      }
    }
  }
  function configureModels(){
    const current=visibleUnits??(post===2?units:beforeUnits);
    ranked.length=0;
    const pixelsPerRadian=(viewport.clientHeight||1)*camera.projectionMatrix.elements[5]/2;
    let changed=false;
    for(let i=0;i<current.length;i++){
      const unit=directed&&grounded(current[i])&&terminal(current[i].status)?beforeUnits[i]:current[i];
      const u=!mass&&post===1&&unit.branch==='air'?units[i]:unit;
      const d=descriptors[i];
      d.next='far';
      if(d.source!==u){
        d.source=u;changed=true;
        items[i]={...u,lod:'far'};
      }
      if(!u.form||u.symbol?.shadow)continue;
      const entry=labels[i];
      if(entry.hidden||entry.frameLoss?.gone)continue;
      const origin=entry.p;
      const size=scale*Math.max(1,u.form.length??1);
      if(!visible(origin,size*3))continue;
      projected.copy(origin).applyMatrix4(camera.matrixWorldInverse);
      d.extent=2.8*size*pixelsPerRadian/Math.max(.1,-projected.z);
      // A close-up loss wins ties over healthy aircraft at the same depth.
      if(entry.frameLoss?.mode==='fall')d.extent*=1.84;
      if(entry.u.pass&&d.extent<profile.midPx)d.extent=profile.midPx;
      if(d.extent>=profile.midPx)ranked.push(d);
    }
    ranked.sort((a,b)=>b.extent-a.extent);
    let near=0,medium=0;
    for(const d of ranked){
      const city=d.source.form.kind==='city';
      if(near<nearBudget&&d.extent>=profile.nearPx*(dense?1.92:1)&&(!city||profile.shadow===2)){
        d.next='near';near++;
      }else if(medium<midBudget&&(!city||profile.shadow>0)){
        d.next='medium';medium++;
      }
      if(near>=nearBudget&&medium>=midBudget)break;
    }
    relayout=false;
    for(const d of descriptors){
      if(d.next!==d.lod){d.lod=d.next;changed=true}
      items[d.i].lod=d.lod;
      labels[d.i].far=d.lod==='far';
    }
    if(changed)markers.configure(items,profile.shadow,units);
  }
  function airPosition(id,out,ms){
    const e=byId.get(id);
    if(!e?.flight||!flying())return;
    const end=e.u.status==='destroyed'?(finalHit.get(id)??1242):Infinity;
    return e.flight(Math.min(ms,end),out);
  }
  function flightLeg(c,ms,moving){
    const poses=c.poses;
    if(!poses)return;
    const pose=moving?poses.mobile:poses.fixed;
    c.a=pose.a;c.b=pose.b;c.curve=pose.curve;
    // A sustained beam travels with both aircraft while illuminated.
    // Its residue remains at the recorded impact instant.
    if(moving&&poses.beam){
      const at=Math.min(ms,c.shot.timing.arrival);
      if(poses.launch)poses.launch(at,c.a);
      if(poses.receive)poses.receive(at,c.b);
    }
  }
  function paint(t,notify=true,tail=Infinity){
    clock=t;tailClock=tail;
    elapsed=replayMs(t,tail);
    const moving=flying();
    ratio=camera.position.distanceTo(controls.target)/homeDistance;
    if(!directed)for(const e of labels)e.priority=e.u.id===inspected?100:0;
    // At most one body per observed projectile. Keep the inspection camera
    // at a fixed offset even while scrubbing backwards through a launch.
    for(const e of missileEntries){
      if(e.leg.poses)flightLeg(e.leg,elapsed,moving);
      const {curve,shot}=e.leg;
      const local=shot.timing?salvoTime(elapsed,shot):t;
      const f=flightProgress(local,shot);
      e.legTime=local;e.hidden=shot.reentry?local>=.7:f<=0;
      curve.getPoint(f,point);
      if(inspected===e.u.id){
        tangent.subVectors(point,e.p);
        camera.position.add(tangent);controls.target.add(tangent);
      }
      e.p.copy(point);
      curve.getPoint(Math.min(1,f+.002),tangent).sub(curve.getPoint(Math.max(0,f-.002),point));
      e.pitch=Math.atan2(tangent.y,Math.hypot(tangent.x,tangent.z));
    }
    follow();
    camera.updateMatrixWorld();
    const old=frustumMatrix;
    vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
    if(!old.equals(vp)){relayout=true;old.copy(vp)}
    frustum.setFromProjectionMatrix(vp);
    const reduced=!!motionPreference?.matches&&view.dataset?.allowFx!=='1';
    const impact=Math.max(0,(t-.7)/.3);
    wave(reduced||!gain?0:impact,frustum,elapsed,reduced||!gain);
    const progress=Math.min(1,impact/.91);
    const stage=t>=.7?2:t>=.32?1:0;
    if(mass){
      for(const {i,at} of changes){
        const unit=elapsed>=at?units[i]:beforeUnits[i];
        if(visibleUnits[i]!==unit){visibleUnits[i]=unit;relayout=true}
      }
    }else if(hasChanges&&post!==stage){post=stage;relayout=true}
    if(animated.length)sampleAnimated(moving,reduced);
    if(relayout||animated.length)configureModels();
    // Sinking meshes share one material. With staggered hits, submerge each
    // hull on its own clock below, instead of fading every hull at once.
    markers.begin(fadeSunk?1-progress*progress*(3-2*progress):1);
    fx.begin(profile.density);
    let wrecks=0;losses.length=0;
    for(let index=0;index<labels.length;index++){
      const entry=labels[index],{p,origin,u,known}=entry;
      if(entry.hidden){entry.visible=false;continue}
      if(!entry.leg&&!entry.animated)p.copy(origin);
      const arrival=finalHit.get(u.id);
      const before=arrival===undefined?t<.7:elapsed<arrival;
      const sink=arrival===undefined?progress:Math.min(1,Math.max(0,(elapsed-arrival)/963));
      const motion=sink*sink*(3-2*sink);
      const status=known?(before?u.beforeStatus:u.status):undefined;
      const fire=known&&(before?u.beforeFire:u.fire);
      let size=scale*(directed?(u.branch==='air'?.64:u.branch==='army'?.74:1):1),pitch=0,wreck=false;
      const crashed=status==='sunk'&&u.navalKind==='air';
      let bank=0,loss=null;
      if(entry.animated){pitch=entry.pitch;bank=entry.bank}
      if(entry.leg){
        pitch=entry.pitch;
        size*=1.46;
      }else if(status==='destroyed'&&u.projectileState){
        entry.visible=false;continue;
      }else if(entry.frameLoss){
        loss=entry.frameLoss;
        pitch=loss.pitch;bank=loss.bank;wreck=loss.gone;
        if(gain&&loss.age<5&&(visible(p,scale*14)||visible(loss.b,scale*14)))losses.push(loss);
      }else if(status==='destroyed'&&u.branch!=='air'||status==='rebuilding'){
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
        const falling=moving&&entry.flight;
        const start=falling?(entry.hit??=p.clone()):origin;
        if(falling&&entry.hitSurface===undefined){
          const y=grid?.surfaceAt?.(start.x,start.z);
          entry.hitSurface=Number.isFinite(y)?y:(u.surface??0);
        }
        const ground=falling?entry.hitSurface:(u.surface??0);
        bank*=1-motion;
        const fall=(where,f)=>{
          // Fall from the last visible hit, never snap back to the anchor.
          where.copy(start);
          where.y+=(ground-start.y)*f*f;
        };
        fall(p,sink);
        pitch=-1.25*sink;
        if(visible(p,scale*12))for(let k=1;k<=10;k++){
          const f=sink-k*.054;
          if(f<0)break;
          fall(point,f);
          fx.puff(point.x,point.y,point.z,scale*(.34+k*.055)*(1-(mass?sink:impact)),k%2?0x343940:0x515359);
        }
        if(sink>=1){wreck=true;pitch=0}
      }else if(p.y>=0&&visible(p,scale*12)){
        const seconds=Number.isFinite(elapsed)?elapsed*.001:t*6;
        const time=entry.far?Math.floor(seconds*profile.farHz)/profile.farHz:seconds;
        if(directed&&(status==='heavy'||fire)&&!reduced&&gain){
          // A moving aircraft leaves smoke behind, a ground fire rises.
          const trail=entry.burning??={mode:'burn',start:p,i:index+17,plane:u.branch==='air',
            size:scale*(dense?.64:1),angle:(u.heading??0)*Math.PI/180};
          trail.age=seconds;
          trail.fire=!!fire;trail.heavy=status==='heavy';
          losses.push(trail);
        }else fx.damage(p,scale*(dense?.44:1),time,status==='heavy',fire,u.branch==='air'?u.heading??0:null);
      }
      // The roster shows final losses. A submerged or dissolved unit has no
      // floating wreck marker or caption in a directed close-up.
      if(directed&&wreck){entry.visible=false;continue}
      entry.visible=visible(p,scale*3*Math.max(1,u.form?.length??1));
      if(!entry.visible)continue;
      if(!wreck||wrecks++<profile.wrecks)markers.set(index,p,size,pitch,wreck,bank,loss);
      if(directed)continue;
      const lossText=crashed||u.branch==='air'?'墜落':status==='sunk'&&u.navalKind!=='land'?'沈没':'損壊';
      entry.caption=!entry.leg||entry.legTime>=.7||entry.legTime<.085||inspected===u.id;
      entry.text=known?u.name+'  ·  '+(wreck?lossText:p.y===origin.y?u.level:(p.y<0?'深度 ':'高度 ')+Math.abs(p.y).toFixed(1)):u.name;
    }
    markers.finish();markers.animate(Number.isFinite(elapsed)?elapsed*.001:t*6);
    if(renderer?.domElement&&renderer.domElement.dataset.fieldModels!==String(markers.models))
      renderer.domElement.dataset.fieldModels=markers.models;
    active.length=0;
    // A shot heading to a still-redacted location never creates a priority label.
    function priority(id,score){
      const e=byId.get(id);
      if(e?.known&&score>e.priority)e.priority=score;
    }
    const wide=mass&&inspected===null&&ratio>.56;
    const density=wide?Math.min(1,(ratio-.56)/.34):0;
    for(const c of eligible(elapsed)){
      // A salvo outside its own visible time window does not need a
      // frustum test or aircraft/beam updates, even after seeking backwards.
      const t=c.time=c.shot.timing?salvoTime(elapsed,c.shot):clock;
      if(t<.04||t>1.57||t>=1&&(reduced||!Number.isFinite(tail)))continue;
      if(!frustum.intersectsBox(c.box))continue;
      if(c.poses)flightLeg(c,elapsed,moving);
      if(t>=.7&&(c.shot.pendingImpact||!visible(c.b,span*(c.shot.large?.68:.18))))continue;
      if(t<.7)c.progress=flightProgress(t,c.shot);
      if(t<.7&&c.shot.kind!=='ray'&&!visible(c.curve.getPoint(c.progress,point),span*.23)
        &&(t>=.47||!visible(c.a,span*.13)))continue;
      if(!directed&&t<.7&&!c.shot.skipFlash)priority(c.shot.actorId,t<.30?5:2);
      if(!directed&&!c.shot.pendingImpact&&t>=.38&&t<.88)priority(c.shot.targetId,t<.7?3:c.shot.hits?8:4);
      if(!c.shot.featured&&wide&&t>=.7&&c.sharedImpact&&visible(c.sharedImpact.b,0))continue;
      active.push(c);
    }
    if(mass){
      tileWidth=viewport.clientWidth;tileHeight=viewport.clientHeight;
      crowd(active,project,density);
    }
    bursts.paint(active,t,scale*(dense?.43:1),visible,reduced,tail,density,losses,moving?animated:null,elapsed,scale);
    kick=cameraImpulse(t,active,gain,reduced,visible);
    // Only already visible launches and confirmed hits can light the water.
    if(reflections){
      let n=0;
      if(!reduced&&gain)for(const {a,b,shot,time:t} of active){
        const release=t<.7;
        const energy=release?(shot.kind==='ray'?Math.max(0,1-Math.abs(t-beamStart)*12):Math.max(0,1-Math.max(0,t-.08)/.14)):Math.max(0,1-(t-.70)/(shot.timing ? .045 : .13));
        if(!energy||release&&shot.reentry)continue;
        const source=release?a:b;
        if(shot.underwater||Math.abs(source.y)>.02||!visible(source,scale*10)||
          (release?shot.skipFlash:(!shot.hits&&!shot.blast||shot.pendingImpact)))continue;
        let duplicate=false;
        for(let j=0;j<n;j++)if(reflections[j].x===source.x&&reflections[j].y===source.z){
          reflections[j].w=Math.max(reflections[j].w,energy*gain);duplicate=true;break;
        }
        if(duplicate)continue;
        reflections[n++].set(source.x,source.z,scale*(release?9:13),energy*gain);
        if(n>=reflections.length)break;
      }
      for(;n<reflections.length;n++)reflections[n].w=0;
    }
    fx.finish();
    if(notify)schedule();
  }
  function names(){
    const w=viewport.clientWidth,h=viewport.clientHeight;
    hud??=receiverHud(view,true);
    const limit=labelBudget(labels.length,profile.labels,w,h,ratio);
    hud.start(w,h,weather,{x:controls.target.x,y:controls.target.z},limit);
    candidates.length=0;
    for(const e of labels){
      if(!e.visible||!e.caption)continue;
      point.copy(e.p).project(camera);
      if(Math.abs(point.x)>1||Math.abs(point.y)>1||Math.abs(point.z)>1)continue;
      e.px=(1+point.x)*w/2;e.py=(1-point.y)*h/2;
      // Keep a stable order inside each priority band, also after seeking.
      e.rank=e.priority*2+1-point.z;
      candidates.push(e);
    }
    if(labels.length>18||inspected!==null)candidates.sort((a,b)=>b.rank-a.rank||a.index-b.index);
    const clear=labels.length<=8?Math.min(71,h*.125):24;
    for(const e of candidates){
      const text=labels.length>18&&ratio>.68&&e.priority<8?e.u.name:e.text;
      hud.caption(e.px,e.py,text,e.known?e.u.side:'unknown',clear,inspected===e.u.id);
    }
    hud.finish();
  }
  function refresh(){paint(clock,false,tailClock)}
  function draw(render){
    const phase=mass&&Number.isFinite(elapsed)&&elapsed>2300?1+(elapsed-2300)*.3/1058:clock;
    // A projection-only kick is a uniform translation of the entire image.
    // Move the CPU surface under the fixed receiver instead of rerasterizing
    // every hull and terrain triangle for a sub-pixel shift.
    const canvas=renderer?.domElement;
    if(mass&&renderer?.software&&canvas?.style){
      renderImpulse(camera,phase,kick,()=>{
        const e=camera.projectionMatrix.elements;
        const offset=kick?(-e[8]*viewport.clientWidth*.5)+'px '+(e[9]*viewport.clientHeight*.5)+'px':'';
        if(canvas.style.translate!==offset)canvas.style.translate=offset;
      });
      return render();
    }
    return renderImpulse(camera,phase,kick,render);
  }
  function modelPosition(id,out){
    const entry=byId.get(id);
    return entry?.visible&&out.copy(entry.p);
  }
  function trackShot(index,out,ms=elapsed){
    const c=curves[index];
    if(!c||!Number.isFinite(ms))return;
    if(c.poses)flightLeg(c,ms,flying());
    const local=c.shot.timing?salvoTime(ms,c.shot):clock;
    return c.curve.getPoint(flightProgress(local,c.shot),out);
  }
  return {paint,names,home,inspect,refresh,draw,modelPosition,airPosition,trackShot,modelScale:scale,lighting:markers.lighting,dispose(){
    controls.removeEventListener?.('start',release);
    fx.dispose();markers.dispose();controls.dispose();
    hud?.dispose();
    root.traverse(obj=>{obj.geometry?.dispose();obj.material?.dispose();if(obj.isInstancedMesh)obj.dispose()});
    scene.remove(root);
  }};
}
