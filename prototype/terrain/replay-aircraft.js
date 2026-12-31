// One analytic pose per aircraft. Sampling an earlier time is identical to
// playing from the start, regardless of frame rate, pause or camera cuts.
const smooth=x=>x*x*(3-2*x);
export function flightPose(u,origin,scale,surfaceAt){
  if(u.branch!=='air'||u.observationLevel!=='identified'||u.symbol?.shadow||
     u.projectileState||u.beforeStatus==='destroyed'||!Number.isFinite(u.heading)||
     u.parked||!(origin.y>(u.surface??0)))return;
  if(u.pass){
    // One shared forward velocity and climb envelope per formation.
    // No per-aircraft oscillators or screen-relative translations.
    const theta=u.heading*Math.PI/180,dx=Math.sin(theta),dz=-Math.cos(theta);
    const {speed,bank,split,at}=u.pass;
    return (ms,out,angles)=>{
      const t=Number.isFinite(ms)?Math.max(ms*.001,0):0;
      const climb=Math.max(0,Math.min(1,(t-at+.36)/.87));
      out.copy(origin);out.x+=dx*speed*t;out.z+=dz*speed*t;
      out.y+=split*smooth(climb);
      if(angles){
        angles.bank=bank*Math.sin(Math.PI*climb);
        angles.pitch=Math.atan2(split*6*climb*(1-climb),.87*speed);
      }
      return out;
    };
  }
  let seed=0;
  for(const c of String(u.id))seed=(Math.imul(seed,31)+c.charCodeAt(0))>>>0;
  const phase=(seed*.61803398875%1)*2*Math.PI;
  const theta=u.heading*Math.PI/180,s=Math.sin(theta),c=Math.cos(theta);
  const rotor=u.form?.kind==='rotor'||u.snapshot?.aircraft?.type==='rotorcraft';
  const size=Math.max(.035,Math.min(scale,.85));
  const reach=rotor?size*.24:size*2.12;
  const lift=Math.min((origin.y-(u.surface??0))*.23,size*(rotor?.23:.19));
  // Reserve clearance once, outside the frame loop. Near a ridge keep the
  // attitude cues, but do not fly through terrain or over the map edge.
  let width=reach;
  if(surfaceAt)for(let j=1;j<=6;j++){
    const d=reach*j/6;
    const blocked=[-1,0,1].some(k=>{
      const side=k*(rotor?reach:size*.21);
      const x=origin.x+s*d+c*side,z=origin.z-c*d+s*side;
      return surfaceAt(x,z)>=origin.y-lift;
    });
    if(blocked){width=reach*(j-1)/6;break}
  }
  return (ms,out,angles)=>{
    out.copy(origin);
    const t=Math.max(0,(ms-500)*.001);
    if(!Number.isFinite(t)||t===0){
      if(angles)angles.bank=angles.pitch=0;
      return out;
    }
    const blend=smooth(Math.min(1,t/.82));
    const sway=Math.sin(phase+1.48*t);
    const heave=phase+t*(rotor?2.51:1.87);
    const along=rotor?.5+.5*Math.sin(phase+1.16*t):1-Math.exp(-t*.37);
    const forward=width*blend*along;
    const side=width*blend*sway*(rotor?.62:.095);
    out.x+=s*forward+c*side;
    out.z+=s*side-c*forward;
    out.y+=lift*blend*Math.sin(heave);
    if(angles){
      angles.bank=blend*(rotor?.044:.134)*sway;
      angles.pitch=blend*(rotor?.025:.045)*Math.cos(heave);
    }
    return out;
  };
}
