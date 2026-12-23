// Scenic fixture for the standalone coastal lighting comparison only.
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
export function harbor(parent){
const scene=new T.Group();parent.add(scene);
const V=(...a)=>new T.Vector3(...a),C=c=>new T.Color(c);
let seed=935;const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296),rr=(a,b)=>a+(b-a)*rand(),pi=Math.PI;
const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,flatShading:true}),plain=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});
let parts=[],lit=[];
function add(g,x,y,z,c,rx=0,ry=0,rz=0,gl=false){
 if(g.index)g=g.toNonIndexed();if(!Number.isFinite(x+y+z+g.attributes.position.array[0]))throw Error("bad "+[x,y,z,g.attributes.position.array[0]]);g.deleteAttribute('uv');g.rotateX(rx);g.rotateZ(rz);g.rotateY(ry);g.translate(x,y,z);g.computeVertexNormals();
 const col=C(c),arr=new Float32Array(g.attributes.position.count*3);for(let i=0;i<arr.length;i+=3)col.toArray(arr,i);g.setAttribute('color',new T.BufferAttribute(arr,3));(gl?lit:parts).push(g);
}
function box(x,y,z,w,h,d,c,...r){add(new T.BoxGeometry(w,h,d),x,y,z,c,...r)}
function cyl(x,y,z,top,bot,h,c,k=10){add(new T.CylinderGeometry(top,bot,h,k),x,y,z,c)}
function rod(a,b,r,c,gl=false){let q=V(...a),v=V(...b).sub(q),m=q.addScaledVector(v,.5);add(new T.CylinderGeometry(r,r,v.length(),r>.08?8:4).applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),v.normalize())),...m.toArray(),c,0,0,0,gl)}
function bake(){
 const g=new T.Group();if(parts.length)g.add(new T.Mesh(mergeGeometries(parts),mat));if(lit.length)g.add(new T.Mesh(mergeGeometries(lit),plain));parts=[];lit=[];scene.add(g);return g;
}
function tris(arr,c){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(arr,3));add(g,0,0,0,c)}
const dark=0x202337,steel=0x464957,black=0x161927;
for(let l=0;l<3;l++){
 let pts=[];
 for(let i=-60;i<=60;i++){
 let x=i*5,z=-230+l*58+rr(-4,4),h=(4+Math.abs(Math.sin(x*.032+l*4))*12+rr(-2,3)+6*Math.sin(x*.072+l))*[1.6,1,.61][l];
 h*=.33+.75*Math.min(1,Math.abs(x-17)/83);pts.push([x,h,z]);
 }
 for(let j=1;j<pts.length;j++){
 const a=pts[j-1],b=pts[j],d=[a[0],-2,a[2]+13],e=[b[0],-2,b[2]+13];
 tris([...a,...b,...d,...b,...d,...e],l===2?0x40394e:0x483953)
 }}
