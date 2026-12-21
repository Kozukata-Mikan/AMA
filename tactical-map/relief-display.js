// Display-only state. No terrain, scene, save, LOS or combat modules depend on it.
export const VERTICAL_EXAGGERATIONS=Object.freeze([1,2,3,5,10,20]);
let verticalExaggeration=1;
export function getVerticalExaggeration(){return verticalExaggeration}
export function setVerticalExaggeration(value){
 const factor=Number(value);if(!VERTICAL_EXAGGERATIONS.includes(factor))throw new Error('表示倍率は1・2・3・5・10・20倍から選択してください。');
 verticalExaggeration=factor;return factor;
}
export function projectDisplayPoint(x,y,height=0){
 if(camera){
  const {c,s,k,down,up}=camera;
  return {x:500+k*(c*x-s*y),y:340+k*((s*x+c*y)*down-height*verticalExaggeration*up)};
 }
 return {x:500+(x-y)*.95,y:340+(x+y)*.43-height*.75*verticalExaggeration}}
export function unprojectDisplayPoint(point,height=0){return groundDelta(point.x-500,point.y-340+height*verticalExaggeration*(camera?camera.k*camera.up:.75))}

// Map and WebGL share the same orthographic basis, including pointer inversion.
let camera=null;
export function tacticalCamera(){return camera}
export function setTacticalCamera(yaw,pitch){
 if(yaw==null){camera=null;return}
 pitch=Math.min(89,Math.max(10,pitch));
 const a=yaw*Math.PI/180,b=pitch*Math.PI/180;
 camera={yaw,pitch,c:Math.cos(a),s:Math.sin(a),down:Math.sin(b),up:Math.cos(b),k:Math.SQRT2*.95};
}
export function groundDelta(x,y){
 if(!camera)return {x:(y/.43+x/.95)/2,y:(y/.43-x/.95)/2};
 const {s,c,down,k}=camera;
 return {x:(c*x+s*y/down)/k,y:(c*y/down-s*x)/k};
}
