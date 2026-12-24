import {residueTail} from './combat-residue.js';
import {advanceReplay} from './replay-clock.js?v=5924';
import {intensity,receiverStrength,tiers,qualityTier} from './visual-settings.js?v=5920';
import {weatherScene} from './weather-map.js?v=5918';
import {makeTerrainRenderGrid,terrainRenderWindow} from './terrain-render-grid.js?v=595';
import {navalLossLabel} from './naval-kind.js?v=catalog-layout-2';
import {replayShots} from './battle-replay-data.js?v=5924';
import {planSalvo} from './representative-salvo.js?v=5924';
import {spatialSymbol,gazeForm} from './unit-icon-renderer.js?v=5922';
import {journalEntries,mountJournal,roundJournal} from './replay-journal.js?v=5924';
import {counterIcon} from './formation-board.js';
import {getGuidanceKind} from './weapon-profile-runtime.js?v=visual-support-bridge-1';
import {getPhaseLabel} from './simulation-rulebook.js?v=5918';
import {sampleTerrain} from './terrain-data.js';
import {navalHeight,navalKind} from './naval-kind.js?v=catalog-layout-2';

const node=(tag,text='')=>Object.assign(document.createElement(tag),{textContent:text});
function button(text,action){const b=node('button',text);b.type='button';b.onclick=action;return b;}
const colors={ally:'#48dfff',enemy:'#ff9b65',neutral:'#ffe354'};

export function formatReplayLevel(height){
  const value=Math.round(height*10)/10;
  return value<0?'深度 '+(-value):value>0?'高度 +'+value:'海面 0';
}

