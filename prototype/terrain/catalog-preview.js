import {createRenderer} from './software-3d.js';
import * as T from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {detailedGeometry} from './parametric.js';

import {renderStudy} from './study-renderer.js';
import {conceptKit} from './concept-kit.js';
import {drawNavy} from './naval-concept.js';
import {drawAir} from './air-concept.js';
import {drawArmy} from './army-concept.js';

// The catalogue consumes the same geometry plan as the tactical map.
// Keep the high-quality CPU canvas separate from the legacy WebGL canvas;
// a browser cannot switch an existing WebGL context to a 2D context.
const drawings={navy:drawNavy,air:drawAir,army:drawArmy};
const angles={navy:[2.10,.419],air:[-2.70,.59],army:[2.16,.599]};
export function createCatalogPreview(){
  let original,studio,active;
  function show(element,form,side='ally'){
    const plan=form.layout?.plan;
    const study=plan&&Object.hasOwn(drawings,plan.branch);
    const next=study?(studio??=createStudio()):(original??=createOriginal());
    if(next!==active)active?.clear();
    active=next;active.show(element,form,side);
    return !!study;
  }
  return {
    show,reset:()=>active?.reset(),
    get light(){return studio?.light??0},
    setLight(value){if(active===studio&&studio)studio.light=value},
    clear(){active?.clear();active=null},
    dispose(){original?.dispose();studio?.dispose();active=original=studio=null}
  };
}

function createStudio(){
  const canvas=document.createElement('canvas');
  canvas.dataset.backend='cpu';canvas.dataset.renderer='study';
  canvas.tabIndex=0;
  canvas.setAttribute('aria-label','立体図　ドラッグまたは矢印キーで回転、ホイールで拡大・縮小');
  const camera=new T.OrthographicCamera(-1,1,1,-1,.1,8);
  const controls=new OrbitControls(camera,canvas);
  controls.enablePan=false;controls.minZoom=.4;controls.maxZoom=3.5;
  controls.rotateSpeed=.26;
  let host,mesh,options,frame=null,timer,light=0;
  function queue(quick=false){
    clearTimeout(timer);
    if(!host?.isConnected||!mesh)return;
    if(frame!==null)cancelAnimationFrame(frame);
    frame=requestAnimationFrame(()=>{
      frame=null;
      if(!host?.isConnected||!mesh||!host.clientWidth||!host.clientHeight)return;
      renderStudy(canvas,mesh,0,{...options,light,quick,zoom:camera.zoom,
        yaw:controls.getAzimuthalAngle(),pitch:Math.PI/2-controls.getPolarAngle()});
    });
    // Drag at reduced resolution, then refine the same view once it rests.
    if(quick)timer=setTimeout(()=>queue(),145);
  }
  const moving=()=>queue(true);
  controls.addEventListener('change',moving);
  function reset(){
    if(!options)return;
    const [yaw,pitch]=angles[options.branch];
    camera.position.setFromSphericalCoords(1,Math.PI/2-pitch,yaw);
    camera.zoom=1;camera.updateProjectionMatrix();
    controls.update();queue();
  }
  canvas.ondblclick=reset;
  canvas.onkeydown=e=>{
    const i=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].indexOf(e.key);
    if(i<0)return;
    e.preventDefault();
    const theta=controls.getAzimuthalAngle()+(i===0?.13:i===1?-.13:0);
    const phi=T.MathUtils.clamp(controls.getPolarAngle()+(i===2?-.12:i===3?.12:0),.005,Math.PI-.005);
    camera.position.setFromSphericalCoords(1,phi,theta);controls.update();
  };
  function resize(){
    if(!host?.clientWidth||!host.clientHeight)return;
    const w=host.clientWidth,h=host.clientHeight;
    const dpr=Math.min(Math.max(1.35,devicePixelRatio),1.8,1440/w);
    const width=Math.max(1,Math.round(w*dpr)),height=Math.max(1,Math.round(h*dpr));
    if(canvas.width===width&&canvas.height===height)return;
    canvas.width=width;canvas.height=height;
    canvas.getContext('2d').imageSmoothingQuality='high';
    queue();
  }
  const watch=new ResizeObserver(resize);
  function clear(){
    watch.disconnect();cancelAnimationFrame(frame);clearTimeout(timer);
    frame=mesh=host=options=null;
    canvas.remove();
  }
  function show(element,{layout:{plan}},side){
    const sameView=host===element&&options?.branch===plan.branch;
    const next=conceptKit();
    drawings[plan.branch](next,plan);
    mesh=next;
    options={branch:plan.branch,size:plan.size,domain:plan.domain,
      side:['ally','enemy','neutral'].includes(side)?side:'ally'};
    if(sameView){queue();return}
    watch.disconnect();host=element;host.replaceChildren(canvas);
    watch.observe(host);resize();reset();
  }
  return {
    show,reset,clear,
    get light(){return light},
    set light(value){light=value===2?2:0;queue()},
    dispose(){
      clear();controls.removeEventListener('change',moving);controls.dispose();
      canvas.ondblclick=canvas.onkeydown=null;
      canvas.width=canvas.height=0;
    }
  };
}

