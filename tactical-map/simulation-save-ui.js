import {t as uiText} from '../js/locale.js';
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

// Only the title screen opts into menu localization. In-game controls keep
// the same terminology as the simulation and rulebook.
function recordMessages(language){
 const t=(ja,en,zh)=>language==='en'?en:language==='zh'?zh:ja;
 const errorText=error=>{
  const message=error.message||String(error);
  if(language==='ja')return message;
  if(error.name==='QuotaExceededError')return t('', 'Storage is full. Free up space and try again.', '存储空间不足，请清理后重试。');
  if(/^観察JSON/.test(message))return t('', 'Observation logs cannot be resumed. Select a full save.', '观察记录不能用于继续推演，请选择完整存档。');
  if(/128MB/.test(message))return t('', 'Select a save no larger than 128 MB.', '请选择不超过 128 MB 的存档。');
  if(/JSONを読み取れません/.test(message))return t('', 'Cannot read this JSON file. Check the file and try again.', '无法读取 JSON，请检查文件后重试。');
  if(/形式・バージョン/.test(message))return t('', 'Unsupported save format or version.', '不支持此存档格式或版本。');
  if(/復元検証/.test(message))return t('', 'Save validation failed. Existing saves are unchanged.', '存档校验失败，原有存档未更改。');
  if(/推演セーブ/.test(message))return t('', 'Select a full AMA simulation save in JSON format.', '请选择 JSON 格式的完整 AMA 推演存档。');
  return t('', 'Unable to access saves. ', '无法访问存档。')+message;
 };
 return {t,errorText};
}

