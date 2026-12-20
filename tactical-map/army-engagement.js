import {trained} from '../js/army-training.js';
function engage(unit,enemy,turn,attacking){
 const s=unit.armyState;
 if(!s||unit.side===enemy.side)return;
 if(s.engagedTurn!==turn){
  s.chargeDice=trained(unit,'charge')&&s.morale>0&&s.engagedTurn===turn-1?(s.chargeDice??0)+1:0;
  s.engagedTurn=turn;s.opponents=[];
 }
 if(!s.opponents.includes(enemy.instanceId))s.opponents.push(enemy.instanceId);
 if(attacking)s.firedTurn=turn;
}
function surprise(scene,u,enemy){
 if(!trained(u,'surprise')||scene.turn.number<=1||u.side===enemy.side)return false;
 const intel=scene.lastRoundIntel;
 return intel?.turn===scene.turn.number-1&&!intel[enemy.side]?.includes(u.instanceId);
}
export function applyArmyTraining(scene,entries,assignments,checks){
 const units=new Map(scene.instances.map(u=>[u.instanceId,u]));
 const turn=scene.turn.number;
 // Register both ends of the entire simultaneous volley before evaluating any dice.
 for(const [i,entry] of entries.entries()){
  const actor=units.get(entry.unitId);
  for(const id of assignments[i].targetIds){
   const target=units.get(id);
   if(!actor||!target)continue;
   engage(actor,target,turn,true);engage(target,actor,turn,false);
  }
 }
 for(const [i,entry] of entries.entries()){
  const actor=units.get(entry.unitId),check=checks[i];
  const targets=check.kind==='single'?[check]:check.range.checks.filter(m=>m.allowed);
  for(const m of targets){
   const target=units.get(m.targetId??entry.targetId);
   if(!target||!actor)continue;
   if(trained(actor,'raw'))m.penalties++;
   if(actor.side===target.side)continue;
   const state=actor.armyState,n=state?.opponents?.length??0;
   if(n>1&&trained(actor,'multi')||n===1&&trained(actor,'duel'))m.bonuses++;
   if(trained(actor,'charge')&&state?.morale>0)m.bonuses+=state.chargeDice??0;
   if(surprise(scene,actor,target))m.bonuses+=2;
   if(surprise(scene,target,actor))m.penalties+=2;
  }
 }
}
