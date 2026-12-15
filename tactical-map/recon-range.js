// E/D/C share the original range. Time and weather never reduce the close band.
const base = {F:100,E:400,D:400,C:400,B:500,A:600,S:1000,U:Infinity};
export function reconRange(grade,conditions){
  return Math.max(100,(base[grade]??100)-conditions.timePenalty-conditions.weatherPenalty);
}
export function rangeLabel(grade,conditions){
  if(!Object.hasOwn(base,grade))return '未設定';
  return grade==='U'?'距離無制限':reconRange(grade,conditions)+'マス';
}
