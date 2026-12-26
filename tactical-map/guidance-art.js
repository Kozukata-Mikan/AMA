// Visual paths only. No weapon names, hit rolls or rule callbacks.
const palette={direct:'#ff8426',lobbed:'#ffa223',inertial:'#ffb354',ray:'#aa76ff',radar:'#ff3432',computer:'#37e9ab'};
export function artColor(kind){
  if(kind.hotRay&&kind.id==='ray')return '#ffaf42';
  if(kind.railgun&&kind.id==='direct'&&!kind.underwater)return '#74dfff';
  return kind.underwater?'#00ceff':kind.large?'#ff5421':palette[kind.id]??palette.direct;
}
// A radar missile now inherits the old computer-guided course corrections.
export const radarTurns=[.28,.57,.8],computerTurns=[.23];
const route=[0,...radarTurns,1],offset=[0,.063,-.038,.024,0];
const ease=t=>t<.12?t*t/.24:t-.06;
function correction(f){
  let j=0;
  while(j<3&&f>route[j+1])j++;
  const u=(f-route[j])/(route[j+1]-route[j]);
  const k=u<.5?ease(u)/.88:1-ease(1-u)/.88;
  return offset[j]+(offset[j+1]-offset[j])*k;
}

// Round just the elbow between ejection and approach. Tangents match at
// both joins and every sample (guides, exhaust, seeking) uses the same clock.
function launchPoint(a,b,kind,f,d){
  const bend=computerTurns[0],r=.074,dt=f-bend;
  const t=(dt<=-r?0:dt>=r?dt:(dt+r)**2/(4*r))/(1-bend);
  const eject=(f-t)/bend;
  const dz=b.z-a.z,reach=Math.hypot(d,dz);
  const x=a.x+(b.x-a.x)*t,y=a.y+(b.y-a.y)*t,z=a.z+dz*t;
  if(kind.airLaunch||kind.underwater){
    // An airborne launcher clears the wing sideways. A submerged one
    // turns in the horizontal plane and keeps the separate depth profile.
    const s=(kind.releaseSide||1)*reach*.205*eject;
    return {x:x+(d?(a.y-b.y)/d:1)*s,y:y+(d?(b.x-a.x)/d:0)*s,z};
  }
  return {x,y,z:z+(.265*reach+Math.max(0,dz)*.85)*eject};
}
export function flightPoint(a,b,kind,f){
  const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy),arch=4*f*(1-f);
  if(f<=0)return {x:a.x,y:a.y,z:a.z};
  if(f>=1)return {x:b.x,y:b.y,z:b.z};
  let lift=0,side=0,launch;
  if(kind.large)lift=.42*arch;
  else switch(kind.id){
    case 'lobbed':lift=.21*arch;break;
    case 'inertial':lift=.04*arch;break;
    case 'radar':side=correction(f);lift=.025*arch;break;
    case 'computer':
      launch=launchPoint(a,b,kind,f,d);
      if(!kind.underwater)return launch;
      break;
  }
  let z=a.z+(b.z-a.z)*f+d*lift;
  if(kind.underwater){
    // Drop to the waterline before the submerged leg. Return to the contact at impact.
    const depth=Math.min(a.z,b.z,0)-Math.min(6,d*.035);
    z=depth+(a.z-depth)*Math.max(0,1-4*f)**2+(b.z-depth)*Math.max(0,4*f-3)**2;
    if(kind.id==='inertial')z=a.z+(b.z-a.z)*f*f;
    if(kind.id==='lobbed')z+=Math.min(3,d*.012)*arch;
  }
  return {x:launch?.x??a.x+dx*f-dy*side,y:launch?.y??a.y+dy*f+dx*side,z};
}
