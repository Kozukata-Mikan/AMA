import {CITY_TYPES,PORT_TYPES,AIRPORT_TYPES} from './building-runtime.js?v=facility-rules-1';
import {contactClass} from './contact-class.js';
import {buildingAlive} from './building-state.js';
export const sides={ally:'味方',enemy:'敵',neutral:'中立'};
export const actions={destroy:'撃破',capture:'占領',identify:'完全識別'};
const valid=n=>Number.isSafeInteger(n)&&n>0;
function requireGoal(ok,reason){if(!ok)throw Error('戦役目標：'+reason)}
// Older goals store Japanese class labels, unlike unit snapshots which keep the cruiser ID.
const currentType=type=>type==='陸軍 / 騎兵戦車'?'陸軍 / 偵察戦車':type;
export function typesOf(u){
 const branch=u.snapshot?.special?'special':u.branch;
 const tag={air:'航空機',navy:'艦船',army:'陸軍',building:'施設',special:'特殊部隊'}[branch];
 const sub=contactClass(u),code=branch==='navy'&&u.snapshot?.naval?.type;
 const b=u.snapshot?.building;
 const subtype=b&&({airport:AIRPORT_TYPES,port:PORT_TYPES,city:CITY_TYPES}[b.kind])?.find(([id])=>id===b[b.kind+'Type'])?.[1];
 return [...new Set([tag,sub&&tag+' / '+sub,code&&tag+' / '+code,subtype&&tag+' / '+subtype].filter(Boolean))];
}
export function ownGoal(g){
 return g.action==='defend'||g.loss&&!g.limit;
}
export function eligible(g,u){
 return !u.projectileState&&(u.side===g.side)===ownGoal(g)&&
   (g.action!=='capture'||u.branch==='building');
}
export function normalizeGoals(goals=[]){
 requireGoal(Array.isArray(goals)&&goals.length<=30,'目標数が不正です。');
 const counts=new Map();
 return goals.map(g=>{
   requireGoal(g&&Object.hasOwn(sides,g.side)&&typeof g.loss==='boolean','陣営が不正です。');
   const key=g.side+g.loss;
   counts.set(key,1+(counts.get(key)||0));
   requireGoal(counts.get(key)<=5,'勝利・敗北条件はそれぞれ5件までです。');
   const {side,loss,action,limit=0,ids=[],types=[],over=0}=g;
   requireGoal(typeof action==='string'&&(Object.hasOwn(actions,action)||action===(loss?'defend':'hold')),'条件を選択してください。');
   requireGoal((limit===0||valid(limit))&&(Object.hasOwn(actions,action)||limit),'ラウンド数は1以上の整数です。');
   for(const list of [ids,types])requireGoal(Array.isArray(list)&&list.every(id=>typeof id==='string'&&id.trim())&&new Set(list).size===list.length,'対象が不正です。');
   requireGoal(['hold','defend'].includes(action)?!ids.length&&!types.length:!!ids.length!==!!types.length,'対象を選択してください。');
   requireGoal(!types.length||(!limit&&action!=='identify'),'種類指定は撃破・占領のみです。');
   requireGoal(over===0||types.length&&valid(over),'指定数は0以上の整数です。');
   return {side,loss,action,limit,ids:[...ids],types:[...new Set(types.map(currentType))],over};
 });
}
function collect(g,units,byId){
 if(g.ids.length){
   requireGoal(g.ids.every(id=>byId.has(id)&&eligible(g,byId.get(id))),'指定部隊が削除されたか所属が変更されました。目標を再設定してください。');
   return g.ids;
 }
 if(!g.types.length)return [];
 const ids=units.filter(u=>eligible(g,u)&&typesOf(u).some(t=>g.types.includes(t))).map(u=>u.instanceId);
 requireGoal(ids.length>g.over,'該当部隊数が条件を満たしません。');
 return ids;
}
export function startGoals(scene){
 const units=scene.initialScene.instances,byId=new Map(units.map(u=>[u.instanceId,u]));
 const list=normalizeGoals(scene.initialScene.campaignGoals);
 if(list.length)scene.goalRuntime=list.map(g=>({targets:collect(g,units,byId),hits:[],status:'pending',round:null}));
}
const destroyed=u=>u.branch==='building'?!buildingAlive(u):u.shipState?u.shipState.status==='sunk':
 u.aircraftState?u.aircraftState.status==='destroyed':u.currentHp<=0;
