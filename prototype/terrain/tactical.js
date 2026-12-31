export {makePlates} from './bake-raster.js';
import {chartDamage} from '../../tactical-map/gaze-damage.js';
import {receiverHud} from '../../tactical-map/receiver-hud.js';
import {createRenderer,softwareProfile} from './software-3d.js';
import {framePacer,profiles,qualitySettings,visibleChart,windowCache,sampleGrid} from './quality.js';
import {horizon} from './horizon.js';
import {nightSky} from './night-sky.js';
import {skyConditions} from './climate.js';
import {surfaceGLSL} from './sea-weather.js';
import {seaLightGLSL} from './sea-light.js';
import {chartGrid} from './chart-grid.js';
import {atmosphere} from './weather.js';
import * as T from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {unitLayer} from './unit-marker.js';
import {effects} from './effects.js';
import {mountReplay} from './replay.js';
import {replayStage} from './replay-stage.js';

export function stage(view,forceCPU=false){
 const renderer=createRenderer({antialias:true,alpha:true},forceCPU);
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));
 const canvas=renderer.domElement;
 canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%';
 view.prepend(canvas);
 const scene=new T.Scene();
 const sun=new T.DirectionalLight(0xfff0d3,2);
 sun.position.set(-5,8,3);
 const ambient=new T.HemisphereLight(0xd6edff,0x627583,1.7);scene.add(sun,ambient);
 const material=new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.88,side:T.DoubleSide});
 // Orthographic camera distance is artificial. Use map distance for aerial perspective.
 const ground=new T.Mesh(new T.BufferGeometry(),material);
 const perspective=new T.PerspectiveCamera(),ortho=new T.OrthographicCamera(),target=new T.WebGLRenderTarget(512,288);
 const reflections=Array.from({length:4},()=>new T.Vector4(0,0,1,0));
 const water=new T.ShaderMaterial({
  uniforms:{flashes:{value:reflections},glare:{value:1},fineSun:{value:0},refl:{value:target.texture},reflecting:{value:false},resolution:{value:new T.Vector2()},alpha:{value:1},clock:{value:0},tint:{value:1}},
  vertexShader:`varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`
${seaLightGLSL}
${surfaceGLSL}
uniform sampler2D windField;
float windAt(vec2 p){return texture2D(windField,p/128.).r;}
uniform vec4 flashes[4];uniform sampler2D refl;uniform vec2 resolution;uniform bool reflecting;varying vec3 p;uniform float fineSun,glare,clock,tint,alpha,flash,night,range;uniform vec3 solar,haze,sea,lightTint,focus;
  void main(){
   vec2 q=p.xz;
   float kind,weight;
   vec4 flow=conditionsAt(q,kind,weight);
   float cover=flow.x,wind=flow.y;
   vec2 along=vec2(dot(q,vec2(-flow.w,flow.z)),dot(q,flow.zw));
   float drift=clock*(.29+2.12*wind);
   if(kind==1.){
    // A tangent projected against its own radius collapses to zero.
    // Advect a broken field instead, crossfading two offset wind phases
    // to keep shear bounded even after a long time in the same view.
    float phase=fract(drift*.12);
    vec2 crest=q+flow.zw*(4.-phase*8.);
    vec2 other=q+flow.zw*(4.-fract(phase+.5)*8.);
    float broken=mix(windAt(crest*.11),windAt(other*.11),abs(phase*2.-1.));
    along=vec2(.81*q.x-.58*q.y,.81*q.y+.58*q.x)+flow.zw*5.+vec2(2.,4.)*broken;
   }
   float swell=(windAt(along*vec2(.041,.19)+drift*vec2(.025,-.14))-.5)*2.;
   float h1=glare>.5?windAt(along*vec2(.19,1.1)+vec2(swell,-drift*.36)):.5+.4*swell;
   float a=(swell*.53+(h1-.5)*3.2)*(.61+wind);
   vec3 v=normalize(cameraPosition-p);
   float shore=clamp(p.y*50.,0.,1.);
   float grazing=pow(1.-clamp(v.y,0.,1.),4.);
   vec3 c=sea*(.94+.14*swell+.09*a)*(1.-cover*.48);
   c=mix(c,dot(c,vec3(.21,.72,.07))*vec3(.73,1.,1.12),cover*.68);
   c=mix(c,haze,.46*grazing);
   float wave=h1-.5;
   if(glare>.5){
    float ripples=windAt(along*vec2(.81,4.8)+vec2(h1-drift*.31,-drift*.81))-.5;
    wave=wave*.54+ripples*.46;
    a=.78*a+ripples*1.8;
    c+=vec3(.11,.14,.16)*(.09*wave+.2*smoothstep(1.08,1.89,a)*(.14+.86*lightTint.b));
   }
   if(reflecting){
    vec2 uv=gl_FragCoord.xy/resolution;
    vec2 at=vec2(uv.x,1.-uv.y)+vec2(wave*.021,wave*.125+swell*.016)*(.55+wind)*(isOrthographic?1.:min(1.,85./distance(cameraPosition,p)));
    vec3 reflected=texture2D(refl,clamp(at,.001,.999)).rgb;
    c=mix(c,reflected,.20+.54*grazing);
    float horizonFade=(1.-smoothstep(.10,.37,v.y))*(1.-smoothstep(18.,48.,range));
    c=mix(c,mix(sea,haze,.18+grazing*.48),horizonFade*.82);
   }
   c+=shore*vec3(.021,.092,.081)*(.75+smoothstep(.96,1.78,a+swell*.23));
   if(isOrthographic){
    // Project the sun's bearing onto the film plane. Ripples stay readable
    // when hundreds of cells occupy a pixel and fade when looking away.
    vec2 clip=gl_FragCoord.xy/resolution*2.-1.;
    vec3 bearing=(viewMatrix*vec4(solar,0.)).xyz;
    float distanceBand=clamp(.5+.5*clip.y,0.,1.);
    float front=smoothstep(-.36,.65,-bearing.z);
    float lane=clip.x-clamp(.57*bearing.x/max(.46,-bearing.z),-.94,.94)+.038*swell;
    float fade=exp2(-abs(lane)*6.8)*(1.-cover*.88)*(.21+.79*front);
    float facets=glare>.5?windAt(vec2(clip.x*74.,clip.y*310.)+vec2(wave+clock*.8,swell*.6+clock*1.66)):h1;
    float ridge=smoothstep(.67,1.13,facets+.175*a);
    // Only the observer's sea receives these slow, narrow specular highlights.
    // Reuse wind and glare samples; no extra passes or textures.
    if(fineSun>.5){
     float flick=.5+.5*sin(clock*1.26+25.*clip.x+38.*clip.y+2.*swell);
     float glint=smoothstep(.51,.88,facets+.12*swell)*(.24+.76*flick);
     ridge+=glint*(.42+.31*distanceBand)*(1.-.74*cover);
    }
    c=mix(c,sea,.125);
    c+=vec3(.015,.018,.026)*(.22+.65*distanceBand)*(.34+.33*a+facets*.8);
    c+=lightTint*fade*(1.-night*.84)*(.008+.093*distanceBand*distanceBand+(.16+.72*glare)*ridge)*(.20+.84*distanceBand);
    c=mix(c,haze,.19*pow(distanceBand,3.));
   }else{
    if(glare>.5)c+=seaLight(q,v,solar,lightTint*(1.-night*.84),drift,cover);
    c=mix(c,haze,smoothstep(.54,2.2,length(p-focus)/range)*.84);
   }
   // Wind-driven crests, bright current lines and stationary, cracked ice.
   float foam=smoothstep(.33,.97,wind)*smoothstep(.81,2.04,a+swell*.57);
   if(kind==3.)foam+=weight*.49*smoothstep(.81,.99,sin(along.y*.78+4.*swell-drift))*smoothstep(-.31,.81,a);
   if(kind==2.){
    float ice=windAt(q*.19)+.19*windAt(q*.77);
    float veins=1.-smoothstep(.0,.038,abs(ice-.61));
    c=mix(c,vec3(.24,.39,.49)*(.24+ice*.61+veins*.72)*(1.-.84*night),.77*weight);
   }
   if(glare>.5&&(kind==4.||kind==5.))foam+=weight*.22*wind*smoothstep(.78,.94,windAt(q*3.2+vec2(drift,0.)));
   if(kind==6.){
    float arc=sin(gl_FragCoord.x/resolution.x*8.+clock*.13+wave*.72);
    c+=vec3(.012,.085,.069)*weight*(.52+.44*arc)*(.53+.36*swell+.43*wave);
   }
   if(kind==7.){
    float moon=.5+.27*(solar.x*viewMatrix[0][0]+solar.z*viewMatrix[2][0]);
    float shaft=exp(-abs(gl_FragCoord.x/resolution.x-moon+wave*.054)*18.);
    c+=vec3(.49,.69,1.)*weight*shaft*(.085+.74*smoothstep(.48,1.5,a+swell*.31));
   }
   if(kind==4.)c+=vec3(.19,.26,.41)*weight*flash*(.22+max(0.,a)*.38);
   c+=vec3(.22,.31,.35)*foam*(1.-.83*night);
   for(int i=0;i<4;i++){
    vec4 pulse=flashes[i];
    if(pulse.w<=0.)break;
    vec2 d=(q-pulse.xy)/pulse.z;
    vec2 forward=normalize(cameraPosition.xz-q+.0001);
    float lane=dot(forward,d);
    vec2 crossway=d-forward*lane;
    float footprint=dot(crossway,crossway)*5.+lane*lane*(lane>0.?.86:5.);
    float scatter=.17+.83*smoothstep(.25,1.83,a+.21*swell);
    c+=vec3(1.,.46,.115)*pulse.w*scatter*exp(-footprint)*1.4;
   }
   gl_FragColor=vec4(max(vec3(0.),c)*tint,alpha);
   #include <colorspace_fragment>
  }`,side:T.DoubleSide
 });
 const ocean=new T.Mesh(new T.BufferGeometry(),water);
 ocean.renderOrder=-2;water.depthWrite=false;
 ground.userData.surface='land';ocean.userData.surface='water';
 scene.add(ground,ocean);
 const world=horizon(scene,water,sun,ambient,view),stars=nightSky(view);
 material.onBeforeCompile=shader=>{
  for(const name of ['focus','range','haze','cover','zoneArea','zoneSea','zoneCount'])shader.uniforms[name]=water.uniforms[name];
  shader.vertexShader='varying vec3 groundPoint;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n groundPoint=(modelMatrix*vec4(position,1.)).xyz;');
  shader.fragmentShader=surfaceGLSL+'varying vec3 groundPoint;uniform vec3 focus,haze;uniform float range,cover;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
   float surfaceKind,edgeWeight;
   float localCover=conditionsAt(groundPoint.xz,surfaceKind,edgeWeight).x;
   outgoingLight*=clamp((1.-.56*localCover)/(1.-.56*cover),.42,2.);
   if(isOrthographic){
    float f=smoothstep(.16,1.08,length(groundPoint-focus)/range);
    outgoingLight=mix(outgoingLight,haze,f*(.29+localCover*.45));
   }
   #include <opaque_fragment>`);
 };
 const cache=windowCache(),dir=new T.Vector3(),sunDirection=new T.Vector3();
 let profile=profiles.standard;
 scene.add(sun.target);
 renderer.shadowMap.type=T.PCFShadowMap;
 renderer.shadowMap.autoUpdate=false;
 sun.shadow.mapSize.set(1024,1024);
 sun.shadow.normalBias=.015;
 function configure(quality){
  profile=qualitySettings(quality);
  if(renderer.software)profile=softwareProfile(profile);
  const dpr=Math.min(devicePixelRatio,profile.dpr);
  if(renderer.getPixelRatio()!==dpr)renderer.setPixelRatio(dpr);
  target.setSize(profile.reflection||1,Math.ceil(profile.reflection*9/16)||1);
  ground.receiveShadow=sun.castShadow=renderer.shadowMap.enabled=profile.shadow===2;
  sun.target.position.set(0,0,0);
  water.uniforms.glare.value=Number(!!profile.reflection);
  canvas.dataset.quality=profile.name;
  return profile;
 }
 configure();
 function terrain(grid,colored=true,source=grid,key='grid',clipCoast=false){
  const buffers=cache.get(source,JSON.stringify([profile.name,key,colored,clipCoast]),profile.terrainSlots,()=>
   chartGrid(sampleGrid(typeof grid==='function'?grid():grid,profile.terrain),colored,new T.Color(),clipCoast).map((data,i)=>{
    const geom=new T.BufferGeometry();
    geom.setAttribute('position',new T.BufferAttribute(data.position,3));
    geom.setIndex(new T.BufferAttribute(data.indices,1));
    if(i===0)geom.setAttribute('color',new T.BufferAttribute(data.colors,3));
    return geom;
   }));
  for(const [i,mesh] of [ground,ocean].entries()){
   mesh.geometry=buffers[i];
   mesh.visible=mesh.geometry.index.count>0;
  }
  canvas.dataset.terrainHits=cache.hits;
 }
 // A close-up over land or above the horizon may have a large body
 // of water entirely out of frame. Skip its whole mirrored scene pass.
 const waterFrustum=new T.Frustum(),cameraVP=new T.Matrix4();
 function seaInFrame(camera){
  const g=ocean.geometry;
  if(!g.boundingBox)g.computeBoundingBox();
  // Ocean grid vertices are in world coordinates, including the shallow edge.
  cameraVP.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
  return waterFrustum.setFromProjectionMatrix(cameraVP).intersectsBox(g.boundingBox);
 }
 let reflectedAt=-Infinity;
 function render(camera,allow=true,still=false){
  const enabled=allow&&profile.reflection>0&&(camera.isPerspectiveCamera||profile.shadow===2)&&camera.position.y>0&&ocean.visible&&seaInFrame(camera);
  water.uniforms.reflecting.value=!!enabled;
  if(sun.castShadow){
   const span=water.uniforms.range.value,shadow=sun.shadow.camera;
   sunDirection.copy(sun.position);
   sun.target.position.copy(water.uniforms.focus.value);
   sun.position.normalize().multiplyScalar(span*2).add(sun.target.position);
   Object.assign(shadow,{left:-span,right:span,top:span,bottom:-span,near:.1,far:4*span});
   shadow.updateProjectionMatrix();
   // The reflection and main pass share the same shadow atlas.
   renderer.shadowMap.needsUpdate=!still;
  }
  water.uniforms.resolution.value.set(canvas.width,canvas.height);
  // Static casters keep their depth atlas. Reflected weather can refresh
  // at the distant-animation rate while surface ripples run at full rate.
  const clock=water.uniforms.clock.value;
  if(enabled&&(!still||clock<reflectedAt||clock-reflectedAt>=.8/profile.farHz)){
   reflectedAt=clock;
   const mirror=camera.isPerspectiveCamera?perspective:ortho;
   mirror.copy(camera,false);mirror.layers.disable(1);mirror.userData.reflection=true;mirror.position.y*=-1;
   camera.getWorldDirection(dir);dir.y*=-1;
   mirror.lookAt(dir.add(mirror.position));
   ocean.visible=false;renderer.setRenderTarget(target);
   try{renderer.render(scene,mirror)}finally{renderer.setRenderTarget(null);ocean.visible=true}
  }
  if(renderer.software)renderer.render(scene,camera,still);
  else renderer.render(scene,camera);
  if(sun.castShadow)sun.position.copy(sunDirection);
 }
 function resetReplay(){
  // Keep the framebuffer obscured until the replacement has actually drawn.
  canvas.style.visibility='hidden';canvas.style.translate='';
  for(const k of ['fieldModels','weather','period','time','solar','wind','particles'])delete canvas.dataset[k];
  stars.dispose();
  for(const flash of reflections)flash.w=0;
  reflectedAt=-Infinity;
  renderer.renderLists?.dispose();
  renderer.resetReplay?.();
 }
 function dispose(){
  cache.clear();target.dispose();stars.dispose();world.dispose();sun.shadow.dispose();
  for(const m of [ground,ocean])m.material.dispose();
  renderer.dispose();renderer.forceContextLoss();canvas.remove();
 }
 return {render,target,world,stars,reflections,renderer,canvas,scene,ground,ocean,terrain,configure,seaInFrame,resetReplay,dispose};
}

