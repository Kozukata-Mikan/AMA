import {engagementGrid} from './engagement-geography.js';
import {engagementFilm} from './engagement-film.js?v=5930r413';
import {leadIn} from './engagement-desk.js?v=5930r413';
import {receiverAudio} from './engagement-audio.js?v=5930r48';
import {mountEngagementDock} from './engagement-dock.js?v=5930r48';
import {mountEngagementIndex} from './engagement-index.js?v=5930r41';
import {engagementHistory,engagementPoints,isNumberedOrder} from './engagement-history.js?v=5930r41';
import {residueTail} from './combat-residue.js?v=5930r412';
import {advanceReplay} from './replay-clock.js?v=5930r48';
import {intensity,receiverStrength,tiers,qualityTier,gazeCompatibility} from './visual-settings.js?v=5930r49';
import {weatherScene} from './weather-map.js?v=5918';
import {makeTerrainRenderGrid,terrainRenderWindow} from './terrain-render-grid.js?v=5930r44';
import {navalLossLabel} from './naval-kind.js?v=catalog-layout-2';
import {replayShots} from './battle-replay-data.js?v=5930r412';
import {planSalvo} from './representative-salvo.js?v=5930r45';
import {spatialSymbol,gazeForm} from './unit-icon-renderer.js?v=5930r32';
import {journalEntries,mountJournal,roundJournal} from './replay-journal.js?v=5924';
import {counterIcon} from './formation-board.js?v=5930r44';
import {getGuidanceKind} from './weapon-profile-runtime.js?v=visual-support-bridge-1';
import {getPhaseLabel} from './simulation-rulebook.js?v=5930r41';
import {sampleTerrain} from './terrain-data.js';
import {navalHeight,navalKind} from './naval-kind.js?v=catalog-layout-2';

const node=(tag,text='')=>Object.assign(document.createElement(tag),{textContent:text});
function button(text,action){const b=node('button',text);b.type='button';b.onclick=action;return b;}
const colors={ally:'#48dfff',enemy:'#ff9b65',neutral:'#ffe354'};

export function formatReplayLevel(height){
  const value=Math.round(height*10)/10;
  return value<0?'深度 '+(-value):value>0?'高度 +'+value:'海面 0';
}

const renderer=()=>import('./tactical-gl.js?v=5930r412');

// Advance only across newly reached impact thresholds. The sorted copy
// never changes the order of the observed entries on either side.
export function replayRoster(cards,damageAt,apply){
  const order=damageAt?cards.map(card=>({card,at:damageAt.get(card.u.instanceId)??.7}))
    .sort((a,b)=>a.at-b.at):null;
  let cursor=0,initialized=false,previous;
  return (after,clock)=>{
    if(!order){
      if(previous!==after)for(const card of cards)apply(card,after);
      previous=after;return;
    }
    if(!initialized){
      for(const item of order){
        const reached=item.at<=clock;
        if(reached)cursor++;
        apply(item.card,reached);
      }
      initialized=true;return;
    }
    while(cursor&&order[cursor-1].at>clock)apply(order[--cursor].card,false);
    while(cursor<order.length&&order[cursor].at<=clock)apply(order[cursor++].card,true);
  };
}

