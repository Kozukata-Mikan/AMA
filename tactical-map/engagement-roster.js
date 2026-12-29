// Pure projections from the observer's committed phase. No combat state is mutated.
const known=u=>u && (u.observationLevel==null||u.observationLevel==='identified');
const destroyed=status=>status==='sunk'||status==='destroyed'||status==='impacted';
const statusOf=u=>u?.shipState?.status??u?.aircraftState?.status??u?.armyState?.status??u?.buildingState?.status;
function mood(u){
  if(!known(u)||!u.observationOwn||destroyed(statusOf(u)))return '';
  const posture=u.armyState?.disorder??u.aircraftState?.panic?.state;
  if(posture==='retreat'||posture==='retreating')return 'retreat';
  return posture==='confused'?'confused':'';
}

// Count initial observed members once, including surviving non-firers. Never
// discover an opponent's group via the unrestricted store or after a split.
export function deskSnapshot(before){
  const groups=new Map();
  for(const g of before.groups)if(g.kind==='cluster')groups.set(g.id,{id:g.id,name:g.name,base:0});
  for(const u of before.instances){
    const group=groups.get(u.groupId);
    if(group&&known(u)&&u.branch!=='building'&&!destroyed(statusOf(u)))group.base++;
  }
  return (start,end)=>{
    const group=groups.get(start?.groupId);
    return {
      ...(!known(start)?{unconfirmed:true}:{}),
      ...(known(start)&&known(end)&&start.branch!=='building'&&group?.base>1?{cluster:group}:{}),
      ...(mood(start)?{beforeMood:mood(start)}:{}),
      ...(mood(end)?{mood:mood(end)}:{})
    };
  };
}

// Consume complete segments in order, retaining a partially depleted segment.
export function segments(base,alive){
  if(!Number.isSafeInteger(base)||base<1)return [];
  const n=Math.min(base,6),q=Math.floor(base/n),r=base%n;
  let dead=Math.max(0,base-alive);
  return Array.from({length:n},(_,j)=>{
    const cap=q+(j<r?1:0),left=Math.max(0,cap-Math.max(dead,0));dead-=cap;
    return {cap,left};
  });
}
function damage(status){
  if(destroyed(status))return 4;
  if(['heavy','sinking','rebuilding'].includes(status))return 3;
  if(['moderate','medium'].includes(status))return 2;
  return status==='light'?1:0;
}
export const categories=['special','air','navy','army'];
const facilities={airport:'air',port:'navy',city:'army'};
function symbol(u){
  const {aircraft:a,army:g,naval:n,building:b,special}=u.snapshot??{};
  if(u.projectileState)return ['special','missile'];
  if(special)return ['special','special'];
  if(u.branch==='building'){
    const kind=['airport','port','city'].includes(b?.kind)?b.kind:'city';
    return [facilities[kind],kind];
  }
  if(u.branch==='air')return ['air',a?.type==='rotorcraft'?'rotor':String(n?.detection).trim().toUpperCase()==='S'?'air3':a?.engines>1?'air2':'air1'];
  if(u.branch==='navy'){
    if(n?.iconType==='carrier'||/^CV/i.test(n?.type))return ['navy','carrier'];
    if(n?.kind==='submarine'||u.underwater)return ['navy','sub'];
    const hull=n?.iconType==='armored'||/^BB|^BC/i.test(n?.type)?5:Math.min(4,Math.max(0,Math.floor(Number(u.sizeLevel)||1)-1));
    return ['navy','ship'+hull];
  }
  if(u.branch==='army'){
    const type=g?.type;
    return ['army',['tank','heavy','cruiser','motor','transport','assault'].includes(type)?'tank':
      ['spg','artillery','sam','ssm','at'].includes(type)?'gun':'infantry'];
  }
  return ['special','special'];
}
function wing(){
  return {rows:new Map(categories.map(b=>[b,[]])),units:0,facilities:0,special:0,unknown:0,foreign:0};
}

export function roster(battle,units,side,final){
  const wings=[wing(),wing()],groups=[new Map(),new Map()];
  for(const id of battle.unitIds){
    const u=units.get(id);
    if(!u)continue;
    const hidden=!known(u)||(!final&&u.unconfirmed),seat=+(hidden||u.side!==side);
    const contact=hidden||u.side==='neutral'||u.side==='unknown';
    const [branch,key]=hidden?['special','unknown']:symbol(u);
    const panel=wings[seat],fixed=!hidden&&u.branch==='building',group=!hidden&&u.cluster;
    if(contact)panel.unknown++;else if(seat)panel.foreign++;
    if(fixed)panel.facilities++;
    else if(branch==='special')panel.special++;
    else panel.units++;
    const loss=hidden?0:damage(final?u.status:u.beforeStatus);
    const posture=hidden||loss===4?'':(final?u.mood:u.beforeMood);
    let card=group&&groups[seat].get(group.id);
    if(!card){
      card={id,name:hidden?'':group?.name||u.name,branch,key,fixed,contact,hidden,ids:[],loss:0,
        retreat:0,confused:0,base:group?.base||0,alive:group?.base||0};
      panel.rows.get(branch).push(card);
      if(group)groups[seat].set(group.id,card);
    }
    card.ids.push(id);
    if(loss===4&&group)card.alive=Math.max(0,card.alive-1);
    if(loss!==4||!group)card.loss=Math.max(card.loss,loss);
    if(posture==='retreat'||posture==='confused')card[posture]++;
  }
  for(const panel of wings)for(const list of panel.rows.values()){
    for(const card of list)if(card.base&&!card.alive)card.loss=4;
    const rank=c=>c.fixed?0:c.base?1:2;
    list.sort((a,b)=>rank(a)-rank(b));
  }
  return wings;
}
