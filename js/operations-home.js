import {setLanguage} from './locale.js';
import './locale-dom.js';
import {entryMotion,showArrival} from '../tactical-map/arrival.js?v=5930r47b';
import {hostOrbit} from '../tactical-map/orbit-transition.js?v=5926c';
import {cancelTuning,receive,tune,signalStrength} from './menu-signal.js?v=5925';
import {startReception} from './polar-title.js?v=5930r45';
import {qualityTier,setQualityTier} from '../tactical-map/visual-settings.js?v=5930r3s';
import {notices,terrainCredits,licenseText} from './operations-notices.js?v=5930';

const get=id=>document.getElementById(id);
const primary=get('primary'), edit=get('editMenu'), issue=get('menuIssue'), prev=get('homeModules');
const language=get('language');
const edition=document.querySelector('.edition');
if(edition && window.amaDesktop?.build)edition.dataset.channel='Beta '+window.amaDesktop.build+
  (window.amaDesktop.revision?' Rev.'+window.amaDesktop.revision:'');
const strings={
  en:{
    quality:'Graphics Quality',qualityLow:'Performance',qualityStandard:'Standard',qualityHigh:'High',
    qualityIssue:'Could not save the graphics setting. Allow local storage and try again.',
    arrival:'Intro Animation',full:'Full',short:'Short',off:'Off',skipNote:'Click, tap or press Esc to skip. The intro is skipped automatically when reduced motion is enabled.',
    main:'Main Menu',editor:'Edit Mode',story:'Story Mode',later:'Coming soon',settings:'Settings',credits:'Credits',exit:'Exit Game',
    play:'Resume Operation',files:'Open Records',edit:'Edit Operation',manual:'Rulebook',back:'Back',catalog:'Catalog',window:'New window ↗',
    signal:'Can you hear me?',language:'Language',scope:'Applies to menus, tools, simulation and the rulebook. Your saved names and notes are kept as entered.',
    license:'Credits and Sources',elevation:'Elevation data credits',quit:'Exit AMA?',cancel:'Cancel',yes:'Exit',
    desktop:'All AMA windows will close. Unsaved changes will be lost.',browser:'This tab will close. Unsaved changes will be lost.',
    closeTab:'Please close this tab in your browser.',none:'No operation to resume. Choose Open Records or Edit Operation.',
    error:'Unable to open this screen.',trial:'Strait Exercise',temporary:'Preview / Temporary saves only. Export before closing.',preview:'Preview / Saves are separate from the full game.',
    map:'Tactical Map',menu:'Menu',skip:'Skip',study:'Preview',type:'Fonts',orbit:'Orbit',units:'Display',attack:'Attack',air:'Air Control',support:'Support'
  },
  ja:{
    quality:'画質',qualityLow:'性能優先',qualityStandard:'標準',qualityHigh:'高画質',
    qualityIssue:'画質を保存できませんでした。ローカルストレージを許可してから再度お試しください。',
    map:'戦術マップ',menu:'メニュー',skip:'スキップ',study:'画面プレビュー',type:'書体比較',orbit:'地球演出',units:'球面表示',attack:'攻撃計画',air:'航空管制盤',support:'支援管制盤',
    arrival:'入場演出',full:'標準',short:'短縮',off:'オフ',skipNote:'クリック、タップ、Esc でスキップできます。端末で視差効果を減らす設定を有効にすると演出を省略します。',
    main:'メインメニュー',editor:'編集モード',story:'ストーリーモード',later:'準備中',settings:'設定',credits:'著作権表記',exit:'ゲームを終了',
    play:'作戦を再開',files:'記録を開く',edit:'作戦を編集',manual:'ルールブック',back:'戻る',catalog:'図鑑',window:'別窓で編集　↗',
    signal:'聞こえますか',language:'言語',scope:'メニュー、作戦編集、推演、図鑑、ルールブックに適用します。入力した名前やメモはそのまま保存されます。',
    license:'著作権・資料の出典',elevation:'標高データのクレジット',quit:'ゲームを終了しますか？',cancel:'キャンセル',yes:'終了',
    desktop:'すべての AMA ウィンドウを閉じます。保存していない変更は失われます。',
    browser:'このタブを閉じます。保存していない変更は失われます。',
    closeTab:'ブラウザーからこのページを閉じてください。',none:'再開できる作戦がありません。「記録を開く」で読み込むか、「作戦を編集」から開始してください。',
    error:'画面を開けませんでした。',trial:'海峡演習を開始',temporary:'体験版　／　一時保存のみ。閉じると消去されます。',preview:'体験版　／　セーブは正式版と別管理'
  },
  zh:{
    quality:'画质',qualityLow:'性能优先',qualityStandard:'标准',qualityHigh:'高画质',
    qualityIssue:'无法保存画质设置，请允许本地存储后重试。',
    map:'战术地图',menu:'菜单',skip:'跳过',study:'画面预览',type:'字体对比',orbit:'地球演出',units:'球面显示',attack:'攻击计划',air:'航空管制',support:'支援管制',
    arrival:'入场演出',full:'完整',short:'短切',off:'关闭',skipNote:'点击、轻触或按 Esc 跳过。系统开启减少动态效果时，自动省略演出。',
    main:'主菜单',editor:'编辑模式',story:'故事模式',later:'暂未开放',settings:'设置',credits:'版权声明',exit:'退出游戏',
    play:'作战再开',files:'打开记录',edit:'编辑作战',manual:'规则书',back:'返回',catalog:'图鉴',window:'新窗口编辑　↗',
    signal:'听得见吗？',language:'语言',scope:'应用到菜单、作战编辑器、推演、图鉴和规则书。自定义名称及备注保留原文。',
    license:'版权声明与资料来源',elevation:'高程数据署名',quit:'退出游戏？',cancel:'取消',yes:'退出',
    desktop:'将关闭所有 AMA 窗口，未保存的更改会丢失。',browser:'将关闭当前页面，未保存的更改会丢失。',
    closeTab:'请使用浏览器关闭当前页面。',none:'没有可继续的作战。可通过“打开记录”导入存档，或从“编辑作战”开始。',
    error:'暂时无法打开。',trial:'开始海峡演习',temporary:'体验版　／　仅临时保存，关闭后清除。',preview:'体验版　／　与正式版存档分开保存'
  }
};
let words;
function textNode(tag,text) {
  const el=document.createElement(tag);el.textContent=text;return el;
}
function labelHomeLink(link){
  link.textContent='‹ AMA '+words.menu;
  link.title=words.main;
  link.lang=document.documentElement.lang;
}
function translate(lang) {
  language.value=['en','zh','ja'].includes(lang)?lang:'ja';
  words=strings[language.value];
  setLanguage(language.value);
  try {sessionStorage.setItem('ama.operation.language',language.value)}catch{}
  window.amaDesktop?.language?.(language.value);
  const newEditor=get('newEditor');
  if(newEditor)newEditor.href='./tactical-map/'+(language.value==='ja'?'':'?lang='+language.value)+'#arrival';
  document.documentElement.lang=language.value==='zh'?'zh-CN':language.value;
  const frame=get('map-frame');
  if(frame){
    frame.title=words.map;
    try{frame.contentWindow?.amaSetLanguage?.(language.value)}catch{}
    window.amaPreviewLanguage?.(language.value);
    const link=frame.contentDocument?.querySelector('[data-home-link]');
    if(link)labelHomeLink(link);
  }
  if(get('reviewLinks'))get('reviewLinks').ariaLabel=words.study;
  document.querySelectorAll('[data-word]').forEach(el=>el.textContent=words[el.dataset.word]);
  primary.ariaLabel=words.main;edit.ariaLabel=words.editor;
  const body=get('sources');body.replaceChildren();
  for(const [title,note] of notices[language.value])body.append(textNode('h3',title),textNode('p',note));
  for(const [title,note] of [[words.elevation,terrainCredits],['Three.js · MIT License',licenseText]]){
    const details=document.createElement('details');
    details.append(textNode('summary',title),textNode('pre',note));
    body.append(details);
  }
}
// Embedded previews may allow scripts but prohibit native form submissions.
for(const button of document.querySelectorAll('.home-dialog .dismiss')){
  button.type='button';
  button.onclick=()=>button.closest('dialog').close();
}
let initial='ja';
try{initial=localStorage.getItem('ama.menu.language')}catch{}
if(location.hash==='#reception')try{initial=sessionStorage.getItem('ama.operation.language')||initial}catch{}
// A shared beta link can pick a starting language without changing preferences.
const requested=new URLSearchParams(location.search).get('lang');
translate(['en','zh','ja'].includes(requested)?requested:initial);
const motion=get('entryMotion');
try{
  const value=localStorage.getItem('ama.arrival');
  if(['short','off'].includes(value))motion.value=value;
}catch{}
motion.onchange=()=>{try{localStorage.setItem('ama.arrival',motion.value)}catch{}};
language.onchange=()=>{
  translate(language.value);
  if(requested)try{
    const url=new URL(location.href);url.searchParams.delete('lang');
    history.replaceState(history.state,'',url);
  }catch{}
  try{localStorage.setItem('ama.menu.language',language.value)}catch{}
};
function showSetting(id){
  const dialog=get(id);
  dialog.showModal();
  receive(dialog.querySelector('h2'));
}
for(const dialog of document.querySelectorAll('.home-dialog')){
  dialog.addEventListener('close',()=>receive(primary.querySelector('[data-point]')));
}
function choice(button,action){
  button.onclick=()=>tune(button,action);
}
choice(get('openSettings'),()=>showSetting('settings'));
choice(get('openCredits'),()=>{
  showSetting('credits');
  get('sources').scrollTop=0;
});
choice(get('openQuit'),()=>{
  get('exitNote').textContent=window.amaDesktop?words.desktop:words.browser;
  get('confirmQuit').hidden=false;
  showSetting('quit');
});
get('confirmQuit').onclick=()=>{
  if (window.amaDesktop) return window.amaDesktop.quit();
  // A normal browser may refuse to close a tab opened by the user.
  if (window===window.top) window.close();
  get('exitNote').textContent=words.closeTab;
  get('confirmQuit').hidden=true;
  get('quit').querySelector('.dismiss').focus();
};
let epoch=0;
function point(button) {
  button.parentElement.querySelector('[data-point]')?.removeAttribute('data-point');
  button.setAttribute('data-point','');
}
function switchMenu(inEditor) {
  epoch++;issue.textContent='';
  const outgoing=inEditor?primary:edit, incoming=inEditor?edit:primary;
  tune(inEditor?get('enterEdit'):get('backHome'),()=>{
    outgoing.hidden=true;incoming.hidden=false;
    const extra=get('newEditor')??get('trialLaunch');
    extra.hidden=!inEditor;
    const first=inEditor?get('continue'):get('enterEdit');
    first.focus({preventScroll:true});point(first);
    receive(incoming);
    if(inEditor)receive(extra);
  },true);
}
get('enterEdit').onclick=()=>switchMenu(true);
get('backHome').onclick=()=>switchMenu(false);
point(get('enterEdit'));
for (const button of document.querySelectorAll('.choices button:not(:disabled)')) {
  for (const event of ['pointerenter','focus'])button.addEventListener(event,()=>point(button));
}
document.addEventListener('keydown',e=>{
  if (document.querySelector('.ama-home').hidden || document.querySelector('dialog[open],#trial:not([hidden])') || e.ctrlKey || e.altKey || e.metaKey)return;
  if(e.repeat&&['Enter','Escape',' '].includes(e.key)){e.preventDefault();return}
  if(e.key==='Escape'&&cancelTuning()){e.preventDefault();return}
  if(e.key==='Escape'&&!edit.hidden) {switchMenu(false);return}
  if(!['ArrowUp','ArrowDown','Enter'].includes(e.key))return;
  const list=Array.from((edit.hidden?primary:edit).querySelectorAll('button:enabled'));
  const current=list.indexOf(document.activeElement);
  if(e.key==='Enter'){
    if(document.activeElement===document.body&&!e.repeat)list.find(b=>b.hasAttribute('data-point'))?.click();
    return;
  }
  e.preventDefault();
  const index=current<0?(e.key==='ArrowDown'?0:list.length-1):(current+(e.key==='ArrowDown'?1:-1)+list.length)%list.length;
  list[index]?.focus();
});