function observedScene(saved,battle){
    const spatial=[],units=battle.unitIds.map(id=>saved.units.get(id));
    const forms=document.querySelector('#gazeForms')?.checked!==false;
    const observedEvents=battle.events.map(event=>{
      // Never reveal an unconfirmed hit via a water column or impact flash.
      const target=saved.units.get(event.targetId);
      return !event.blast&&['classified','shadow'].includes(target?.observationLevel)
        ?{...event,pendingImpact:true}:event;
    });
    for(const u of units){
      const sample=sampleTerrain(saved.terrain,u.x,u.y);
      const unknown=['shadow','classified'].includes(u.observationLevel);
      const height=unknown?sample.surface:(u.branch==='navy'||u.snapshot?.special)?navalHeight(u,sample):u.branch==='air'?u.altitude??80:u.altitude??sample.surface;

      const sideColor=unknown?'#b7bdcf':colors[u.side]??'#b7bdcf';
      const level=unknown?'高度未確認':formatReplayLevel(height);
      spatial.push({...u,branch:u.branch,navalKind:u.projectileState||u.branch!=="navy"?undefined:navalKind(u),form:unknown||!forms?null:gazeForm(u),symbol:spatialSymbol(u),surface:sample.surface,
        beforeStatus:u.beforeStatus,status:u.status,beforeFire:u.beforeFire,fire:u.fire,
        id:u.instanceId,x:u.x,y:u.y,heading:u.heading,z:height,name:u.name,level,color:sideColor});
      if(!unknown&&u.branch==='building'&&u.beforeLayout&&!u.beforeLayout.permanence)
        spatial.at(-1).beforeLayout=gazeForm({...u,gazeLayout:u.beforeLayout})?.layout;
    }
    const visual=replayShots(observedEvents);
    const rawShots=visual.map(event=>{
      const kind=getGuidanceKind(event.guidance)??{id:'direct'};
      return {...event,kind:kind.id,large:kind.large,underwater:kind.underwater,
        skipFlash:event.ram||['shadow','classified'].includes(saved.units.get(event.actorId).observationLevel)};
    });
    return {units,spatial,observedEvents,visual,rawShots};
}

