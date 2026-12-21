// Offline comparison only. Each process owns a disposable IndexedDB.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {resetDatabase} from '../tests/save-test-environment.mjs';
import {readSave,writeSave} from '../js/save-database.js';
import {openSimulation} from '../tactical-map/simulation-store.js';

if(!process.argv[2])throw Error('Usage: node scripts/measure-turn.mjs saved-simulation.json');
const raw=readFileSync(process.argv[2],'utf8');
const {id,turn}=JSON.parse(raw);
if(!id||turn?.phaseId!=='start')throw Error('Expected an internal simulation save at turn start');
let seed=430;
Math.random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
Date.prototype.toISOString=()=>'2026-12-21T00:00:00.000Z';
await resetDatabase();
globalThis.localStorage={getItem:()=>null,setItem(){}};
const key='junqi-simulation-v1:'+id;
await writeSave(key,raw);
const store=await openSimulation(id);
console.log('visible',store.getSceneSnapshot().instances.length);
const start=performance.now();
for(const method of ['beginMovement','resolveMovement',...Array(6).fill('settleAttackPhase'),'finishSpecialPhase','finishTurn']){
 const t=performance.now();
 await store[method](store.getSceneSnapshot().revision);
 const data=await readSave(key);
 console.log(method,Math.round(performance.now()-t),Buffer.byteLength(data));
}
console.log('total ms',Math.round(performance.now()-start));
console.log('sha256',createHash('sha256').update(await readSave(key)).digest('hex'));
if((await openSimulation(id)).getSceneSnapshot().turn.number!==turn.number+1)throw Error('Reload failed');
