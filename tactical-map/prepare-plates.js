// Called by the catalogue commit hook or once to migrate previously exported
// units. Sheet data stays separate from scenario bytes and catalog saves.
import {catalogForm} from './catalog-form.js';
import {atlas} from './model-print.js';
const tick=()=>new Promise(ok=>globalThis.requestIdleCallback?requestIdleCallback(ok,{timeout:110}):setTimeout(ok,0));
const dbName='ama-catalog-views';
async function connect(){
 if(!globalThis.indexedDB)return;
 return new Promise(done=>{
  const r=indexedDB.open(dbName,1);
  r.onupgradeneeded=()=>r.result.createObjectStore('sheets');
  r.onsuccess=()=>done(r.result);
  r.onerror=r.onblocked=()=>done();
 });
}
function stored(db,key,write){
 if(!db)return null;
 return new Promise(done=>{
  try{
   const table=db.transaction('sheets',write?'readwrite':'readonly').objectStore('sheets');
   const r=write?table.put(write,key):table.get(key);
   r.onsuccess=()=>done(r.result);
   r.onerror=()=>done();
  }catch{done()}
 });
}
function encode(width,height,pixels){
 const c=document.createElement('canvas');c.width=width;c.height=height;
 c.getContext('2d').putImageData(new ImageData(pixels,width,height),0,0);
 const data=c.toDataURL('image/png');c.width=c.height=0;return data;
}
// A single low-priority queue for catalogue edits, save migration and editor selection.
// Allow simultaneous consumers of one form to share a single rasterisation.
let worker,idleTimer,queue=Promise.resolve();
const pending=new Map();
let useWorker=typeof Worker==='function'&&typeof OffscreenCanvas==='function';
function retire(){worker?.terminate();worker=null}
function background(spec){
 if(!useWorker)return null;
 return new Promise(resolve=>{
  clearTimeout(idleTimer);
  const timer=setTimeout(failed,20000);
  function failed(){
   clearTimeout(timer);useWorker=false;retire();resolve(null);
  }
  try{
   worker??=new Worker(new URL('./plate-worker.js?v=5930r41',import.meta.url),{type:'module'});
   worker.onerror=worker.onmessageerror=failed;
   worker.onmessage=({data})=>{
    clearTimeout(timer);
    idleTimer=setTimeout(retire,8000);
    resolve(data);
   };
   worker.postMessage(spec);
  }catch{failed()}
 });
}
function bake(spec){
 if(pending.has(spec.key))return pending.get(spec.key);
 const run=queue.then(async()=>{
  if(atlas.has(spec.key))return atlas.get(spec.key);
  let views=await background(spec);
  if(!views){
   await tick();
   const raster=await import('./tactical-gl.js?v=5930r412');
   views=raster.makePlates(spec,encode);
  }
  if(views)atlas.set(spec.key,views);
  return views;
 }).finally(()=>pending.delete(spec.key));
 pending.set(spec.key,run);
 queue=run.catch(()=>{});
 return run;
}
export async function preparePlates(units,fromCatalog=false,stillCurrent=()=>true){
 const needed=new Map();
 function add(s,b=s?.branch,n=s?.sizeLevel){
  const desc=catalogForm(s,b,n);
  if(desc&&!atlas.has(desc.key))needed.set(desc.key,desc);
 }
 for(const u of units){
  if(!fromCatalog&&(u.observationLevel!=='identified'||u.projectileState))continue;
  const s=fromCatalog?u:u.snapshot;
  add(s,u.branch,u.sizeLevel);
  for(const a of s?.aircraftSnapshots??[])add(a);
 }
 if(!needed.size)return;
 const db=await connect().catch(()=>null);
 try{
  for(const [key,spec] of needed){
   if(!stillCurrent())break;
   if(atlas.has(key))continue;
   let views=await stored(db,key);
   if(!views){
    if(!stillCurrent())break;
    views=await bake(spec);
    if(views)await stored(db,key,views);
   }
   if(views)atlas.set(key,views);
  }
 }finally{db?.close()}
}
export function followCatalog(store){
 let serial=0;
 const refresh=()=>{
  const version=++serial;
  preparePlates(store.units,true,()=>version===serial).catch(e=>console.warn('图鉴剪影未更新',e));
 };
 const unsubscribe=store.subscribe(refresh);
 refresh();
 return ()=>{++serial;unsubscribe()};
}

export function getCatalogViews(base,branch,sizeLevel){
 const desc=catalogForm(base,branch,sizeLevel);
 return desc&&atlas.get(desc.key)||null;
}
