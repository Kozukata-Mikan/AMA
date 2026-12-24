const strings={
  zh:{
    run:'运行帧率测试',note:'海峡演习 · 约 16 秒。实测专注与遥望，不影响存档。',
    title:'帧率测试',renderer:'遥望',stop:'停止',back:'返回设置',repeat:'重新测试',export:'导出 JSON',
    loading:'正在载入海峡演习',switching:'正在切换至遥望模式',
    zoom:'专注 · 缩放',pan:'专注 · 平移',orbit:'遥望 · 环视',
    scene:'场景',fps:'平均 FPS',worst:'最长 ms',
    explain:'P95 表示 95% 的帧间隔不超过此值。最后一列是超过 50 毫秒的次数。仅统计镜头测试期间的浏览器动画帧，不含加载与转场。',
    changed:'画质已更改，请重新测试。',error:'测试没有完成。请检查网络，重新加载后再试。',interrupted:'窗口大小或可见性发生了变化，本次结果已丢弃。请保持窗口在前台再测一次。'
  },
  ja:{
    run:'フレームレートを測定',note:'海峡演習で集中・遥望モードを自動測定します。約16秒かかります。セーブデータには影響しません。',
    title:'フレームレート測定',renderer:'遥望',stop:'中止',back:'設定に戻る',repeat:'再測定',export:'JSON を保存',
    loading:'海峡演習を読み込み中',switching:'遥望モードに切り替え中',
    zoom:'集中・ズーム',pan:'集中・移動',orbit:'遥望・旋回',
    scene:'場面',fps:'平均 FPS',worst:'最長 ms',
    explain:'P95 はフレーム間隔の95%が収まる時間です。右端は50ミリ秒を超えた回数です。読み込みと画面切り替えを除き、カメラ操作中のブラウザーの描画間隔を測定します。',
    changed:'画質が変更されました。再測定してください。',error:'測定できませんでした。接続を確認して再読み込みしてください。',interrupted:'画面サイズの変更またはタブの切り替えで測定を中断しました。画面を表示したまま再測定してください。'
  },
  en:{
    run:'Run frame rate test',note:'Strait Exercise · About 16 seconds. Tests Focus and 3D view automatically. Your saves stay untouched.',
    title:'Frame rate test',renderer:'3D',stop:'Stop',back:'Back to settings',repeat:'Run again',export:'Save JSON',
    loading:'Loading Strait Exercise',switching:'Switching to 3D view',
    zoom:'Focus · Zoom',pan:'Focus · Pan',orbit:'3D · Orbit',
    scene:'Scene',fps:'Avg FPS',worst:'Max ms',
    explain:'95% of frame intervals were at or below P95. The last column counts intervals over 50 ms. This measures browser animation frames during camera motion, excluding loading and transitions.',
    changed:'Graphics quality changed. Please run the test again.',error:'Test incomplete. Check your connection, reload and try again.',interrupted:'The tab was hidden or the window changed size. Keep this window visible and run the test again.'
  }
};
const by=id=>document.getElementById(id);
const dialog=by('frameTest'),view=by('testView'),language=by('language');
let words,frame,timer,report;
function translate(){
  words=strings[language.value]||strings.ja;
  for(const el of document.querySelectorAll('[data-test-label]'))el.textContent=words[el.dataset.testLabel];
}
translate();
language.addEventListener('change',translate);
function release(){
  clearTimeout(timer);
  frame?.remove();
  frame=null;
}
function close(){
  release();
  report=null;
  dialog.close();
  by('startTest').focus();
}
function finish(result,message){
  release();
  // The iframe renders the shared scenario. Only the desktop home page has
  // the native build identifier, so stamp reports here before export.
  report=result && window.amaDesktop?.build
    ? {...result,platform:'desktop',version:'5.9.30 Beta '+window.amaDesktop.build}
    : result;
  dialog.classList.remove('running');
  view.hidden=true;
  by('testSummary').hidden=false;
  by('testData').hidden=by('testSave').hidden=!report;
  by('testReturn').focus();
  const rows=by('testRows');
  rows.replaceChildren();
  if(!report){
    by('testInfo').textContent=message;
    return;
  }
  const {viewport,quality,gaze}=report;
  const tier=Array.from(by('qualityTier').options).find(option=>option.value===quality);
  by('testInfo').textContent=[tier.textContent,viewport.width+' × '+viewport.height,'DPR '+viewport.dpr.toFixed(2),words.renderer+' '+(gaze.backend==='webgl2'?'WebGL 2':'CPU')].join('   ·   ');
  for(const phase of report.phases){
    const row=rows.insertRow();
    for(const value of [words[phase.name],phase.fps.toFixed(1),phase.p95Ms.toFixed(1),phase.maxMs.toFixed(1),phase.over50])
      row.insertCell().textContent=value;
  }
}
function watchdog(){
  clearTimeout(timer);
  timer=setTimeout(()=>finish(null,words.error),45000);
}
function start(){
  if(frame)return;
  translate();
  report=null;
  view.hidden=false;
  by('testSummary').hidden=true;
  dialog.classList.add('running');
  by('testProgress').style.transform='scaleX(0)';
  by('testRate').textContent='–';
  by('testPhase').textContent=words.loading;
  if(!dialog.open)dialog.showModal();
  by('testStop').focus();
  const child=document.createElement('iframe');
  frame=child;
  child.id='benchmarkFrame';
  child.title=words.title;
  child.tabIndex=-1;
  child.inert=true;
  child.addEventListener('ama-benchmark',({detail})=>{
    if(child!==frame)return;
    watchdog();
    if(detail.type==='result')return finish(detail.report);
    if(detail.type==='error')return finish(null,words.error);
    if(detail.type==='switch'){
      by('testPhase').textContent=words.switching;
      by('testRate').textContent='–';
      return;
    }
    if(detail.type!=='progress')return;
    const label=(detail.index+1)+' / 3　'+words[detail.name];
    if(by('testPhase').textContent!==label)by('testPhase').textContent=label;
    by('testRate').textContent=detail.fps==null?'–':detail.fps.toFixed(1);
    by('testProgress').style.transform='scaleX('+detail.progress+')';
  });
  child.src='./tactical-map/simulation.html?benchmark=strait&lang='+language.value;
  view.prepend(child);
  watchdog();
}
by('startTest').onclick=by('testAgain').onclick=start;
by('testStop').onclick=by('testReturn').onclick=close;
dialog.addEventListener('cancel',e=>{e.preventDefault();close()});
window.addEventListener('pagehide',()=>{if(dialog.open)close()});
function interrupt(){if(frame)finish(null,words.interrupted)}
document.addEventListener('visibilitychange',()=>{if(document.hidden)interrupt()});
window.addEventListener('resize',interrupt);
// Avoid comparing a mixture of settings if another window changes the tier.
window.addEventListener('storage',event=>{
  if(frame && (!event.key || event.key==='ama.quality'))finish(null,words.changed);
});
by('testSave').onclick=()=>{
  if(!report)return;
  const blob=new Blob([JSON.stringify(report,null,2)],{type:'application/json'});
  const link=document.createElement('a');
  link.href=URL.createObjectURL(blob);
  const build=window.amaDesktop?.build ? window.amaDesktop.build+'-desktop' : 'R3';
  link.download='AMA-'+build+'-'+report.quality+'-'+report.startedAt.replace(/[:.]/g,'-')+'.json';
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),30000);
};
