import {trained,trainingNames} from '../js/army-training.js';
import {armySections,ARMY_TYPES,normalizeArmy} from '../js/army.js';
import {parseShipEndurance} from './ship-runtime.js';
import {groundRoute} from './army-route.js';
import {buildingAlive} from './building-state.js';
export const isArmy=u=>u?.branch==='army'&&!!u.snapshot?.army;
export const armyAvailable=u=>isArmy(u)&&u.currentHp>0&&!u.transportHostId&&!u.armyState?.disorder;
export const sectionAlive=(u,name)=>u.armyState?.sections.some(s=>s.name===name&&s.hp>0);
const distance=n=>Math.floor(n*1.852/.4);
export const armySpeed=u=>distance(u.snapshot.naval.speedKnots??0);
export function ensureArmy(u){
  if(!isArmy(u))return;
  const a=normalizeArmy(u.snapshot.army),sections=armySections(u.snapshot);
  if(!u.armyState){
    let loss=u.snapshot.maxHp-u.currentHp;
    for(const s of sections){const n=Math.min(s.hp,loss);s.hp-=n;loss-=n}
    u.armyState={sections,morale:a.morale,status:u.currentHp?'intact':'destroyed',disorder:null,
      remainingEndurance:distance(parseShipEndurance(u.snapshot.naval.endurance||'10k')),normalHitRemainder:0,underwaterStrengthUses:0};
  }
  const s=u.armyState;
  if(!Number.isFinite(s.morale)||s.morale<0||s.morale>a.morale||!Number.isFinite(s.remainingEndurance)||s.remainingEndurance<0||
    s.sections.length!==sections.length||s.sections.some(({name,hp,max},i)=>name!==sections[i].name||max!==sections[i].max||!Number.isInteger(hp)||hp<0||hp>max)||
    s.sections.reduce((n,x)=>n+x.hp,0)!==u.currentHp)throw Error(u.name+'：陸軍の区画・士気が不正です。');
}
function checkDisorder(u,turn,random,coin){
 const s=u.armyState;
 if(!u.currentHp){s.status='destroyed';s.disorder=null;return}
 if(s.disorder||s.morale&&sectionAlive(u,'指揮')||s.ralliedTurn===turn)return;
 if(trained(u,'leader')&&coin()){s.ralliedTurn=turn;return}
 s.status=s.disorder=random()<.5?'confused':'retreat';
}
export function armyHits(u,hits,context,random=Math.random,coin=()=>random()<.5){
  ensureArmy(u);
  const s=u.armyState,beforeHp=u.currentHp,beforeState=structuredClone(s),turn=context.turnNumber;
  function lower(){
    const charge=trained(u,'charge')?2:1;
    const panic=trained(u,'panic')&&s.morale*2<(u.snapshot.army.morale??100)?2:1;
    s.morale=Math.max(0,s.morale-5*charge*panic);
    s.lastLoss=turn;
    if(!s.morale)s.chargeDice=0;
  }
  if(!context.crossing&&s.attackedTurn!==turn){lower();s.attackedTurn=turn}
  const applications=[];
  for(const hit of hits){
    const live=s.sections.filter(p=>p.hp);
    if(!live.length)break;
    const slot=live[Math.floor(random()*live.length)];
    const credits=slot.credits+(hit.normalCredits??0);
    slot.credits=credits%3;
    const damage=Math.min(slot.hp,(hit.damage??0)+Math.floor(credits/3));
    slot.hp-=damage;u.currentHp-=damage;
    applications.push({section:slot.name,damage});
    if(hit.impact)hit.impact.position={id:slot.name,label:slot.name,mountId:slot.name,overpenetration:false};
  }
  if(!(trained(u,'fanatic')&&s.firedTurn===turn)){
    for(let hp=beforeHp;hp>u.currentHp;hp--)lower();
  }
  checkDisorder(u,turn,random,coin);
  return {version:2,targetId:u.instanceId,beforeHp,afterHp:u.currentHp,hpDamage:beforeHp-u.currentHp,
    beforeState,afterState:structuredClone(s),turnNumber:turn,phaseId:context.phaseId,sinkingStarted:null,applications};
}
export function nextArmyRound(scene,random=Math.random){
  const buildings=scene.instances.filter(buildingAlive);
  const turn=scene.turn.number;
  for(const u of scene.instances){
    if(!isArmy(u)||!u.currentHp)continue;
    const s=u.armyState,cmd=s.sections.find(p=>p.name==='指揮');
    delete s.bridgeTurn;delete s.bridgeFrom;
    if(s.engagedTurn!==turn-1)s.chargeDice=0;
    if(turn-1-s.lastLoss>=(trained(u,'green')?4:2)){
      const near=u.transportHostId?[]:buildings.filter(c=>Math.hypot(c.x-u.x,c.y-u.y)<=25);
      const rate=near.some(c=>c.snapshot?.building?.kind==='city')?10:5;
      s.morale=Math.min(u.snapshot.army.morale??100,s.morale+rate*(near.length&&trained(u,'hold')?2:1));
    }
    if(s.disorder&&trained(u,'poor')&&(!cmd.hp||s.morale>0)){
      if(s.delayedTurn===turn)continue;
      if(random()>=.5){s.delayedTurn=turn;continue}
    }
    if(!cmd.hp){
      const donors=s.sections.filter(p=>p.hp);
      if(!donors.length){u.currentHp=0;s.status='destroyed';continue}
      donors[Math.floor(random()*donors.length)].hp--;cmd.hp++;
    }
    if(s.morale>0){s.disorder=null;s.status='intact'}
    else checkDisorder(u,turn,random,()=>random()<.5);
  }
}
export function retreatRoutes(scene){
  const routes=[];
  for(const u of scene.instances){
    if(!isArmy(u)||u.armyState.disorder!=='retreat'||!u.currentHp||u.transportHostId)continue;
    const start=Math.random()*Math.PI*2;
    for(let d=Math.min(armySpeed(u),u.armyState.remainingEndurance);d>=1;d/=2){
      for(let i=0;i<12;i++){
      const a=start+i*Math.PI/6;
      const route=[{x:u.x,y:u.y},{x:u.x+Math.sin(a)*d,y:u.y-Math.cos(a)*d}];
      try{if(groundRoute(scene.terrain,u,route,scene.turn.number)>armySpeed(u))continue}catch{continue}
      routes.push({instanceId:u.instanceId,route});break;
      }
      if(routes.at(-1)?.instanceId===u.instanceId)break;
    }
  }
  return routes;
}
export function armyDetails(u){
  const s=u.armyState;
  if(!s)return [];
  return [ARMY_TYPES.find(([k])=>k===u.snapshot.army.type)?.[1],
    '練度：'+trainingNames(u.snapshot.army.training),
    ...(trained(u,'charge')?['突撃累積：'+(s.chargeDice??0)]:[]),
    '状態：'+({confused:'混乱',retreat:'撤退',destroyed:'壊滅',intact:'通常'}[s.status]),
    '士気：'+s.morale+' / '+u.snapshot.army.morale,'残り航続：'+Math.floor(s.remainingEndurance),
    ...s.sections.map(p=>p.name+'　'+p.hp+' / '+p.max),...(s.bridgeTurn?['浮橋使用可']:[])];
}
