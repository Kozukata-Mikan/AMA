import {beginDeployment,deploymentIntent,abortDeployment} from './orbit-transition.js?v=5926c';
import {TURN_PHASES} from './rules-engine.js';
import {listSimulationSaves,importSimulationSave,latestResumableSimulationId} from './simulation-store.js?v=5926';
import {MAX_SCENE_FILE_BYTES} from '../js/save-limits.js';
const el=(tag,text='',cls='')=>{const n=document.createElement(tag);n.textContent=text;n.className=cls;return n;};
function simulationURL(id,entry){
 if(globalThis.window?.amaStart)return '#';
 const url=new URL('./simulation.html',import.meta.url);
 url.searchParams.set('id',id);url.hash=entry;return url.href;
}
export function enterSimulation(id,entry='arrival'){
 if(globalThis.window?.amaStart)return window.amaStart(id,'',entry);
 location.assign(simulationURL(id,entry==='orbit'?deploymentIntent():entry));
}
export async function resumeLatestSimulation(canNavigate = () => true) {
 const id = await latestResumableSimulationId();
 if (!id || !canNavigate()) return false;
 enterSimulation(id);
 return true;
}

export function mountSimulationSaveUI({store=null,parent,entry=store?'':'arrival'}){
 const css=el('link');css.rel='stylesheet';css.href=new URL('./simulation-save.css?v=resume-save-1',import.meta.url).href;document.head.append(css);
 const open=el('button',store?'セーブ・再開':'保存した推演を再開／セーブ読込');open.type='button';parent.append(open);
 const dialog=el('dialog','','simulation-save-dialog');dialog.setAttribute('aria-label','推演セーブ・再開');const head=el('div','','simulation-save-head'),close=el('button','閉じる');close.type='button';head.append(el('h2','推演セーブ・再開'),close);const status=el('p');status.setAttribute('role','status');
 const note=el('p','操作の保存に成功した推演は、このブラウザーに自動保存されます。本機の一覧から続行できます。別の端末への移動やバックアップには完全セーブを使ってください。読み込みは独立した副本として復元し、現在の推演・自定義作戦は上書きしません。未保存の入力欄や、計算・保存に失敗した操作は含みません。');
 const current=el('p','','simulation-save-current'),exportButton=el('button','完全セーブを書き出す（再開用）');exportButton.type='button';exportButton.hidden=!store;
 const upload=el('input');upload.type='file';upload.accept='.json,application/json';upload.setAttribute('aria-label','完全セーブJSONを読み込む');const fileLabel=el('label');fileLabel.append(el('strong','完全セーブを読み込んで続行'),upload);
 const distinction=el('p','完全セーブには未発見の敵を含む全陣営の内部状態が含まれます。観察JSONは視点別の資料用であり、推演の再開には使用できません。','simulation-save-note');
 const refresh=el('button','本機の推演一覧を更新');refresh.type='button';const list=el('div','','simulation-save-list');dialog.append(head,note,current,exportButton,fileLabel,distinction,status,el('h3','このブラウザーの推演'),refresh,list);document.body.append(dialog);let busy=false,alive=true,generation=0;
 function controls(){open.disabled=false;exportButton.disabled=busy||!!store?.isSaving();upload.disabled=busy||!!store?.isSaving();refresh.disabled=busy;if(store){const s=store.getSceneSnapshot();current.textContent=`現在：${s.name} / DAY${s.environment.day??1} ${s.environment.time} / R${s.turn.number} / ${TURN_PHASES.find(p=>p.id===s.turn.phaseId)?.label??s.turn.phaseId}`;}else current.hidden=true;}
 async function loadList(){const ticket=++generation;refresh.disabled=true;try{const entries=await listSimulationSaves();if(!alive||ticket!==generation)return;list.replaceChildren();if(!entries.length)list.append(el('p','本機に保存された推演はありません。'));let shown=0;const more=el('button','さらに30件を表示');more.type='button';function append(){more.remove();for(const e of entries.slice(shown,shown+30)){const row=el('article'),name=el('strong',e.name),date=el('span',new Date(e.updatedAt).toLocaleString('ja-JP')),resume=el('a','この推演を続ける');resume.href=simulationURL(e.id,entry);
 resume.addEventListener('click',async event=>{
  if(store?.isSaving()||busy){event.preventDefault();status.textContent='保存・計算中です。処理完了後に再開先を選択してください。';return}
  if(!window.amaStart&&(entry!=='orbit'||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey))return;
  event.preventDefault();dialog.close();
  try{
   if(entry==='orbit')await beginDeployment(e);
   enterSimulation(e.id,entry);
  }catch(error){abortDeployment();status.textContent=error.message;dialog.showModal()}
 });row.append(name,date,resume);list.append(row);}shown+=30;if(shown<entries.length)list.append(more);}more.addEventListener('click',append);append();}catch(e){status.textContent=e.message;}finally{if(alive)controls();}}
 open.addEventListener('click',()=>{dialog.showModal();controls();loadList();});close.addEventListener('click',()=>dialog.close());refresh.addEventListener('click',loadList);
 exportButton.addEventListener('click',async()=>{if(busy||!store)return;busy=true;controls();try{const current=store.getSceneSnapshot(),s={day:current.environment.day,time:current.environment.time,turnNumber:current.turn.number},text=await store.exportSaveJSON(),blob=new Blob([text],{type:'application/json;charset=utf-8'}),url=URL.createObjectURL(blob),a=el('a');a.href=url;a.download=`AMA-推演セーブ-DAY${s.day??1}-${s.time.replace(':','')}-R${s.turnNumber}.json`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);status.textContent=`DAY${s.day??1} ${s.time} / R${s.turnNumber} の完全セーブを書き出しました。`;}catch(e){status.textContent=e.message;}finally{busy=false;controls();}});
 upload.addEventListener('change',async()=>{const file=upload.files?.[0];if(!file||busy)return;busy=true;controls();status.textContent='完全セーブを検証・復元しています…';try{if(file.size>MAX_SCENE_FILE_BYTES)throw Error('推演セーブは128MB以内にしてください。');if(entry==='orbit')await beginDeployment();const id=await importSimulationSave(await file.text());status.textContent='推演を副本として復元しました。保存時点から続行します。';dialog.close();enterSimulation(id,entry);}catch(e){if(entry==='orbit')abortDeployment();status.textContent=e.message;}finally{busy=false;upload.value='';controls();}});
 const unsub=store?.subscribeSaving(()=>{if(dialog.open)controls();});controls();return()=>{alive=false;generation++;unsub?.();open.remove();dialog.remove();css.remove();};
}
