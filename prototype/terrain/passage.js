// The title scene is deliberately independent of maps, saves and reconnaissance.
// Metres are local to this illustration. Camera, meshes and depth test are shared
// by WebGL and the existing software 3D renderer.
import * as T from 'three';
import {createRenderer} from './software-3d.js';
import {seaLightGLSL} from './sea-light.js';

const towerX=40, far=236, near=22, floor=.055;
const clamp=x=>Math.max(0,Math.min(x,1));
function smooth(x){x=clamp(x);return x*x*(3-2*x)}
export function passagePose(progress){
 const u=smooth(progress);
 // Slow down as the tower fills the view. Stay above the open lead in the ice.
 const distance=far*Math.pow(near/far,u);
 return {x:towerX*(1-distance/far)+Math.sin(2*Math.PI*u)*2.15,
         y:5.9-3.75*Math.sin(Math.PI*u)+.92*u,z:distance};
}
function generator(seed){
 return ()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
}
function batch(){
 const pos=[],colors=[],color=new T.Color();
 function tri(a,b,d,hex){
  color.set(hex);pos.push(...a,...b,...d);
  for(let i=0;i<3;i++)colors.push(color.r,color.g,color.b);
 }
 function quad(a,b,d,e,col){tri(a,b,d,col);tri(a,d,e,col)}
 function mesh(){
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  return new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}));
 }
 return {tri,quad,mesh};
}

function floes(count){
 const b=batch(),rnd=generator(434),sides=[0x54617a,0x455068,0x333e59];
 for(let n=0;n<count;n++){
  const z=5+rnd()*242,dz=far-z;
  const lane=towerX*(dz/far)+Math.sin(2*Math.PI*Math.log(z/far)/Math.log(near/far))*2.15;
  const w=.35+2.3*rnd()**2;
  const x=lane+(rnd()>.5?1:-1)*(1.1+w+Math.pow(rnd(),1.45)*Math.min(64,11+Math.abs(dz)*.66));
  const h=.04+(.06+.095*rnd())*w,shade=rnd();
  const cap=shade<.37?0x8793ac:shade<.7?0xacb5c8:0xc0cad9;
  const points=[],slope=(rnd()-.5)*.08;
  for(let i=0;i<7;i++){
   const a=i*2*Math.PI/7,r=w*(.56+.44*rnd());
   const u=r*Math.cos(a);
   points.push([x+u,h+slope*u,z+r*Math.sin(a)*.68]);
  }
  for(let i=0;i<7;i++){
   const a=points[i],d=points[(i+1)%7],v=[a[0],0,a[2]],q=[d[0],0,d[2]];
   b.tri([x,h,z],a,d,cap);
   b.quad(a,d,q,v,sides[i%3]);
   const below=[v[0]-.14,0,v[2]+h*.81];
   b.quad(v,q,[q[0]-.14,0,q[2]+h*.81],below,0x273149);
   if(i<3)b.tri(a,d,[d[0]-.02,d[1]+.018,d[2]+.043],0xe1edfd);
  }
 }
 return b.mesh();
}

function relay(){
 const b=batch(),steel=0x243044,shadow=0x121c2d,lit=0x5e677d;
 const random=generator(1401);
 function deck(y,r,h,n=8,col=steel){
  for(let i=0;i<n;i++){
   const a=(i-.5)*Math.PI*2/n,d=(i+.5)*Math.PI*2/n;
   const A=[r*Math.cos(a),y,r*Math.sin(a)],B=[r*Math.cos(d),y,r*Math.sin(d)];
   const C=[A[0],y+h,A[2]],D=[B[0],y+h,B[2]];
   b.quad(A,B,D,C,i%3===0?lit:i%3===1?col:shadow);
   b.tri([0,y+h,0],C,D,0x9ca3b3);
  }
 }
 function rod(p,q,w,color=steel){
  let a=new T.Vector3(...p),d=new T.Vector3(...q);
  let right=d.clone().sub(a).normalize();
  const up=Math.abs(right.y)>.95?new T.Vector3(1,0,0):new T.Vector3(0,1,0);
  const axis=up.cross(right).normalize().multiplyScalar(w);
  const axis2=right.cross(axis).normalize().multiplyScalar(w);
  let u=axis;
  for(const v of [axis2,axis.clone().negate(),axis2.clone().negate(),axis]){
   b.quad(a.clone().add(u).toArray(),a.clone().add(v).toArray(),
     d.clone().add(v).toArray(),d.clone().add(u).toArray(),color);
   u=v;
  }
 }
 function truss(y,h,r,end,n){
  for(let j=0;j<n;j++){
   const ring=(i,k)=>{
    const a=Math.PI*(.5+i)/2,t=(j+k)/n,R=r+(end-r)*t;
    return [Math.cos(a)*R,y+t*h,Math.sin(a)*R];
   };
   for(let i=0;i<4;i++){
    let p=ring(i,0),q=ring(i+1,0);
    rod(p,ring(i,1),.076,i<2?shadow:steel);
    rod(p,q,.044);rod(p,ring(i+1,1),.03);rod(q,ring(i,1),.03);
   }
  }
 }
 deck(0,2.42,.43,12);deck(.42,2.08,.18);
 truss(.57,4.05,1.88,1.03,3);
 deck(.56,.43,5.3);deck(4.52,1.88,.18);
 deck(4.7,1.25,1.02);deck(5.7,1.58,.14);deck(5.84,.61,.48);
 for(let i=0;i<17;i++){
  const a=i*2*Math.PI/17,x=Math.cos(a),z=Math.sin(a);
  rod([1.32*x,5.32,1.32*z],[1.32*x,5.42,1.32*z],.061,random()<.77?0xffd39a:shadow);
  rod([1.78*x,4.7,1.78*z],[1.78*x,4.99,1.78*z],.014);
 }
 deck(4.99,1.79,.018,17);truss(5.84,4.45,.97,.31,5);deck(10.26,.76,.13);
 deck(10.39,.17,1.72);deck(12.1,.087,.82);deck(12.88,.11,.17,8,0xffdeab);
 for(let j=0;j<3;j++){
  const y=11.53-j*.49,r=.38+j*.19;
  rod([-r,y,0],[r,y,0],.034);
  for(const k of [-1,1])rod([k*r,y,0],[k*r,y+.31,0],.013);
 }
 for(let k of [-1,1]){
  rod([k*.03,11.86,.04],[k*1.61,4.61,.3],.013);
  rod([k*.27,10.2,0],[k*2.18,.45,.6],.012);
 }
 // Segmented parabolic antennas, opening towards the horizon.
 for(const [x,y,r,dir] of [[-1,8.51,.93,-1],[.92,7.28,.61,1]]){
  let dish=(i,f)=>{
   let a=i*Math.PI/7,u=r*f*Math.cos(a),v=r*f*Math.sin(a),d=r*f*f*.35;
   return [x+dir*(.71*d-.47*u-.51*v),y+.50*d+.86*u,.31+.50*d-.32*u+.79*v];
  };
  for(let i=0;i<14;i++){
   b.tri(dish(i,.54),dish(i+1,.54),dish(0,0),steel);
   b.quad(dish(i,.54),dish(i+1,.54),dish(i+1,1),dish(i,1),i%3===1?lit:steel);
   if(i%5===0)rod(dish(i,1),[x+dir*r*.81,y+r*.58,.31+r*.56],.015);
  }
  rod([0,y-.56,0],dish(0,0),.08);
 }
 const mesh=b.mesh();mesh.position.x=towerX;
 return mesh;
}

