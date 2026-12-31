import {weatherAt,weatherProfile} from './climate.js';
import {fieldMaterial,recognition} from './field-model.js';
import {detailedGeometry,legacyNavalPlan,legacyArmyPlan} from './parametric.js';
import {facilityGeometry,facilityVariant} from './facility-models.js';
import {formGeometry,silhouetteKind} from './forms.js';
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

// Reuse exact vertices across triangles before the first upload. A point
// on a paint or shading boundary must retain both copies. No positional
// tolerance, normal averaging, triangle reordering or equipment removal.
function indexModel(g){
  if(g.index)return g;
  const attributes=Object.values(g.attributes),count=g.attributes.position.count;
  const refs=[],indices=[],lookup=new Map();
  const streams=attributes.map(({array,itemSize})=>({
    data:array instanceof Float32Array?new Uint32Array(array.buffer,array.byteOffset,array.length):array,itemSize
  }));
  // Bucket by position bits rather than allocating a long string for
  // every vertex. Check all attributes on collisions, including normals.
  const pos=streams[attributes.indexOf(g.attributes.position)].data;
  const next=new Int32Array(count);
  function same(i,j){
    for(const {data,itemSize} of streams){
      for(let k=0;k<itemSize;k++)if(data[i*itemSize+k]!==data[j*itemSize+k])return false;
    }
    return true;
  }
  for(let i=0,j=0;i<count;i++,j+=3){
    const key=Math.imul(pos[j],73856093)^Math.imul(pos[j+1],19349663)^Math.imul(pos[j+2],83492791);
    const first=lookup.get(key)??-1;
    let id=first;
    while(id>=0&&!same(i,refs[id]))id=next[id];
    if(id<0){id=refs.length;next[id]=first;lookup.set(key,id);refs.push(i)}
    indices.push(id);
  }
  if(refs.length===count)return g;
  for(const [name,attr] of Object.entries(g.attributes)){
    const {array,itemSize}=attr,compact=new array.constructor(refs.length*itemSize);
    for(let i=0,j=0;i<refs.length;i++)for(let k=0;k<itemSize;k++)compact[j++]=array[refs[i]*itemSize+k];
    g.setAttribute(name,new T.BufferAttribute(compact,itemSize,attr.normalized));
  }
  g.setIndex(indices);
  return g;
}

const cross={parts:[{d:'M -9 -9 L 9 9 M -9 9 L 9 -9'}]};
const uniform=new T.Vector3();
export function setUnitMatrix(matrix,position,heading,scale=1) {
  const angle=Number.isFinite(heading) ? heading : 0;
  return matrix.makeRotationY(-angle*Math.PI/180).scale(uniform.setScalar(scale)).setPosition(position);
}

// Camera changes often leave most world-space instances untouched. Compare
// at the Float32 precision used by the GPU. Preserve a single pending span
// until Three consumes it, even if multiple updates precede the next render.
function changed(attr,index){
  const start=index*attr.itemSize,end=start+attr.itemSize;
  const span=attr.updateRanges[0];
  if(span){
    const last=Math.max(end,span.start+span.count);
    span.start=Math.min(start,span.start);
    span.count=last-span.start;
  }else attr.addUpdateRange(start,attr.itemSize);
  // Three clears ranges on updates but not on initial buffer allocation.
  if(!attr.version)attr.onUpload(()=>attr.clearUpdateRanges());
  attr.needsUpdate=true;
}

function writeMatrix(mesh,index,matrix){
  const attr=mesh.instanceMatrix,offset=index*16;
  for(let j=0;j<16;j++){
    if(!Object.is(attr.array[offset+j],Math.fround(matrix.elements[j]))){
      mesh.setMatrixAt(index,matrix);
      changed(attr,index);
      return;
    }
  }
}

function writeTint(mesh,index,tint){
  const data=mesh.instanceColor?.array,j=index*3;
  if(data&&data[j]===Math.fround(tint.r)&&data[j+1]===Math.fround(tint.g)&&data[j+2]===Math.fround(tint.b))return;
  mesh.setColorAt(index,tint);
  changed(mesh.instanceColor,index);
}

