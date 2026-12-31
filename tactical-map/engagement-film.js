import {lossWindowMs} from './loss-clock.js';
import {tr,visibleName,journalRows,openLog} from './engagement-log.js?v=5930r412';
import {audioTrack} from './engagement-audio.js?v=5930r48';
import {showDesk} from './engagement-desk.js?v=5930r413';
import {directEngagement} from './engagement-director.js?v=5930r412';
import {interference} from './engagement-signal.js?v=5930r48';
import {filmClock} from './replay-clock.js?v=5930r48';
import {receiverHud} from './receiver-hud.js';
import {intensity,receiverStrength,qualityTier,gazeCompatibility,gazeFrameRate} from './visual-settings.js?v=5930r49';
import {weatherScene} from './weather-map.js?v=5930r46';
import {getPhaseLabel} from './simulation-rulebook.js?v=5930r41';
import {t} from '../js/locale.js';

const iconPath={
 cam:'M2 9V5H6 M18 5H22V9M22 15V19H18 M6 19H2V15 M9 12A3 3 0 1 1 15 12A3 3 0 1 1 9 12',
 log:'M4 4H20V20H4ZM8 8H16 M8 12H16 M8 16H12',
 // Square-edged transport symbols on a 12 x 12 receiver raster.
 play:'M4 2H8V4H12V6H16V8H18V10H22V14H18V16H16V18H12V20H8V22H4Z',
 pause:'M4 4H10V20H4ZM14 4H20V20H14Z',
 sound:'M0 8H4V6H6V4H8V2H10V22H8V20H6V18H4V16H0ZM12 8H14V10H16V14H14V16H12ZM16 4H18V6H20V8H22V16H20V18H18V20H16V18H18V16H20V8H18V6H16Z',
 mute:'M0 8H4V6H6V4H8V2H10V22H8V20H6V18H4V16H0ZM12 8H14V10H16V12H18V10H20V8H22V10H20V12H18V14H20V16H22V18H20V16H18V14H16V16H14V18H12V16H14V14H16V12H14V10H12Z',
 right:'M2 4H6V6H8V8H12V10H16V14H12V16H8V18H6V20H2ZM18 4H22V20H18Z'
};
function icon(name){
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
 const path=document.createElementNS(svg.namespaceURI,'path');path.setAttribute('d',iconPath[name]);
 if(name==='play'||name==='pause')path.setAttribute('fill','currentColor');
 svg.append(path);return svg;
}
function part(parent,cls,tag='div',text=''){
 const e=document.createElement(tag);e.className='es-'+cls;e.textContent=text;parent.append(e);return e;
}
function btn(host,cls,run,label='',key=''){
 const el=part(host,cls,'button',label);el.type='button';el.onclick=run;
 if(key)el.prepend(icon(key));return el;
}
const stamp=ms=>(ms/1000).toFixed(2).padStart(5,'0');
const paintFrame=()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));

