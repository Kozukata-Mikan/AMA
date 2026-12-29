import {flightPoint} from '../../tactical-map/guidance-art.js';
import {Vector3} from 'three';

// Normalized replay time. All the cues are sought from the same phase clock.
const clamp=x=>Math.max(0,Math.min(1,x));
export const beamStart=650*.7/1242;
export function flightProgress(t,shot){
 if(shot?.kind==='ray')return t<beamStart?0:1;
 const f=clamp((t-.085)/.615);
 if(shot?.reentry)return .63*f+.37*f*f;
 if(shot?.large&&shot.pendingImpact)return .58*f+.42*f*f;
 if(shot?.underwater)return f;
 if(shot?.kind==='lobbed')return f+.049*Math.sin(2*Math.PI*f);
 if(shot?.kind==='direct')return f+.033*Math.sin(2*Math.PI*f);
 return f;
}

// The two legs of a ballistic launch share one recorded apex, never a
// speculative destination. The visual tangent is horizontal at that apex.
export function replayCurve(a,b,shot){
 const start={x:a.x,y:a.z,z:a.y},finish={x:b.x,y:b.z,z:b.y};
 const kind={...shot,id:shot.kind};
 const high=shot.large&&(shot.pendingImpact||shot.reentry);
 const d=Math.hypot(b.x-a.x,b.z-a.z);
 const entry=shot.underwater&&a.y>0?Math.min(.46,.22+a.y/(d+1)*.48):0;
 const exit=shot.underwater&&b.y>0?1-Math.min(.4,.18+b.y/(d+1)*.48):1;
 const depth=Math.min(0,a.y,b.y)-Math.min(6,.035*d);
 return {entry,exit,getPoint(f,v=new Vector3()){
  if(f<=0)return v.copy(a);
  if(f>=1)return v.copy(b);
  if(high){
   const h=shot.reentry?f*(2-f):f*f;
   return v.lerpVectors(a,b,h).setY(a.y+(b.y-a.y)*(shot.reentry?f*f:f*(2-f)));
  }
  const p=flightPoint(start,finish,kind,f);
  v.set(p.x,p.z,p.y);
  if(!shot.underwater){
   const side=(shot.deflection||0)*4*f*(1-f);
   if(shot.kind==='lobbed'){v.y+=d*.059*side;v.z+=(b.x-a.x)*side*.023}
   if(shot.kind==='radar'){v.z+=(b.x-a.x)*side*.042;v.x-=(b.z-a.z)*side*.042;v.y+=d*.018*side}
   return v;
  }
  // Resolve the crossing once in curve space. High release has a visible
  // accelerating drop, followed by a separate, exclusively submerged wake.
  if(f<entry)v.y=a.y*(1-(f/entry)**2);
  else if(f>exit)v.y=b.y*((f-exit)/(1-exit))**2;
  else{
   const u=(f-entry)/(exit-entry);
   v.y=depth+(Math.min(0,a.y)-depth)*Math.max(0,1-4*u)**2+
    (Math.min(0,b.y)-depth)*Math.max(0,4*u-3)**2;
   if(kind.id==='lobbed')v.y=Math.min(0,v.y+Math.min(3,d*.012)*4*u*(1-u));
   if(kind.id==='inertial')v.y=Math.min(0,a.y)*(1-u*u)+Math.min(0,b.y)*u*u-Math.min(3,.021*d)*4*u*(1-u);
  }
  return v;
 }};
}

// One bounded, deterministic impulse, independent of salvo count. Never move
// the orbit target or the user's camera. HUD text stays on the receiver.
const launchKick=[0,.006,.012,.021];
export function cameraImpulse(globalTime,active,gain,reduced,visible){
 if(reduced||!gain)return 0;
 let peak=0;
 for(const {shot,a,b,time:t=globalTime} of active){
  if(t<.04||t>=.88)continue;
  if(shot.skipFlash||shot.ram||shot.underwater)continue;
  if(t<.7){
   const age=t-(shot.kind==='ray'?beamStart:.04);
   if(age<0||age>=.11||shot.reentry||a.y<0||!visible(a,0))continue;
   // Earlier clips have no band. Preserve their original gun feedback.
   const strength=launchKick[shot.kickTier]??(shot.kind==='lobbed'?.009:shot.kind==='direct'?.006:0);
   peak=Math.max(peak,strength*(1-age/.11)**2);
  }else if(shot.large&&!shot.pendingImpact&&(shot.hits||shot.blast)&&b.y>=0&&visible(b,0)){
   peak=Math.max(peak,.043*(1-(t-.7)/.18)**3);
  }
 }
 return Math.min(1,gain)*peak;
}

export function renderImpulse(camera,t,power,render){
 if(!power)return render();
 const e=camera.projectionMatrix.elements,x=e[8],y=e[9];
 const dt=t<.7?(t-.04)*1.775:(t-.7)*3.527;
 const update=()=>camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
 try{
  e[8]+=power*(.68*Math.cos(dt*73)+.32*Math.sin(dt*127))/camera.aspect;
  e[9]+=power*(.74*Math.cos(dt*91)+.26*Math.cos(dt*163));
  update();return render();
 }finally{e[8]=x;e[9]=y;update()}
}
