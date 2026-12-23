// View-local coordinates. No writes to the command map projection or its camera.
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
export function receiverCamera(center,zoom,terrain){
 const initial={x:center.x,y:center.y,yaw:45,pitch:29,zoom};
 const camera={...initial};
 function basis(pitch=camera.pitch){
  const a=camera.yaw*Math.PI/180,b=pitch*Math.PI/180;
  return {c:Math.cos(a),s:Math.sin(a),down:Math.sin(b),up:Math.cos(b),k:Math.SQRT2*.95};
 }
 function ground(x,y,height=0,axes=basis()){
  const {k,c,s,up,down}=axes;
  const h=x/(k*camera.zoom),v=(y/(k*camera.zoom)+up*height)/down;
  return {x:camera.x+c*h+s*v,y:camera.y+c*v-s*h};
 }
 function translate(dx,dy){
  camera.x=clamp(camera.x+dx,-terrain.width/2,terrain.width/2);
  camera.y=clamp(camera.y+dy,-terrain.height/2,terrain.height/2);
 }
 function pan(x,y){
  const p=ground(-x,-y);translate(p.x-camera.x,p.y-camera.y);
 }
 function orbit(dx,dy){
  camera.yaw=(camera.yaw+dx*.32%360+360)%360;
  camera.pitch=clamp(camera.pitch-dy*.29,9,87);
 }
 function magnify(x,y,ratio){
  const a=ground(x,y);
  camera.zoom=clamp(camera.zoom*ratio,Math.min(.045,zoom*.26),Math.max(128,zoom));
  const b=ground(x,y);
  translate(a.x-b.x,a.y-b.y);
 }
 return {camera,basis,ground,pan,orbit,magnify,reset(){Object.assign(camera,initial)}};
}

// Fit disclosed points only. Screen-space stems from the tactical chart and
// unobserved units must never influence the framing of a full-map entry.
export function frameReceiver(items,width,height,terrain,vertical){
 const max=Math.max(terrain.width,terrain.height);
 const flatScale=width/max;
 if(!items.length)return receiverCamera({x:0,y:0},flatScale*1.16,terrain);
 const test=receiverCamera({x:0,y:0},1,terrain),axes=test.basis();
 const {s,c,k,down,up}=axes;
 let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity;
 for(const u of items){
  const x=k*(c*u.x-s*u.y),y=k*((s*u.x+c*u.y)*down-vertical*u.z*up);
  left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);
 }
 const zoom=Math.max(.0001,Math.min(width*.76/Math.max(1,right-left),
  height*.67/Math.max(1,bottom-top),flatScale*1.68,height*3/max));
 const focus=test.ground((left+right)/2,(top+bottom)/2-height*.052/zoom);
 return receiverCamera(focus,zoom,terrain);
}
