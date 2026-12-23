// Visual paths only. No weapon names, hit rolls or rule callbacks.
const palette={direct:'#ff8426',lobbed:'#ffa223',inertial:'#ffb354',ray:'#aa76ff',radar:'#ff3432',computer:'#37e9ab'};
export function artColor(kind){
  return kind.underwater?'#00ceff':kind.large?'#ff5421':palette[kind.id]??palette.direct;
}
export function flightPoint(a,b,kind,f){
  const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy),arch=4*f*(1-f);
  let lift=0,side=0;
  if(kind.large)lift=.42*arch;
  else switch(kind.id){
    case 'lobbed':lift=.21*arch;break;
    case 'inertial':lift=.04*arch;break;
    case 'radar':side=.12*arch;lift=.055*arch;break;
    case 'computer':side=.065*arch*(2*f-1);lift=.025*arch;break;
  }
  let z=a.z+(b.z-a.z)*f+d*lift;
  if(kind.underwater){
    // Drop to the waterline before the submerged leg. Return to the contact at impact.
    const depth=Math.min(a.z,b.z,0)-Math.min(6,d*.035);
    z=depth+(a.z-depth)*Math.max(0,1-4*f)**2+(b.z-depth)*Math.max(0,4*f-3)**2;
    if(kind.id==='inertial')z=a.z+(b.z-a.z)*f*f;
    if(kind.id==='lobbed')z+=Math.min(3,d*.012)*arch;
  }
  return {x:a.x+dx*f-dy*side,y:a.y+dy*f+dx*side,z};
}
