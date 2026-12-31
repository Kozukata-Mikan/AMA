import * as T from 'three';
import {moonLane} from './night-sky.js';
import {softwareWeather} from './software-weather.js';
import {paintCombat} from './combat-canvas.js';

// The compatibility path consumes only the same, already observed scene graph.
// It never asks the simulation for a second, unfiltered set of units.
export function createRenderer(options,forceCPU=false){
 if(!forceCPU){
  const canvas=document.createElement('canvas');
  try{
   const context=canvas.getContext('webgl2',{...options,depth:true,alpha:true});
   if(context){
    const renderer=new T.WebGLRenderer({...options,canvas,context});
    canvas.dataset.backend='webgl2';
    return renderer;
   }
  }catch(e){console.warn('WebGL 2 initialization failed, switching to compatibility 3D',e)}
 }
 return softwareRenderer(document.createElement('canvas'));
}

export function softwareProfile(profile){
 return {...profile,terrain:Math.min(76,profile.terrain),dpr:1,reflection:0,shadow:0,
  detail:Math.min(18,profile.detail),medium:Math.min(72,profile.medium),weather:0,puffs:128,
  trails:900,waves:24,segments:16,labels:Math.min(42,profile.labels)};
}

// Rasterise a horizontal span per scanline. Screen-space depth is linear even
// under perspective projection. The shared half-open edge avoids hairline seams.
export function raster(w,h,rgba,depth,projected=false){
 function strip(a,b,c,d,start,end,color){
  if(end<=start)return;
  const inside=a.z>=-1&&b.z>=-1&&c.z>=-1&&d.z>=-1&&a.z<=1&&b.z<=1&&c.z<=1&&d.z<=1;
  const ax=(b.x-a.x)/(b.y-a.y),az=(b.z-a.z)/(b.y-a.y);
  const bx=(d.x-c.x)/(d.y-c.y),bz=(d.z-c.z)/(d.y-c.y);
  for(let y=start;y<end;y++){
   const va=y+.5-a.y,vb=y+.5-c.y;
   let lo=a.x+va*ax,hi=c.x+vb*bx,z0=a.z+va*az,z1=c.z+vb*bz;
   if(hi<lo){const x=lo,z=z0;lo=hi;hi=x;z0=z1;z1=z}
   const first=Math.max(0,Math.ceil(lo-.5)),last=Math.min(w,Math.ceil(hi-.5));
   if(first>=last)continue;
   const step=(z1-z0)/(hi-lo);
   let z=z0+(first+.5-lo)*step;
   // Wholly visible triangles account for nearly every terrain scanline.
   // Clip them once per triangle section, outside the pixel loop.
   const m=y*w+last;
   const ink=typeof color==="number"?color:color[y];
   if(inside){
    for(let i=y*w+first;i<m;i++,z+=step)if(z<depth[i]){depth[i]=z;rgba[i]=ink}
   }else for(let i=y*w+first;i<m;i++,z+=step){
    if(z<depth[i]&&z>=-1&&z<=1){depth[i]=z;rgba[i]=ink}
   }
  }
 }
 return function triangle(a,b,c,color){
  if(a.y>b.y){const t=a;a=b;b=t}
  if(b.y>c.y){const t=c;c=b;b=t}
  if(a.y>b.y){const t=a;a=b;b=t}
  const start=projected?a.row:Math.max(0,Math.ceil(a.y-.5));
  const split=projected?b.row:Math.ceil(b.y-.5);
  const end=projected?c.row:Math.min(h,Math.ceil(c.y-.5));
  if(start>=end)return;
  if(split>start)strip(a,b,a,c,start,Math.min(split,end),color);
  if(split<end)strip(b,c,a,c,Math.max(split,start),end,color);
 };
}

