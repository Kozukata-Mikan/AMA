import {weatherScene} from './weather-map.js';
import {makeTerrainRenderGrid} from './terrain-render-grid.js';
import {navalLossLabel} from './naval-kind.js?v=catalog-layout-2';
import {replayShots} from './battle-replay-data.js?v=225';
import {spatialSymbol} from './unit-icon-renderer.js?v=225';
import {journalEntries,mountJournal,roundJournal} from './replay-journal.js?v=225';
import {counterIcon} from './formation-board.js';
import {getGuidanceKind} from './weapon-profile-runtime.js?v=visual-support-bridge-1';
import {getPhaseLabel} from './simulation-rulebook.js?v=visual-support-bridge-1';
import {projectMap} from './map-display.js?v=day-catalog-pas-1';
import {sampleTerrain} from './terrain-data.js';
import {navalHeight,navalKind} from './naval-kind.js?v=catalog-layout-2';

const ns='http://www.w3.org/2000/svg';
const node=(tag,text='')=>Object.assign(document.createElement(tag),{textContent:text});
function button(text,action){const b=node('button',text);b.type='button';b.onclick=action;return b;}
function svgNode(tag,attrs={}){
  const n=document.createElementNS(ns,tag);
  for(const [key,value] of Object.entries(attrs))n.setAttribute(key,String(value));
  return n;
}
const colors={ally:'#75cfff',enemy:'#ff926c',neutral:'#ddd5a2'};

