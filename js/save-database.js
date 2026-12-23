import {blocks} from './save-blocks.js';
// Durable local saves. Legacy localStorage payloads are read-only migration backups.
const DB_NAME = 'ama-local-saves';
const RECORDS = 'records';
const INDEX = 'save-index';
const SIGNAL = 'ama-local-saves:changed';
let opening = null;
let generation = 0;
const watchers = new Set();
let channel = null;
let listening = false;

export class SaveConflictError extends Error {
  constructor(){super('別の画面で保存データが更新されています。再読み込みしてから再試行してください。');this.name='SaveConflictError'}
}
function database() {
  if (opening) return opening;
  opening = new Promise((resolve,reject)=>{
    if(!globalThis.indexedDB){reject(new Error('IndexedDBを利用できません。ブラウザーの保存設定を確認してください。旧保存データは変更していません。'));return}
    const request=indexedDB.open(DB_NAME,1);
    request.onupgradeneeded=()=>{
      const db=request.result;
      if(!db.objectStoreNames.contains(RECORDS))db.createObjectStore(RECORDS,{keyPath:'key'});
      if(!db.objectStoreNames.contains(INDEX))db.createObjectStore(INDEX,{keyPath:'key'});
    };
    let blocked = false;
    request.onblocked=()=>{blocked=true;reject(new Error('保存データベースを開けません。他の古いタブを閉じて再試行してください。'))};
    request.onerror=()=>reject(request.error??new Error('保存データベースを開けません。'));
    request.onsuccess=()=>{
      const db=request.result;
      if(blocked){db.close();return}
      db.onversionchange=()=>{db.close();opening=null};
      resolve(db);
    };
  }).catch(error=>{opening=null;throw error});
  return opening;
}
async function transaction(mode,run) {
  const db=await database();
  return new Promise((resolve,reject)=>{
    let tx;
    try{tx=db.transaction([RECORDS,INDEX],mode,mode==='readwrite'?{durability:'strict'}:undefined)}catch(error){reject(error);return}
    let result,error;
    tx.oncomplete=()=>resolve(result);
    tx.onabort=()=>reject(error??tx.error??new Error('保存を完了できませんでした。変更は確定していません。'));
    tx.onerror=()=>{};
    const abort=reason=>{error=reason;try{tx.abort()}catch{reject(reason)}};
    try{run(tx.objectStore(RECORDS),tx.objectStore(INDEX),value=>{result=value},abort)}catch(reason){abort(reason)}
  });
}
function metadata(key,raw,name) {
  let updatedAt=new Date().toISOString();
  if(name===undefined){
    try{
      const data=JSON.parse(raw);
      name=data.name;
      // Lazy migration should not promote an old backup over a newer operation.
      if(data.mode==='simulation' && typeof data.updatedAt==='string' && Number.isFinite(Date.parse(data.updatedAt))){
        updatedAt=new Date(data.updatedAt).toISOString();
      }
    }catch{name=key}
  }
  return {key,name:typeof name==='string'?name:key,updatedAt};
}
function notifyRemote(key) {
  const signal={key,generation:++generation,time:Date.now()};
  try{channel?.postMessage(signal)}catch{}
  // Only tiny notification metadata goes to localStorage; never a full save.
  try{globalThis.localStorage?.setItem(SIGNAL,JSON.stringify(signal))}catch{}
}
function receive(signal) {
  if(typeof signal?.key!=='string')return;
  for(const listener of watchers)Promise.resolve().then(()=>listener(signal.key)).catch(console.error);
}
export function subscribeSaveChanges(listener) {
  watchers.add(listener);
  if(!listening && globalThis.window){
    listening=true;
    if(globalThis.BroadcastChannel){channel=new BroadcastChannel(SIGNAL);channel.onmessage=event=>receive(event.data);channel.unref?.()}
    window.addEventListener('storage',event=>{if(event.key===SIGNAL){try{receive(JSON.parse(event.newValue))}catch{}}});
  }
  return ()=>watchers.delete(listener);
}