// Only legacy, special and facility models need this lazy context.
function createOriginal(){
  const renderer=createRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
  const canvas=renderer.domElement,scene=new T.Scene();
  const camera=new T.PerspectiveCamera(30,1,.01,260);
  const controls=new OrbitControls(camera,canvas);
  controls.enablePan=false;
  const material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,flatShading:true});
  const key=new T.DirectionalLight(0xffedda,3.3),rim=new T.DirectionalLight(0x94daff,3.5);
  key.position.set(7,9,-4);rim.position.set(-4,4,3);
  scene.add(new T.HemisphereLight(0xcfe8ff,0x9ca1c6,1.8),key,rim);
  let host,model,frame;
  function render(){
    if(model && host?.isConnected && !frame) frame=requestAnimationFrame(()=>{
      frame=null;
      if(model && host?.isConnected)renderer.render(scene,camera);
    });
  }
  function reset(){
    if(!model)return;
    // Fit the actual silhouette, including the furthest barrel or wing tip.
    camera.position.set(1,.53,-.44).normalize();camera.lookAt(0,0,0);
    const inverse=camera.quaternion.clone().invert(),p=new T.Vector3();
    const positions=model.geometry.getAttribute('position'),tan=Math.tan(camera.fov*Math.PI/360);
    let distance=.1;
    for(let i=0;i<positions.count;i++){
      p.fromBufferAttribute(positions,i).multiply(model.scale).add(model.position).applyQuaternion(inverse);
      distance=Math.max(distance,p.z+Math.max(Math.abs(p.x)/camera.aspect/.82,Math.abs(p.y)/.76)/tan);
    }
    controls.minDistance=distance*.38;controls.maxDistance=distance*3;
    camera.far=Math.max(260,4*distance);camera.updateProjectionMatrix();
    camera.position.multiplyScalar(distance);
    controls.update();render();
  }
  function resize(){
    if(!host?.clientWidth || !host.clientHeight)return;
    const w=host.clientWidth,h=host.clientHeight;
    camera.aspect=w/h;camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(1.75,devicePixelRatio));
    renderer.setSize(w,h,false);
    reset();
  }
  const resizeObserver=new ResizeObserver(resize);
  controls.addEventListener('change',render);
  function clear(){
    resizeObserver.disconnect();host=null;canvas.remove();
    if(model){scene.remove(model);model.geometry.dispose();model=null}
    cancelAnimationFrame(frame);frame=null;
  }
  function show(element,{kind,layout,length,ship}){
    clear();
    model=new T.Mesh(detailedGeometry(kind,layout),material);
    model.scale.set(ship?1:length,ship?Math.sqrt(length):length,length);
    const bounds=new T.Box3().setFromObject(model);
    model.position.copy(bounds.getCenter(new T.Vector3())).negate();
    scene.add(model);
    host=element;host.replaceChildren(canvas);
    resizeObserver.observe(host);resize();
  }
  function dispose(){
    clear();controls.dispose();material.dispose();
    renderer.dispose();renderer.forceContextLoss();
  }
  return {show,reset,clear,dispose};
}
