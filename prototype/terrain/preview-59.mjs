// Self-contained review build, kept separate from both release targets.
// From prototype/terrain: node preview-59.mjs /path/to/AMA-5.9.10-Preview.html
import {build} from 'esbuild';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
// Optional second argument: an exported, finished exercise. The complete
// scenario is embedded in the review file, so only use shareable fixtures.
const resultFile=process.argv[3] ? resolve(process.argv[3]) : null;
process.chdir(fileURLToPath(new URL('../../',import.meta.url)));
const str=p=>read(p,'utf8');
const result=resultFile ? str(resultFile) : null;
if(resultFile){
 const save=JSON.parse(result);
 if(save.format!=='ama-simulation-save'||!save.restorable||!save.simulation?.simulationEndRuntime?.endedAt)
   throw Error('終了済みの推演の完全セーブを指定してください。');
}
const style=p=>str(p).replace(/@import url\("(.+?)(?:\?.*?)?"\);/g,(_,file)=>style(resolve(dirname(p),file)));
const literal=v=>JSON.stringify(v).replace(/</g,'\\u003c');
const common={absWorkingDir:process.cwd(),bundle:true,minify:true,format:'esm',write:false,legalComments:'inline'};
const worker=(await build({...common,format:'iife',define:{'import.meta.url':'"about:blank"'},entryPoints:['tactical-map/background-worker.js']})).outputFiles[0].text;
const local={name:'preview-url',setup(b){
 b.onLoad({filter:/\.js$/},({path})=>{
   let code=str(path)
     .replaceAll('ama-local-saves','ama-590-trial-saves').replaceAll('ama-scene-library','ama-590-trial-library')
     .replace(/new URL\(\s*["'](.+?\.css)(?:\?.*?)?["'],\s*import.meta.url\s*\)/g,(_,file)=>'new URL('+literal('data:text/css;charset=utf-8,'+encodeURIComponent(style(resolve(dirname(path),file))))+')')
     .replace("new URL('./background-worker.js?v=460',import.meta.url),{type:'module'}","window.amaWorker")
     .replace("new URL('../data/terrain-land.b64',import.meta.url)","window.amaLand");
   // Only replace confirmations inside the async phase handlers. Other controls
   // keep their existing behaviour and a declined prompt never advances a phase.
   if(path.endsWith('/simulation-feature-ui.js')||path.endsWith('/command-deck.js'))
     code=code.replaceAll('!confirm(', '!await window.amaConfirm(');
   if(path.endsWith('/editor.js'))code=code.replace('"図鑑から追加し、座標を入力して配置してください。変更はこのブラウザー内に自動保存されます。"',
     'window.amaSession?"図鑑から追加し、座標を入力して配置してください。変更は画面を閉じるまで一時保存されます。":$&');
   if(path.endsWith('/simulation-attack-ui.js')){
     code=code.replaceAll('!window.confirm(', '!await window.amaConfirm(');
     code="import {trialShot} from '../prototype/terrain/trial-combat.js';\n"+
       code.replace('const replay = mountBattleReplay(store);','$&\n  if(window.exerciseId && window.exerciseId===window.trialId)trialShot(store,replay);');
   }
   code=code.replace(/\b(?:globalThis\.)?localStorage\b/g,'window.amaPrefs');
   if(path.endsWith('/save-database.js')){
     code=code.replace('function readSave(key) {',"$& if(window.amaSession)return window.amaSession({op:'read',key});")
       .replace('function writeSave(key,raw,{expectedRaw=null,name}={}) {',"$& if(window.amaSession){if(!(await window.amaSession({op:'write',key,raw,name,expectedRaw})))throw new SaveConflictError();return raw}")
       .replace('function listSaveMetadata(prefix) {',"$& if(window.amaSession)return window.amaSession({op:'list',key:prefix});")
       .replace('if(!listening && globalThis.window)','if(!window.amaSession && !listening && globalThis.window)');
   }
   if(path.endsWith('/scene-library.js')){
     code=code.replace('function readEntry(id) {',"$& if(window.amaSession)return window.amaSession({op:'slot',key:id});")
       .replace('function readEntries() {',"$& if(window.amaSession)return window.amaSession({op:'slots'});")
       .replace('function writeEntry(entry) {',"$& if(window.amaSession)return window.amaSession({op:'put',raw:entry});")
       .replace('function deleteEntry(id) {',"$& if(window.amaSession)return window.amaSession({op:'delete',key:id});");
   }
   if(path.endsWith('/simulation-save-ui.js'))code=code.replace('const current=el(', "if(window.amaSession)note.textContent='一時保存のみです。画面を閉じる前に完全セーブを書き出してください。';const current=el(");
   if(path.endsWith('/data-store.js')){
     const seed=Object.fromEntries(['navy','air','army'].map(k=>[k,JSON.parse(str('data/'+k+'.json'))]));
     code=code.replace('await fetch(url)','new Response(JSON.stringify(('+literal(seed)+')[branch]))');
   }
   if(path.endsWith('/command-deck.js'))code=code.replace("header.prepend(el('b','AMA','cd-brand'));", "header.prepend(Object.assign(button('AMA',()=>window.amaExit(),'cd-brand'),{title:'演習を閉じる'}));");
   if(path.endsWith('/operations-home.js')){
     code=code.slice(0,code.indexOf('// Share one editor instance'))+`
       choice(document.querySelector('[data-view="tactical-map"]'),()=>window.amaEditor(false));
       document.querySelector('[data-view="catalog"]').onclick=()=>window.amaEditor(true);
     `;
   }
   if(path.endsWith('/editor.js'))code=code.replace(/const url = new URL\("\.\/simulation.html", import.meta.url\);[^]+?location.assign\(url.href\);/,'window.amaStart(id);');
   if(path.endsWith('/simulation-main.js'))code=code.replace('new URL(location.href).searchParams.get("id")','window.trialId').replace('location.href = new URL("./index.html", import.meta.url).href;','window.amaExit();');
   if(result && path.endsWith('/simulation-main.js'))
     code=code.replace('await showCampaignIntro(', 'if(!store.getSimulationStatus().ended)await showCampaignIntro(');
   if(result && path.endsWith('/trial-59.js'))code+=`
     import {importSimulationSave} from '../../tactical-map/simulation-store.js?v=595';
     const embedded=document.getElementById('resultFixture');
     try{window.amaStart(await importSimulationSave(embedded.textContent))}
     catch(error){window.amaExit();document.getElementById('menuIssue').textContent=error.message}
     finally{embedded.remove()}
   `;
   if(path.endsWith('/simulation-save-ui.js'))code=code.replace('resume.href=simulationURL(e.id);', "resume.href='#';resume.onclick=ev=>{ev.preventDefault();if(!store?.isSaving())window.amaStart(e.id)};").replace('location.assign(simulationURL(id))','window.amaStart(id)');
   return {contents:code,loader:'js'}
 });
}};
// Only the single-file review build uses this bridge. Frames may have opaque
// origins (embedded review sandboxes), so neither top nor parent globals are
// reliable. Give each of our own srcdoc frames a private MessagePort.
function previewStorage(temporary) {
 const memory=new Map(),prefix='ama590.preview.';
 let db;
 if(!temporary)try{
   db=window.localStorage;
   db.setItem(prefix+'probe','1');db.removeItem(prefix+'probe');
 }catch{db=null}
 window.amaPrefs=db?{
   getItem:k=>db.getItem(prefix+k),
   setItem:(k,v)=>db.setItem(prefix+k,v),
   get length(){return 0}
 }:{
   getItem:k=>memory.get(k)??null,
   setItem:(k,v)=>memory.set(k,String(v)),
   get length(){return memory.size},key:i=>Array.from(memory.keys())[i]
 };
}
function previewHost(editorHTML,battle,worker,land) {
 const editor=document.getElementById('map-frame'),trial=document.getElementById('trial');
 const demo=!!document.getElementById('resultFixture');
 if(demo)trial.hidden=false;
 const rows=new Map(),slots=new Map();
 const request=async({op,key,raw,name,expectedRaw})=>{
   if(op==='read')return rows.get(key)?.raw??null;
   if(op==='write'){
     if((rows.get(key)?.raw??null)!==expectedRaw)return false;
     if(!name)try{name=JSON.parse(raw).name}catch{}
     rows.set(key,{raw,entry:{key,name:name??key,updatedAt:new Date().toISOString()}});
     return true;
   }
   if(op==='list')return [...rows.values()].map(row=>row.entry).filter(entry=>entry.key.startsWith(key));
   if(op==='slot')return slots.get(key);
   if(op==='slots')return [...slots.values()];
   if(op==='put')slots.set(raw.id,structuredClone(raw));
   if(op==='delete')slots.delete(key);
 };
 window.amaReady=(async()=>{
   // An embedded result starts a fresh private session on every page load.
   let temporary=demo;
   if(!temporary)try{
     await new Promise((ok,fail)=>{
       const probe=indexedDB.open('ama-590-preview-check');
       probe.onsuccess=()=>{probe.result.close();ok()};
       probe.onerror=probe.onblocked=()=>fail();
     });
     localStorage.setItem('ama590.preview.probe','1');localStorage.removeItem('ama590.preview.probe');
   }catch{temporary=true}
   previewStorage(temporary);
   if(temporary){
     window.amaSession=request;
     const note=document.querySelector('#previewNote');
     if(note)note.dataset.word='temporary';
   }
 })();
 const frameKeys=new Map();
 let editorPort,openCatalog=false;
 function open(frame,html){
   const key=crypto.getRandomValues(new Uint32Array(4)).join('.');
   frameKeys.set(frame,key);
   frame.srcdoc=html.replace('AMAPREVIEW_FRAME_KEY',key);
   frame.hidden=false;
 }
 window.amaEditor=showCatalog=>{
   openCatalog=showCatalog;
   document.querySelector('.ama-home').hidden=true;
   editor.hidden=false;
   if(!editor.srcdoc)open(editor,editorHTML);
   else if(showCatalog)editorPort?.postMessage({catalog:true});
 };
 window.amaStart=id=>{
   document.querySelectorAll('dialog[open]').forEach(d=>d.close());
   window.trialId=id;
   open(trial,battle);
   if(demo)trial.focus({preventScroll:true});
 };
 window.amaExit=()=>{frameKeys.delete(trial);trial.hidden=true;trial.removeAttribute('srcdoc')};
 window.addEventListener('message',async event=>{
   const frame=[editor,trial].find(f=>event.source===f.contentWindow);
   if(!frame||!event.data?.key||event.data.key!==frameKeys.get(frame)||!event.ports.length)return;
   frameKeys.delete(frame);
   await window.amaReady;
   const port=event.ports[0];
   if(frame===editor)editorPort=port;
   port.onmessage=async({data})=>{
     if(data.exit){
       if(frame===trial)window.amaExit();
       else{editor.hidden=true;document.querySelector('.ama-home').hidden=false}
     }else if(data.start)window.amaStart(data.start);
     else if(data.seq&&window.amaSession)port.postMessage({seq:data.seq,value:await request(data)});
   };
   port.postMessage({ready:true,embedded:window.parent!==window,temporary:!!window.amaSession,worker,land,
     horizon:frame===trial?window.amaHorizon:null,
     entryMotion:document.getElementById('entryMotion').value,trialId:window.trialId,exerciseId:window.exerciseId,editor:frame===editor,catalog:frame===editor&&openCatalog});
 });
}
function previewFrame(key){
 const {port1:port,port2}=new MessageChannel();
 const pending=new Map();
 let next=0;
 function openCatalog(){
   const launch=document.querySelector('.catalog-launch');
   if(launch)return launch.click();
   const watch=new MutationObserver(()=>{
     const button=document.querySelector('.catalog-launch');
     if(button){watch.disconnect();button.click()}
   });
   watch.observe(document.body,{childList:true,subtree:true});
 }
 window.amaReady=new Promise(resolve=>{
   port.onmessage=({data})=>{
     if(data.ready){
       previewStorage(data.temporary);
       if(data.temporary)window.amaSession=request=>new Promise(done=>{
         const seq=++next;pending.set(seq,done);port.postMessage({...request,seq});
       });
       window.amaHorizon=data.horizon;window.amaEntryMotion=data.entryMotion;window.trialId=data.trialId;window.exerciseId=data.exerciseId;
       window.amaConfirm=message=>{
         if(!data.embedded)return window.confirm(message);
         return new Promise(done=>{
           const box=document.createElement('dialog'),p=document.createElement('p');
           box.style.cssText='width:min(430px,87vw);height:auto;padding:24px;line-height:1.8;white-space:pre-line;color:#d5e8f5;background:#0d1a28;border:1px solid #527587';
           box.className='trial-confirm';p.textContent=message;box.append(p);
           for(const [text,value] of [['キャンセル','cancel'],['実行','ok']]){
             const button=document.createElement('button');
             button.textContent=text;button.onclick=()=>box.close(value);box.append(button);
           }
           box.onclose=()=>{box.remove();done(box.returnValue==='ok')};
           document.body.append(box);box.showModal();
         });
       };
       window.amaStart=id=>port.postMessage({start:id});
       window.amaExit=()=>port.postMessage({exit:true});
       window.amaWorker=URL.createObjectURL(new Blob([data.worker],{type:'text/javascript'}));
       window.amaLand=URL.createObjectURL(new Blob([data.land]));
       if(data.editor){
         const logo=document.querySelector('.topbar small');
         if(logo){
           const link=document.createElement('a');
           link.href='#';link.textContent='‹ '+logo.textContent+' メニュー';
           link.style.cssText='color:inherit;text-decoration:none;cursor:pointer;display:inline-block;padding:3px 0';
           link.onclick=e=>{e.preventDefault();window.amaExit()};
           logo.replaceChildren(link);
         }
       }
       resolve();
     }else if(data.seq){pending.get(data.seq)?.(data.value);pending.delete(data.seq)}
     if(data.catalog)openCatalog();
   };
   parent.postMessage({key},'*',[port2]);
 });
}
async function page(html,entry){
 const bundle=(await build({...common,entryPoints:[entry],plugins:[local]})).outputFiles[0].text;
 const bootstrap=entry.startsWith('tactical-map/')?`<script>${previewStorage};(${previewFrame})("AMAPREVIEW_FRAME_KEY")</script>`:'';
 return str(html).replace('</body>',()=>bootstrap+'</body>').replace(/<link rel="stylesheet" href="([^"?]+)(?:\?.*?)?"\s*\/?>/g,(_,file)=>'<style>'+style(resolve(dirname(html),file))+'</style>')
  .replace(/<script type="module" src=".*?"><\/script>/,()=>'<script type="module">await window.amaReady;'+bundle.replace(/<\/script/gi,'<\\/script')+'</script>');
}
const editor=await page('tactical-map/index.html','tactical-map/main.js');
const battle=await page('tactical-map/simulation.html','tactical-map/simulation-main.js');
const menu=await page('index.html','js/operations-home.js');
const sample=(await build({...common,plugins:[local],entryPoints:['prototype/terrain/trial-59.js']})).outputFiles[0].text;
const bridge=`
 <iframe id="trial" title="推演モード" hidden style="position:fixed;inset:0;width:100%;height:100%;border:0;z-index:999"></iframe>
 ${result?'<script id="resultFixture" type="application/json">'+result.replaceAll('<','\\u003c')+'</script>':''}
 <script>
 ${previewStorage}
 (${previewHost})(${literal(editor)},${literal(battle)},${literal(worker)},${literal(str('data/terrain-land.b64'))});
 </script>
 <script type="module">await window.amaReady;${sample.replace(/<\/script/gi,'<\\/script')}</script>
 <!-- ${str('THREE-LICENSE.txt')} -->
`;
write(process.argv[2]||'AMA-5.9.10-Preview.html',menu
 .replace(/<a id="newEditor".*?<\/a>/,'<button id="trialLaunch" data-word="trial" hidden>海峡演習を開始</button>')
 .replace('</footer>','</footer><small id="previewNote" data-word="preview"></small>')
 .replace('</body>',()=>bridge+'</body>'));
