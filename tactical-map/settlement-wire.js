// The scene has already passed through the save codec. Split at semantic
// boundaries: a changed turn or property order cannot shift the entire fleet.
// References point into the previous request or earlier rows in this packet.
// Only strings are shared; every reconstructed mutable row is independent.
function transform(scene,convert){
 const result={...scene};
 if(scene.terrain!=null)result.terrain=convert(scene.terrain);
 result.instances=scene.instances.map(convert);
 if(scene.fleetEncoding)result.fleetEncoding={...scene.fleetEncoding,table:scene.fleetEncoding.table.map(convert)};
 const phase=scene.attackBatchRuntime?.snapshot;
 if(phase)result.attackBatchRuntime={...scene.attackBatchRuntime,snapshot:{...phase,instances:phase.instances.map(convert)}};
 return result;
}
export function packWire(scene,base=[]){
 const parts=[],index=new Map(base.map((v,i)=>[v,i]));
 const wire=transform(scene,value=>{
  const text=JSON.stringify(value);
  const ref=index.get(text);
  if(ref===undefined)index.set(text,base.length+parts.length);
  parts.push(text);
  return ref??text;
 });
 return {parts,wire:{data:wire}};
}
export function unpackWire(wire,base=[]){
 const parts=[];
 const scene=transform(wire.data,v=>{
  const text=typeof v==='string'?v:Number.isSafeInteger(v)?(v<base.length?base[v]:parts[v-base.length]):null;
  if(typeof text!=='string')throw Error('推演差分を復元できません。');
  parts.push(text);
  return JSON.parse(text);
 });
 return {parts,scene};
}
