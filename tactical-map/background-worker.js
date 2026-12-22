import {packWire,unpackWire} from './settlement-wire.js';
let lastRequest=null;
import {serializeBackgroundError} from './background-errors.js?v=settlement-audit-1';
import {executeBackgroundTask} from './background-tasks.js?v=visual-support-bridge-1';
self.onmessage=async event=>{
 const {id,task,payload}=event.data;
 try{
  if(!event.data.wire){self.postMessage({id,result:await executeBackgroundTask(task,payload)});return}
  const {wire,base}=event.data;
  if(base!==undefined&&lastRequest?.id!==base)throw Error('推演差分の順序が不正です。');
  const {parts,scene}=unpackWire(wire,base===undefined?[]:lastRequest.parts);
  lastRequest={id,parts};
  const {fields,...result}=await executeBackgroundTask(task,{...payload,scene},true);
  self.postMessage({id,result,wire:packWire(fields,parts).wire});
 }
 catch(error){self.postMessage({id,error:serializeBackgroundError(error)})}
};