for(let side of [-1,1]){
 const z=side===1?-61:-82;
 box(side*73,-.4,z,107,2.7,19,0x383041);
 for(let i=0;i<124;i++){
 const x=side*rr(20,89),d=z+rr(-7,7),h=rr(1.3,6)*Math.min(1,(Math.abs(x)-15)*.09);
 box(x,h*.5+.8,d,rr(1,3.5),h,3,rand()<.6?0x494252:0x776373);
 if(i%7===0)cyl(x,h+2,d,.21,.33,h+4,0x393140);
 if(i%4===0)cyl(x,2,d,.9,.9,3,0x81757a);
 for(let j=0;j<4;j++)if(rand()<.56)box(x+j*.45-.9,1+h*.6,d+1.51,.25,.29,.07,0xffbc66,0,0,0,true)
 }
 for(let i=0;i<70;i++)box(side*(20+i*.84),1.11,z+9.6,.2,.13,.13,0xffbc66,0,0,0,true);
 for(const x of [24,39,53,62]){
 const a=x*side,b=z+8,h=rr(6.5,10);
 for(let k of [-1,1]){
 rod([a+k*1.78,1,b],[a,h-1,b],.2,dark);rod([a,h+2.5,b],[a+k*6,h-1,b],.07,black)
 }
 rod([a,h+2.7,b],[a,h-2,b],.13,dark);box(a,h-1,b,14,.38,.5,dark);box(a+side*4,h-.59,b,2,1.1,1.3,steel);rod([a-side*5,h-1,b],[a-side*5,h-4,b],.045,dark)
 }
}
bake();
const tex=document.createElement('canvas');tex.width=tex.height=128;
const cx=tex.getContext('2d'),grad=cx.createRadialGradient(64,64,0,64,64,64);
for(const [r,v] of [[0,1],[.06,.98],[.17,.56],[.4,.19],[.7,.06],[1,0]])grad.addColorStop(r,'rgba(255,255,255,'+v+')');
cx.fillStyle=grad;cx.fillRect(0,0,128,128);
const glowTex=new T.CanvasTexture(tex);
function glow(x,y,z,r,c){
 const m=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:c,transparent:true,blending:T.AdditiveBlending,depthWrite:false,fog:false}));
 m.position.set(x,y,z);m.scale.setScalar(r);scene.add(m);return m
}
const fx=[],dummy=new T.Object3D();
const smoke=new T.InstancedMesh(new T.DodecahedronGeometry(1,0),new T.MeshLambertMaterial({flatShading:true}),600);
smoke.frustumCulled=false;scene.add(smoke);
const pts=new T.BufferGeometry(),spark=new Float32Array(540*3);pts.setAttribute('position',new T.BufferAttribute(spark,3));const sparks=new T.Points(pts,new T.PointsMaterial({color:0xffac4d,size:.13,transparent:true,depthWrite:false}));sparks.frustumCulled=false;scene.add(sparks);
let idx=0;
function puff(x,y,z,r,color,ys=1){
 dummy.position.set(x,y,z);dummy.scale.set(r,ys*r,r);dummy.rotation.set(idx,idx*.84,idx*.21);dummy.updateMatrix();smoke.setMatrixAt(idx,dummy.matrix);smoke.setColorAt(idx++,color)
}
for(const [j,[x,y,z,k]] of [[31,2.2,-51,1.1],[49,3,-55,.67],[-31,2,-72,1.38],[-49,2.5,-72,.63],[23,1.6,-51,.41],[62,2,-53,1.38]].entries()){
 const halo=glow(x,y+1,z+1.2,16*k,0xff4e09),core=glow(x,y+.75,z+1.4,7*k,0xffc333);
 const bits=Array.from({length:66},()=>[rr(-1,1),rr(-1,1),rand(),rand()]);
 fx.push(t=>{
 let f=1+.13*Math.sin(t*8+x)+.1*Math.sin(t*19-z);halo.scale.setScalar(19*k*f);core.scale.setScalar(9*k*f);
 bits.forEach(([u,v,a,b],i)=>{
 const p=(a+t*.058)%1,r=k*(.51+Math.sqrt(p)*2.17)*(.5+.61*b)*(1-Math.pow(p,4));
 const dx=16*p*p+u*(1+p*4.5)+.84*Math.sin(p*9+x);
 puff(x+k*dx,y+k*(.36+p*19),z+k*v*2,r,C(0x342936).lerp(C(0x985754),p*.55+b*.24).lerp(C(0xec4413),Math.max(0,1-p*7)),1.14);
 if(i<16){const q=(a+t*.82)%1;puff(x+u*k*1.48,y+q*3.5*k,z+1+v*k,k*(1-q)*.57,C(0xffad19).lerp(C(0xf43a05),q),2)}
 });
 for(let i=0;i<90;i++){
 const a=bits[i%66],p=(i/90+t*(.22+.1*a[3]))%1;
 spark.set([x+k*(a[0]*1.9+p*p*3+.3*Math.sin(p*11+i)),y+p*k*8,z+2.4+a[1]*k],(j*90+i)*3)
 }
 })
}

return (show,t)=>{scene.visible=show;if(!show)return;
 idx=0;for(const fn of fx)fn(t);smoke.count=idx;smoke.instanceMatrix.needsUpdate=true;smoke.instanceColor.needsUpdate=true;pts.attributes.position.needsUpdate=true;
}
}