// Load the simulation only on demand. A delayed import cannot open a dialog
// over a different section after a player has returned to the menu.
function launch(id,load){
  const button=get(id);let open;
  choice(button,async()=>{
    const ticket=++epoch;
    button.disabled=true;issue.textContent='';
    try{
      open??=await load();
      if(ticket===epoch)await open(()=>ticket===epoch);
    }catch(e){
      if(ticket!==epoch)return;
      issue.textContent=language.value==='en' && e.message?.startsWith('再開できる作戦')
        ? 'No readable operation found. Check Open Records.' : words.error+' '+e.message;
    }
    finally{button.disabled=false}
  });
}
launch('continue',async()=>{
  const {resumeLatestSimulation}=await import('../tactical-map/simulation-save-ui.js?v=5930');
  return async active=>{
    if(!await resumeLatestSimulation(active)&&active())issue.textContent=words.none;
  };
});
launch('resume',async()=>{
  const {mountSimulationSaveUI}=await import('../tactical-map/simulation-save-ui.js?v=5930');
  const host=document.createElement('div');prev.append(host);
  let dispose,locale;
  return ()=>{
    if(locale!==language.value){
      dispose?.();
      dispose=mountSimulationSaveUI({
        parent:host,menuLanguage:language.value,
        // Standalone previews already have their own built-in trial launcher.
        exercise:!get('trialLaunch')
      });
      locale=language.value;
    }
    host.querySelector('button').click();
  };
});
launch('manual',async()=>{
  const {mountSimulationRulebook}=await import('../tactical-map/simulation-rulebook.js?v=5930r41');
  let manual,lang;
  return ()=>{
    if(lang!==language.value){
      manual?.destroy();
      manual=mountSimulationRulebook(null,{standalone:true});
      lang=language.value;
    }
    manual.open();
  };
});
document.querySelector('.foot-links').addEventListener('click',()=>{cancelTuning();epoch++;issue.textContent=''});
const refreshTitle=startReception(document.querySelector('.ama-home'));
const quality=get('qualityTier');
quality.value=qualityTier();
function syncQuality(saved=true){
  quality.value=qualityTier();
  get('qualityIssue').hidden=saved;
  refreshTitle();
}
quality.onchange=()=>syncQuality(setQualityTier(quality.value));
window.addEventListener('storage',event=>{
  if(event.key===null||event.key==='ama.quality')syncQuality();
});
window.addEventListener('pageshow',()=>syncQuality());
// Only the current application frame may drive the outer loading screen.
// The outer frame survives navigation, so the orbital camera never restarts.
window.amaMapOrbit=(source,action,caption)=>{
 if(source!==get('map-frame').contentWindow)return false;
 hostOrbit(action,0,caption);return true;
};
function enterFromHome(){
  epoch++;issue.textContent='';
  showArrival(entryMotion(),words.edit);
  const skip=get('skipArrival');
  if(skip)skip.textContent=words.skip+'　›';
}
// Returning from a completed campaign always lands on the first menu.
// This code is also used by the single-file review host.
function showTitleAfterResult(amount){
  epoch++;cancelTuning();hostOrbit('cancel');
  document.querySelector('.ama-home').hidden=false;
  issue.textContent='';edit.hidden=true;primary.hidden=false;
  (get('newEditor')??get('trialLaunch')).hidden=true;
  const first=get('enterEdit');
  point(first);first.focus({preventScroll:true});
  if(!amount||!entryMotion()||!signalStrength())return;
  const screen=document.querySelector('.ama-home');
  screen.style.setProperty('--signal',amount);
  screen.classList.add('reacquire');
  const clear=()=>{screen.classList.remove('reacquire');screen.style.removeProperty('--signal')};
  const fx=screen.getAnimations?.().find(a=>a.animationName==='title-reception');
  if(fx)fx.finished.then(clear,clear);else clear();
  receive(primary);
}
if(location.hash==='#reception'){
  try{history.replaceState(history.state,'',location.pathname+location.search)}catch{}
  showTitleAfterResult(signalStrength());
}
// Share one editor instance and its in-memory edits across menu visits.
const home=document.querySelector('.ama-home'),editor=document.querySelector('#map-frame');
let pendingCatalog=false,watcher;
window.amaReturnHome=(source,signal)=>{
  if(editor.hidden||source!==editor.contentWindow)return false;
  watcher?.disconnect();pendingCatalog=false;
  // The live frame navigated away from the editor to simulation.html. Drop
  // that document so the next 作戦を編集 opens an editor, not the old result.
  editor.hidden=true;editor.removeAttribute('src');
  showTitleAfterResult(signal);return true;
};
function tryCatalog(){
  const doc=editor.contentDocument;
  if(!doc||!pendingCatalog)return;
  const launcher=doc.querySelector('.catalog-launch');
  if(launcher){watcher?.disconnect();pendingCatalog=false;launcher.click();return}
  watcher?.disconnect();
  watcher=new MutationObserver(tryCatalog);
  watcher.observe(doc.body,{childList:true,subtree:true});
}
function enterEditor(showCatalog){
  pendingCatalog=showCatalog;
  if(!showCatalog)enterFromHome();
  home.hidden=true;editor.hidden=false;
  if(!editor.src) editor.src='./tactical-map/';
  else tryCatalog();
}
choice(document.querySelector('[data-view="tactical-map"]'),()=>enterEditor(false));
document.querySelector('[data-view="catalog"]').onclick=()=>enterEditor(true);
editor.addEventListener('load',()=>{
  const doc=editor.contentDocument;
  if(!doc?.querySelector('#editor'))return;
  hostOrbit('cancel');
  const logo=doc.querySelector('.topbar small');
  if(logo){
    const link=doc.createElement('a');
    link.href='../';link.dataset.homeLink='';labelHomeLink(link);
    link.style.cssText='color:inherit;text-decoration:none;cursor:pointer;display:inline-block;padding:3px 0';
    link.onclick=e=>{e.preventDefault();watcher?.disconnect();pendingCatalog=false;home.hidden=false;editor.hidden=true};
    logo.replaceChildren(link);
  }
  tryCatalog();
});
