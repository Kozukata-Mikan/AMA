// A single, non-indexed mesh per configuration. Logical paint roles are kept
// separate from dimensions, so changing the finish never moves a hardpoint.
import * as T from 'three';
export const roles=['hull','facet','light','ink','steel','deck','glass','mark','tip','white','shadow'];
import {tones} from './study-atmosphere.js';
export const basePaint=tones[0];
export function conceptKit(){
 const positions=[],materials=[],v=new T.Vector3(),rot=new T.Quaternion();
 function tri(a,b,c,k='hull'){
  positions.push(...a,...b,...c);materials.push(k);
 }
 function quad(a,b,c,e,k){tri(a,b,c,k);tri(a,c,e,k)}
 function skin(rows,k='hull'){
  const n=rows[0].length;
  for(let j=1;j<rows.length;j++)for(let i=0;i<n;i++){
   const l=(i+1)%n;
   quad(rows[j-1][i],rows[j-1][l],rows[j][l],rows[j][i],typeof k==='function'?k(i,j):k);
  }
  for(const ring of [rows[0],rows.at(-1)])for(let i=2;i<n;i++)tri(ring[0],ring[i-1],ring[i],typeof k==='function'?k(0,0):k);
 }
 function box(x,y,z,w,h,l,k='steel',taper=1){
  skin([0,1].map(i=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[x+a*w*.5*(i?taper:1),y+i*h,z+b*l*.5*(i?taper:1)])),k);
 }
 function tube(a,b,r,k='ink',n=4){
  v.set(...b).sub(new T.Vector3(...a)).normalize();rot.setFromUnitVectors(new T.Vector3(0,1,0),v);
  skin([a,b].map(pt=>Array.from({length:n},(_,i)=>{
   const angle=(i+.5)*Math.PI*2/n;
   return new T.Vector3(Math.cos(angle)*r,0,Math.sin(angle)*r).applyQuaternion(rot).add(new T.Vector3(...pt)).toArray();
  })),k);
 }
 function spindle(x,y,z,w,h,l,k='hull'){
  skin([[-1,.065],[-.8,.68],[-.36,1],[.36,.97],[.79,.62],[1,.052]].map(([a,r])=>Array.from({length:10},(_,i)=>{
   const t=i*Math.PI/5;return [x+w*r*Math.cos(t),y+h*r*Math.sin(t),z+a*l];
  })),k);
 }
 function plane(x,y,z,s){
  box(x,y,z,.18*s,.13*s,1.4*s,'white');box(x,y+.06*s,z-.14*s,1.4*s,.055*s,.28*s,'light');
  box(x,y+.09*s,z+.55*s,.64*s,.06*s,.14*s,'mark');box(x,y+.12*s,z-.27*s,.12*s,.035*s,.27*s,'ink');
 }
 function geometry(palette=basePaint){
  const g=new T.BufferGeometry(),colors=[],c=new T.Color();
  for(const m of materials){
   const index=roles.indexOf(m);
   c.set(index<0?m:palette[index]);
   for(let i=0;i<3;i++)colors.push(c.r,c.g,c.b);
  }
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  g.userData.roles=materials;g.computeVertexNormals();g.computeBoundingBox();
  return g;
 }
 return {positions,materials,tri,quad,skin,box,tube,spindle,plane,geometry};
}