export function mountBattleReplay(store){
  const style=document.createElement('link');style.rel='stylesheet';style.href=new URL('./battle-replay.css?v=222',import.meta.url);document.head.append(style);
  const dialog=node('dialog');dialog.className='battle-replay';dialog.setAttribute('aria-label','戦闘リプレイ');
  const title=node('h2'),content=node('div'),header=node('header');
  const close=button('×',()=>dialog.close());close.setAttribute('aria-label','この段階の再生を終了');
  header.append(title,close);dialog.append(header,content);document.body.append(dialog);
  const reopen=button('直前の戦闘を再生',()=>{if(saved){showList();dialog.showModal();}});
  reopen.disabled=true;document.querySelector('.toolbar')?.append(reopen);
  let saved=null,frame=null,generation=0;
  let release=null;
  function stop(){generation++;release?.();release=null;if(frame!==null)cancelAnimationFrame(frame);frame=null;}
  dialog.addEventListener('close',stop);
  function captureMap(){
    const group=svgNode('g');
    for(const id of ['gridLayer','terrainLayer']){
      const original=document.getElementById(id);
      if(original)group.append(original.cloneNode(true));
    }
    for(const el of group.querySelectorAll('[id]'))el.removeAttribute('id');
    return group;
  }
  function showList(){
    stop();content.className='replay-list';content.replaceChildren();
    title.textContent='戦闘一覧 · R'+saved.data.turnNumber+' · '+getPhaseLabel(saved.data.phaseId);
    content.append(roundJournal(store));
    content.append(node('p','再生する交戦を選択してください。×で地図に戻ります。'));
    if(!saved.data.battles.length)content.append(node('p','この段階に表示できる交戦はありません。'));
    saved.data.battles.forEach((battle,index)=>{
      const participants=battle.unitIds.map(id=>saved.units.get(id));
      const entry=button('',()=>play(battle,index));
      entry.className='replay-entry';
      entry.append(node('strong',participants.map(u=>u.name).join(' ・ ')),node('span',replayShots(battle.events).length+' 攻撃　'+participants.length+' ユニット　▶ 再生'));
      content.append(entry);
    });
  }
  function play(battle,index){
    stop();const token=generation;
    title.textContent=getPhaseLabel(saved.data.phaseId)+' · 交戦 '+(index+1);
    content.className='replay-player';content.replaceChildren();
    const units=battle.unitIds.map(id=>saved.units.get(id));
    const layout=node('div');layout.className='replay-layout';
    const left=node('aside'),right=node('aside'),center=node('div');center.className='replay-map';
    const map=svgNode('svg',{'aria-label':'交戦地点','role':'img'});
    map.append(saved.map.cloneNode(true));center.append(map);
    layout.append(left,center,right);content.append(layout);
    const points=new Map(),cards=[],spatial=[];
    function column(aside,title){
      const list=node('div'),feed=node('div');
      list.className='replay-roster';feed.className='replay-feed';
      aside.append(node('strong',title),list,node('strong','戦闘記録'),feed);
      return {list,feed};
    }
    const own=column(left,'観察側'),other=column(right,'相手側');
    const journal=mountJournal(own.feed,other.feed,journalEntries(battle.events,saved.units,saved.side));
    for(const u of units){
      const sample=sampleTerrain(saved.terrain,u.x,u.y);
      const height=u.branch==='navy'?navalHeight(u,sample):u.branch==='air'?u.altitude??80:u.altitude??sample.surface;
      points.set(u.instanceId,projectMap(u.x,u.y,height));
      const level=height<0?'深度 '+(-height):height>0?'高度 +'+height:'海面 0';
      spatial.push({branch:u.branch,navalKind:u.projectileState||u.branch!=="navy"?undefined:navalKind(u),symbol:spatialSymbol(u),surface:sample.surface,
        beforeStatus:u.beforeStatus,status:u.status,beforeFire:u.beforeFire,fire:u.fire,
        id:u.instanceId,x:u.x,y:u.y,heading:u.heading,z:height,name:u.name,level,color:colors[u.side]});
      const card=node('div');card.className='replay-unit';card.style.borderColor=colors[u.side];
      const hp=node('span'),identity=node('div');
      identity.append(node('small',u.formation),node('strong',u.name),node("small",level),hp);
      card.append(counterIcon(u),identity);
      (u.side===saved.side?own:other).list.append(card);cards.push({u,hp});
    }
    if(!own.list.childElementCount)own.list.append(node('p','観察側の参加なし'));
    if(!other.list.childElementCount)other.list.append(node('p','相手側の参加なし'));
    const visual=replayShots(battle.events);
    const positions=[...points.values()];
    const epicenter=({x,y,z})=>projectMap(x,y,z);
    for(const {blast} of visual)if(blast)positions.push(epicenter(blast.center));
    const x0=Math.min(...positions.map(p=>p.x)),x1=Math.max(...positions.map(p=>p.x));
    const y0=Math.min(...positions.map(p=>p.y)),y1=Math.max(...positions.map(p=>p.y));
    const span=Math.max(x1-x0,y1-y0,120),padding=span*.3;
    const bounds={x:x0-padding,y:y0-padding,width:x1-x0+padding*2,height:y1-y0+padding*2};
    map.setAttribute('viewBox',[bounds.x,bounds.y,bounds.width,bounds.height].join(' '));
    const scale=span/400;
    for(const u of units){
      const p=points.get(u.instanceId),marker=svgNode('g',{transform:'translate('+p.x+' '+p.y+')'});
      const symbol=['shadow','classified'].includes(u.observationLevel)?svgNode('svg',{viewBox:'-20 -20 40 40'}):counterIcon(u);
      if(['shadow','classified'].includes(u.observationLevel)){const label=svgNode('text',{x:0,y:7,'text-anchor':'middle',fill:'#ddd','font-size':24});label.textContent='?';symbol.append(label);}
      symbol.setAttribute('x',-12*scale);symbol.setAttribute('y',-14*scale);
      symbol.setAttribute('width',24*scale);symbol.setAttribute('height',28*scale);
      symbol.style.color=colors[u.side];
      marker.append(symbol);
      const name=svgNode('text',{y:20*scale,'text-anchor':'middle','font-size':11*scale,fill:'#fff'});
      name.textContent=u.name;marker.append(name);map.append(marker);
    }
    const effects=svgNode('g',{'pointer-events':'none'});map.append(effects);
    const shots=visual.map(event=>{
      const a=points.get(event.actorId),b=event.blast?epicenter(event.blast.center):points.get(event.targetId),kind=getGuidanceKind(event.guidance)??{id:'direct'};
      const line=svgNode('path',{fill:'none',stroke:kind.underwater?'#73e7fa':kind.id==='ray'?'#dca5ff':'#ffd98c','stroke-width':2*scale,opacity:.8});
      const dot=svgNode('g');
      if(['radar','computer'].includes(kind.id))dot.append(svgNode('path',{d:'M 7 0 L -5 -3 L -2 0 L -5 3 Z',fill:'#fff6c6'}));
      else if(kind.id==='inertial')dot.append(svgNode('ellipse',{rx:3,ry:6,fill:'#ffe5a1',stroke:'#fff'}));
      else dot.append(svgNode('path',{d:'M -7 0 L 3 0',stroke:kind.underwater?'#d6ffff':'#fff6c6','stroke-width':2}));
      const burst=svgNode('circle',{cx:b.x,cy:b.y,r:0,fill:'none',stroke:event.blast?'#ffd58c':event.hits?'#ffad55':'#9db8c9','stroke-width':2*scale});
      if(event.blast) {
        const mark=svgNode('path',{d:'M -7 0 H 7 M 0 -7 V 7',stroke:'#ffcc74','stroke-width':1.5,transform:'translate('+b.x+' '+b.y+') scale('+scale+')'});
        effects.append(mark);
      }
      effects.append(line,dot,burst);
      return {event,a,b,kind,line,dot,burst};
    });
    const controls=node('div');controls.className='replay-controls';
    const state=node('span'),speed=node('select');speed.setAttribute('aria-label','再生速度');
    for(const rate of [0.5,1,2,4])speed.add(new Option(rate+'×',String(rate)));speed.value='2';
    const seek=node('input');seek.type='range';seek.min='0';seek.max='1000';seek.value='0';seek.setAttribute('aria-label','再生位置');
    let elapsed=0,last=null,paused=false;
    const pause=button('一時停止',()=>{paused=!paused;pause.textContent=paused?'再生':'一時停止';last=null;if(!paused)schedule();});
    const restart=button('最初から',()=>{elapsed=0;paused=false;pause.textContent='一時停止';last=null;schedule();});
    seek.oninput=()=>{elapsed=Number(seek.value)*6;last=null;paint();if(!paused)schedule();};
    controls.append(pause,restart,speed,seek,state,button('戦闘一覧に戻る',showList));content.append(controls);
    let viewer=null,ready=false;
    const screen=node('div'),hint=node('small','3D 戦術図を読み込み中…');
    screen.style.cssText='position:absolute;inset:0';
    const home=button('視点リセット',()=>viewer?.home()),grid=button('グリッド',()=>viewer?.grid());
    home.hidden=grid.hidden=true;
    controls.prepend(home,grid);
    content.insertBefore(hint,controls);
    function start(){
      if(token!==generation||ready||!dialog.open)return;
      ready=true;
      if(viewer){
        map.remove();home.hidden=grid.hidden=false;
        hint.textContent='3D 戦術図 · ドラッグで回転 / 右ドラッグで移動 / ホイールで拡大・縮小 · 高度・深度は Z 値';
      }else{
        screen.remove();
        hint.textContent='3D 表示を利用できないため、平面図で再生しています。';
      }
      last=null;paint();if(!paused)schedule();
    }
    const timeout=setTimeout(start,12000);
    release=()=>{clearTimeout(timeout);viewer?.dispose();screen.remove();};
    center.append(screen);
    import('./tactical-gl.js?v=420').then(({play})=>{
      if(token!==generation||ready)return;
      try {
        viewer=play(screen,makeTerrainRenderGrid(saved.terrain),spatial,shots.map(({event,kind})=>({
          ...event,kind:kind.id,
          skipFlash:['shadow','classified'].includes(saved.units.get(event.actorId).observationLevel)||event.weapon==='体当たり',
          underwater:kind.underwater||/[（(]水下[）)]/.test(event.guidance),large:kind.large
        })),document.querySelector('#wxEffects')?.checked?weatherScene(saved.environment,saved.terrain):null);
      } catch(error){console.warn('3D replay',error);}
      clearTimeout(timeout);start();
    }).catch(start);
    function paint(){
      const t=Math.min(1,elapsed/6000),flight=Math.min(1,t/.7),impact=Math.max(0,(t-.7)/.3);
      seek.value=String(Math.round(t*1000));state.textContent=t>=1?'再生終了':Math.round(t*100)+'%';
      for(const {u,hp} of cards){
        const value=t>=.75?u.afterHp:u.beforeHp;
        hp.textContent=Number.isFinite(value)?'耐性 '+value:'耐性 未確認';
        if(t>=.75&&u.status)hp.textContent+=' · '+(navalLossLabel(u,u.status)??{intact:'健全',operational:'健全',light:'小破',rebuilding:'再建中',sunk:'沈没',destroyed:'撃破',heavy:'大破',moderate:'中破',sinking:'沈没寸前'}[u.status]??u.status);
      }
      journal(t);
      if(viewer){viewer.paint(t);return;}
      for(const s of shots){
        const {a,b,kind,line,dot,burst}=s;
        const bend=kind.underwater?0:['lobbed','inertial'].includes(kind.id)?-span*.22:['radar','computer'].includes(kind.id)?span*.08:0;
        const cx=(a.x+b.x)/2,cy=(a.y+b.y)/2+bend;
        const x=(1-flight)**2*a.x+2*(1-flight)*flight*cx+flight**2*b.x;
        const y=(1-flight)**2*a.y+2*(1-flight)*flight*cy+flight**2*b.y;
        line.setAttribute('d','M '+a.x+' '+a.y+' Q '+cx+' '+cy+' '+b.x+' '+b.y);
        line.setAttribute('stroke-dasharray',kind.underwater?8*scale+' '+5*scale:kind.id==='direct'?3*scale+' '+12*scale:'none');
        line.setAttribute('stroke-dashoffset',String(-elapsed*.05*scale));
        line.setAttribute('opacity',String(kind.id==='ray'?(t<.7?.65+.25*Math.sin(elapsed*.02):0):t<.7?.3:0));
        const angle=Math.atan2(2*(1-flight)*(cy-a.y)+2*flight*(b.y-cy),2*(1-flight)*(cx-a.x)+2*flight*(b.x-cx))*180/Math.PI;
        dot.setAttribute('transform','translate('+x+' '+y+') rotate('+angle+') scale('+scale+')');dot.setAttribute('opacity',String(t<.7&&kind.id!=='ray'?1:0));
        burst.setAttribute('r',String(s.event.blast?s.event.blast.radius*Math.sqrt(impact):(s.event.hits?24:12)*scale*impact));
        burst.setAttribute('opacity',String(impact>0&&!s.event.pendingImpact?1-impact:0));
      }

    }
    function schedule(){if(ready&&frame===null&&dialog.open)frame=requestAnimationFrame(tick);}
    function tick(now){
      frame=null;
      if(token!==generation||!dialog.open)return;
      if(last!==null&&!paused)elapsed=Math.min(6000,elapsed+(now-last)*Number(speed.value));
      last=now;paint();if(!paused&&elapsed<6000)schedule();
    }
    paint();
  }
  const unsubscribe=store.subscribe(()=>{
    if(saved&&store.getSceneSnapshot().controls.observationSide!==saved.side){stop();dialog.close();saved=null;reopen.disabled=true;}
  });
  return {
    captureMap,
    open(data,map,terrain){
      saved={data,map,terrain,environment:store.getSceneSnapshot().environment,side:store.getSceneSnapshot().controls.observationSide,units:new Map(data.units.map(u=>[u.instanceId,u]))};
      reopen.disabled=false;showList();if(!dialog.open)dialog.showModal();
    },
    destroy(){stop();unsubscribe();dialog.remove();reopen.remove();style.remove();}
  };
}
