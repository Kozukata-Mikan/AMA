// Exactly one observer's most recently resolved numbered order. The engine
// has already advanced to the next planning slot when the result arrives.
export const isNumberedOrder=id=>/^order-[1-5]$/.test(id);
export function engagementHistory(){
  let record,cursor=-1;
  function clear(){record=undefined;cursor=-1}
  function sync(turn,side,planningPhase){
    if(!record||record.side===side&&record.data.turnNumber===turn&&
       (planningPhase===undefined||record.planningPhase===planningPhase))return false;
    clear();
    return true;
  }
  function add(receipt){
    clear();
    if(isNumberedOrder(receipt.data.phaseId)&&receipt.data.battles.length)record=receipt;
  }
  function entry(index){
    const battle=record?.data.battles[index];
    return battle?{record,battle,index}:undefined;
  }
  function select(index){
    if(!Number.isInteger(index)||index<0||index>=size())return;
    cursor=index;
    return entry(index);
  }
  function size(){return record?.data.battles.length??0}
  function next(step){
    const n=size();
    if(!n)return;
    return select(cursor<0?(step<0?n-1:0):(cursor+step+n)%n);
  }
  return {add,sync,clear,next,select,get size(){return size()},get position(){return cursor},
    get current(){return entry(Math.max(cursor,0))}};
}

// Coordinates belong to the recording, not the unrestricted simulation.
// Include visible point attacks even when there is no unit at the epicentre.
export function engagementPoints({battle,record},height){
  const points=[],centres=new Set();
  for(const id of battle.unitIds){
    const u=record.units.get(id);
    if(!u||!Number.isFinite(u.x)||!Number.isFinite(u.y))continue;
    const point={x:u.x,y:u.y};
    if(u.observationLevel==='identified')point.z=height(u,record.terrain);
    points.push(point);
  }
  for(const {blast} of battle.events){
    const p=blast?.center;
    if(!p||centres.has(blast.index)||!Number.isFinite(p.x)||!Number.isFinite(p.y))continue;
    centres.add(blast.index);
    points.push({x:p.x,y:p.y,z:p.z});
  }
  return points;
}