export function evaluateGoals(scene,prior){
 const rows=scene.goalRuntime;
 if(!rows?.length||scene.simulationEndRuntime.endedAt)return;
 const definitions=scene.initialScene.campaignGoals;
 const units=new Map(scene.instances.map(u=>[u.instanceId,u]));
 const turn=scene.turn.number,completed=turn-1;
 const seen=new Map();
 function identified(side,id){
   if(!seen.has(side))seen.set(side,new Set((scene.reconMemory?.[side]??[])
    .filter(m=>m.live&&m.level==='identified'&&m.turn===turn).map(m=>m.id)));
   return seen.get(side).has(id);
 }
 const set=(r,status,round)=>Object.assign(r,{status,round});
 const boundary=prior&&prior.turn.number<turn;
 const round=boundary?completed:turn;
 for(const [i,r] of rows.entries()){
   if(r.status!=='pending')continue;
   const g=definitions[i];
   if(['hold','defend'].includes(g.action))continue;
   const hits=new Set(r.hits);
   for(const id of r.targets){
     const u=units.get(id);
     if(!u||hits.has(id))continue;
     const lost=u.side!==g.side;
     let met=false;
     if(g.action==='destroy')met=destroyed(u);
     if(g.action==='capture')met=ownGoal(g)?lost:!lost;
     if(g.action==='identify'&&!(g.limit&&boundary&&completed>=g.limit)){
       met=ownGoal(g)?Object.keys(sides).some(side=>side!==g.side&&identified(side,id)):identified(g.side,id);
     }
     if(met){hits.add(id);r.hits.push(id)}
   }
   const reached=hits.size>=(g.types.length?g.over+1:r.targets.length);
   const due=g.limit&&completed>=g.limit;
   if(reached)set(r,g.loss?(g.limit?'safe':'failed'):'won',g.action==='identify'?turn:round);
   else if(due)set(r,g.loss?'failed':'expired',completed);
 }
 for(const [i,r] of rows.entries()){
   const g=definitions[i];
   if(!['hold','defend'].includes(g.action)||r.status!=='pending')continue;
   const failure=rows.find((x,j)=>definitions[j].side===g.side&&definitions[j].action!=='defend'&&x.status==='failed'&&x.round<=g.limit);
   if(failure)set(r,g.loss?'failed':'expired',failure.round);
   else if(completed>=g.limit)set(r,g.loss?'safe':'won',completed);
 }
 if(rows.some(r=>r.status==='failed'))scene.simulationEndRuntime={
   version:1,endedAt:new Date().toISOString(),turnNumber:turn,phaseId:scene.turn.phaseId
 };
}
export function goalText(g,names){
 if(g.action==='hold')return g.limit+'ラウンド持ちこたえる';
 const what=g.types.length?g.types.map(currentType).join('・')+' 合計'+g.over+'件超':g.ids.map(id=>names.get(id)??'対象なし').join('、');
 if(g.action==='defend')return g.limit+'R以内に自陣営の他の敗北条件が成立';
 const verb=ownGoal(g)?{capture:'占領される',destroy:'撃破される',identify:'完全識別される'}[g.action]:actions[g.action];
 return (g.limit?g.limit+'R以内に':'')+verb+(g.loss&&g.limit?'できない':'')+' · '+what;
}
export function goalSummary(scene,side){
 if(!scene.goalRuntime?.length)return [];
 const ended=!!scene.simulationEndRuntime.endedAt;
 const names=new Map(scene.initialScene.instances.map(u=>[u.instanceId,u.name]));
 return (scene.goalRuntime??[]).flatMap((r,i)=>{
   const g=scene.initialScene.campaignGoals[i];
   if(!ended&&g.side!==side)return [];
   return [{side:g.side,loss:g.loss,text:goalText(g,names),status:r.status,round:r.round,
    count:['hold','defend'].includes(g.action)?Math.min(g.limit,scene.turn.number-1,r.status==='failed'||r.status==='expired'?r.round-1:Infinity):r.hits.length,
    total:['hold','defend'].includes(g.action)?g.limit:g.types.length?g.over+1:r.targets.length}];
 });
}

export function validateGoals(scene){
 const goals=scene.initialScene.campaignGoals;
 if(!goals?.length&&!scene.goalRuntime)return;
 const check={initialScene:scene.initialScene};
 startGoals(check);
 const rows=scene.goalRuntime;
 requireGoal(Array.isArray(rows)&&rows.length===check.goalRuntime?.length,'進捗が不正です。');
 rows.forEach((r,i)=>{
   const ids=new Set(check.goalRuntime[i].targets);
   requireGoal(Array.isArray(r?.targets)&&ids.size===r.targets.length&&r.targets.every(id=>ids.delete(id))&&
     Array.isArray(r.hits)&&new Set(r.hits).size===r.hits.length&&
     (r.status==='pending'?r.round===null:valid(r.round)&&r.round<=scene.turn.number&&
       (goals[i].loss?['safe','failed']:['expired','won']).includes(r.status)),'進捗が不正です。');
   const targets=new Set(r.targets);
   requireGoal(r.hits.every(id=>targets.has(id))&&(r.status!=='failed'||scene.simulationEndRuntime.endedAt),'対象が不正です。');
 });
}
