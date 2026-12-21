import {chartGrid} from './chart-grid.js';
import {atmosphere} from './weather.js';
import * as T from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {unitLayer} from './unit-marker.js';
import {effects} from './effects.js';
import {mountReplay} from './replay.js';

function stage(view){
 const renderer=new T.WebGLRenderer({antialias:true,alpha:true});
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));
 const canvas=renderer.domElement;
 canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%';
 view.prepend(canvas);
 const scene=new T.Scene();
 const sun=new T.DirectionalLight(0xfff0d3,2);
 sun.position.set(-5,8,3);
 scene.add(sun,new T.HemisphereLight(0xd6edff,0x627583,1.7));
 const material=new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.88,side:T.DoubleSide});
 const ground=new T.Mesh(new T.BufferGeometry(),material);
 const water=new T.ShaderMaterial({
  uniforms:{alpha:{value:1},clock:{value:0},tint:{value:1}},
  vertexShader:`varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec3 p;uniform float clock,tint,alpha;
  void main(){
   vec2 q=p.xz;
   float swell=sin(q.x*.034+sin(q.y*.042)+clock*.23)+sin(q.y*.053+q.x*.012-clock*.2);
   float a=sin(q.x*.22+q.y*1.32+clock+2.*swell)+sin(q.x*.38-q.y*.85+clock*.7+sin(q.y*.14));
   float glint=smoothstep(1.66,2.,a)*smoothstep(.2,1.95,swell);
   vec3 c=mix(vec3(.014,.072,.124),vec3(.058,.32,.36),p.y*50.);
   gl_FragColor=vec4((c+.003*a+.003*swell+.058*glint)*tint,alpha);
   #include <colorspace_fragment>
  }`,side:T.DoubleSide
 });
 const ocean=new T.Mesh(new T.BufferGeometry(),water);
 scene.add(ground,ocean);
 function terrain(grid,colored=true){
  const buffers=chartGrid(grid,colored,new T.Color());
  for(const [i,mesh] of [ground,ocean].entries()){
   const data=buffers[i];
   mesh.geometry.dispose();
   mesh.geometry=new T.BufferGeometry();
   mesh.geometry.setAttribute('position',new T.BufferAttribute(data.position,3));
   mesh.geometry.setIndex(new T.BufferAttribute(data.indices,1));
   if(i===0)mesh.geometry.setAttribute('color',new T.BufferAttribute(data.colors,3));
   mesh.visible=data.indices.length>0;
  }
  // Flat shading derives face normals from screen-space derivatives.
 }
 function dispose(){
  for(const m of [ground,ocean]){m.geometry.dispose();m.material.dispose()}
  renderer.dispose();renderer.forceContextLoss();canvas.remove();
 }
 return {renderer,canvas,scene,ground,ocean,terrain,dispose};
}

