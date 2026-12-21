import {BUILDING_DIAMETER} from './building-runtime.js';
import {buildingAlive} from './building-state.js';
import {endSupport} from './simulation-support.js?v=visual-support-bridge-1';

// Resolve from one end-of-round snapshot, before queued takeoffs complete.
export function occupyFacilities(scene){
 const sites=scene.instances.filter(buildingAlive);
 if(!sites.length)return [];
 const troops=[],garrisons=new Map(),byHost=new Map();
 for(const u of scene.instances){
  const host=u.aircraftState?.hostId??u.airshipBaseState?.hostId;
  if(host){
   if(!byHost.has(host))byHost.set(host,[]);
   byHost.get(host).push(u);
  }
  if(!(u.currentHp>0)||!(u.branch==='army'||u.branch==='special'||u.snapshot?.special)||
     ['sinking','sunk'].includes(u.shipState?.status))continue;
  if(u.transportHostId){
   if(!garrisons.has(u.transportHostId))garrisons.set(u.transportHostId,[]);
   garrisons.get(u.transportHostId).push(u);
  }else if(Number.isFinite(u.x)&&Number.isFinite(u.y))troops.push(u);
 }
 const changes=[];
 for(const site of sites){
  const id=site.instanceId;
  if(!Number.isFinite(site.x)||!Number.isFinite(site.y)||garrisons.has(id))continue;
  let captor;
  for(const u of troops){
   if(Math.hypot(u.x-site.x,u.y-site.y)>BUILDING_DIAMETER/2+1e-7)continue;
   if(u.side===site.side||captor&&captor.side!==u.side){captor=null;break}
   captor??=u;
  }
  if(!captor)continue;
  const report={id,from:site.side,to:captor.side,captorId:captor.instanceId,lost:[]};
  for(const task of scene.supportRuntime?.tasks??[]){
   if(task.status==='active'&&(task.providerId===id||task.targetId===id))
    endSupport(scene,task,'施設が占領されました。');
  }
  for(const group of scene.groups){
   const layout=group.formation;
   if(!layout?.positions?.some(p=>p.id===id))continue;
   layout.positions=layout.positions.filter(p=>p.id!==id);
   if(!layout.positions.length)delete group.formation;
  }
  Object.assign(site,{side:captor.side,faction:captor.faction??'none',groupId:null,
    isFormationFlagship:false,isOverallFlagship:false});
  if(site.snapshot.building.kind==='airport')for(const p of byHost.get(id)??[]){
   if(p.side===site.side)continue;
   const s=p.aircraftState;
   if(s&&s.status!=='destroyed'&&s.mission!=='airborne'){
    p.currentHp=0;
    Object.assign(s,{status:'destroyed',destroyedReason:'airfield-captured',prepared:false,
     hostId:null,runwayId:null,dueTurn:null});
    report.lost.push(p.instanceId);
   }
   if(p.airshipBaseState)Object.assign(p.airshipBaseState,{mission:'airborne',hostId:null,
    runwayId:null,prepared:false,dueTurn:null});
  }
  changes.push(report);
 }
 return changes;
}