export function mountSimulationSaveUI({store=null,parent,entry=store?'':'arrival',menuLanguage='ja',exercise=false}){
 const {t,errorText}=recordMessages(menuLanguage);
 const css=el('link');css.rel='stylesheet';css.href=new URL('./simulation-save.css?v=resume-save-1',import.meta.url).href;document.head.append(css);
 const open=el('button',store?'セーブ・再開':t("保存した推演を再開／セーブ読込","Open Records","打开记录"));open.type='button';parent.append(open);
 const dialog=el('dialog','','simulation-save-dialog');dialog.setAttribute('aria-label',t("推演セーブ・再開","Open Records","打开记录"));const head=el('div','','simulation-save-head'),close=el('button',t("閉じる","Close","关闭"));close.type='button';head.append(el('h2',t("推演セーブ・再開","Open Records","打开记录")),close);const status=el('p');status.setAttribute('role','status');
 const note=el('p',t("操作の保存に成功した推演は、このブラウザーに自動保存されます。本機の一覧から続行できます。別の端末への移動やバックアップには完全セーブを使ってください。読み込みは独立した副本として復元し、現在の推演・自定義作戦は上書きしません。未保存の入力欄や、計算・保存に失敗した操作は含みません。","Resume a local simulation below or import a full save from another device. Imports create a separate copy. Autosaves include only completed, successfully saved actions.","可从下方继续本机推演，或从其他设备导入完整存档。导入会创建独立副本。自动存档仅包含已成功完成并保存的操作。"));
 if(window.amaSession)note.textContent=t('一時保存のみです。画面を閉じる前に完全セーブを書き出してください。','Temporary storage only. Export a full save before closing.','仅临时保存。关闭页面前请导出完整存档。');
 const current=el('p','','simulation-save-current'),exportButton=el('button','完全セーブを書き出す（再開用）');exportButton.type='button';exportButton.hidden=!store;
 const upload=el('input');upload.type='file';upload.accept='.json,application/json';upload.setAttribute('aria-label',t("完全セーブJSONを読み込む","Import a full save (JSON)","导入完整存档（JSON）"));const fileLabel=el('label');fileLabel.append(el('strong',t("完全セーブを読み込んで続行","Import a full save (JSON) and resume","导入完整存档并继续")),upload);
 const distinction=el('p',t("完全セーブには未発見の敵を含む全陣営の内部状態が含まれます。観察JSONは視点別の資料用であり、推演の再開には使用できません。","A full save includes all sides and undetected enemies. Observation logs cannot be used to resume a simulation.","完整存档包含所有阵营的信息，包括未发现的敌人。观察记录不能用于继续推演。"),'simulation-save-note');
 const refresh=el('button',t("本機の推演一覧を更新","Refresh list","刷新列表"));refresh.type='button';const list=el('div','','simulation-save-list');dialog.append(head,note,current,exportButton,fileLabel,distinction,status,el('h3',t("このブラウザーの推演","Local simulations","本机推演")),refresh,list);document.body.append(dialog);let busy=false,alive=true,generation=0,session=0;
 const sample=el('button',t('海峡演習を開始','Start Strait Exercise','开始海峡演习'),'strait-exercise');
 if(exercise){
  sample.type='button';
  sample.addEventListener('click',()=>restore(async()=>{
   const response=await fetch(new URL('../data/strait-exercise.json',import.meta.url));
   if(!response.ok)throw Error('HTTP '+response.status);
   return response.text();
  }));
  const hint=el('p',t('8隻の演習を新規作成します。敵軍も手動操作です。','Start a new eight-ship exercise. You control both sides.','新建一场 8 艘舰船的演习，双方均由你操控。'),'simulation-save-note');
  note.after(sample,hint);
 }
 function controls(){sample.disabled=busy;open.disabled=false;exportButton.disabled=busy||!!store?.isSaving();upload.disabled=busy||!!store?.isSaving();refresh.disabled=busy;if(store){const s=store.getSceneSnapshot();current.textContent=`現在：${s.name} / DAY${s.environment.day??1} ${s.environment.time} / R${s.turn.number} / ${TURN_PHASES.find(p=>p.id===s.turn.phaseId)?.label??s.turn.phaseId}`;}else current.hidden=true;}
 async function loadList(){const ticket=++generation;refresh.disabled=true;try{const entries=await listSimulationSaves();if(!alive||ticket!==generation)return;list.replaceChildren();if(!entries.length)list.append(el('p',t("本機に保存された推演はありません。","No simulations saved here yet.","本机暂无推演存档。")));let shown=0;const more=el('button',t("さらに30件を表示","Show 30 more","再显示 30 条"));more.type='button';function append(){more.remove();for(const e of entries.slice(shown,shown+30)){const row=el('article'),name=el('strong',e.name),date=el('span',new Date(e.updatedAt).toLocaleString(t("ja-JP","en","zh-CN"))),resume=el('a',t("この推演を続ける","Resume","继续推演"));resume.href=simulationURL(e.id,entry);
 resume.addEventListener('click',async event=>{
  if(store?.isSaving()||busy){event.preventDefault();status.textContent=t("保存・計算中です。処理完了後に再開先を選択してください。","Wait for the current action to finish before resuming.","请等待保存或计算完成后再继续。");return}
  if(!window.amaStart&&(entry!=='orbit'||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey))return;
  event.preventDefault();dialog.close();
  try{
   if(entry==='orbit')await beginDeployment(e);
   enterSimulation(e.id,entry);
  }catch(error){abortDeployment();status.textContent=errorText(error);dialog.showModal()}
 });row.append(name,date,resume);list.append(row);}shown+=30;if(shown<entries.length)list.append(more);}more.addEventListener('click',append);append();}catch(e){if(alive&&ticket===generation)status.textContent=errorText(e);}finally{if(alive&&ticket===generation)controls();}}
 open.addEventListener('click',()=>{
  session++;status.textContent='';list.replaceChildren();
  dialog.showModal();controls();loadList();
 });
 close.addEventListener('click',()=>dialog.close());refresh.addEventListener('click',loadList);
 exportButton.addEventListener('click',async()=>{if(busy||!store)return;busy=true;controls();try{const current=store.getSceneSnapshot(),s={day:current.environment.day,time:current.environment.time,turnNumber:current.turn.number},text=await store.exportSaveJSON(),blob=new Blob([text],{type:'application/json;charset=utf-8'}),url=URL.createObjectURL(blob),a=el('a');a.href=url;a.download=`AMA-${uiText('推演セーブ')}-DAY${s.day??1}-${s.time.replace(':','')}-R${s.turnNumber}.json`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);status.textContent=`DAY${s.day??1} ${s.time} / R${s.turnNumber} の完全セーブを書き出しました。`;}catch(e){status.textContent=errorText(e);}finally{busy=false;controls();}});
 upload.addEventListener('change',()=>{
  const file=upload.files?.[0];
  if(file)restore(()=>{
   if(file.size>MAX_SCENE_FILE_BYTES)throw Error('推演セーブは128MB以内にしてください。');
   return file.text();
  });
 });
 async function restore(read){
  if(busy||store?.isSaving())return;
  const started=session;
  const active=()=>alive&&started===session&&dialog.open;
  busy=true;controls();
  status.textContent=t('完全セーブを検証・復元しています…','Checking and restoring your save…','正在验证并恢复存档…');
  try{
   const text=await read();
   if(!active())return;
   if(entry==='orbit')await beginDeployment();
   if(!active()){if(entry==='orbit')abortDeployment();return}
   const id=await importSimulationSave(text);
   // An import already committed is still available after closing the picker,
   // but a late completion must never navigate away from subsequent work.
   if(!active()){
    if(entry==='orbit')abortDeployment();
    if(alive&&dialog.open)loadList();
    return;
   }
   status.textContent=t('推演を副本として復元しました。保存時点から続行します。','Copy restored. Resuming…','副本已恢复，正在继续…');
   dialog.close();enterSimulation(id,entry);
  }catch(e){
   if(entry==='orbit')abortDeployment();
   if(active())status.textContent=errorText(e);
  }finally{
   busy=false;upload.value='';
   if(alive)controls();
  }
 }
 const unsub=store?.subscribeSaving(()=>{if(dialog.open)controls();});controls();return()=>{alive=false;generation++;unsub?.();open.remove();dialog.remove();css.remove();};
}