// The ocean has no depth writes because operating submarines must remain
// visible. Clip only the part of a wreck passing below its own waterline.
// A zero offset disables clipping, even in a batch of otherwise equal hulls.
function clipAtSea(material){
  const compile=material.onBeforeCompile,cacheKey=material.customProgramCacheKey();
  material.customProgramCacheKey=()=>cacheKey+'-wreck-line';
  material.onBeforeCompile=function(shader,renderer){
    compile.call(this,shader,renderer);
    shader.vertexShader='attribute float amaWater; varying float hullClearance;\n'+
      shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      hullClearance=amaWater>0.? (instanceMatrix*vec4(transformed,1.)).y+amaWater : 1.;
      `);
    shader.fragmentShader='varying float hullClearance;\n'+
      shader.fragmentShader.replace('#include <clipping_planes_fragment>',`
      #include <clipping_planes_fragment>
      if(hullClearance<0.)discard;
      `);
  };
}

// Keep a bounded pool per viewer. A changed visible set reuses geometry,
// materials and instance buffers when its layout and required capacity fit.
export function unitLayer(root,initialUnits,{fadeSunk=true,waterline=false}={}) {
  const burned=new T.Color();
  const pool=new Map(),matrix=new T.Matrix4(),tilt=new T.Matrix4();
  const material=new T.MeshBasicMaterial({transparent:true,depthTest:false,side:T.DoubleSide});
  material.forceSinglePass=true;
  const fading=material.clone();
  const folded=material.clone();folded.vertexColors=true;
  const foldedFade=folded.clone();
  const lit=new T.MeshLambertMaterial({vertexColors:true,flatShading:true,side:T.DoubleSide});
  const litFade=lit.clone();litFade.transparent=true;litFade.forceSinglePass=true;
  const light={value:new T.Vector3()};
  const field=fieldMaterial(light),fieldFade=fieldMaterial(light,true);
  if(waterline)for(const mat of [field,lit,folded])clipAtSea(mat);
  const red=new T.Color('#ff635c'),white=new T.Color(0xffffff);
  let weather,shadowX=.21,shadowZ=.26;
  const shadeMaterial=new T.MeshBasicMaterial({color:0x0b1125,transparent:true,opacity:.32,depthWrite:false,side:T.DoubleSide});
  shadeMaterial.forceSinglePass=true;
  const slots=[],active=[],stars=[];
  let wrecks,shades,shadows;
  function acquire(key,count,make,mat,order=6){
    let mesh=pool.get(key);
    if(mesh)pool.delete(key);
    if(!mesh||mesh.instanceMatrix.count<count){
      const geom=mesh?.geometry??indexModel(make());
      if(mesh){root.remove(mesh);mesh.dispose()}
      // Some headroom prevents a new allocation on every pan.
      const capacity=Math.max(1,2**Math.ceil(Math.log2(Math.max(1,count))));
      if(waterline&&(mat===field||mat===lit||mat===folded)){
        geom.setAttribute('amaWater',new T.InstancedBufferAttribute(new Float32Array(capacity),1)
          .setUsage(T.DynamicDrawUsage));
      }
      if(mat===field||mat===fieldFade){
        // One sample per observed model, even on high-detail vessels with
        // thousands of vertices. No new materials or per-front draw calls.
        geom.setAttribute('amaSoot',new T.InstancedBufferAttribute(new Float32Array(capacity),1)
          .setUsage(T.DynamicDrawUsage));
        geom.setAttribute('amaCover',new T.InstancedBufferAttribute(new Float32Array(capacity),1)
          .setUsage(T.DynamicDrawUsage));
      }
      mesh=new T.InstancedMesh(geom,mat,capacity);
      mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
      mesh.frustumCulled=false;mesh.renderOrder=order;root.add(mesh);
    }
    mesh.visible=true;mesh.count=count;
    pool.set(key,mesh);active.push(mesh);
    return mesh;
  }
  // The chart and the directed replay both supply an immutable snapshot.
  // Never cache a mutable layout across observation changes.
  let previousSnapshot,keys;
  function configure(units,shadow=0,snapshot=null){
    if(snapshot!==previousSnapshot){
      previousSnapshot=snapshot;
      keys=snapshot?new WeakMap():null;
    }
    shadows=shadow;
    for(const mesh of active)mesh.visible=false;
    active.length=0;slots.length=units.length;
    const groups=new Map();
    for(let i=0;i<units.length;i++){
      const u=units[i];
      const fade=fadeSunk&&u.status==='sunk'&&u.beforeStatus!=='sunk';
      const hidden=u.symbol?.shadow||['classified','shadow'].includes(u.observationLevel);
      let form=hidden?null:u.form;
      const symbol=hidden?{shadow:true}:u.symbol;
      const lod=u.lod??(u.far?'far':'near');
      if(form&&!form.layout?.plan){
        const legacy=legacyArmyPlan(form.kind,form.layout)??
          (lod==='near'?legacyNavalPlan(form.kind,form.layout,1+2*(form.length-1)):null);
        if(legacy)form={...form,layout:{...form.layout,plan:legacy}};
      }
      const plan=form?.layout?.plan;
      const shape=lod==='near'?form?.kind:silhouetteKind(form?.kind,plan);
      // A distant base keeps its type and foundation, but no dynamic stores.
      const facility=lod!=='near'&&facilityVariant(shape,form?.layout);
      let key;
      if(shape&&lod!=='near')key=lod+':'+Number(fade)+':'+(facility||shape);
      else{
        const layout=lod==='near'?(plan??form?.layout):null;
        const source=layout??symbol;
        const saved=keys?.get(source);
        if(saved&&saved.shape===shape&&saved.fade===fade&&saved.lod===lod)key=saved.key;
        else{
          key=JSON.stringify([shape??symbol,fade,lod,layout]);
          if(keys&&source&&typeof source==='object'&&!hidden)keys.set(source,{key,shape,fade,lod});
        }
      }
      let group=groups.get(key);
      if(!group){group={symbol,count:0,fade,form,lod,shape,facility};groups.set(key,group)}
      group.count++;
      const slot=slots[i]??={tint:new T.Color()};
      const tint=slot.tint.set(u.color??(u.side==='ally'?0x68bdff:u.side==='enemy'?0xff9b65:u.side==='neutral'?0xffe354:0xb7bdcf));
      if(hidden)tint.set(0xb7bdcf);
      else if(plan&&lod==='near')tint.set(recognition(u.side));
      else if(form&&lod==='near')tint.lerp(white,.72);
      else if(plan&&lod==='medium')tint.lerp(white,.54);
      slot.group=group;slot.heading=u.heading;slot.form=form;
    }
    for(const [key,g] of groups){
      const {form,lod,fade}=g,detail=form&&lod==='near';
      const mat=detail&&form.layout?.plan?(fade?fieldFade:field):detail?(fade?litFade:lit):form?(fade?foldedFade:folded):fade?fading:material;
      g.mesh=acquire(key,g.count,()=>detail?detailedGeometry(form.kind,form.layout):
        g.facility?facilityGeometry(form.kind,form.layout,lod):form?formGeometry(g.shape,lod==='far'):unitGeometry(g.symbol),mat);
      g.mesh.castShadow=g.mesh.receiveShadow=!!detail&&shadow===2;
    }
    wrecks=acquire('wrecks',units.length,()=>unitGeometry(cross),material);
    wrecks.count=0;
    shades=shadow?acquire('shades',units.length,()=>new T.CircleGeometry(1,10).rotateX(-Math.PI/2),shadeMaterial,1):null;
    if(shades)shades.count=0;
    // Never draw stale instances or retain references to a previous snapshot.
    while(pool.size>active.length+12){
      const [key,old]=pool.entries().next().value;
      pool.delete(key);root.remove(old);old.geometry.dispose();old.dispose();
    }
  }
  configure(initialUnits);
  return {
    configure,
    lighting(period,cover=0,illumination,data){
      weather=data;
      const night=illumination?.night??+(period==='night');
      light.value.set(illumination?.dusk??+(period==='dusk'),night,cover);
      shadeMaterial.opacity=.32*(1-.71*cover)*(1-.48*night);
      if(illumination){
        const [x,y,z]=illumination.solar,d=.55-.34*y;
        shadowX=-x*d;shadowZ=-z*d;
      }
    },
    get models(){return active.reduce((n,m)=>n+(m.geometry.userData.fieldModel?m.count:0),0)},
    begin(opacity=1){
      stars.length=0;fieldFade.opacity=litFade.opacity=foldedFade.opacity=fading.opacity=opacity;
      for(const mesh of active)mesh.count=0;
    },
    set(i,pos,scale,pitch=0,wreck=false,bank=0,loss=null){
      if(!(scale>0))return;
      if(wreck){
        const k=wrecks.count++;
        writeMatrix(wrecks,k,setUnitMatrix(matrix,pos,0,scale));
        writeTint(wrecks,k,red);return;
      }
      const {group,heading,form,tint}=slots[i],mesh=group.mesh,index=mesh.count++;
      setUnitMatrix(matrix,pos,heading,scale);
      if(form){
        const {length,ship}=form;
        matrix.scale(uniform.set(ship?1:length,ship?Math.sqrt(length):length,length));
      }
      if(pitch)matrix.multiply(tilt.makeRotationX(pitch));
      if(bank)matrix.multiply(tilt.makeRotationZ(bank));
      if(loss&&loss.vertical!==1)matrix.scale(uniform.set(1,loss.vertical,1));
      writeMatrix(mesh,index,matrix);writeTint(mesh,index,loss?burned.copy(tint).multiplyScalar(1-loss.ash):tint);
      const water=mesh.geometry.attributes.amaWater;
      if(water){
        const cut=loss?.mode==='surface'||(loss?.mode==='fall'&&loss.ship&&loss.wet);
        const offset=cut?Math.fround(.115*scale):0;
        if(water.getX(index)!==offset){water.setX(index,offset);changed(water,index)}
      }
      const local=mesh.geometry.attributes.amaCover;
      if(local){
        const soot=mesh.geometry.attributes.amaSoot,ash=Math.fround(loss?.ash??0);
        if(soot.getX(index)!==ash){soot.setX(index,ash);changed(soot,index)}
        const cloud=weather?.fronts?.length?weatherProfile(weatherAt(weather,{x:pos.x,y:pos.z})).cover:light.value.z;
        if(local.getX(index)!==Math.fround(cloud)){
          local.setX(index,cloud);
          changed(local,index);
        }
      }
      if(form?.kind.startsWith('star')&&group.lod==='near')stars.push({mesh,index,base:matrix.clone(),y:pos.y});
      if(shades&&form&&group.lod!=='far'&&pos.y>=0&&
        !['skyship','wing','rotor','ballistic'].includes(form.kind)&&!form.kind.startsWith('star')&&
        (shadows===1||pos.y===0)){
        setUnitMatrix(matrix,pos,heading,scale);
        matrix.scale(uniform.set(form.ship?.92:form.length,1,form.length*1.5));
        matrix.elements[12]+=scale*shadowX;matrix.elements[13]+=.02;matrix.elements[14]+=scale*shadowZ;
        writeMatrix(shades,shades.count++,matrix);
      }
    },
    animate(time){
      for(const s of stars){
        matrix.copy(s.base).multiply(tilt.makeRotationY(time*.36));
        matrix.elements[13]=s.y+Math.sin(time*1.31)*.25;
        writeMatrix(s.mesh,s.index,matrix);
      }
    },
    get moving(){return stars.length>0},
    finish(){
      for(const mesh of active)mesh.visible=mesh.count>0;
    },
    dispose(){
      for(const mesh of pool.values()){
        root.remove(mesh);mesh.geometry.dispose();mesh.dispose();
      }
      pool.clear();slots.length=active.length=stars.length=0;
      previousSnapshot=keys=null;
      field.dispose();fieldFade.dispose();lit.dispose();litFade.dispose();material.dispose();fading.dispose();folded.dispose();foldedFade.dispose();shadeMaterial.dispose();
    }
  };
}