const littleEndian=new Uint8Array(new Uint32Array([1]).buffer)[0]===1;
// Most adjacent samples of the monotonic, byte-quantised transfer
// function agree. Only intervals straddling a code change need pow().
const channelColor=new T.Color();
let codes;
export function srgbByte(linear){
 if(linear<=0)return 0;
 if(linear>=1)return 255;
 if(!codes){
  codes=new Uint8Array(16385);
  for(let i=0;i<codes.length;i++)codes[i]=channelColor.setRGB(i/16384,0,0).getHex()>>>16;
 }
 const i=linear*16384|0;
 return codes[i]===codes[i+1]?codes[i]:channelColor.setRGB(linear,0,0).getHex()>>>16;
}
function packed(color,alpha){
 const rgb=srgbByte(color.r)<<16|srgbByte(color.g)<<8|srgbByte(color.b),a=Math.round(alpha*255);
 return littleEndian?(a<<24)|((rgb&255)<<16)|(rgb&0xff00)|(rgb>>>16):(rgb<<8)|a;
}
// Sparse compatibility highlights. Draw after the ocean, before land and units,
// so the existing depth clear value doubles as the ocean mask. Cost is bounded
// independently of map area. Only touch RGB, preserving submerged transparency.
export function seaFlecks(bytes,depth,w,h,field,lane,power,tint,time=0,sample,covered,fine=0){
 const count=Math.min(2048,Math.floor(w*h/350));
 const halfWidth=Math.min(w*.34,h*.58);
 for(let i=0;i<count;i++){
  const k=i*5;
  const y=(field[k]*h/256+field[k+1]*h/65536)|0;
  const offset=(field[k+2]+field[k+3]-255)/255;
  const x=(lane+halfWidth*offset)|0;
  if(x+6<0||x>=w)continue;
  const zone=sample?.(x,y,w,h,depth[y*w+Math.max(0,x)]);
  const falloff=1-Math.abs(offset),sparkle=field[k+4]/255;
  const ripple=.72+.28*Math.cos(time*(1+3*(zone?.wind??.13))+i*1.61);
  const blink=fine?(.5+.5*Math.sin(time*1.27+offset*6.2+y*.041)):0;
  const shine=(ripple+fine*(.12+.75*blink*blink))*power*(1-.9*(zone?.cover??0))*falloff*falloff*(1-.79*y/h)*(.17+.83*sparkle*sparkle);
  for(let j=Math.max(0,x),end=Math.min(w,x+1+sparkle*5);j<end;j++){
   const n=y*w+j;
   if(depth[n]===2||covered?.[n])continue;
   bytes[n*4]+=shine*tint.r;
   bytes[n*4+1]+=shine*tint.g;
   bytes[n*4+2]+=shine*tint.b;
  }
 }
}
function softwareRenderer(canvas){
 const ctx=canvas.getContext('2d');
 if(!ctx)throw Error('Canvas 2D unavailable');
 canvas.dataset.backend='cpu';
 const vp=new T.Matrix4(),world=new T.Matrix4(),transform=new T.Matrix4();
 const v=new T.Vector3(),va=new T.Vector3(),vb=new T.Vector3(),vc=new T.Vector3();
 const vertexTint=new T.Color(),tint=new T.Color(),lit=new T.Color(),normal=new T.Matrix3(),sun=new T.Vector3(-.46,.82,.34).normalize();
 const points=[],frustum=new T.Frustum(),sphere=new T.Sphere();
 let dpr=1,w,h,image,depth,rgba,triangle;
 const seaRows=[null,null],hazeInk=new T.Color(),viewRay=new T.Vector3();
 let atmosphere,light,time,fixed,landPaint,valid=false;
 // The cached pass contains opaque geometry only. Flight geometry, guides,
 // weather and smoke sprites are composited again on every frame. Replays
 // must also invalidate on changed model buffers, losses and area waves.
 const recorded=[];
 function sameModels(models){
  let same=recorded.length===models.length;
  recorded.length=models.length;
  for(let i=0;i<models.length;i++){
   const mesh=models[i],row=recorded[i]??={};
   const matrix=mesh.instanceMatrix?.version,color=mesh.instanceColor?.version;
   const count=mesh.count,opacity=mesh.material.opacity;
   if(row.mesh!==mesh||row.matrix!==matrix||row.color!==color||
       row.count!==count||row.opacity!==opacity||!row.world?.equals(mesh.matrixWorld)){
    same=false;row.mesh=mesh;row.matrix=matrix;row.color=color;row.count=count;row.opacity=opacity;
    (row.world??=new T.Matrix4()).copy(mesh.matrixWorld);
   }
  }
  return same;
 }
 function cacheForFrame(still){
  if(!still||w*h>2100000){valid=false;return null}
  fixed??={vp:new T.Matrix4(),color:new Uint32Array(w*h),water:new Float32Array(w*h),terrain:new Float32Array(w*h)};
  return fixed;
 }
 function setClimate(weather,center,span,seconds,lighting){
  if(light!==lighting)valid=false;
  light=lighting;time=light.motion===false?0:seconds;
  atmosphere??=softwareWeather();
  atmosphere.set(weather,center,span,time,light,canvas.dataset.quality);
  sun.fromArray(light.solar);sun.y=Math.max(.12,sun.y);sun.normalize();
 }
 function setSize(width,height){
  fixed=null;valid=false;
  w=canvas.width=Math.max(1,Math.floor(width*dpr));
  h=canvas.height=Math.max(1,Math.floor(height*dpr));
  image=ctx.createImageData(w,h);rgba=new Uint32Array(image.data.buffer);
  depth=new Float32Array(w*h);triangle=raster(w,h,rgba,depth,true);
 }
 // Reuse the same half-open edge classification for every adjacent face.
 function edge(p){
  p.row=Math.min(h,Math.max(0,Math.ceil(p.y-.5)));
  p.column=Math.min(w,Math.max(0,Math.ceil(p.x-.5)));
 }
 function project(pos,vertices){
  const e=transform.elements,w2=w*.5,h2=h*.5;
  // This includes the full position and camera matrices, with no
  // perspective divide for the orthographic chart.
  if(e[3]===0&&e[7]===0&&e[11]===0&&e[15]===1&&vertices){
   for(let i=0,k=0;k<vertices.length;i++,k+=3){
    const x=vertices[k],y=vertices[k+1],z=vertices[k+2],p=points[i]??=new T.Vector3();
    p.x=(1+(e[0]*x+e[4]*y+e[8]*z+e[12]))*w2;
    p.y=(1-(e[1]*x+e[5]*y+e[9]*z+e[13]))*h2;
    p.z=e[2]*x+e[6]*y+e[10]*z+e[14];edge(p);
   }
  }else if(vertices){
   // The replay camera moves on each frame. Transform packed vertices
   // directly, keeping the same multiply order as Vector3.applyMatrix4.
   for(let i=0,k=0;k<vertices.length;i++,k+=3){
    const x=vertices[k],y=vertices[k+1],z=vertices[k+2],p=points[i]??=new T.Vector3();
    const iw=1/(e[3]*x+e[7]*y+e[11]*z+e[15]);
    p.x=(1+(e[0]*x+e[4]*y+e[8]*z+e[12])*iw)*w2;
    p.y=(1-(e[1]*x+e[5]*y+e[9]*z+e[13])*iw)*h2;
    p.z=(e[2]*x+e[6]*y+e[10]*z+e[14])*iw;edge(p);
   }
  }else{
   const count=pos.count;
   for(let i=0;i<count;i++){
    const p=points[i]??=new T.Vector3();
    p.fromBufferAttribute(pos,i);
    p.applyMatrix4(transform);
    p.x=(1+p.x)*w2;p.y=(1-p.y)*h2;edge(p);
   }
  }
 }
 // Signed distances divided by clip W interpolate linearly in screen
 // space. Only intersected faces need two new vertices, both reusable.
 let heights=new Float32Array(0);
 const seamA=new T.Vector3(),seamB=new T.Vector3();
 function clearance(pos,offset){
  if(heights.length<pos.count)heights=new Float32Array(pos.count);
  const m=world.elements,e=transform.elements;
  for(let i=0;i<pos.count;i++){
   const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
   heights[i]=(m[1]*x+m[5]*y+m[9]*z+m[13]+offset)/(e[3]*x+e[7]*y+e[11]*z+e[15]);
  }
 }
 function cutFace(a,b,c,color){
  const x=heights[a],y=heights[b],z=heights[c],p=points[a],q=points[b],r=points[c];
  if(x>=0&&y>=0&&z>=0){triangle(p,q,r,color);return}
  if(x<0&&y<0&&z<0)return;
  if((y<0)===(z<0))crossing(p,q,r,x,y,z,color);
  else if((z<0)===(x<0))crossing(q,r,p,y,z,x,color);
  else crossing(r,p,q,z,x,y,color);
 }
 function crossing(p,q,r,x,y,z,color){
  seamA.lerpVectors(p,q,x/(x-y));edge(seamA);
  seamB.lerpVectors(p,r,x/(x-z));edge(seamB);
  if(x>=0)triangle(p,seamA,seamB,color);
  else{triangle(q,r,seamA,color);triangle(seamA,r,seamB,color)}
 }
 function drawLines(ctx,lines){
  ctx.save();
  for(const o of lines){
   const g=o.geometry,attr=g.attributes.position,color=g.attributes.color;
   transform.multiplyMatrices(vp,o.matrixWorld);
   ctx.globalAlpha=o.material.opacity;
   for(let i=g.drawRange.start,n=Math.min(attr.count,i+g.drawRange.count,i+8000);i+1<n;i+=2){
    va.fromBufferAttribute(attr,i).applyMatrix4(transform);vb.fromBufferAttribute(attr,i+1).applyMatrix4(transform);
    if(Math.abs(va.z)>1||Math.abs(vb.z)>1)continue;
    ctx.strokeStyle=(color?lit.fromBufferAttribute(color,i):o.material.color).getStyle();
    ctx.beginPath();ctx.moveTo((1+va.x)*w/2,(1-va.y)*h/2);ctx.lineTo((1+vb.x)*w/2,(1-vb.y)*h/2);ctx.stroke();
   }
  }
  ctx.restore();
 }
 function render(scene,camera,still=false){
  if(!image)return;
  scene.updateMatrixWorld();camera.updateMatrixWorld();
  vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
  // A short projection kick in a duel is immediately followed by the
  // original view. Draw that transient frame directly, without allocating
  // or filling a depth cache for a projection that will never repeat.
  const projection=camera.projectionMatrix.elements;
  const transient=still==='duel'&&(projection[8]||projection[9]);
  if(valid&&!transient&&!fixed.vp.equals(vp))valid=false;
  frustum.setFromProjectionMatrix(vp);
  const terrain=[],models=[],lines=[],flares=[],animated=[];
  // Only the chart sends this hint; the replay keeps its own invalidation rules.
  // Preserve water and shadow masks plus the depth of opaque hulls. Smoke
  // and fire then test against the same depth as in a full geometry pass.
  const cache=transient?null:cacheForFrame(still);
  const incident=!!cache&&still==='incident';
  const duel=!!cache&&still==='duel';
  if(cache&&cache.duel!==duel){valid=false;cache.duel=duel}
  if(cache&&cache.incident!==incident){valid=false;cache.incident=incident}
  scene.traverseVisible(o=>{
   if(o.isLineSegments)lines.push(o);
   if(!o.isMesh)return;
   const g=o.geometry;
   if(incident&&o.parent?.userData.chartDamage)animated.push(o);
   else if(o.userData.surface)terrain.push(o);
   else if(g.isInstancedBufferGeometry&&g.attributes.style&&g.attributes.origin)flares.push(g);
   else if(!o.material.isShaderMaterial)models.push(o);
  });
  const sea=terrain.find(o=>o.userData.surface==='water')?.material.uniforms;
  function draw(mesh){
   const g=mesh.geometry,mat=mesh.material,pos=g.attributes.position,colors=g.attributes.color;
   if(!pos||!pos.count||!mat.visible)return;
   const water=mesh.userData.surface==='water';
   const paint=g.attributes.paintRole,env=paint&&mat.userData.appearance.value;
   const dusk=light?.dusk??env?.x??0,night=light?.night??env?.y??0;
   const idx=g.index?.array,first=g.drawRange.start,end=Math.min(first+g.drawRange.count,idx?.length??pos.count);
   const vertices=!pos.isInterleavedBufferAttribute&&pos.itemSize===3&&!pos.normalized&&!pos.isFloat16BufferAttribute?pos.array:null;
   const unlit=!water&&mat.isMeshBasicMaterial&&!paint;
   let coast;
   if(mesh.userData.fixedLight&&light){
    if(landPaint?.geometry!==g||landPaint.light!==light){
     // The opaque chart palette always has a nonzero alpha byte. Zero
     // therefore means that a face has never entered the receiver yet.
     landPaint={geometry:g,light,ink:new Uint32Array(end/3)};
    }
    coast=landPaint.ink;
   }
   if(!g.boundingSphere)g.computeBoundingSphere();
   for(let j=0,count=mesh.isInstancedMesh?mesh.count:1;j<count;j++){
    if(mesh.isInstancedMesh){
     mesh.getMatrixAt(j,world);world.premultiply(mesh.matrixWorld);
     if(!frustum.intersectsSphere(sphere.copy(g.boundingSphere).applyMatrix4(world)))continue;
    }else world.copy(mesh.matrixWorld);
    if(!unlit&&!water)normal.getNormalMatrix(world);
    const local=unlit?null:atmosphere?.at(world.elements[12],world.elements[14]);
    const ash=g.attributes.amaSoot?.getX(j)??0;
    if(paint)viewRay.setFromMatrixPosition(world).sub(camera.position).normalize();
    transform.multiplyMatrices(vp,world);
    project(pos,vertices);
    const cut=g.attributes.amaWater?.getX(j);
    if(cut)clearance(pos,cut);
    if(mesh.instanceColor)mesh.getColorAt(j,tint);else tint.copy(mat.color??sea.sea.value);
    for(let i=first;i+2<end;i+=3){
     const a=idx?idx[i]:i,b=idx?idx[i+1]:i+1,c=idx?idx[i+2]:i+2;
     const p=points[a],q=points[b],r=points[c];
     // No pixel centre in either projection interval means no scanline
     // can cover this triangle. Skip normals and sRGB transfer entirely.
     if(Math.max(p.z,q.z,r.z)>1)continue;
     if(p.row===q.row&&q.row===r.row||p.column===q.column&&q.column===r.column)continue;
     if(coast&&coast[i/3]){
      triangle(p,q,r,coast[i/3]);continue;
     }
     lit.copy(tint);
     if(unlit){
      if(colors&&mat.vertexColors)lit.multiply(vertexTint.fromBufferAttribute(colors,a));
      const ink=packed(lit,mat.opacity);
      if(cut)cutFace(a,b,c,ink);else triangle(p,q,r,ink);
      continue;
     }
     // Terrain vertices already use map x,z; only their elevation is scaled.
     // Instances sample the weather once at their own world-space position.
     const zone=atmosphere&&mesh.userData.surface?
      atmosphere.at((pos.getX(a)+pos.getX(b)+pos.getX(c))/3,(pos.getZ(a)+pos.getZ(b)+pos.getZ(c))/3):local;
     const cover=atmosphere?zone?.cover??0:env?.z??0;
     const flash=zone?.weather==='thunderstorm'?atmosphere.flash:0;
     if(water){
      const shallow=pos.getY(a)>0||pos.getY(b)>0||pos.getY(c)>0;
      lit.multiplyScalar(sea.tint.value*(shallow?1.65:1)*(1-.32*cover));
      if(zone?.weather==='aurora'){
       const band=.5+.38*Math.sin((p.x+q.x+r.x)/w*2.7+time*.12);
       lit.g+=band*.044;lit.b+=band*.032;
      }
      if(flash)lit.lerp(sea.haze.value,.34*flash);
      // Use a scanline palette for uniform swathes of sea. The original
      // triangle-centre haze made giant polygons visible during a low pass.
      if(camera.userData?.directed&&(!zone||zone.global)&&zone?.weather!=='aurora'){
       const slot=shallow?1:0;
       const row=seaRows[slot]??={base:new T.Color(),fog:new T.Color(),cover:NaN,alpha:NaN};
       if(row.colors?.length!==h||!row.base.equals(lit)||!row.fog.equals(sea.haze.value)||row.alpha!==sea.alpha.value||row.cover!==cover){
        if(row.colors?.length!==h)row.colors=new Uint32Array(h);
        row.base.copy(lit);row.fog.copy(sea.haze.value);row.alpha=sea.alpha.value;row.cover=cover;
        for(let y=0;y<h;y++)row.colors[y]=packed(hazeInk.copy(lit).lerp(row.fog,(.17+.17*cover)*(1-(y+.5)/h)**3),row.alpha);
       }
       triangle(p,q,r,row.colors);continue;
      }
      const distance=Math.min(1,Math.max(0,1-(p.y+q.y+r.y)/(3*h)));
      lit.lerp(sea.haze.value,(.17+.17*cover)*distance**3);
     }else{
      if(paint){
       // The same recognition mask as WebGL. Do not tint the entire hull.
       const role=paint.getX(a);
       if(role!==7)lit.fromBufferAttribute(colors,a);
       va.fromBufferAttribute(pos,a);vb.fromBufferAttribute(pos,b);vc.fromBufferAttribute(pos,c);
       v.crossVectors(vb.sub(va),vc.sub(va)).applyNormalMatrix(normal);
       if(v.dot(viewRay)>0)v.negate();
       const shade=.46+.31*v.y;
       const key=Math.max(0,v.dot(sun))*(1-.49*cover);
       const rim=.061*Math.pow(1+v.dot(viewRay),3);
       const strength=1-night*.65+flash*.42;
       const amber=dusk*(1-cover*.63);
       if(role!==7){
        lit.r=(lit.r*(shade*.92+key*(1+.56*amber))+rim)*strength;
        lit.g=(lit.g*(shade+key*(1-.32*amber))+rim)*strength;
        lit.b=(lit.b*(shade*1.13+key*(1-.71*amber))+rim)*strength;
        if(role===6){lit.r+=.094;lit.g+=.049;lit.b+=.04}
       }else lit.multiplyScalar(1-night*.37);
       if(ash>0)lit.multiplyScalar(1-.83*ash);
      }else if(colors&&mat.vertexColors)lit.multiply(vertexTint.fromBufferAttribute(colors,a));
      if(!paint&&!mat.isMeshBasicMaterial){
       va.fromBufferAttribute(pos,a);vb.fromBufferAttribute(pos,b);vc.fromBufferAttribute(pos,c);
       v.crossVectors(vb.sub(va),vc.sub(va)).applyNormalMatrix(normal);
       if(light){
        const fill=(.21+.4*Math.max(0,v.y))*(1-.8*night)*(1-.23*cover)+flash*.48;
        const key=.56*light.palette[4]*Math.max(0,v.dot(sun))*(1-.69*cover);
        lit.r*=fill*(.92-.19*night)+key*(1+.42*dusk);
        lit.g*=fill+key*(1-.32*dusk);
        lit.b*=fill*(1.13+.38*night)+key*(1-.66*dusk);
       }else lit.multiplyScalar(.55+1.18*Math.max(0,v.dot(sun)));
      }
     }
     const ink=packed(lit,water?sea.alpha.value:mat.opacity);
     if(coast)coast[i/3]=ink;
     if(cut)cutFace(a,b,c,ink);else triangle(p,q,r,ink);
    }
   }
  }
  function surface(mask,covered){
   if(!sea?.windField||sea.alpha.value<=0)return;
   const bearing=v.copy(sea.solar.value).transformDirection(camera.matrixWorldInverse);
   const lunar=light?.weather==='full-moon';
   const lane=w*(lunar?moonLane(light.solar,camera):.5+Math.max(-.47,Math.min(.47,.285*bearing.x/Math.max(.46,-bearing.z))));
   const power=lunar?225:186*(1-.58*(light?.night??0))*(.21+.79*T.MathUtils.smoothstep(-bearing.z,-.36,.65));
   const noise=sea.windField.value.image.data;
   atmosphere?.waves(image.data,mask,w,h,vp,noise,covered);
   seaFlecks(image.data,mask,w,h,noise,lane,power,sea.lightTint.value,time,atmosphere?.sample,covered,sea.fineSun?.value||0);
  }
  if(cache&&(still==='replay'||still==='duel')&&!sameModels(models))valid=false;
  if(cache&&valid){
   rgba.set(cache.color);
   if(incident)depth.set(cache.hulls);
   surface(cache.water,duel?cache.covered:null);
   atmosphere?.prepare(cache.terrain,w,h,vp,camera);
  }else{
   if(sea){
    const a=sea.high.value,b=sea.haze.value;
    for(let i=0;i<64;i++)rgba.fill(packed(lit.copy(a).lerp(b,Math.min(1,i/28)),1),Math.floor(i*h/64)*w,Math.floor((i+1)*h/64)*w);
   }else rgba.fill(0);
   depth.fill(2);
   for(const o of terrain)if(o.userData.surface==='water')draw(o);
   if(cache)cache.water.set(depth);
   else surface(depth);
   for(const o of terrain)if(o.userData.surface!=='water')draw(o);
   if(cache)cache.terrain.set(depth);
   atmosphere?.prepare(depth,w,h,vp,camera);
   // Unit markers and the submerged lane intentionally remain readable over water.
   depth.fill(2);for(const o of models)draw(o);
   if(cache){
    // Do not let animated foam paint over land, hulls or submerged signs.
    if(duel){
     // A direct duel paints waves before the opaque pass. Preserve the
     // original water depths for wind sampling, clipping only the final
     // pixels so whitecaps can continue past a hull or a narrow island.
     const covered=cache.covered??=new Uint8Array(depth.length);
     for(let i=0;i<depth.length;i++)covered[i]=depth[i]!==2||cache.terrain[i]!==cache.water[i];
    }else{
     for(let i=0;i<depth.length;i++){
      if(depth[i]!==2||cache.terrain[i]!==cache.water[i])cache.water[i]=2;
     }
    }
    if(incident)(cache.hulls??=new Float32Array(depth.length)).set(depth);
    cache.vp.copy(vp);cache.color.set(rgba);
    valid=true;
    surface(cache.water,duel?cache.covered:null);
   }
  }
  for(const o of animated)draw(o);
  ctx.putImageData(image,0,0);
  atmosphere?.draw(ctx,w,h);
  // Small engagements keep direct strokes to preserve their original
  // subpixel guide edges. Dense salvos already use a separate line layer.
  if(cache&&still==='replay'&&lines.length){
   // The guide spans are immutable. World projection, timed beam reveals,
   // zoom, visibility and inspection alpha are part of the raster key.
   if(!cache.lines){
    const layer=document.createElement('canvas');
    layer.width=w;layer.height=h;
    cache.lines={vp:new T.Matrix4(),layer,ctx:layer.getContext('2d')};
   }
   const batch=cache.lines;
   let id='';
   for(const line of lines){
    const range=line.geometry.drawRange;
    id+=line.id+':'+line.material.opacity+':'+range.start+':'+range.count+'/';
   }
   if(batch.id!==id||!batch.vp.equals(vp)){
    batch.ctx.clearRect(0,0,w,h);
    drawLines(batch.ctx,lines);
    batch.vp.copy(vp);batch.id=id;
   }
   ctx.drawImage(batch.layer,0,0);
  }else drawLines(ctx,lines);
  for(const g of flares)paintCombat(ctx,g,camera,w,h);
 }
 return {software:true,domElement:canvas,shadowMap:{},setPixelRatio(v){dpr=Math.min(v,1)},getPixelRatio(){return dpr},
  setSize,setClimate,get weatherCount(){return atmosphere?.count??0},render,forceContextLoss(){},
  resetReplay(){recorded.length=0;fixed=atmosphere=light=landPaint=null;valid=false},
  dispose(){recorded.length=0;canvas.width=canvas.height=0;image=rgba=depth=triangle=atmosphere=light=landPaint=fixed=null;points.length=0}};
}
