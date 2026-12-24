import {buildPhaseReplay} from '../../tactical-map/battle-replay-data.js';

// Offline exercise only. Never issue commands, spend ammunition, roll dice,
// persist simulated outcomes or give the camera a hidden unit.
export function trialShot(store,replay){
 const entry=document.createElement('button');
 entry.type='button';entry.id='trialShot';entry.textContent='試射 3D';
 entry.title='命中と近失を試す（演出のみ）';
 entry.style.cssText='color:#ffdb99;border-color:#bd965554;background:#282830';
 const type=document.createElement('select');
 type.id='trialType';type.setAttribute('aria-label','試射の兵装');type.style.cssText='width:auto;max-width:7.5em';
 for(const [key,label] of [['抛射','主砲'],['平射（水下）','魚雷'],['射線','射線'],['salvo','一斉射撃']])type.add(new Option(label,key));
 document.querySelector('#viewMode').after(type,entry);
 entry.onclick=()=>{
  const scene=store.getSceneSnapshot();
  const known=scene.instances.filter(u=>u.observationLevel==='identified'&&u.branch==='navy'&&u.currentHp>0);
  const choose=(side,name)=>known.find(u=>u.side===side&&u.name===name)??known.find(u=>u.side===side);
  const a=choose('ally','朝霧'),b=choose('enemy','千鳥');
  if(!a||!b){entry.textContent='識別済みの両艦が必要です';return}
  const record={phaseId:scene.turn.phaseId,turnNumber:scene.turn.number,hitReports:[
   {unitId:a.instanceId,targetId:b.instanceId,hit:{hitCount:1}},
   {unitId:b.instanceId,targetId:a.instanceId,hit:{hitCount:0}}
  ]};
  const data=buildPhaseReplay({instances:scene.instances,settlementRuntime:{attackRecords:[record]}},scene,scene);
  const [outbound,inbound]=data.battles[0].events;
  if(type.value==='salvo'){
   // Disclosed rehearsal only. Use the same representative lanes as real playback.
   Object.assign(outbound,{guidance:'抛射',weapon:'演習主砲',ammoCost:10,hits:2});
   Object.assign(inbound,{actorId:a.instanceId,targetId:b.instanceId,guidance:'雷达',weapon:'演習誘導弾',ammoCost:6,hits:4});
  }else{
   Object.assign(outbound,{guidance:type.value,weapon:'演習'+type.selectedOptions[0].text});
   Object.assign(inbound,{guidance:'平射',weapon:'演習速射砲'});
  }
  replay.preview(data,scene.terrain,type.selectedOptions[0].text);
 };
}