export function chart(host){
 const base=stage(host),{scene,renderer,canvas,ground,ocean}=base;
 const camera=new T.OrthographicCamera(-1,1,1,-1,.1,100000);
 const point=new T.Vector3();
 const sky=atmosphere(scene);
 let focus,span;
 let markers,fx,layout=[],units=[],frame,animating=false,lastPaint=-Infinity;
 function tick(now){
  if(now-lastPaint<32){frame=requestAnimationFrame(tick);return}
  paint(now);
 }
 function paint(now=0){
  lastPaint=now;frame=0;sky.paint(now/1000,focus,span);
  ocean.material.uniforms.clock.value=now*.0008;
  if(fx){
   fx.begin();
   for(const u of units)if(u.heavy||u.fire)fx.damage(u.point,u.size,now/1000,u.heavy,u.fire);
   fx.finish();
  }
  renderer.render(scene,camera);
  if(animating)frame=requestAnimationFrame(tick);
 }
 function update({weather,basis,center,width,height,zoom,vertical,grid,colored,items,opacity,submerged,motion}){
  sky.configure(weather);focus=center;span=Math.hypot(width,height)/(zoom*basis.k*basis.down)/2;
  if(grid)base.terrain(grid,colored);
  ground.scale.y=vertical;
  ground.material.transparent=opacity<1;ground.material.opacity=opacity;
  ocean.material.transparent=opacity<1||submerged;ocean.material.opacity=opacity;
  ocean.material.uniforms.tint.value=submerged?.38:colored?1:.55;
  ocean.material.uniforms.alpha.value=opacity*(submerged?.54:1);
  const {c,s,k,down,up}=basis;
  if(canvas.clientWidth!==width||canvas.clientHeight!==height||canvas.width!==Math.floor(width*renderer.getPixelRatio())||canvas.height!==Math.floor(height*renderer.getPixelRatio()))renderer.setSize(width,height,false);
  camera.right=width/(2*zoom*k);camera.left=-camera.right;
  camera.top=height/(2*zoom*k);camera.bottom=-camera.top;
  camera.position.set(center.x+s*up*50000,down*50000,center.y+c*up*50000);
  camera.lookAt(center.x,0,center.y);camera.updateProjectionMatrix();
  if(items){
   // Reuse instance buffers across pans, rotations and zoom changes.
   const same=markers&&layout.length===items.length&&items.every((u,i)=>
    u.side===layout[i].side&&u.heading===layout[i].heading&&
    JSON.stringify(u.symbol)===JSON.stringify(layout[i].symbol));
   if(!same){
    markers?.dispose();
    markers=unitLayer(scene,items);
    layout=items;
   }
   markers.begin();
   const damaged=[];
   items.forEach((u,i)=>{
    point.set(u.x,u.z*vertical,u.y);
    markers.set(i,point,u.size,u.flood?.18:0,u.wreck);
    if(u.heavy||u.fire)damaged.push({...u,point:point.clone()});
   });
   markers.finish();
   if(units.length!==damaged.length){
    fx?.dispose();
    fx=damaged.length?effects(scene,damaged.length*14):null;
   }
   units=damaged;
   canvas.dataset.units=items.length;
   canvas.dataset.smoke=units.filter(u=>u.heavy).length;
  }
  animating=motion&&(ocean.visible||!!fx||sky.active());
  cancelAnimationFrame(frame);paint(performance.now());
 }
 return {update,dispose(){sky.dispose();animating=false;cancelAnimationFrame(frame);markers?.dispose();fx?.dispose();base.dispose()}};
}

export function play(view,grid,units,shots,weather){
 const base=stage(view),{scene,renderer,canvas}=base;
 base.terrain(grid);
 const camera=new T.PerspectiveCamera(42,1,.1,100000);
 const controls=new OrbitControls(camera,canvas);
 const sky=atmosphere(scene);sky.configure(weather);
 const guide=new T.GridHelper(1000,100,0x5899ad,0x4a8799);
 guide.position.set(units[0].x,.05,units[0].y);scene.add(guide);
 let replay,frame,closed=false;
 function schedule(){
  if(!frame&&!closed)frame=requestAnimationFrame(()=>{
   frame=0;renderer.render(scene,camera);replay?.names();
  });
 }
 function resize(){
  const w=view.clientWidth||1,h=view.clientHeight||1;
  renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();schedule();
 }
 resize();
 const observer=new ResizeObserver(resize);
 observer.observe(view);controls.addEventListener('change',schedule);
 try{replay=mountReplay({scene,camera,controls,view,renderer,schedule,units,shots})}
 catch(e){observer.disconnect();cancelAnimationFrame(frame);controls.dispose();base.dispose();throw e}
 return {...replay,paint(t){
  sky.paint(t*6,{x:controls.target.x,y:controls.target.z},camera.position.distanceTo(controls.target));
  replay.paint(t);
 },grid(){guide.visible=!guide.visible;schedule()},dispose(){
  closed=true;observer.disconnect();cancelAnimationFrame(frame);guide.dispose();sky.dispose();replay.dispose();canvas.remove();
 }};
}
