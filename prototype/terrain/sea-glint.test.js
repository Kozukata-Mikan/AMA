import test from 'node:test';
import assert from 'node:assert/strict';
import {windLattice} from './sea-light.js';
import {seaFlecks} from './software-3d.js';

test('receiver glints preserve water coverage, unit masks, opacity and the default replay',()=>{
 const w=320,h=160,wind=windLattice();
 const depth=new Float32Array(w*h).fill(.5),mask=new Uint8Array(w*h);
 depth.fill(2,0,w*30);
 mask.fill(1,w*130);
 function frame(time,...glint){
  const bytes=new Uint8ClampedArray(w*h*4);
  seaFlecks(bytes,depth,w,h,wind,w/2,100,{r:1,g:.6,b:.4},time,null,mask,...glint);
  return bytes;
 }
 const replay=frame(.3),enabled=frame(.3,1);
 assert.deepEqual(replay,frame(.3,0));
 let brighter=0,changed=0;
 const later=frame(2.1,1),base=frame(2.1);
 for(let i=0;i<depth.length;i++){
  const k=i*4;
  if(depth[i]===2||mask[i])assert.equal(enabled[k],0);
  assert.equal(enabled[k+3],0);
  if(enabled[k]>replay[k])brighter++;
  if(enabled[k]-replay[k]!==later[k]-base[k])changed++;
 }
 assert.ok(brighter>0&&changed>0);
});