export function mountBattleReplay(store){
  const style=document.createElement('link');style.rel='stylesheet';style.href=new URL('./battle-replay.css?v=5930r48',import.meta.url);document.head.append(style);
  const css=['engagement-film','engagement-desk'].map(name=>{
    const sheet=node('link');sheet.rel='stylesheet';
    sheet.href=new URL('./'+name+'.css?v=5930r413',import.meta.url);
    document.head.append(sheet);return sheet;
  });
  const audio=receiverAudio(),preferences={speed:1};
  let show,autoStart;
  const dialog=node('dialog');dialog.className='battle-replay';dialog.setAttribute('aria-label','戦闘リプレイ');
  const title=node('h2'),content=node('div'),header=node('header'),panel=node('section');
  panel.className='replay-frame';
  const close=button('×',leave);close.setAttribute('aria-label','集中に戻る  Esc');
  header.append(title,close);panel.append(header,content);dialog.append(panel);
  const history=engagementHistory();
  const reopen=button('直前の戦闘を再生',()=>tune(0));
  reopen.hidden=reopen.disabled=true;document.querySelector('.toolbar')?.append(reopen);
  const none=node('div'),glass=node('span','NONE');
  none.className='engagement-none';glass.translate=false;none.hidden=true;
  none.setAttribute('role','status');none.setAttribute('aria-label','交戦なし');
  none.append(glass);
  const nav=node('nav'),phase=node('span'),counter=node('button');
  nav.className='engagement-nav';nav.hidden=true;nav.setAttribute('aria-label','交戦の切替');
  phase.className='engagement-phase';counter.type='button';counter.className='engagement-count';
  counter.setAttribute('aria-live','polite');counter.setAttribute('aria-atomic','true');
  function stepButton(step,text,description){
    const b=button('',()=>tune(step));
    b.dataset.step=step;b.title=description;b.setAttribute('aria-label',description);
    const ns='http://www.w3.org/2000/svg',icon=document.createElementNS(ns,'svg'),path=document.createElementNS(ns,'path');
    icon.setAttribute('aria-hidden','true');icon.setAttribute('viewBox','0 0 24 24');
    path.setAttribute('d',step<0?'M5 5v14M17 4l-8 8 8 8':'M19 5v14M7 4l8 8-8 8');
    const label=node('span',text);icon.append(path);b.replaceChildren(...(step<0?[icon,label]:[label,icon]));return b;
  }
  const prev=stepButton(-1,'前の戦闘','前の交戦'),next=stepButton(1,'次の戦闘','次の交戦');
  const info=node('span');info.className='engagement-info';info.append(phase,counter);
  nav.append(prev,info,next);
  document.body.append(dialog,none,nav);
  const undock=mountEngagementDock(nav);
  let saved=null,frame=null,generation=0,release=null,trip=null,fade,rate,returnTo,signalRound,signalSide;
  let screen,pool={},resume,held=false,warm;
  const grids=new WeakMap();
  // Retain one engagement only, even after visiting every battle in a phase.
  let localGrid;
  function prepareGrid(record,quality,battle,limit=tiers[quality].cells){
    if(battle){
      if(localGrid?.battle===battle&&localGrid.limit===limit)return localGrid.grid;
      const points=battle.unitIds.map(id=>record.units.get(id)).filter(Boolean);
      for(const event of battle.events)if(event.blast?.center)points.push(event.blast.center);
      const grid=engagementGrid(record.terrain,points,limit);
      localGrid={battle,limit,grid};
      return grid;
    }
    const cached=grids.get(record);
    if(cached?.quality===quality)return cached.grid;
    const {terrain}=record;
    const grid=makeTerrainRenderGrid(terrain,terrainRenderWindow(terrain,null,null,tiers[quality].cells));
    grids.set(record,{quality,grid});
    return grid;
  }
  function prewarm(record){
    // Pay the module parse and terrain sampling costs outside the camera move.
    renderer().catch(()=>{}); // The player can retry a failed import.
    const work=()=>{
      warm=null;
      if(record===history.current?.record&&!trip&&!dialog.open){
        try{
          const quality=qualityTier();
          prepareGrid(record,quality,record.data.battles[0],gazeCompatibility()?76:tiers[quality].cells);
        }catch{ /* Let load() report a failure if needed. */ }
      }
    };
    warm=window.requestIdleCallback?requestIdleCallback(work):setTimeout(work,100);
  }
  function cancelWarm(){
    if(warm==null)return;
    if(window.cancelIdleCallback)cancelIdleCallback(warm);else clearTimeout(warm);
    warm=null;
  }
  function freeScreen(){
    localGrid=null;pool.dispose?.();pool={};
    screen?.replaceChildren();screen?.remove();screen=null;
  }
  const picker=mountEngagementIndex(counter,history,index=>tune(0,index),open=>{
    held=open;
    if(open)clearSignal();
    resume?.();
  });
  function stop(){
    clearTimeout(autoStart);show?.dispose();show=null;generation++;trip?.abort();trip=null;release?.();release=resume=null;
    if(frame!==null)cancelAnimationFrame(frame);
    frame=null;
  }
  const cueMs=615;
  const reduceCue=matchMedia('(prefers-reduced-motion: reduce)');
  let pulse;
  function clearSignal(){
    clearTimeout(fade);pulse?.cancel();pulse=null;none.hidden=true;
  }
  function signal(hit){
    // Fast continuous settlement can advance several empty orders inside
    // one pulse. Do not restart the punch-in on each empty receipt.
    if(!hit&&!none.hidden&&!none.classList.contains('has-combat'))return;
    clearSignal();
    glass.textContent=hit?'HIT':'NONE';
    none.classList.toggle('has-combat',hit);
    none.setAttribute('aria-label',hit?'交戦あり':'交戦なし');
    none.hidden=false;
    if(reduceCue.matches||!intensity()||!none.animate){
      fade=setTimeout(clearSignal,cueMs);return;
    }
    const anim=pulse=none.animate([
      {opacity:0,transform:'scale(1.4)'},
      {opacity:1,offset:.18,transform:'scale(1)'},
      {opacity:1,offset:.54,transform:'scale(1)'},
      {opacity:0,transform:'scale(.98)'}
    ],{duration:cueMs,easing:'ease-out',fill:'both'});
    anim.onfinish=()=>{if(pulse===anim)clearSignal()};
  }
  function indicators(){
    const entry=history.current;
    reopen.hidden=reopen.disabled=nav.hidden=!entry;
    nav.dispatchEvent(new CustomEvent('ama-review-order',{detail:entry?.record.data.phaseId??null}));
    if(!entry){picker.close();return}
    const number=n=>String(n).padStart(2,'0');
    nav.toggleAttribute('data-large',history.size>99);
    phase.textContent=getPhaseLabel(entry.record.data.phaseId);
    counter.replaceChildren(node('b',history.position<0?'—':number(entry.index+1)),node('i','/'),node('span',number(history.size)));
  }
  function leave(){
    picker.close();stop();freeScreen();
    if(dialog.open)dialog.close();
    dialog.classList.remove('tuning','presenting');
    if(nav.parentNode===dialog)document.body.append(nav);
    header.querySelector('details')?.remove();
    content.replaceChildren();saved=null;
    indicators();
    returnTo?.focus({preventScroll:true});returnTo=null;
  }
  dialog.addEventListener('cancel',e=>{e.preventDefault();if(show)show.cancel();else leave()});
  dialog.addEventListener('close',()=>{if(!dialog.open&&saved)leave()});
  dialog.addEventListener('click',e=>{if(e.target===dialog&&!show)leave()});
  dialog.addEventListener('keydown',e=>{
    if(show){show.key(e);return}
    if(saved?.preview||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||
       e.target.closest('input,select,textarea,details,[contenteditable]'))return;
    const step={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1}[e.key];
    if(step){e.preventDefault();if(!e.repeat)tune(step)}
  });
  function tune(step,index,initial=false){
    if(!history.size||saved?.preview||store.isSaving?.()||document.body.matches('.engagement-busy,.engagement-sequence'))return;
    const entry=index===undefined?history.next(step):history.select(index);
    if(!entry)return;
    const brief=!!show&&!!step;
    picker.close();cancelWarm();
    audio.unlock();stop();if(!initial)clearSignal();
    const token=generation;
    saved=entry.record;
    indicators();
    const points=engagementPoints(entry,(u,terrain)=>{
      const sample=sampleTerrain(terrain,u.x,u.y);
      return u.branch==='navy'||u.snapshot?.special?navalHeight(u,sample):
        u.branch==='air'?u.altitude??80:u.altitude??sample.surface;
    });
    dialog.classList.add('tuning','presenting');
    content.replaceChildren();
    if(!dialog.open){
      returnTo=document.activeElement;
      dialog.showModal();
    }
    dialog.focus({preventScroll:true});
    trip=new AbortController();
    function done(reached){
      if(token!==generation||!dialog.open)return;
      if(reached===false){clearSignal();leave();return}
      // A chart already on target can complete synchronously. Keep the cue
      // readable in that case without delaying a normal camera flight.
      if(initial&&pulse&&pulse.playState==='running'&&!document.hidden){
        pulse.finished.then(()=>done(true),()=>{});return;
      }
      trip=null;
      dialog.classList.remove('tuning');
      // A warm receiver can hand over directly. Do not flash the previous
      // heading or an empty shell between arriving and the first scene.
      clearSignal();
      screen??=node('div');
      const battle=entry.battle;
      show=engagementFilm({dialog,battle,brief,record:saved,store,audio,pool,screen,preferences,
        change:direction=>tune(direction),exit:leave,renderer,prepareGrid,
        spatialData:()=>observedScene(saved,battle)});
    }
    const move=new CustomEvent('ama-engagement-focus',{cancelable:true,detail:{points,signal:trip.signal,done,leadIn:duration=>leadIn(dialog,duration)}});
    if(document.dispatchEvent(move))done(true);
  }
  function play(battle,index){
    stop();const token=generation;
    title.textContent=saved.preview?saved.trialName+'試射　／　演出のみ・戦況には反映されません':'R '+saved.data.turnNumber+' · '+getPhaseLabel(saved.data.phaseId)+' · 交戦 '+(index+1)+' / '+saved.data.battles.length;
    const journalMenu=header.querySelector('details');
    if(journalMenu)journalMenu.open=false;
    if(!saved.preview&&!journalMenu&&store.getRoundBattleReportStatus?.().rounds.length)
      header.insertBefore(roundJournal(store),close);
    content.className='replay-player';content.replaceChildren();
    const {units,spatial,observedEvents,visual,rawShots}=observedScene(saved,battle);
    const layout=node('div');layout.className='replay-layout';
    const left=node('aside'),right=node('aside'),center=node('div');center.className='replay-map';
    layout.append(left,center,right);content.append(layout);
    const cards=[];
    screen??=node('div');screen.className='replay-screen';
    screen.style.visibility='hidden';
    screen.setAttribute('role','img');screen.setAttribute('aria-label','遥望の戦闘映像');
    const status=node('div');status.className='replay-loading';status.setAttribute('role','status');
    center.append(screen,status);
    function column(aside,title){
      const list=node('div'),feed=node('div');
      list.className='replay-roster';feed.className='replay-feed';
      aside.append(node('strong',title),list,node('strong','戦闘記録'),feed);
      return {list,feed};
    }
    const own=column(left,'観察側'),other=column(right,'相手側');
    for(const [i,u] of units.entries()){
      const {level,color:sideColor}=spatial[i];
      const unknown=['shadow','classified'].includes(u.observationLevel);
      const card=node('div');card.className='replay-unit';card.style.setProperty('--unit-tint',sideColor);
      const hp=node('span'),identity=node('div');
      const closeUp=spatial[i].form?.layout?.plan?button(u.name,()=>viewer?.inspect(u.instanceId)):null;
      if(closeUp){
        closeUp.className='replay-inspect';closeUp.title='この部隊を拡大';
        closeUp.setAttribute('aria-label',u.name+'を拡大');
      }
      identity.append(node('small',unknown?'':u.formation),closeUp??node('strong',u.name),node('small',level),hp);
      card.append(unknown?node('span','？'):counterIcon(u),identity);
      (u.side===saved.side?own:other).list.append(card);cards.push({u,hp,closeUp});
    }
    if(!own.list.childElementCount)own.list.append(node('p','観察側の参加なし'));
    if(!other.list.childElementCount)other.list.append(node('p','相手側の参加なし'));
    const {shots,last:lastArrival,staggered,resultClock,mass,mainMs,launchClock}=planSalvo(rawShots,spatial,visual);
    // The scrubber spans the last active impact even with motion effects disabled.
    const damageAt=new Map();
    if(mass)for(const e of observedEvents){
      if(!e.hits||e.pendingImpact)continue;
      const at=resultClock(e)??.7;
      damageAt.set(e.targetId,Math.max(damageAt.get(e.targetId)??0,at));
    }
    if(mass)for(const u of spatial){
      const at=damageAt.get(u.id);
      if(at!==undefined)u.replayHitMs=at<.7?at*1242/.7:1242+(at-.7)*1058/.3;
    }
    const journal=mountJournal(own.feed,other.feed,journalEntries(observedEvents,saved.units,saved.side,resultClock,launchClock));
    const beam=shots.some(shot=>shot.kind==='ray'&&!shot.skipFlash);
    const controls=node('div');controls.className='replay-controls';
    const state=node('span'),speed=node('select');speed.setAttribute('aria-label','再生速度');
    for(const rate of [0.5,1,2,4])speed.add(new Option(rate+'×',String(rate)));speed.value=saved.preview?'1':rate??(staggered?'1':'2');
    speed.onchange=()=>{if(!saved.preview)rate=speed.value};
    const seek=node('input');seek.type='range';seek.min='0';seek.max='1000';seek.value='0';seek.setAttribute('aria-label','再生位置');
    // Only the residue beyond the last active frame is optional.
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const end=mainMs+(reduced.matches||!intensity()?0:(mass?0:lastArrival-1242)+residueTail(shots,new Map(spatial.map(u=>[u.id,u.z]))));
    let elapsed=0,last=null,paused=false,viewer=null;
    const home=button('視点リセット',()=>viewer?.home());
    const pause=button('一時停止',()=>{
      if(elapsed>=end){restart.click();return;}
      paused=!paused;pause.textContent=paused?'再生':'一時停止';last=null;
      if(!paused)schedule();
    });
    const restart=button('最初から',()=>{elapsed=0;paused=false;pause.textContent='一時停止';last=null;paint();schedule();});
    seek.oninput=()=>{
      elapsed=Number(seek.value)===1000?end:Number(seek.value)*mainMs/1000;
      pause.textContent=elapsed>=end?'もう一度':paused?'再生':'一時停止';
      last=null;paint();schedule();
    };
    const back=button(saved.preview?'演習に戻る':'地図に戻る',leave);
    controls.append(pause,restart,speed,seek,state,home,back);
    const hint=node('small');
    content.append(hint,controls);

    // Wait for a real 3D frame before starting the clock. A context loss
    // resumes from the same observed records and time, even while paused.
    const current=()=>token===generation&&dialog.open;
    function ready(value){
      for(const control of [home,pause,restart,speed,seek])control.disabled=!value;
      for(const {closeUp} of cards)if(closeUp)closeUp.disabled=!value;
      status.hidden=value;
      last=null;
    }
    let contextEvents;
    function discard(){
      contextEvents?.abort();
      const old=viewer;viewer=null;
      old?.dispose();
    }
    resume=()=>{last=null;if(!held)schedule()};
    function visibility(){
      last=null;
      if(!document.hidden)schedule();
    }
    document.addEventListener('visibilitychange',visibility);
    release=()=>{document.removeEventListener('visibilitychange',visibility);discard()};
    function failed(error){
      if(!current())return;
      console.warn('3D replay',error);
      discard();freeScreen();ready(false);hint.textContent='';
      status.replaceChildren(node('span','遥望の映像を読み込めませんでした。'),button('再試行',()=>load(true)));
    }
    async function load(forceCPU=false){
      if(!current())return;
      ready(false);discard();
      if(forceCPU||!screen){
        const target=screen??node('div');freeScreen();
        screen=target;screen.className='replay-screen';center.prepend(screen);
      }
      status.textContent=forceCPU?'互換 3D に切り替えています…':'遥望の映像を読み込んでいます…';
      hint.textContent='';
      try{
        const {play}=await renderer();
        if(!current())return;
        const {terrain,environment}=saved;
        const quality=qualityTier();
        const grid=prepareGrid(saved,quality);
        const weather={...weatherScene(environment,terrain,true),
          showEffects:!!document.querySelector('#wxEffects')?.checked,day:environment?.day,time:environment?.time??'12:00'};
        viewer=play(screen,grid,spatial,shots,weather,receiverStrength(),quality,forceCPU||gazeCompatibility(),intensity(),pool);
        const canvas=screen.querySelector('canvas[data-backend]');
        const software=canvas?.dataset.backend==='cpu';
        contextEvents=new AbortController();
        if(!software)canvas?.addEventListener('webglcontextlost',()=>{
          if(current()&&screen.contains(canvas))load(true);
        },{once:true,signal:contextEvents.signal});
        hint.textContent=(software?'互換 3D　·　':'')+
          (cards.some(c=>c.closeUp)?'部隊名で拡大　/　':'')+'ドラッグで回転　/　右ドラッグで移動　/　ホイールで拡大・縮小';
        ready(true);paint();screen.style.visibility='';schedule();
      }catch(error){
        if(!current())return;
        if(!forceCPU){load(true);return}
        failed(error);
      }
    }

    // The roster is a before/after snapshot. Thousands of text nodes need
    // updating only when crossing the impact threshold (in either direction).
    function applyDamage(card,settled){
        const {u,hp}=card;
        if(['shadow','classified'].includes(u.observationLevel))return;
        const value=settled?u.afterHp:u.beforeHp;
        const health=Number.isFinite(value)?'耐性 '+value:'耐性 未確認';
        const damage=settled&&u.status?(navalLossLabel(u,u.status)??{intact:'健全',operational:'健全',light:'小破',rebuilding:'再建中',sunk:'沈没',destroyed:'撃破',impacted:'着弾',heavy:'大破',moderate:'中破',sinking:'沈没寸前'}[u.status]??u.status):'';
        const text=damage?health+' · '+damage:health;
        if(hp.textContent!==text)hp.textContent=text;
    }
    const showDamage=replayRoster(cards,mass?damageAt:null,applyDamage);
    function paint(){
      const t=Math.min(1,elapsed/mainMs);
      const position=String(Math.round(t*1000));
      const progress=elapsed>=end?'再生終了':t>=1?'100%':Math.round(t*100)+'%';
      if(seek.value!==position)seek.value=position;
      if(state.textContent!==progress)state.textContent=progress;
      const clock=elapsed<1242?elapsed*.7/1242:.7+(elapsed-1242)*.3/1058;
      showDamage(elapsed>=Math.max(1403,lastArrival),clock);
      journal(clock);
      const tail=elapsed>=end?Infinity:Math.max(0,elapsed-2300)/1000;
      viewer?.paint(Math.min(1,clock),tail);
    }
    function schedule(){
      if(frame===null&&current()&&viewer&&!paused&&!held&&elapsed<end&&!document.hidden)frame=requestAnimationFrame(tick);
    }
    function tick(now){
      frame=null;
      if(!current()||!viewer||paused||held||document.hidden)return;
      if(last!==null){
        if(elapsed>=mainMs&&now-last<40&&elapsed<end){schedule();return}
        const delta=(now-last)*Number(speed.value);
        elapsed=elapsed<mainMs?advanceReplay(elapsed,delta,true,reduced.matches,beam,mainMs):
          reduced.matches?end:Math.min(end,elapsed+delta);
      }
      last=now;paint();
      if(elapsed>=end)pause.textContent='もう一度';
      schedule();
    }
    load();
  }
  function clearOrder(keepEmpty=false){
    cancelWarm();clearTimeout(autoStart);
    if(!keepEmpty||none.classList.contains('has-combat'))clearSignal();
    picker.close();
    history.clear();
    if(dialog.open||saved)leave();else indicators();
  }
  const unsubscribe=store.subscribe(()=>{
    const scene=store.getSceneSnapshot(),side=scene.controls.observationSide;
    if(history.sync(scene.turn.number,side,scene.turn.phaseId)||saved&&saved.side!==side||
       history.size&&(scene.revision!==history.current.record.revision||store.getSimulationStatus().ended)){
      clearOrder();
    }
    if(scene.turn.number!==signalRound||side!==signalSide)clearSignal();
  });
  return {
    clearOrder,
    preview(data,terrain,trialName='主砲'){
      if(dialog.open||!data.battles.length)return;
      clearSignal();
      const scene=store.getSceneSnapshot();
      saved={preview:true,trialName,data,terrain,environment:scene.environment,side:scene.controls.observationSide,units:new Map(data.units.map(u=>[u.instanceId,u]))};
      dialog.showModal();play(data.battles[0],0);
    },
    open(data,terrain){
      const scene=store.getSceneSnapshot();
      clearOrder(!data.battles.length&&isNumberedOrder(data.phaseId)&&document.body.classList.contains('engagement-sequence'));
      if(data.turnNumber!==scene.turn.number||!isNumberedOrder(data.phaseId)||
          store.getSimulationStatus().ended)return;
      const side=scene.controls.observationSide;
      signalRound=scene.turn.number;signalSide=side;
      if(data.battles.length){
        const record={data,terrain,environment:scene.environment,side,revision:scene.revision,
          planningPhase:scene.turn.phaseId,units:new Map(data.units.map(u=>[u.instanceId,u]))};
        history.add(record);
        indicators();prewarm(record);
        // Wait for the settlement lock and continuous-order loop to finish.
        // A later order or side switch must cancel the pending handoff.
        const start=()=>{
          if(history.current?.record!==record||dialog.open||history.position>=0)return;
          if(store.isSaving?.()||document.body.matches('.engagement-busy,.engagement-sequence')){
            autoStart=setTimeout(start,80);return;
          }
          tune(0,0,true);
        };
        autoStart=setTimeout(start,reduceCue.matches||!intensity()?cueMs:110);
      }
      signal(!!data.battles.length);
    },
    destroy(){
      picker.destroy();stop();freeScreen();cancelWarm();clearSignal();undock();unsubscribe();history.clear();saved=null;
      dialog.remove();nav.remove();none.remove();reopen.remove();style.remove();css.forEach(link=>link.remove());audio.destroy();
    }
  };
}
