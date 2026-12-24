// A completed block is immutable. Cache only the compressed payload and the
// exact references it came from. Undo, replacement and imports invalidate it.
import {encodeSpecialHistory,decodeSpecialHistory} from './special-history-codec.js';
import {isImmutableSpecialRecord} from './special-history-snapshot.js';
import {freezeSnapshot} from './read-only-snapshot.js?v=5919';

const blockSize = 8;
const limit = 256 * 1024 * 1024;
const cache = new WeakMap();
const invalid = () => { throw Error('ラウンド履歴の保存形式が不正です。'); };

function base64(bytes) {
  let s = '';
  for (let i=0;i<bytes.length;i+=8192) s += String.fromCharCode(...bytes.subarray(i,i+8192));
  return btoa(s);
}
async function compress(batch) {
  const text = JSON.stringify(encodeSpecialHistory({specialRuntime:{records:batch.records},
    observedRoundReports:batch.reports}));
  const blob = new Blob([text]);
  const stream = blob.stream().pipeThrough(new CompressionStream('gzip'));
  return {bytes:blob.size, data:base64(new Uint8Array(await new Response(stream).arrayBuffer()))};
}

async function expand(block, remaining, previous) {
  if (!Number.isSafeInteger(block?.bytes) || block.bytes < 1 || block.bytes > remaining ||
      typeof block.data !== 'string') invalid();
  // atob reports malformed save data as a DOMException. Keep that local to
  // this slot so resume can still distinguish real IndexedDB failures.
  let bytes;
  try {
    bytes = Uint8Array.from(atob(block.data),c=>c.charCodeAt(0));
  } catch (error) {
    if (error.name === 'InvalidCharacterError') invalid();
    throw error;
  }
  const reader = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip')).getReader();
  const output = new Uint8Array(block.bytes);
  let pos = 0;
  for (;;) {
    const {done,value} = await reader.read();
    if (done) break;
    if (pos + value.length > output.length) {
      await reader.cancel();
      invalid();
    }
    output.set(value,pos);
    pos += value.length;
  }
  if (pos !== output.length) invalid();
  const decoded = decodeSpecialHistory(JSON.parse(new TextDecoder().decode(output)),previous);
  const records = decoded?.specialRuntime?.records, reports = decoded?.observedRoundReports;
  if (!Array.isArray(records) || records.length !== blockSize ||
      !Array.isArray(reports) || reports.length > blockSize) invalid();
  return {records,reports};
}

export async function archiveRounds(scene) {
  if (Object.hasOwn(scene,'roundArchive')) invalid();
  const records = scene.specialRuntime?.records;
  if (!Array.isArray(records) || records.length < blockSize || !Array.isArray(scene.instances) || scene.instances.length < 128 ||
      typeof CompressionStream !== 'function' || typeof DecompressionStream !== 'function') return scene;
  const reports = scene.observedRoundReports ?? [];
  const blocks = [];
  let offset = 0, bytes = 0;
  for (; offset+blockSize<=records.length; offset+=blockSize) {
    const batch = {records:records.slice(offset,offset+blockSize),reports:reports.slice(offset,offset+blockSize)};
    const key = batch.records[0];
    const hit = cache.get(key);
    let payload;
    if (hit && hit.reports.length === batch.reports.length &&
        batch.records.every((v,i)=>v===hit.records[i]) && batch.reports.every((v,i)=>v===hit.reports[i])) {
      payload = hit.payload;
    } else {
      payload = await compress(batch);
      if (batch.records.every(isImmutableSpecialRecord) && batch.reports.every(Object.isFrozen))
        cache.set(key,{...batch,payload});
    }
    bytes += payload.bytes;
    if (bytes > limit) return scene;
    blocks.push(payload);
  }
  const result = {...scene,roundArchive:{version:1,blocks},
    specialRuntime:{...scene.specialRuntime,records:records.slice(offset)}};
  if (scene.observedRoundReports) result.observedRoundReports = reports.slice(offset);
  return result;
}

export async function restoreRounds(scene) {
  if (!Object.hasOwn(scene,'roundArchive')) return scene;
  const archive = scene.roundArchive;
  if (archive?.version !== 1 || !Array.isArray(archive.blocks) || !archive.blocks.length ||
      !Array.isArray(scene.specialRuntime?.records)) invalid();
  const records = [], reports = [];
  let remaining = limit;
  for (const block of archive.blocks) {
    const batch = await expand(block,remaining,records.at(-1));
    remaining -= block.bytes;
    records.push(...batch.records);
    reports.push(...batch.reports);
  }
  const result = {...scene,specialRuntime:{...scene.specialRuntime,records:records.concat(scene.specialRuntime.records)}};
  delete result.roundArchive;
  if (reports.length || scene.observedRoundReports) {
    if (!Array.isArray(scene.observedRoundReports)) invalid();
    result.observedRoundReports = reports.concat(scene.observedRoundReports).map(freezeSnapshot);
  }
  return result;
}
