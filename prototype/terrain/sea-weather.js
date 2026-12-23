// World coordinates are chart cells. Pack the same active, priority-sorted
// disks once for both terrain materials. A clear map skips the loop.
import {maxFronts} from '../../tactical-map/environment-data.js';
import {weatherProfile,weatherZones} from './climate.js';
const slots=maxFronts+1;

export function surfaceWeather(u){
 const areas=new Float32Array(4*slots),flows=new Float32Array(4*slots);
 u.zoneArea={value:areas};u.zoneSea={value:flows};u.zoneCount={value:0};
 let previous;
 return data=>{
  // Replays retain an immutable weather snapshot during camera movement.
  if(data===previous)return;
  previous=data;
  const zones=weatherZones(data);
  u.zoneCount.value=zones.length;
  zones.forEach((z,i)=>{
   const {cover,wind}=weatherProfile(z.weather),angle=z.bearing*Math.PI/180;
   const kind=z.weather==='typhoon'?1:z.weather==='icing'?2:z.weather==='sea-tide'?3:
    z.weather==='thunderstorm'?4:/rain/.test(z.weather)?5:
    z.weather==='aurora'?6:z.weather==='full-moon'?7:0;
   areas.set([z.x,z.y,z.global?-1:z.radius*z.radius,kind],i*4);
   flows.set([cover,wind,Math.sin(angle),-Math.cos(angle)],i*4);
  });
 };
}

export const surfaceGLSL=`
uniform int zoneCount;
uniform vec4 zoneArea[${slots}],zoneSea[${slots}];
vec4 conditionsAt(vec2 q,out float kind,out float weight){
 // Only soften the optical boundary inside the winning disk. Never
 // extrapolate a weather effect outside its simulation radius.
 weight=1.;
 vec4 fair=vec4(0.,.13,.9063078,.4226183);
 for(int i=zoneCount-1;i>=0;--i){
  vec4 zone=zoneArea[i];
  vec2 d=q-zone.xy;
  if(zone.z>=0.&&dot(d,d)>zone.z)continue;
  vec4 flow=zoneSea[i];
  kind=zone.w;
  if(zone.z>0.){
   weight=1.-smoothstep(.47*zone.z,zone.z,dot(d,d));
   vec2 background=zoneArea[0].z<0.?zoneSea[0].xy:fair.xy;
   flow.xy=mix(background,flow.xy,weight);
  }
  if(kind==1.)flow.zw=dot(d,d)>.00001?normalize(vec2(-d.y,d.x)):vec2(0.,1.);
  return flow;
 }
 kind=0.;
 return fair;
}`;