// Both cameras use the same scene snapshot. Disabling the weather effect
// leaves sunlight and the receiver's actual forecast untouched.
function visualWeather(weather){
 return weather?.showEffects===false?{...weather,base:'clear',fronts:[]}:skyConditions(weather);
}
function atmosphereFrame(base,sky,weather,center,span,camera,light,seconds,detached=false){
 const time=light.motion?seconds:0;
 base.world.tick(light,time);
 camera.updateMatrixWorld();
 if(!detached)base.stars.paint(light,camera,time,base.canvas.width,base.canvas.height,base.canvas.dataset.quality);
 base.renderer.setClimate?.(weather,center,span,time,light);
 sky.paint(time,center,span,camera,light);
}
function reportLight(canvas,weather,light){
 // Avoid re-invalidating CSS whenever the director moves the camera.
 const d=canvas.dataset;
 const period=weather?.period??'day',time=weather?.time??'',wind=String(light.wind),solar=light.solar.join(',');
 if(d.period!==period)d.period=period;
 if(d.time!==time)d.time=time;
 if(d.weather!==light.weather)d.weather=light.weather;
 if(d.wind!==wind)d.wind=wind;
 if(d.solar!==solar)d.solar=solar;
}

export function chart(host,forceCPU=false,mini=false){
 const base=stage(host,forceCPU),{scene,renderer,canvas,ground,ocean}=base;
 // The card displays the scene canvas and supplies its own HUD. Creating a
 // second HUD would rasterise hidden text and overwrite the main exit button.
 const hud=mini?null:receiverHud(host);
 const camera=new T.OrthographicCamera(-1,1,1,-1,.1,100000);
 const point=new T.Vector3(),markers=unitLayer(scene,[]),sky=atmosphere(scene);
 let focus,span,data,light,profile=profiles.standard,observed=[],fx,damage=[],frame,animating=false;
 let lastDamage=-Infinity,mixed=false,steady=false,damageDensity=1;
 const pacing=framePacer();
 let stillInterval=0,nextTick=0,delay=0;
 function idle(now) {
   if(!stillInterval){frame=requestAnimationFrame(tick);return}
   // Keep the requested cadence on non-divisible displays. Skip late frames
   // instead of catching up with a burst of full-canvas draws.
   nextTick+=(1+Math.floor((now+.5-nextTick)/stillInterval))*stillInterval;
   delay=setTimeout(()=>{delay=0;frame=requestAnimationFrame(tick)},Math.max(1,nextTick-performance.now()-8))
 }
 function suspend(){clearTimeout(delay);delay=0;cancelAnimationFrame(frame);frame=0}
 function tick(now){
  if(stillInterval?now+.5<nextTick:!pacing.due(now)){frame=requestAnimationFrame(tick);return}
  paint(now,steady);
 }
 function paint(now,still=false){
  frame=0;
  atmosphereFrame(base,sky,data,focus,span,camera,light,now/1000,mini);
  markers.animate(now*.001);
  if(fx&&(mixed||now-lastDamage>=1000/profile.farHz)){
   lastDamage=now;
   fx.begin(damageDensity,profile.puffs);
   for(const u of damage){
    if(fx.full)break;
    const time=u.far?Math.floor(now*profile.farHz/1000)/profile.farHz:now/1000;
    chartDamage(fx,u,time,damageDensity);
   }
   fx.finish();
  }
  base.render(camera,true,still);
  const particles=String((fx?.count??0)+sky.count+(renderer.weatherCount??0));
  if(canvas.dataset.particles!==particles)canvas.dataset.particles=particles;
  if(animating)idle(now);
 }
 function update({weather,basis,center,width,height,zoom,vertical,grid,colored,items,opacity,submerged,motion,crt,quality,frameRate,terrainSource,terrainKey,reveal=1,glint=false}){
  profile=base.configure(quality);
  data=visualWeather(weather);sky.configure(data,profile.weather);
  focus=center;span=Math.hypot(width,height)/(zoom*basis.k*basis.down)/2;
  light=base.world.set(data,center,span,mini?0:crt,motion,profile.name);
  reportLight(canvas,data,light);
  const bright=glint&&!mini&&motion&&!submerged&&profile.name!=='low'&&light.cover<.7&&(light.night<.8||light.weather==='full-moon');
  ocean.material.uniforms.fineSun.value=Number(bright);
  markers.lighting(data?.period,light.cover,light,data);
  scene.fog.density=0; // orthographic camera uses a fixed large offset
  if(grid)base.terrain(grid,colored,terrainKey==null?grid:terrainSource,terrainKey);
  ground.scale.y=vertical;
  ground.material.transparent=opacity<1;ground.material.opacity=opacity;
  ocean.material.transparent=opacity<1||submerged;ocean.material.opacity=opacity;
  ocean.material.uniforms.tint.value=submerged?.38:colored?1:.55;
  ocean.material.uniforms.alpha.value=opacity*(submerged?.54:1);
  const {c,s,k,down,up}=basis;
  if(canvas.width!==Math.floor(width*renderer.getPixelRatio())||canvas.height!==Math.floor(height*renderer.getPixelRatio()))renderer.setSize(width,height,false);
  camera.right=width/(2*zoom*k);camera.left=-camera.right;
  camera.top=height/(2*zoom*k);camera.bottom=-camera.top;
  camera.position.set(center.x+s*up*50000,down*50000,center.y+c*up*50000);
  camera.lookAt(center.x,0,center.y);camera.updateProjectionMatrix();camera.updateMatrixWorld();
  // Camera updates can omit items. Keep only the latest authorised snapshot.
  if(items)observed=items;
  const {visible,detailed,medium,wrecks,culled}=visibleChart(observed,{basis,center,width,height,vertical,zoom},profile);
  // Resolve from the observed military sign to geometry only after the camera lowers.
  if(reveal<.42)for(const u of visible){u.form=null;u.lod='far'}
  hud?.start(width,height,weather,center,profile.labels);
  if(hud&&reveal>.8)for(const u of visible){
    hud.caption(width/2+u.px,height/2+u.py,u.name,u.side,Math.min(height*.26,Math.max(14,u.extent*.68+6)));
  }
  hud?.finish();
  markers.configure(visible,profile.shadow,observed);markers.begin();
  damage=[];lastDamage=-Infinity;
  visible.forEach((u,i)=>{
   point.set(u.x,u.worldY,u.y);
   markers.set(i,point,u.size*(u.form?.kind?Math.min(1,.52+reveal*.55):1),u.flood?.18:0,u.wreck);
   if(!u.wreck&&(u.heavy||u.fire))damage.push({...u,point:point.clone()});
  });
  markers.finish();
  mixed=damage.some(u=>!u.far);
  // Spread the fixed particle budget across visible incidents. At most two
  // rounded-up batches per incident, so reserve two slots before scaling.
  const cost=damage.reduce((n,u)=>n+(u.form?.ship&&!u.far&&u.extent>=16?
   (u.heavy?16:10)+(u.fire?25:0):(u.heavy?5:0)+(u.fire?9:0)),0);
  damageDensity=Math.max(.01,Math.min(profile.density,(profile.puffs-damage.length*2)/Math.max(1,cost)));
  if(!fx&&damage.length){
   const group=new T.Group();group.userData.chartDamage=true;scene.add(group);
   fx=effects(group,renderer.software?profile.puffs:mini?profiles.standard.puffs:profiles.high.puffs);
  }
  Object.assign(canvas.dataset,{fieldModels:markers.models,units:observed.length,visibleUnits:visible.length,detailed,medium,culled,wrecks,smoke:damage.filter(u=>u.heavy).length,fires:damage.filter(u=>u.fire).length,flooding:visible.filter(u=>u.flood).length});
  // A flash outside the focus and moving auroral light still affect the sea.
  const volatile=id=>id==='aurora'||id==='thunderstorm';
  const stable=!markers.moving&&!volatile(data?.base)&&!data?.fronts?.some(f=>volatile(f.weather));
  steady=stable&&(!damage.length||renderer.software&&'incident');
  animating=motion&&(!renderer.software&&ocean.visible||markers.moving||damage.length>0||sky.active()||
   renderer.software&&(light.weather!=='clear'||data?.fronts?.length>0));
  suspend();
  const now=document.timeline?.currentTime??performance.now();
  const calm=!mini&&motion&&steady===true&&!sky.active()&&!damage.length&&!data?.fronts?.length&&light.weather==='clear';
  // Software can reuse the hull/depth/water mask in small, fixed views.
  // Never force a large non-cacheable frame into continuous redraw.
  if(calm){
   const affordable=!renderer.software||(bright&&canvas.width*canvas.height<=2100000);
   animating=affordable&&ocean.visible&&base.seaInFrame(camera);
  }
  stillInterval=calm&&animating&&(renderer.software||frameRate==='auto') ? 1000/(renderer.software?12:18):0;
  nextTick=now;
  const seaRate=String(animating?(stillInterval?Math.round(1000/stillInterval):'live'):'rest');
  if(canvas.dataset.seaRate!==seaRate)canvas.dataset.seaRate=seaRate;
  pacing.reset(frameRate,now);
  paint(now);
 }
 return {update,suspend,dispose(){hud?.dispose();sky.dispose();animating=false;suspend();markers.dispose();fx?.dispose();base.dispose()}};
}