// Store large campaigns as an atomic manifest and immutable blocks in the
// same transaction. Array keys cannot collide with legacy string keys.
let recent=null;
function loadRecord(records,row,done,abort){
 if(!row?.blockVersion){done(row?.raw??null);return}
 if(row.blockVersion!==1||!Array.isArray(row.ids)||!row.ids.length){
  abort(Error('保存ブロックの形式が不正です。'));return;
 }
 if(recent?.token===row.token&&recent.key===row.key){done(recent.raw);return}
 const parts=new Array(row.ids.length);
 let remaining=parts.length;
 row.ids.forEach((id,i)=>{
  const r=records.get([row.key,id]);
  r.onsuccess=()=>{
   if(typeof r.result?.text!=='string'){abort(Error('保存ブロックがありません。'));return}
   parts[i]=r.result.text;
   if(!--remaining){
    const raw=parts.join('');
    if(raw.length!==row.length){abort(Error('保存ブロックの長さが不正です。'));return}
    recent={key:row.key,token:row.token,raw,parts};
    done(raw);
   }
  };
 });
}
function putRecord(records,key,raw,previous,parts){
 // The readwrite transaction serializes writers. Never consume the
 // simulation random stream for storage IDs, including during replays.
 const serial=(previous?.serial??0)+1;
 if(!Number.isSafeInteger(serial))throw Error('保存番号が不正です。');
 const old=previous?.ids??[];
 if(!parts){
  for(const id of old)records.delete([key,id]);
  records.put({key,raw,serial});return null;
 }
 const token=serial;
 const reuse=new Map();
 if(previous?.blockVersion&&recent?.token===previous.token)
  recent.parts.forEach((part,i)=>reuse.set(part,old[i]));
 const ids=parts.map((text,i)=>{
  if(reuse.has(text))return reuse.get(text);
  const id=token+'-'+i;
  records.put({key:[key,id],text});reuse.set(text,id);return id;
 });
 const keep=new Set(ids);
 for(const id of new Set(old))if(!keep.has(id))records.delete([key,id]);
 records.put({key,blockVersion:1,serial,token,ids,length:raw.length,raw:{blockVersion:1}});
 return {key,token,parts,raw};
}

export async function readSave(key) {
  const existing=await transaction('readonly',(records,index,done,abort)=>{const r=records.get(key);r.onsuccess=()=>loadRecord(records,r.result,done,abort)});
  if(existing!==null)return existing;
  // Legacy values are never removed or rewritten, even after a successful import.
  const legacy=globalThis.localStorage?.getItem(key)??null;
  if(legacy===null)return null;
  return transaction('readwrite',(records,index,done,abort)=>{
    const request=records.get(key);
    request.onsuccess=()=>{
      try {
        if(request.result){loadRecord(records,request.result,done,abort);return}
        records.put({key,raw:legacy});index.put(metadata(key,legacy));done(legacy);
      } catch(error) { abort(error); }
    };
  });
}

export async function writeSave(key,raw,{expectedRaw=null,name}={}) {
  if(typeof raw!=='string')throw new TypeError('保存データは文字列で指定してください。');
  const parts=key.startsWith('junqi-simulation-v1:')&&raw.length>=262144?blocks(raw):null;
  const saved=await transaction('readwrite',(records,index,done,abort)=>{
    const request=records.get(key);
    request.onsuccess=()=>loadRecord(records,request.result,current=>{
      try {
        if(current!==expectedRaw){abort(new SaveConflictError());return}
        done(putRecord(records,key,raw,request.result,parts));
        index.put(metadata(key,raw,name));
      } catch(error) { abort(error); }
    },abort);
  });
  if(saved||recent?.key===key)recent=saved;
  notifyRemote(key);
  return raw;
}

export async function listSaveMetadata(prefix) {
  // Import legacy keys lazily, without overwriting an existing IndexedDB record.
  const legacyKeys=[];
  for(let i=0;i<(globalThis.localStorage?.length??0);i++){
    const key=localStorage.key(i);if(key?.startsWith(prefix))legacyKeys.push(key);
  }
  for(const key of legacyKeys)await readSave(key);
  const entries=await transaction('readonly',(records,index,done)=>{const r=index.getAll();r.onsuccess=()=>done(r.result)});
  return entries.filter(entry=>entry.key.startsWith(prefix));
}

// Close connections cleanly for maintenance/version upgrades (also used by tests).
export async function closeSaveDatabase() {
  const current=opening; opening=null;recent=null;
  if(current){try{(await current).close()}catch{}}
}
