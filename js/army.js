export const ARMY_TYPES=[
 ['infantry','歩兵'],['motor','機動歩兵'],['mountain','山岳歩兵'],['marine','水陸両用歩兵'],
 ['tank','戦車'],['cavalry','騎兵'],['artillery','砲兵'],['heavy','重戦車'],
 ['cruiser','偵察戦車'],['spg','自走砲'],['assault','空中突撃歩兵'],['at','対戦車兵器'],
 ['engineer','工兵'],
 ['signal','通信兵器'],['medic','衛生兵'],['transport','輸送兵'],['sof','特殊作戦兵器'],
 ['shortDrone','近距離無人兵器'],['ssm','地対地ミサイル'],['sam','地対空ミサイル']
];
export const SECTIONS=['戦闘','火力支援','打撃','防空','指揮','支援センター'];
export const RELATIONS=[['ally','味方'],['enemy','敵'],['neutral','中立']];
export function normalizeArmy(a={}){
  const type=a.type??'infantry',morale=Number(a.morale??100);
  if(!ARMY_TYPES.some(([k])=>k===type)||!Number.isSafeInteger(morale)||morale<1)throw Error('兵種・最大士気を確認してください。');
  return {type,morale,training:a.training??''};
}
export function armySections(t){
  const active=new Set((t.mounts??[]).map(m=>m.position));
  if(!active.size)active.add('戦闘');
  active.add('指揮');
  const names=SECTIONS.filter(n=>active.has(n));
  if(t.maxHp===1&&names.length===2&&!t.mounts?.length)names.shift();
  if(!Number.isSafeInteger(t.maxHp)||t.maxHp<names.length)throw Error('耐性は指揮を含む使用区画数以上の整数にしてください。');
  return names.map(name=>{
    const max=Math.floor(t.maxHp/names.length)+(name==='指揮'?t.maxHp%names.length:0);
    return {name,max,hp:max,credits:0};
  });
}
export function armyPath(unit){
  const type=unit.snapshot?.army?.type??unit.army?.type;
  // The engineer emblem uses a 3:2 frame and an open-bottom beam with three legs.
  if(type==='engineer')return 'M -12 -8 L 12 -8 L 12 8 L -12 8 Z M -6 3 L -6 -3 L 6 -3 L 6 3 M 0 -3 L 0 3';
  const cross='M -12 -12 L 12 12 M -12 12 L 12 -12 ',slash='M -12 12 L 12 -12 ';
  const ring=(x,y,w,h)=>Array.from({length:20},(_,i)=>{
    const a=i*Math.PI/10;
    return (i?'L ':'M ')+(x+w*Math.cos(a)).toFixed(2)+' '+(y+h*Math.sin(a)).toFixed(2);
  }).join(' ')+' Z ';
  const armor='M -5 -5 L 5 -5 L 8 -4 L 10 -1 L 10 1 L 8 4 L 5 5 L -5 5 L -8 4 L -10 1 L -10 -1 L -8 -4 Z ';
  const dot=ring(0,0,2.6,2.6)+ring(0,0,1.2,1.2);
  // Shared by the map and the 3D line renderer. Keep lettering as paths.
  const missile=y=>`M -3 ${y} L -3 -5 L -2 -8 L 0 -10 L 2 -8 L 3 -5 L 3 ${y} M 0 -10 L 0 ${y} `;
  const symbols={
    signal:'M -12 -12 L 1 3 L 0 -3 L 12 12',
    medic:'M -12 0 L 12 0 M 0 -12 L 0 12',
    transport:ring(0,0,8,8)+'M -8 0 L 8 0 M 0 -8 L 0 8 M -5.66 -5.66 L 5.66 5.66 M -5.66 5.66 L 5.66 -5.66',
    sof:'M -4 -5 L -9 -5 L -9 0 L -4 0 L -4 5 L -9 5 M -1.5 -5 L 2.5 -5 L 2.5 5 L -1.5 5 Z M 6 5 L 6 -5 L 10 -5 M 6 0 L 9 0',
    shortDrone:'M -10 -5 L 0 -1 L 10 -5 L 0 6 Z M -7 -3 L 0 1 L 7 -3 M -4 0 L 0 3 L 4 0',
    ssm:missile(12),
    sam:missile(6)+'M -12 11 L -8 8 L -4 6.5 L 0 6 L 4 6.5 L 8 8 L 12 11',
    infantry:cross,motor:cross+armor,mountain:cross+'M -10 6 L -4 -3 L 0 3 L 5 -5 L 10 6',
    marine:cross+'M -11 7 L -7 5 L -3 7 L 1 5 L 5 7 L 9 5 L 11 7',tank:armor,cavalry:slash,
    artillery:dot,heavy:armor+'M -10 -12 L -10 12 M -8 -12 L -8 12',cruiser:armor+slash,
    spg:armor+dot,assault:cross+'M -7 -11 L 0 -6 L 7 -11 M -7 -8 L 0 -3 L 7 -8',at:armor+'M -12 12 L 0 -12 L 12 12'};
  return 'M -12 -12 L 12 -12 L 12 12 L -12 12 Z '+(symbols[type]??cross);
}
