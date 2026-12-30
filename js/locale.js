// Interface language is independent of save data, rules identifiers and player text.
import editor from './l10n-editor.js';
import simulation from './l10n-sim.js?v=5930r49';
import core from './l10n-core.js';
import battle from './l10n-battle.js';
import units from './l10n-units.js';
import book from './l10n-book.js';
import extra from './l10n-extra.js';

const valid = value => ['en','zh','ja'].includes(value);
const han = /[\u3040-\u30ff\u3400-\u9fff]/;
function initialLanguage(){
  if (typeof window==='undefined') return 'ja';
  try {
    const query=new URLSearchParams(location.search).get('lang');
    if(valid(query))return query;
    if(valid(window.amaLanguage))return window.amaLanguage;
    if(parent!==window){
      const host=parent.document.getElementById('language')?.value;
      if(valid(host))return host;
    }
  } catch { /* An isolated preview receives its language over its message port. */ }
  try {
    const fromMenu=sessionStorage.getItem('ama.operation.language');
    if(valid(fromMenu))return fromMenu;
  } catch { /* Session storage can be disabled. */ }
  try { return localStorage.getItem('ama.menu.language')||'ja' } catch {return 'ja'}
}
export let locale='ja';
const fixed=new Map(), leading=new Map(), variable=[], cache=new Map();
function indexLanguage(){
  cache.clear(); fixed.clear(); leading.clear(); variable.length=0;
  if(locale==='ja')return;
  const patterns=new Map();
  for(const data of [units,battle,core,simulation,editor,book,extra]){
    for(const row of data){
      const key=row[0].trim();
      let target=row[locale==='en'?2:1]?.trim();
      // A padded fragment in an inline report can share its core word with
      // a heading. Keep the surrounding separator out of the standalone label.
      if(key!==row[0]&&!key.startsWith('・'))target=target?.replace(/^· */,'');
      if(!key||!target)continue;
      if(!key.includes('{}'))fixed.set(key,target);
      else if(key.split('{}').length===target.split('{}').length)patterns.set(key,target);
    }
  }
  // Only consider the relevant literal prefix/anchor. Never build a regex
  // from a player's query, identifiers or text in a save.
  for(const [key,target] of patterns){
    const parts=key.split('{}');
    const anchor=parts.reduce((a,b)=>a.length>b.length?a:b,'');
    if(!han.test(key)||key==='{}を{}')continue;
    const part=parts[0];
    if(part&&!leading.has(part[0]))leading.set(part[0],[]);
    (part?leading.get(part[0]):variable).push({parts,anchor,target,weight:parts.join('').length});
  }
  for(const group of [...leading.values(),variable])group.sort((a,b)=>b.weight-a.weight);
}
function format(value,rows,depth){
  if(!rows)return;
  for(const {parts,anchor,target} of rows){
    if(!value.startsWith(parts[0])||!value.endsWith(parts.at(-1))||!value.includes(anchor))continue;
    let offset=parts[0].length,matched=true;
    const args=[];
    for(let n=1;n<parts.length;n++){
      const next=parts[n];
      const end=n===parts.length-1?value.length-next.length:next?value.indexOf(next,offset):offset;
      if(end<offset){matched=false;break}
      args.push(value.slice(offset,end));
      offset=end+next.length;
    }
    if(matched){
      // Counters require numbers. An aircraft type ending in 機 is a name,
      // not a quantity of aircraft, e.g. 航空機 · テスト用航空機.
      if(/^(機|件|分|マス|倍|組|管)$/.test(parts.at(-1).trim()) &&
         !/[0-9０-９]$/.test(args.at(-1).trim()))continue;
      if(parts.length===2&&parts[0]==='次序'&&!/^\d+$/.test(args[0]))continue;
      // A short label with a numerical suffix, such as "Order 5", must
      // not consume a complete following instruction or adjacent controls.
      if(parts.length===2&&parts[1]===''&&parts[0].length<=3&&/[。？、！]/.test(args[0]))continue;
      let n=0;
      return target.replace(/\{\}/g,()=>translate(args[n++],depth+1));
    }
  }
}

function translate(value,depth){
  if(!han.test(value)||depth>6)return value;
  const body=value.trim();
  if(!body)return value;
  if(body!==value)return value.replace(body,()=>translate(body,depth));
  const hit=fixed.get(body);
  if(hit)return hit;
  if(body.endsWith('›'))return translate(body.slice(0,-1),depth+1)+'›';
  // Split reports by row first. A prefix on the last row must not capture
  // an entire multi-line report as a single template argument.
  if(body.includes('\n'))return body.split('\n').map(v=>translate(v,depth+1)).join('\n');
  const sentences=body.split(/(?<=[。！？])/u);
  if(sentences.length>1&&!sentences.some(part=>part.length===0))
    return sentences.map(v=>translate(v,depth+1)).join(locale==='en'?' ':'');
  const filled=format(body,leading.get(body[0]),depth)??format(body,variable,depth);
  if(filled!==undefined)return filled;
  // Separators used by status bars, log entries and concatenated labels.
  const fields=body.split(/(\s+[·/|／→—–]\s+|[：丨｜／、↗›▸▾▼▶◆★☆×▲■]|[　]+|(?<=。)|(?<=！)|(?<=？)|[「」【】（）()])/u);
  if(fields.length>1){
    const labels=fields.map((v,i)=>i%2?v:translate(v,depth+1));
    if(locale==='en'&&labels.some((v,i)=>v!==fields[i])){
      for(let i=1;i<labels.length;i+=2){
        if(labels[i]==='、')labels[i]=', ';
        if(labels[i]==='：')labels[i]=': ';
      }
    }
    return labels.join('');
  }
  if(body.includes('・')){
    const terms=body.split('・');
    const labels=terms.map(v=>translate(v,depth+1));
    if(labels.some((v,i)=>v!==terms[i]))return labels.join(locale==='en'?' · ':'·');
  }
  const pieces=body.split(/(\s+|[0-9]+(?:[.,:][0-9]+)*|[+%％°#①-⑳…])/u);
  if(pieces.length>1)return pieces.map(v=>han.test(v)?translate(v,depth+1):v).join('');
  return body;
}
export function t(value){
  if(locale==='ja'||typeof value!=='string'||!han.test(value))return value;
  const known=cache.get(value);
  if(known!==undefined)return known;
  const result=translate(value,0);
  if(cache.size>4096)cache.clear();
  if(value.length<=512)cache.set(value,result);
  return result;
}
export function setLanguage(next){
  next=valid(next)?next:'ja';
  if(locale===next)return;
  locale=next;
  indexLanguage();
  if(typeof document!=='undefined'&&document.documentElement){
    document.documentElement.lang=locale==='zh'?'zh-CN':locale;
    document.dispatchEvent?.(new Event('ama-language'));
  }
}
setLanguage(initialLanguage());