function waterSheet(time){
 const g=new T.PlaneGeometry(1500,1500);g.rotateX(-Math.PI/2);
 const m=new T.ShaderMaterial({
   uniforms:{time},transparent:true,depthWrite:false,
   vertexShader:`varying vec3 at;
   void main(){at=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`${seaLightGLSL}
    uniform float time;
    varying vec3 at;
    void main(){
      vec3 eye=normalize(cameraPosition-at);
      vec3 sun=normalize(vec3(.21,.135,-1.));
      vec3 glint=seaLight(at.xz,eye,sun,vec3(.94,.92,1.),time,.13);
      float ridge=iceCrest(at.xz*vec2(.6,4.8)+vec2(.0,time*.59));
      float contrast=1.-smoothstep(.14,1.2,fwidth(at.z));
      vec3 field=mix(vec3(.021,.032,.062),vec3(.14,.175,.235),ridge);
      float opacity=.45*contrast;
      gl_FragColor=vec4(field+glint,opacity);
      #include <colorspace_fragment>
    }`
 });
 const mesh=new T.Mesh(g,m);mesh.position.y=-floor;
 return mesh;
}

export function makePassage(quality='standard',forceCPU=false){
 const renderer=createRenderer({alpha:true,antialias:quality!=='low',powerPreference:'low-power'},forceCPU);
 const canvas=renderer.domElement,camera=new T.PerspectiveCamera(47,16/9,.09,850);
 const scene=new T.Scene(),clock={value:0};
 const limited=quality==='low'||renderer.software;
 const ice=floes(limited?280:quality==='high'?720:510);
 const tower=relay();
 scene.add(ice,tower);
 if(!renderer.software)scene.add(waterSheet(clock));
 // Allow only one frame in flight. On a busy GPU keep the last pose on screen
 // rather than accumulating obsolete draws behind the camera clock.
 const gl=renderer.software?null:renderer.getContext();
 let pending;
 const beacon=new T.Vector3();
 camera.rotation.x=-.008;
 canvas.setAttribute('aria-hidden','true');
 function resize(w){
  w=Math.max(480,Math.min(Math.floor(w),limited?864:quality==='high'?1700:1360));
  renderer.setSize(w,Math.round(w*9/16),false);
 }
 function draw(progress,t){
  if(pending){
   if(gl.clientWaitSync(pending,0,0)===gl.TIMEOUT_EXPIRED)return null;
   gl.deleteSync(pending);pending=null;
  }
  const v=passagePose(progress);
  camera.position.set(v.x,v.y,v.z);
  clock.value=t;
  renderer.render(scene,camera);
  if(gl&&canvas.isConnected)pending=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);
  beacon.set(towerX,13,0).project(camera);
  return {x:(beacon.x+1)*.5,y:(1-beacon.y)*.5};
 }
 function dispose(){
  for(const mesh of scene.children){mesh.geometry.dispose();mesh.material.dispose()}
  if(pending)gl.deleteSync(pending);
  // Avoid a blocking driver teardown at the exact instant the map takes input.
  // The canvas owns this short-lived context and is never reused.
  renderer.dispose();canvas.remove();canvas.width=canvas.height=0;
 }
 return {draw,resize,dispose,canvas,software:!!renderer.software};
}