export function play(view,grid,units,shots,weather,crt=true,quality='standard',forceCPU=false,strength=.7,pool){
 return replayStage(pool,view,quality,forceCPU,stage,base=>
  playOnStage(base,view,grid,units,shots,weather,crt,quality,strength));
}
function playOnStage(base,view,grid,units,shots,weather,crt,quality,strength){
 const {scene,renderer,canvas}=base;
 const profile=base.configure(quality);
 const data=visualWeather(weather);
 const directed=view.dataset?.directed==='1';
 if(typeof grid==='function')grid=grid(profile.terrain);
 base.terrain(grid,true,grid,'grid',directed);
 const dense=units.length>50;
 // UI remains at native resolution. Bound the replay buffer on high-DPI
 // screens so all combatants share a predictable pixel budget.
 function pixelRatio(w,h){
  const cap=renderer.software?(dense?470000:740000):
    (profile.name==='high'?3500000:profile.name==='low'?1100000:2100000);
  return Math.min(devicePixelRatio,profile.dpr,Math.sqrt(cap/Math.max(1,w*h)));
 }
 const camera=new T.PerspectiveCamera(42,1,.1,100000);
 camera.userData.directed=directed;
 const controls=new OrbitControls(camera,canvas);
 const animated=id=>id==='aurora'||id==='thunderstorm';
 // Receiver land geometry is immutable. Its Lambert shading is independent
 // of the moving camera except for local weather and lightning.
 base.ground.userData.fixedLight=directed&&renderer.software&&
   !data?.fronts?.length&&!animated(data?.base)&&data?.base!=='typhoon';
 // A single volley and a fleet engagement share the same invalidation
 // checks. Keep the original per-frame pass for changing sky illumination.
 const cacheBase=renderer.software&&!animated(data?.base)&&
   !data?.fronts?.some(f=>animated(f.weather))?(shots.some(s=>s.timing?.mass)?'replay':'duel'):false;
 const sky=atmosphere(scene);sky.configure(data,profile.weather);
 const guide=new T.GridHelper(1000,100,0x5899ad,0x4a8799);
 guide.visible=false;guide.position.set(units[0].x,.05,units[0].y);scene.add(guide);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let replay,frame,closed=false,dirty=false,ready=false,time=0,light,focus,range;
 function schedule(){
  if(!frame&&!closed)frame=requestAnimationFrame(present);
 }
 function present(){
   frame=0;
   if(closed)return;
   const center={x:controls.target.x,y:controls.target.z},span=camera.position.distanceTo(controls.target);
   // Weather and campaign time are fixed for the observed replay. Seeking
   // advances particles but only moving the observer changes the light rig.
   const motion=!reduced.matches;
   if(!light||center.x!==focus.x||center.y!==focus.y||span!==range||light.motion!==motion){
    // Without local fronts only the sampling origin and fog range change.
    // Keep time-driven lightning and cloud motion on the normal tick.
    if(light&&!data?.fronts?.length&&light.motion===motion&&light.weather!=='typhoon'){
     base.world.move(center,span,light,crt,motion,profile.name);
    }else{
     light=base.world.set(data,center,span,crt,motion,profile.name);
     reportLight(canvas,data,light);
     replay?.lighting(data?.period,light.cover,light,data);
    }
    range=span;focus=center;
   }
   if(dirty||!ready){replay?.refresh();dirty=false;ready=true}
   atmosphereFrame(base,sky,data,center,span,camera,light,canvas.episodeTime??time*6);
   replay.draw(()=>base.render(camera,units.length<=profile.medium,directed?false:cacheBase));
   if(!directed)replay.names();
   if(canvas.style.visibility)canvas.style.visibility='';
   const count=String(sky.count+(renderer.weatherCount??0));
   if(canvas.dataset.particles!==count)canvas.dataset.particles=count;
 }
 function moved(){dirty=true;schedule()}
 function resize(){
  if(closed)return;
  const w=view.clientWidth||1,h=view.clientHeight||1;
  // The initial ResizeObserver delivery usually repeats the synchronous size.
  if(w===viewport.clientWidth&&h===viewport.clientHeight)return;
  viewport.clientWidth=w;viewport.clientHeight=h;
  const dpr=pixelRatio(w,h);
  if(renderer.getPixelRatio()!==dpr)renderer.setPixelRatio(dpr);
  renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();moved();
 }
 const viewport={clientWidth:0,clientHeight:0};
 resize();
 const observer=new ResizeObserver(resize);
 observer.observe(view);controls.addEventListener('change',moved);
 try{replay=mountReplay({scene,camera,controls,view,viewport,renderer,schedule,units,shots,grid,profile,strength,weather,reflections:renderer.software?null:base.reflections})}
 catch(e){observer.disconnect();cancelAnimationFrame(frame);controls.dispose();sky.dispose();scene.remove(guide);guide.dispose();throw e}
 return {...replay,camera,controls,paint(t,tail){
  if(closed)return;
  time=t+(t>=1&&Number.isFinite(tail)?tail/6:0);dirty=false;
  // The director already drives its own RAF. Draw this pose together
  // with its labels, avoiding a second RAF and a frame of caption lag.
  replay.paint(t,!directed,tail);
  if(directed){
   if(frame)cancelAnimationFrame(frame);
   ready=true;present();
  }
 },grid(){guide.visible=!guide.visible;schedule()},dispose(){
  closed=true;observer.disconnect();cancelAnimationFrame(frame);controls.removeEventListener('change',moved);
  scene.remove(guide);guide.dispose();sky.dispose();replay.dispose();
 }};
}
export {makePassage} from './passage.js';
