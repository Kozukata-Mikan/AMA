// Reconstruct movement only from the committed, disclosed exchanges. The
// tactical snapshot, flight orders and combat results remain untouched.
export function airPasses(visible,previous){
 const ready=new Map(),formation=new Map(),links=[];
 let serial=0;
 const known=id=>visible.get(id)?.observationLevel==='identified'&&
   previous.get(id)?.observationLevel==='identified';
 const flying=id=>known(id)&&visible.get(id).branch==='air'&&!visible.get(id).projectileState;
 function record(combat,add){
  const joined=new Set();
  for(const duel of combat.duels??[]){
   if(!duel.shots?.length)continue;
   const left=duel.left??[],right=duel.right??[],members=[...left,...right];
   const full=members.length&&members.every(known);
   const heads=full&&duel.heads?.length===2&&duel.heads.every(Number.isFinite)?duel.heads.slice():null;
   let wave=0,index=-1,j=0;
   for(const id of members)if(flying(id))wave=Math.max(wave,ready.get(id)??0);
   for(const [k,shot] of duel.shots.entries()){
    const {actorId:a,targetId:b}=shot;
    if(!flying(a)||!flying(b)||!left.length||!right.length){
     add(a,b,shot.groupId,shot.hitCount);
     continue;
    }
    if(index<0)index=serial++;
    const result=duel.applications?.[k];
    const passShot={wave,j:j++,duel:index,counter:/衛|卫/.test(shot.role),
     kill:shot.hitCount>0&&result?.after?.status==='destroyed'&&result?.before?.status!=='destroyed'};
    if(heads&&!shot.ambush){
     passShot.heads=heads;
     passShot.leftSide=visible.get(left[0]).side;
    }
    add(a,b,shot.groupId,shot.hitCount,{passShot});
    joined.add(a);joined.add(b);
   }
   if(index<0)continue;
   for(const [side,ids] of [['left',left],['right',right]])for(const id of ids){
    if(!flying(id))continue;
    joined.add(id);
    ready.set(id,wave+1);
    const win=!heads||!duel.outcome||duel.outcome==='tie'?0:duel.outcome===side?1:-1;
    if(!formation.has(id))formation.set(id,{wave,win});
   }
  }
  // A wingman who did not fire is still part of the same observed pass.
  if(joined.size)links.push([...joined]);
 }
 function pose(id,unit,dense){
  if(!flying(id)||unit.parked||unit.beforeStatus==='destroyed'||!Number.isFinite(unit.heading))return;
  const order=formation.get(id),dir=unit.side==='ally'?1:-1;
  if(order){
   const {win,wave}=order;
   unit.pass={speed:dense?8.35:12.65,split:dir*(dense?.96:.68),bank:dir*(win<0?.45:win>0?.18:.28),
     at:(dense?.64:.76)+wave*.318,dense};
  }else{
   unit.pass={speed:unit.snapshot.aircraft?.type==='rotorcraft'?.85:3.2,split:0,bank:dir*.22,at:1.48};
  }
 }
 return {record,links,pose,formation};
}