export function mountBattleReplay(store){
  const style=document.createElement('link');style.rel='stylesheet';style.href=new URL('./battle-replay.css?v=5924',import.meta.url);document.head.append(style);
  const dialog=node('dialog');dialog.className='battle-replay';dialog.setAttribute('aria-label','戦闘リプレイ');
  const title=node('h2'),content=node('div'),header=node('header');
  const close=button('×',()=>dialog.close());close.setAttribute('aria-label','この段階の再生を終了');
  header.append(title,close);dialog.append(header,content);document.body.append(dialog);
  const reopen=button('直前の戦闘を再生',()=>{if(saved){showList();dialog.showModal();}});
  reopen.disabled=true;document.querySelector('.toolbar')?.append(reopen);
  let saved=null,frame=null,generation=0;
  let release=null;
  function stop(){generation++;release?.();release=null;if(frame!==null)cancelAnimationFrame(frame);frame=null;}
  let prior=null;
  dialog.addEventListener('close',()=>{
    if(dialog.open)return;
    stop();content.replaceChildren();
    if(saved?.preview){saved=prior;prior=null}
  });
  function showList(){
    stop();content.className='replay-list';content.replaceChildren();
    const label = node('span','戦闘一覧');
    label.className = 'station-heading';
    title.replaceChildren(label, ' · R'+saved.data.turnNumber+' · '+getPhaseLabel(saved.data.phaseId));
    content.append(roundJournal(store));
    content.append(node('p','再生する交戦を選択してください。×で地図に戻ります。'));
    if(!saved.data.battles.length)content.append(node('p','この段階に表示できる交戦はありません。'));
    saved.data.battles.forEach((battle,index)=>{
      const participants=battle.unitIds.map(id=>saved.units.get(id));
      const entry=button('',()=>play(battle,index));
      entry.className='replay-entry';
      const names=participants.map(u=>u?.name??'未識別').join(' ・ ');
      entry.title=names;
      const group=node('span','');
      group.append(node('strong',names),node('small',participants.length+' 部隊　／　'+replayShots(battle.events).length+' 攻撃'));
      entry.append(node('b',String(index+1).padStart(2,'0')),group,node('em','▶　再生'));
      content.append(entry);
    });
  }
  function play(battle,index){
    stop();const token=generation;
    title.textContent=saved.preview?saved.trialName+'試射　／　演出のみ・戦況には反映されません':getPhaseLabel(saved.data.phaseId)+' · 交戦 '+(index+1);
    content.className='replay-player';content.replaceChildren();
    const units=battle.unitIds.map(id=>saved.units.get(id));
    const layout=node('div');layout.className='replay-layout';
    const left=node('aside'),right=node('aside'),center=node('div');center.className='replay-map';
    layout.append(left,center,right);content.append(layout);
    const cards=[],spatial=[];
    const screen=node('div');screen.className='replay-screen';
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
      spatial.push({...u,branch:u.branch,navalKind:u.projectileState||u.branch!=="navy"?undefined:navalKind(u),form:unknown||document.querySelector('#gazeForms')?.checked===false?null:gazeForm(u),symbol:spatialSymbol(u),surface:sample.surface,
        beforeStatus:u.beforeStatus,status:u.status,beforeFire:u.beforeFire,fire:u.fire,
        id:u.instanceId,x:u.x,y:u.y,heading:u.heading,z:height,name:u.name,level,color:sideColor});
      const card=node('div');card.className='replay-unit';card.style.setProperty('--unit-tint',sideColor);
      const hp=node('span'),identity=node('div');
      const closeUp=spatial.at(-1).form?.layout?.plan?button(u.name,()=>viewer?.inspect(u.instanceId)):null;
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
    const visual=replayShots(observedEvents);
    const rawShots=visual.map(event=>{
      const kind=getGuidanceKind(event.guidance)??{id:'direct'};
      return {...event,kind:kind.id,large:kind.large,underwater:kind.underwater,
        skipFlash:event.ram||['shadow','classified'].includes(saved.units.get(event.actorId).observationLevel)};
    });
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
    for(const rate of [0.5,1,2,4])speed.add(new Option(rate+'×',String(rate)));speed.value=saved.preview||staggered?'1':'2';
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
    const back=saved.preview?button('演習に戻る',()=>dialog.close()):button('戦闘一覧に戻る',showList);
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
    function discard(){
      const old=viewer;viewer=null;
      old?.dispose();screen.replaceChildren();
    }
    function visibility(){
      last=null;
      if(!document.hidden)schedule();
    }
    document.addEventListener('visibilitychange',visibility);
    release=()=>{document.removeEventListener('visibilitychange',visibility);discard()};
    function failed(error){
      if(!current())return;
      console.warn('3D replay',error);
      discard();ready(false);hint.textContent='';
      status.replaceChildren(node('span','遥望の映像を読み込めませんでした。'),button('再試行',()=>load(true)));
    }
    async function load(forceCPU=false){
      if(!current())return;
      ready(false);discard();
      status.textContent=forceCPU?'互換 3D に切り替えています…':'遥望の映像を読み込んでいます…';
      hint.textContent='';
      try{
        const {play}=await import('./tactical-gl.js?v=5924');
        if(!current())return;
        const {terrain,environment}=saved;
        const quality=qualityTier();
        const grid=makeTerrainRenderGrid(terrain,terrainRenderWindow(terrain,null,null,tiers[quality].cells));
        const weather={...weatherScene(environment,terrain,true),
          showEffects:!!document.querySelector('#wxEffects')?.checked,day:environment?.day,time:environment?.time??'12:00'};
        viewer=play(screen,grid,spatial,shots,weather,receiverStrength(),quality,forceCPU,intensity());
        const canvas=screen.querySelector('canvas[data-backend]');
        const software=canvas?.dataset.backend==='cpu';
        if(!software)canvas?.addEventListener('webglcontextlost',()=>{
          if(current()&&screen.contains(canvas))load(true);
        },{once:true});
        hint.textContent=(software?'互換 3D　·　':'')+
          (cards.some(c=>c.closeUp)?'部隊名で拡大　/　':'')+'ドラッグで回転　/　右ドラッグで移動　/　ホイールで拡大・縮小';
        ready(true);paint();schedule();
      }catch(error){
        if(!current())return;
        if(!forceCPU){load(true);return}
        failed(error);
      }
    }

    // The roster is a before/after snapshot. Thousands of text nodes need
    // updating only when crossing the impact threshold (in either direction).
    let applied;
    function showDamage(after,clock){
      if(!mass&&applied===after)return;
      applied=after;
      for(const card of cards){
        const {u,hp}=card;
        const settled=mass?clock>=(damageAt.get(u.instanceId)??.7):after;
        if(card.applied===settled)continue;
        card.applied=settled;
        if(['shadow','classified'].includes(u.observationLevel)){hp.textContent='';continue}
        const value=settled?u.afterHp:u.beforeHp;
        const health=Number.isFinite(value)?'耐性 '+value:'耐性 未確認';
        const damage=settled&&u.status?(navalLossLabel(u,u.status)??{intact:'健全',operational:'健全',light:'小破',rebuilding:'再建中',sunk:'沈没',destroyed:'撃破',impacted:'着弾',heavy:'大破',moderate:'中破',sinking:'沈没寸前'}[u.status]??u.status):'';
        const text=damage?health+' · '+damage:health;
        if(hp.textContent!==text)hp.textContent=text;
      }
    }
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
      if(frame===null&&current()&&viewer&&!paused&&elapsed<end&&!document.hidden)frame=requestAnimationFrame(tick);
    }
    function tick(now){
      frame=null;
      if(!current()||!viewer||paused||document.hidden)return;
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
  const unsubscribe=store.subscribe(()=>{
    if(saved&&store.getSceneSnapshot().controls.observationSide!==saved.side){stop();dialog.close();saved=prior=null;reopen.disabled=true;}
  });
  return {
    preview(data,terrain,trialName='主砲'){
      if(dialog.open||!data.battles.length)return;
      prior=saved;
      const scene=store.getSceneSnapshot();
      saved={preview:true,trialName,data,terrain,environment:scene.environment,side:scene.controls.observationSide,units:new Map(data.units.map(u=>[u.instanceId,u]))};
      dialog.showModal();play(data.battles[0],0);
    },
    open(data,terrain){
      saved={data,terrain,environment:store.getSceneSnapshot().environment,side:store.getSceneSnapshot().controls.observationSide,units:new Map(data.units.map(u=>[u.instanceId,u]))};
      reopen.disabled=false;showList();if(!dialog.open)dialog.showModal();
    },
    destroy(){stop();unsubscribe();dialog.remove();reopen.remove();style.remove();}
  };
}