export function engagementFilm({dialog,battle,brief=false,record,store,audio,pool,screen,change,exit,spatialData,renderer,prepareGrid,preferences}){
 const host=part(dialog,'stage'),desk=part(host,'desk'),film=part(host,'film');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const motion=()=>!reduced.matches&&intensity()>0;
 const wave=()=>motion()&&document.documentElement.dataset.motion!=='off';
 const signal=()=>motion()&&document.querySelector('#signalEnabled')?.checked!==false;
 const rx=interference(host,signal);
 film.translate=false;
 screen.className='es-scene';film.prepend(screen);screen.dataset.directed='1';
 const glass=part(film,'glass'),markers=part(film,'markers'),hud=receiverHud(markers,true);
 const pacer=filmClock(gazeFrameRate());
 const crt=receiverStrength();
 if(!crt)film.classList.add('es-clean');
 const panel=part(film,'panel'),cam=btn(panel,'cam',switchCamera,'','cam'),camLabel=part(cam,'label','span');
 part(panel,'caption','small',t(getPhaseLabel(record.data.phaseId)));
 const journal=btn(panel,'log',()=>log(),'','log'),journalText=part(journal,'label','span');
 const power=btn(panel,'power',()=>{
  screen.dataset.allowFx=screen.dataset.allowFx==='1'?'0':'1';
  mode=screen.dataset.allowFx==='1'?'auto':'wide';syncLabels();paint();
 });
 power.hidden=!reduced.matches;
 const reviewLabel=part(film,'review');
 const transport=part(film,'transport','nav'),pause=btn(transport,'pause',toggle);
 const timer=part(transport,'timer','time'),track=part(transport,'track'),chapters=part(track,'chapters');
 const meter=part(track,'meter'),fill=part(meter,'fill'),head=part(track,'cursor');
 meter.setAttribute('aria-hidden','true');head.setAttribute('aria-hidden','true');
 const seek=part(track,'seek','input');seek.type='range';seek.min='0';seek.step='1';seek.value='0';
 seek.setAttribute('aria-label',tr('播放进度','再生位置','Playback position'));
 const speed=btn(transport,'speed',()=>{const rates=[.5,1,1.5,2,4];preferences.speed=rates[(rates.indexOf(preferences.speed)+1)%rates.length];syncLabels()});
 speed.title=tr('播放速度','再生速度','Playback speed');
 const sound=btn(transport,'sound',()=>{audio.toggle();syncLabels()});
 const skip=btn(transport,'skip',finish,tr('跳过','スキップ','Skip'));skip.append(icon('right'));
 const status=part(film,'status');
 const life=new AbortController(),opts={signal:life.signal};
 let active=true,locked=false,state,clearDesk,view,canvas,weather,ready,mode=reduced.matches?'wide':'auto';
 let plan,events,spatial,units,rows,archive,review,historyFilter,lastLog,playSound;
 let raf=null,playing=false,dragging=false,wasRunning=false,elapsed=0,shown=-1,loadingId=0,position,warm;
 const tags=[],cuts=[],lastSize={};
 const timeText=timer.appendChild(document.createTextNode('00.00'));
 const length=part(timer,'length','span');
 let lastMs=-1,hudWidth=0,hudHeight=0,weatherX,weatherY;
 let dragFrame=null;
 function cancelSeek(){
  if(dragFrame!==null)cancelAnimationFrame(dragFrame);
  dragFrame=null;
 }
 const duration=()=>plan.durationMs;
 function syncLabels(){
  camLabel.textContent=mode==='manual'?tr('手动','手動','Manual'):mode==='wide'?tr('海图全景','海図全景','Chart view'):tr('自动运镜','自動カメラ','Auto camera');
  journalText.textContent=review?tr('返回记录','記録に戻る','Back to log'):tr('战斗记录','戦闘記録','Combat log');
  power.textContent=screen.dataset.allowFx==='1'?tr('切回简化特效','演出を軽減','Reduce FX'):tr('显示完整特效','全演出を表示','Full FX');
  speed.textContent=preferences.speed+'×';
  sound.replaceChildren(icon(audio.enabled?'sound':'mute'));sound.title=audio.enabled?tr('静音','ミュート','Mute'):tr('打开声音','音声オン','Unmute');
  sound.setAttribute('aria-label',sound.title);
  pause.replaceChildren(icon(playing?'pause':'play'));
  pause.setAttribute('aria-label',playing?tr('暂停','一時停止','Pause'):tr('播放','再生','Play'));
  if(view)view.controls.enabled=mode==='manual';
 }
 function run(value){
  if(raf!==null)cancelAnimationFrame(raf);
  raf=null;playing=value;pacer.reset();syncLabels();
  if(playing&&!document.hidden)raf=requestAnimationFrame(tick);
 }
 function flash(){
  if(!motion())return;
  const white=part(host,'flash');
  white.animate([{opacity:.69*intensity()},{opacity:0}],{duration:380,easing:'ease-out'}).finished.then(()=>white.remove(),()=>white.remove());
 }
 // The circular sight opens into the existing receiver sweep. Keep the
 // same input lock / audio / loading seam as the original playback.
 function depart(dir){
  const dial=desk.querySelector('.ad-dial>svg');
  if(!dial||!wave()||document.hidden)return;
  const out=dir==='close', dive=dir==='in';
  dial.animate([{scale:'1',opacity:1},{scale:dive?'3.4':out?'.23':'.76',opacity:0}],
    {duration:dive?215:185,easing:dive?'ease-in':'ease-out',fill:'forwards'});
  for(const wing of desk.querySelectorAll('.ad-wing')){
   const direction=wing.classList.contains('ad-own')?-1:1;
   wing.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateX('+direction*(out?-3:5)+'%)'}],
     {duration:175,easing:'ease-in',fill:'forwards'});
  }
 }
 function transition(dir,swap,done){
  if(!active||locked)return;
  locked=true;host.classList.add('es-lock');
  if(dir!=='out'&&signal())depart(dir);
  audio.unlock();audio.cue('signal');
  rx.fire(dir,()=>active&&swap(),()=>{
   if(!active)return;locked=false;host.classList.remove('es-lock');done();
  });
 }
 function navigate(step){
  transition('switch',()=>{desk.hidden=true;dialog.classList.add('tuning')},()=>change(step));
 }
 function back(){
  if(!active||locked)return;
  if(!motion()||document.hidden){exit();return}
  locked=true;host.classList.add('es-lock');
  if(wave()){
   depart('close');
   dialog.classList.add('tuning');
   const closing=desk.animate([{opacity:1},{opacity:0}],{duration:205,easing:'ease-in',fill:'forwards'});
   closing.onfinish=closing.oncancel=()=>{if(active)exit()};
   return;
  }
  const white=part(host,'flash');desk.hidden=true;dialog.classList.add('tuning');
  white.animate([{opacity:.58*intensity()},{opacity:0}],{duration:260}).finished.then(()=>{if(active)exit()},()=>{});
 }
 function show(final){
  clearTimeout(warm);
  clearDesk?.();
  dialog.classList.remove('es-playing');
  state=final?'result':'brief';host.dataset.scene=state;
  film.classList.remove('es-visible');desk.hidden=false;
  clearDesk=showDesk(desk,{battle,units:record.units,side:record.side,final,brief:brief&&!final,play:()=>play(),close:back,log,
   prev:record.data.battles.length>1?()=>navigate(-1):null,
   next:record.data.battles.length>1?()=>navigate(1):null});
  audio.cue(final?'result':'open');
  if(!wave())flash();
  if(!final){
   // Do not block the arrival flash or the first reading of the roster.
   warm=setTimeout(()=>{if(active&&!locked&&state==='brief'&&!document.hidden)prepare()},770)
  }
 }
 function init(){
  if(plan)return;
  const {observedEvents,rawShots,spatial:models,visual}=spatialData();
  events=observedEvents;spatial=models;
  units=new Map(spatial.map(u=>[u.id,u]));
  plan=directEngagement(rawShots,spatial,visual);
  playSound=audioTrack(plan,units);
  for(const e of events){
   if(!e.hits||e.pendingImpact)continue;
   const u=units.get(e.targetId),at=plan.eventTime(e)?.arrival;
   if(u&&Number.isFinite(at))u.replayHitMs=Math.max(u.replayHitMs??0,at);
  }
  seek.max=String(Math.ceil(duration()));
  length.textContent=' / '+stamp(duration())+' s';
  for(const section of plan.chapters){
   const b=btn(chapters,'chapter',()=>{setReview(null);mode=reduced.matches&&screen.dataset.allowFx!=='1'?'wide':'auto';jump(section.at);run(true)},section.label);
   b.title=section.label+' · '+stamp(section.at)+' s';cuts.push(b);
  }
 }
 function disposeViewer(){
  loadingId++;view?.dispose();view=null;ready=null;
 }
 async function load(cpu=false){
  const serial=++loadingId;
  try{
   init();
   const {play:mount}=await renderer();
   if(!active||serial!==loadingId)return;
   const {terrain,environment}=record;
   const quality=qualityTier();
   weather={...weatherScene(environment,terrain,true),showEffects:!!document.querySelector('#wxEffects')?.checked,
     day:environment?.day,time:environment?.time??'12:00'};
   if(cpu){pool.dispose?.();screen.replaceChildren()}
   view=mount(screen,limit=>prepareGrid(record,quality,battle,limit),spatial,plan.shots,weather,crt,quality,cpu||gazeCompatibility(),intensity(),pool);
   hudWidth=hudHeight=0;
   canvas=screen.querySelector('canvas[data-backend]');position=view.camera.position.clone();
   view.controls.enabled=mode==='manual';
   if(canvas?.dataset.backend!=='cpu')canvas?.addEventListener('webglcontextlost',()=>{
    if(!active||serial!==loadingId)return;
    const resume=playing;run(false);disposeViewer();
    ready=load(true);ready.then(ok=>{if(ok&&active&&state==='film'&&!locked&&!archive)run(resume)});
   },{...opts,once:true});
   paint();await paintFrame();
   if(!active||serial!==loadingId)return;
   status.hidden=true;
   return true
  }catch(error){
   if(!active||serial!==loadingId)return;
   console.warn('Engagement playback',error);disposeViewer();
   if(!cpu){ready=load(true);return ready}
   status.hidden=false;status.textContent=tr('无法加载影像','再生できません','Playback unavailable');
   btn(status,'retry',async()=>{if(await prepare())run(true)},tr('重试','再試行','Retry'));
   return false;
  }
 }
 function prepare(){
  if(!ready){
   status.hidden=false;status.textContent=tr('正在接收影像…','映像を受信中…','Receiving…');
   ready=load();
  }
  return ready;
 }
 function reviewEnd(r){
  const u=units.get(r.e.targetId);
  const final=r.hits>0&&u?.replayHitMs===r.at.arrival;
  const hold=final?(lossWindowMs(u)||(u.branch==='air'&&u.status==='destroyed'?1460:860)):860;
  return Math.min(duration(),r.at.arrival+hold);
 }
 function setReview(r){
  review=r;
  reviewLabel.hidden=!r;
  if(!r){reviewLabel.replaceChildren();return}
  reviewLabel.textContent=r.from+'　'+r.weapon+'　→　'+r.target;
  const result=part(reviewLabel,'outcome','b',r.hits==null?'':r.hits?tr('命中 ','命中 ','Hits ')+r.hits:tr('未命中','未命中','Miss'));
  result.hidden=true;
 }
 function log(ids=null,label=''){
  if(!active||locked||archive)return;
  const resume=playing;
  run(false);
  if(!review)lastLog={until:state==='result'?Infinity:elapsed,ids,label};
  const args=lastLog;
  rows??=journalRows(events,record,plan);
  archive=openLog(host,store,record,rows,args.until,args.ids,args.label,on=>{
   archive=null;if(on&&resume&&state==='film')run(true)
  },(r,s)=>{
   historyFilter=s;
   if(state==='result')play(r);
   else{mode=reduced.matches&&screen.dataset.allowFx!=='1'?'wide':'auto';setReview(r);jump(Math.max(0,r.at.start-360));run(true)}
  });
  if(review)archive.restore(historyFilter)
 }
 function play(r=null){
  let ok=false;
  // Second playback reuses the receiver, but the first cold start already
  // draws its first frame in load(). Do not submit the same scene twice.
  transition('in',async()=>{
   clearTimeout(warm);clearDesk?.();clearDesk=null;desk.hidden=true;
   state='film';host.dataset.scene=state;film.classList.add('es-visible');dialog.classList.add('es-playing');
   setReview(r);mode=reduced.matches&&screen.dataset.allowFx!=='1'?'wide':'auto';
   elapsed=r?Math.max(0,r.at.start-360):0;
   const mounted=!!view;
   ok=await prepare();
   if(ok&&active&&mounted){paint();await paintFrame()}
  },()=>{run(!!ok);(ok?pause:skip).focus({preventScroll:true})});
 }
 function finish(){
  if(locked||!active||state!=='film')return;
  cancelSeek();run(false);setReview(null);dragging=false;
  const join=wave();
  transition('out',()=>{
   // The signal is opaque at the swap. Restore the chart before the fade.
   film.classList.remove('es-visible');dialog.classList.remove('es-playing');
   if(join)show(true);
  },()=>{if(!join)show(true)});
 }
 function toggle(){
  if(locked||!view)return;
  if(!playing&&review&&elapsed>=reviewEnd(review))setReview(null);
  if(!playing&&elapsed>=duration())jump(0);
  run(!playing)
 }
 function switchCamera(){
  if(!view||locked)return;
  mode=mode==='auto'?'wide':'auto';syncLabels();paint()
 }
 function jump(ms){
  if(!plan||!view)return;
  cancelSeek();elapsed=Math.max(0,Math.min(duration(),ms));pacer.reset();paint()
 }
 function paint(){
  if(!view||!active)return;
  const anchor=mode==='wide'?'1':'0';
  if(screen.dataset.chartLocked!==anchor)screen.dataset.chartLocked=anchor;
  const ids=plan.aim(view,elapsed,mode,review?.e)??[];
  const clock=elapsed<1242?elapsed*.7/1242:.7+(elapsed-1242)*.3/1058;
  if(canvas)canvas.episodeTime=elapsed/1000;
  view.paint(Math.min(1,clock),Math.max(0,elapsed-2300)/1000);
  // The receiver clock is fixed to the turn. Only resize or crossing a
  // weather front can change it. Never redraw this layer for a time tick.
  const w=lastSize.w||screen.clientWidth,h=lastSize.h||screen.clientHeight;
  const {x,z}=view.controls.target;
  if(w!==hudWidth||h!==hudHeight||(weather.fronts?.length&&(x!==weatherX||z!==weatherY))){
    hud.start(w,h,weather,{x,y:z},0);hud.finish();
    hudWidth=w;hudHeight=h;weatherX=x;weatherY=z;
  }
  const k=plan.chapters.findLastIndex(c=>c.at<=elapsed);
  if(k!==shown){
   cuts[shown]?.classList.remove('es-active');cuts[shown]?.removeAttribute('aria-current');
   cuts[k]?.classList.add('es-active');cuts[k]?.setAttribute('aria-current','step');shown=k
  }
  if(review)reviewLabel.lastChild.hidden=elapsed<review.at.arrival;
  const visible=mode==='auto'?ids:[];
  for(let i=0;i<Math.max(visible.length,tags.length);i++){
   const tag=tags[i]??=part(markers,'tag','span'),id=visible[i],u=units.get(id);
   if(!u||!view.modelPosition(id,position)){if(!tag.hidden)tag.hidden=true;continue}
   position.project(view.camera);
   const x=(position.x+1)*50,y=(1-position.y)*50;
   const hide=x<6||x>94||y<12||y>77||Math.abs(position.z)>=1;
   if(tag.hidden!==hide)tag.hidden=hide;
   if(tag.hidden)continue;
   if(tag._id!==id){tag._id=id;tag.textContent=visibleName(u);tag.style.color=u.symbol?.shadow?'#cad4df':u.color}
   const px=Math.round(x*w*.01),py=Math.round((y+4.1)*h*.01);
   if(tag._x!==px||tag._y!==py){
    tag.style.transform='translate3d('+px+'px,'+py+'px,0) translateX(-50%)';
    tag._x=px;tag._y=py
   }
  }
  const ms=Math.round(elapsed);
  if(lastMs!==ms){
   const pct=(100*elapsed/duration());
   fill.style.transform='translateX('+(pct-100)+'%)';
   head.style.transform='translateX('+pct+'%)';
   seek.value=String(ms);lastMs=ms;
   const text=stamp(elapsed);
   if(timeText.data!==text)timeText.data=text
  }
 }
 function tick(now){
  raf=null;
  if(!playing||!view||!active||document.hidden)return;
  const dt=pacer.step(now);
  if(!dt){raf=requestAnimationFrame(tick);return}
  const stop=review?reviewEnd(review):duration();
  const old=elapsed;
  elapsed=Math.min(stop,elapsed+Math.min(150,dt*preferences.speed));
  paint();playSound(audio,old,elapsed);
  if(elapsed>=stop){if(review)run(false);else finish();return}
  raf=requestAnimationFrame(tick);
 }
 function resume(){
  if(dragging){if(dragFrame!==null)jump(+seek.value);dragging=false;if(wasRunning&&state==='film'&&!archive)run(true)}
 }
 seek.onpointerdown=()=>{dragging=true;wasRunning=playing;run(false)};
 seek.oninput=()=>{
  if(review)setReview(null);
  if(!dragging){jump(+seek.value);return}
  // Coalesce pointer reports, leaving keyboard and programmatic seeks exact.
  if(dragFrame===null)dragFrame=requestAnimationFrame(()=>{dragFrame=null;jump(+seek.value)});
 };
 seek.onchange=seek.onpointerup=seek.onpointercancel=resume;
 for(const type of ['pointerdown','wheel'])screen.addEventListener(type,()=>{
  if(!view||locked)return;
  const fromChart=mode==='wide';
  mode='manual';syncLabels();
  if(fromChart)paint();else plan.aim(view,elapsed,mode);
  for(const tag of tags)tag.hidden=true;
 },{...opts,capture:true,passive:true});
 function cancel(){
  if(archive){archive.dismiss();return}
  if(locked)return;
  if(state==='film')finish();else back()
 }
 function key(e){
  if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.repeat||locked)return;
  if(archive){if(e.code==='KeyL')archive.dismiss();return}
  if(e.code==='KeyL'&&(state==='result'||state==='film')){log();return}
  if(state!=='film'){
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();if(record.data.battles.length>1)navigate(e.key==='ArrowLeft'?-1:1)}
   return;
  }
  switch(e.code){
   case 'Space':e.preventDefault();toggle();break;
   case 'KeyV':switchCamera();break;
   case 'KeyM':sound.click();break;
   case 'ArrowLeft':case 'ArrowRight':e.preventDefault();setReview(null);jump(elapsed+(e.key==='ArrowRight'?500:-500));break;
  }
 }
 document.addEventListener('visibilitychange',()=>{if(playing)run(true)},opts);
 const sizeObserver=new ResizeObserver(([entry])=>{
  lastSize.w=Math.round(entry.contentRect.width);lastSize.h=Math.round(entry.contentRect.height);
  if(!playing&&view&&active)paint()
 });
 sizeObserver.observe(screen);
 show(false);
 return {key,cancel,dispose(){
  active=false;cancelSeek();dialog.classList.remove('es-playing');life.abort();clearTimeout(warm);sizeObserver.disconnect();rx.cancel();clearDesk?.();
  if(raf!==null)cancelAnimationFrame(raf);
  hud.dispose();disposeViewer();host.remove();
 }};
}
