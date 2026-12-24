// Self-contained review build, kept separate from both release targets.
// From prototype/terrain: node preview-59.mjs /path/to/AMA-5.9.30-Preview.html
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
// Optional art picker stays out of both release builds and ordinary reviews.
const compareHorizons=!!result && process.argv.includes('--horizons');
const style=p=>str(p)
 .replace(/url\("\.\/([a-z]+\.woff)(?:\?v=\d+)?"\)/g,(_,file)=> 'url("data:font/woff;base64,'+read(resolve(dirname(p),file)).toString('base64')+'")')
 .replace(/@import url\("(.+?)(?:\?.*?)?"\);/g,(_,file)=>style(resolve(dirname(p),file)));
const literal=v=>JSON.stringify(v).replace(/</g,'\\u003c');
const common={absWorkingDir:process.cwd(),bundle:true,minify:true,format:'esm',write:false,legalComments:'inline'};
const worker=(await build({...common,format:'iife',define:{'import.meta.url':'"about:blank"'},entryPoints:['tactical-map/background-worker.js']})).outputFiles[0].text;
const orbitWorker=(await build({...common,format:'iife',entryPoints:['tactical-map/orbit-worker.js']})).outputFiles[0].text;
// Only the standalone reviewer opens directly into an existing command.
// The sample prepares the deck via actual in-game actions. It never fires weapons.
function reviewCommands(key,view,project,updateView,selectUnit,unitCards){
 const command=key==='air'?'aviation':key;
 const control=[...document.querySelectorAll('.cd-rail button')].find(b=>b.dataset.command===command);
 if(!control)return;
 const center=key==='units'?project(-15,23):project(0,15);
 view.scale=key==='attack'?(innerWidth>1050?3.85:3.1):key==='units'?1.87:2.8;
 view.x=(key==='attack' && innerWidth>=980?610:500)-center.x*view.scale;
 view.y=325-center.y*view.scale;
 updateView();
 control.click();
 if(key==='units'&&innerWidth>=1160){
  selectUnit('汐風');
  unitCards.show('汐風');
 }
 if(key!=='attack')return;
 const target=document.querySelector('select[data-formation-target]');
 if(!target)return;
 for(let parent=target.parentNode;parent;parent=parent.parentNode)if(parent.tagName==='DETAILS')parent.open=true;
 if([...target.options].some(o=>o.value==='夕鶴'))target.value='夕鶴';
 target.dispatchEvent(new Event('change',{bubbles:true}));
 document.querySelector('aside.tool-sidebar').scrollTop=0;
 if(innerWidth<980)document.querySelector('.cd-close')?.click();
}
const local={name:'preview-url',setup(b){
 b.onLoad({filter:/\.js$/},({path})=>{
   let code=str(path)
     .replaceAll('ama-local-saves','ama-590-trial-saves').replaceAll('ama-scene-library','ama-590-trial-library')
     .replace(/new URL\(\s*["'](.+?\.css)(?:\?.*?)?["'],\s*import.meta.url\s*\)/g,(_,file)=>'new URL('+literal('data:text/css;charset=utf-8,'+encodeURIComponent(style(resolve(dirname(path),file))))+')')
     .replace("new URL('./orbit-worker.js?v=5920',import.meta.url),{type:'module'}","window.amaOrbitWorker")
     .replace("new URL('./background-worker.js?v=5920',import.meta.url),{type:'module'}","window.amaWorker")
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
       code.replace('const replay = mountBattleReplay(store);','$&\n  if(!window.amaReviewPane && window.exerciseId && window.exerciseId===window.trialId)trialShot(store,replay);');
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
   if(path.endsWith('/data-store.js')){
     const seed=Object.fromEntries(['navy','air','army'].map(k=>[k,JSON.parse(str('data/'+k+'.json'))]));
     code=code.replace('await fetch(url)','new Response(JSON.stringify(('+literal(seed)+')[branch]))');
   }
   if(path.endsWith('/command-deck.js'))code=code.replace("header.prepend(el('b','AMA','cd-brand'));", "header.prepend(Object.assign(button('AMA',()=>window.amaExit(),'cd-brand'),{title:'演習を閉じる'}));");
   if(path.endsWith('/operations-home.js')){
     code=code.slice(0,code.indexOf('// Share one editor instance'))+`
       window.amaEditorFilm=enterFromHome;
       window.amaShowTitle=showTitleAfterResult;
       choice(document.querySelector('[data-view="tactical-map"]'),()=>window.amaEditor(false));
       document.querySelector('[data-view="catalog"]').onclick=()=>window.amaEditor(true);
     `;
   }
   if(path.endsWith('/simulation-main.js'))code=code.replace('new URL(location.href).searchParams.get("id")','window.trialId').replace('location.href = new URL("./index.html", import.meta.url).href;','window.amaExit();');
   if(path.endsWith('/simulation-main.js'))code="import {aviationRunways as reviewLanes} from './aviation-operations.js?v=visual-support-bridge-1';\n"+code.replace('registerPageDisposer(mountSaveIndicator(store));',`
   if(window.amaReviewPane==='attack'){
    await store.beginMovement();
    await store.resolveMovement();
   }else if(window.amaReviewPane==='air'){
    const units=store.getSceneSnapshot().instances;
    const planes=units.filter(u=>u.branch==='air');
    const host=units.find(u=>u.instanceId==='天城');
    const stage=(name,operation,extra)=>store.dispatchAviation({
     hostId:host.instanceId,operation,...extra,
     aircraftIds:planes.filter(u=>u.snapshot.name===name).map(u=>u.instanceId)
    });
    await stage('飛燕隊','stage',{zone:'preparation'});
    await stage('飛燕隊','prepare',{loadoutId:'strike'});
    await stage('飛燕隊','stage',{zone:'runway',runwayId:reviewLanes(host)[0].id});
    await stage('雷撃隊','stage',{zone:'preparation'});
   }
   $&`).replace('if (arrival &&',`if (window.amaReviewPane) (${reviewCommands})(window.amaReviewPane,view,project,updateView,selectUnit,unitCards);
   else if (arrival &&`);
   if(compareHorizons && path.endsWith('/campaign-result.js')){
     const mount='stopHorizon=projectHorizon(art,sky,signalStrength()>0);';
     if(!code.includes(mount))throw Error('Result viewer mount not found');
     code="import {compareHorizon} from '../prototype/terrain/result-study.js';\n"+
       code.replace(mount,'stopHorizon=compareHorizon(d,art,sky,env.day,exit.signal);');
   }
   if(result && path.endsWith('/simulation-main.js'))
     code=code.replace('const introduction=showCampaignIntro(', 'const introduction=store.getSimulationStatus().ended?Promise.resolve():showCampaignIntro(');
   if(result && path.endsWith('/trial-59.js'))code+=`
     import {importSimulationSave} from '../../tactical-map/simulation-store.js?v=5926';
     const embedded=document.getElementById('resultFixture');
     try{window.amaStart(await importSimulationSave(embedded.textContent))}
     catch(error){window.amaExit();document.getElementById('menuIssue').textContent=error.message}
     finally{embedded.remove()}
   `;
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
function previewHost(editorHTML,battle,worker,land,orbitWorker) {
 window.amaOrbitWorker=URL.createObjectURL(new Blob([orbitWorker],{type:'text/javascript'}));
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
 let editorPort,trialPort,openCatalog=false,compareType=false;
 window.amaPreviewLanguage=language=>editorPort?.postMessage({language});
 function open(frame,html){
   const key=crypto.getRandomValues(new Uint32Array(4)).join('.');
   frameKeys.set(frame,key);
   frame.srcdoc=html.replace('AMAPREVIEW_FRAME_KEY',key);
   frame.hidden=false;
 }
 window.amaEditor=(showCatalog,type=false)=>{
   compareType=type;
   openCatalog=showCatalog;
   if(!showCatalog&&!type)window.amaEditorFilm?.();
   document.querySelector('.ama-home').hidden=true;
   editor.hidden=false;
   if(!editor.srcdoc)open(editor,editorHTML);
   else editorPort?.postMessage({catalog:showCatalog,compareType});
 };
 let reviewPane='',arrivalKind='';
 window.amaStart=(id,pane='',entry='arrival')=>{
   arrivalKind=pane||demo?'':entry;
   reviewPane=pane;
   document.querySelectorAll('dialog[open]:not(#orbitTransit)').forEach(d=>d.close());
   window.trialId=id;
   open(trial,battle);
   if(demo)trial.focus({preventScroll:true});
 };
 window.amaExit=()=>{trialPort=null;frameKeys.delete(trial);trial.hidden=true;trial.removeAttribute('srcdoc')};
 window.addEventListener('message',async event=>{
   const frame=[editor,trial].find(f=>event.source===f.contentWindow);
   if(!frame||!event.data?.key||event.data.key!==frameKeys.get(frame)||!event.ports.length)return;
   frameKeys.delete(frame);
   await window.amaReady;
   const port=event.ports[0];
   if(frame===editor)editorPort=port;else trialPort=port;
   port.onmessage=async({data})=>{
     if(data.orbit){
       window.amaMapOrbit(editor.contentWindow,data.orbit,data.caption);
     }else if(data.sample&&frame===editor){
       window.amaMapOrbit(editor.contentWindow,'begin');
       await window.amaOrbitExercise();
     }else if(data.resultHome&&frame===trial&&trialPort===port){
       // The offline editor is separate. Keep its in-memory document.
       window.amaExit();editor.hidden=true;openCatalog=false;
       window.amaShowTitle(data.signal);
     }else if(data.exit){
       if(frame===trial)window.amaExit();
       else{editor.hidden=true;document.querySelector('.ama-home').hidden=false}
     }else if(data.start)window.amaStart(data.start,'',data.entry);
     else if(data.seq&&window.amaSession)port.postMessage({seq:data.seq,value:await request(data)});
   };
   port.postMessage({ready:true,language:document.getElementById('language').value,embedded:window.parent!==window,temporary:!!window.amaSession,worker,land,
     arrivalKind,compareType:frame===editor&&compareType,reviewPane:frame===trial?reviewPane:'',horizon:frame===trial?window.amaHorizon:null,
     entryMotion:document.getElementById('entryMotion').value,trialId:window.trialId,exerciseId:window.exerciseId,editor:frame===editor,catalog:frame===editor&&openCatalog});
 });
}
function previewFrame(key){
 const {port1:port,port2}=new MessageChannel();
 const pending=new Map();
 let next=0;
 // The comparison changes the font family in the actual editor, keeping
 // point size, text, layout and counter state fixed. This never ships in-game.
 function typeReview(active){
   const root=document.documentElement;
   const id='typeReview';
   if(!active){
     document.getElementById(id)?.remove();
     root.style.removeProperty('--station-title');
     return;
   }
   const show=()=>{
     const open=document.querySelector('.wb-tools button:nth-child(2)');
     const toolbar=document.querySelector('.topbar small');
     if(!open||!toolbar||!document.querySelector('.assembly-right'))return false;
     if(document.querySelector('.assembly-right').hidden)open.click();
     if(document.getElementById(id))return true;
     const toggle=document.createElement('button');
     toggle.id=id;toggle.type='button';
     toggle.style.cssText='margin:0 0 0 10px;background:none;padding:1px 3px;font:500 13px/1.4 sans-serif;color:#f1cea0;border:0;border-bottom:1px solid #f1cea06d;border-radius:0;white-space:nowrap';
     const faces=[['A　水線','AMA Suisen'],['B　斜光','AMA Shako'],['旧　薄明',null]];
     let current=0;
     const change=i=>{
       current=i;
       const [name,font]=faces[i];
       root.style.setProperty('--station-title',font?('"'+font+'",var(--station-serif)'):'var(--station-serif)');
       toggle.textContent=name+' ▸';
       toggle.title='次の見出し　'+faces[(i+1)%faces.length][0];
       toggle.setAttribute('aria-label',name+'　'+toggle.title);
     };
     change(0);
     toggle.onclick=()=>change((current+1)%faces.length);
     toolbar.append(toggle);
     return true;
   };
   if(show())return;
   const watch=new MutationObserver(()=>{if(show())watch.disconnect()});
   watch.observe(document.body,{childList:true,subtree:true});
 }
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
     if(data.language){
       window.amaLanguage=data.language;
       window.amaSetLanguage?.(data.language);
     }
     if(data.ready){
       previewStorage(data.temporary);
       if(data.temporary)window.amaSession=request=>new Promise(done=>{
         const seq=++next;pending.set(seq,done);port.postMessage({...request,seq});
       });
       window.amaArrivalKind=data.arrivalKind;
       window.amaOrbitEvent=(orbit,caption)=>port.postMessage({orbit,caption});
       window.amaReviewPane=data.reviewPane;window.amaHorizon=data.horizon;window.amaEntryMotion=data.entryMotion;window.trialId=data.trialId;window.exerciseId=data.exerciseId;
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
       window.amaStart=(id,pane,entry)=>port.postMessage({start:id,entry});
       window.amaExit=()=>port.postMessage({exit:true});
       if(!data.editor)window.amaLeaveResult=signal=>port.postMessage({resultHome:true,signal});
       window.amaWorker=URL.createObjectURL(new Blob([data.worker],{type:'text/javascript'}));
       window.amaLand=URL.createObjectURL(new Blob([data.land]));
       if(data.editor){
         // A dedicated, isolated fixture so that reviewing the transfer
         // never depends on the player's map having deployable units.
         const addExercise=()=>{
           const region=document.getElementById('tool-pane-custom-simulation');
           if(!region)return false;
           const button=document.createElement('button');button.type='button';
           button.id='orbitExercise';button.textContent='海峡演習で演出を確認';
           button.onclick=()=>port.postMessage({sample:true});
           region.append(button);return true;
         };
         if(!addExercise()){
           const observer=new MutationObserver(()=>{if(addExercise())observer.disconnect()});
           observer.observe(document.body,{childList:true,subtree:true});
         }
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
     if(data.compareType!==undefined)typeReview(data.compareType);
   };
   parent.postMessage({key},'*',[port2]);
 });
}
async function page(html,entry){
 const bundle=(await build({...common,entryPoints:[entry],plugins:[local]})).outputFiles[0].text;
 const comparison=entry==='tactical-map/main.js'?'<style>@font-face{font-family:"AMA Shako";font-weight:500 800;src:url("data:font/woff;base64,'+read('tactical-map/shako.woff').toString('base64')+'") format("woff")}</style>':'';
 const bootstrap=entry.startsWith('tactical-map/')?`${comparison}<script>${previewStorage};(${previewFrame})("AMAPREVIEW_FRAME_KEY")</script>`:'';
 return str(html).replace('</body>',()=>bootstrap+'</body>').replace(/<link rel="stylesheet" href="([^"?]+)(?:\?.*?)?"\s*\/?>/g,(_,file)=>'<style>'+style(resolve(dirname(html),file))+'</style>')
  .replace(/<script defer src="\.\/map-start\.js(?:\?.*?)?"><\/script>/,()=>'<script type="module">'+str('tactical-map/map-start.js')+'</script>')
  .replace(/<script type="module" src=".*?"><\/script>/,()=>'<script type="module">await window.amaReady;'+bundle.replace(/<\/script/gi,'<\\/script')+'</script>');
}
const editor=await page('tactical-map/index.html','tactical-map/main.js');
const battle=await page('tactical-map/simulation.html','tactical-map/simulation-main.js');
const menu=await page('index.html','js/operations-home.js');
const sample=(await build({...common,plugins:[local],entryPoints:['prototype/terrain/trial-59.js']})).outputFiles[0].text;
const review=`
 <style>
 #reviewLinks{position:absolute;top:4%;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:clamp(12px,1.9vw,30px);padding:7px 15px;background:#07132387;border-block:1px solid #b4deff2a;color:#dbe9f6;white-space:nowrap;font-size:clamp(14px,1.12vw,18px)}
 #reviewLinks small{font:13px var(--print);color:#e3c593}
 #reviewLinks button{letter-spacing:normal;font-weight:600;padding:4px 1px;border-bottom:1px solid #96b8d363}
 #reviewLinks button:is(:hover,:focus-visible){color:#f6d39b;border-color:currentColor}
 #reviewLinks[inert]{opacity:.6}
 @media(max-width:1050px){#reviewLinks{left:4vw;transform:none;top:2%}}
 @media(max-width:900px){#reviewLinks small,.ama-home .latitude{display:none}#reviewLinks{left:0;right:0;justify-content:space-evenly;top:0;gap:4px;flex-wrap:wrap;padding:4px 0;font-size:clamp(12px,3.5vw,15px)}}
 </style>
 <nav id="reviewLinks" aria-label="表示演習"><small data-word="study">画面プレビュー</small><button data-review="type" data-word="type">書体比較</button><button data-review="orbit" data-word="orbit">地球演出</button><button data-review="editor" data-word="edit">作戦編集</button><button data-review="units" data-word="units">球面表示</button><button data-review="attack" data-word="attack">攻撃計画</button><button data-review="air" data-word="air">航空管制盤</button><button data-review="support" data-word="support">支援管制盤</button></nav>`;
const bridge=`
 <iframe id="trial" title="推演モード" hidden style="position:fixed;inset:0;width:100%;height:100%;border:0;z-index:999"></iframe>
 ${result?'<script id="resultFixture" type="application/json">'+result.replaceAll('<','\\u003c')+'</script>':''}
 <script>
 ${previewStorage}
 (${previewHost})(${literal(editor)},${literal(battle)},${literal(worker)},${literal(str('data/terrain-land.b64'))},${literal(orbitWorker)});
 </script>
 <script type="module">await window.amaReady;${sample.replace(/<\/script/gi,'<\\/script')}</script>
 <!-- ${str('THREE-LICENSE.txt')} -->
`;
write(process.argv[2]||'AMA-5.9.30-Preview.html',menu
 .replace(/<a id="newEditor".*?<\/a>/,'<button id="trialLaunch" data-word="trial" hidden>海峡演習を開始</button>')
 .replace('</footer>','</footer>'+(result?'':review)+'<small id="previewNote" data-word="preview"></small>')
 .replace('</body>',()=>bridge+'</body>'));
