// Presentation only. The simulation owns its clock, weather fronts and rules.
// The 24-hour curve is an art direction for AMA, not a second solar calendar.
import {weatherAlong,weatherStrength,activeWeather} from '../../tactical-map/environment-data.js';

// Local minutes, zenith, horizon, directional light, water, intensity,
// elevation, blue night fill, copper twilight reflection.
const stops=[
 [   0,0x040818,0x2c3b5d,0x8ca7ce,0x081327,.25,.26,1,0],
 [ 205,0x0c1732,0x465778,0xaac8ed,0x10203a,.36,.12,.91,.02],
 [ 248,0x263558,0xb58b97,0xffbb9a,0x162e46,.68,.045,.57,.48],
 [ 290,0x394f71,0xebb7a6,0xffd4aa,0x244559,1.06,.13,.18,.66],
 [ 355,0x43638c,0xf2d2b0,0xffdfba,0x235069,1.35,.28,.03,.33],
 [ 535,0x305679,0xc4d4d6,0xffeecd,0x195369,1.59,.63,0,.03],
 [ 740,0x254b71,0xb8d4dc,0xfff4e3,0x15576d,1.84,.84,0,0],
 [ 965,0x2e4c6a,0xc3cdd3,0xffe6c0,0x17485f,1.58,.55,0,.12],
 [1090,0x454d6b,0xe9b08c,0xffcc91,0x233b50,1.42,.28,0,.57],
 [1155,0x423c5a,0xe19b72,0xffb779,0x2e273c,1.66,.143,.06,.96],
 [1185,0x352f4a,0xc07c69,0xffa769,0x221d35,1.27,.065,.23,1],
 [1215,0x202748,0x825e77,0xf3a592,0x161b30,.61,.027,.64,.64],
 [1260,0x101936,0x49557b,0xb2c6ec,0x0e1931,.34,.11,.92,.12],
 [1440,0x040818,0x2c3b5d,0x8ca7ce,0x081327,.25,.26,1,0]
];
const mix=(a,b,t)=>a+(b-a)*t;
function tint(a,b,t){
 let result=0;
 for(const shift of [16,8,0])result|=Math.round(mix(a>>shift&255,b>>shift&255,t))<<shift;
 return result;
}
export function daylight(data){
 const clock=data?.time;
 const minutes=/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(clock)?Number(clock.slice(0,2))*60+Number(clock.slice(3)):
  ({dawn:290,dusk:1165,night:0,day:720}[data?.period]??720);
 const i=stops.findIndex(row=>row[0]>minutes),a=stops[i-1],b=stops[i];
 const f=(minutes-a[0])/(b[0]-a[0]);
 const palette=a.slice(1,7).map((value,j)=>(j<4?tint:mix)(value,b[j+1],f));
 // Light travels from east to west. Across midnight the dim sky key
 // continues through the opposite arc, without a vector or colour jump.
 const angle=(minutes-270)*Math.PI*2/1440;
 const vertical=palette[5],r=Math.sqrt(1-vertical*vertical);
 return {palette,solar:[Math.cos(angle)*r,vertical,-Math.sin(angle)*r],
  night:mix(a[7],b[7],f),dusk:mix(a[8],b[8],f)};
}

// Cover and wind are optical coefficients, never movement or recon modifiers.
const conditions={
 clear:[0,.13],cloudy:[.48,.28],'light-rain':[.43,.34],'heavy-rain':[.72,.63],
 'torrential-rain':[.91,.85],thunderstorm:[.86,.78],'light-snow':[.46,.24],
 'heavy-snow':[.79,.5],blizzard:[.97,.94],fog:[.91,.085],'dense-fog':[.99,.04],
 'high-temperature':[.18,.08],icing:[.48,.02],'sea-tide':[.45,.74],typhoon:[.96,1]
};
const profiles=new Map(Object.entries(conditions).map(([id,[cover,wind]])=>[id,Object.freeze({
 cover,wind,fog:/fog|blizzard/.test(id),storm:/typhoon|thunder|heavy|torrential|blizzard/.test(id),
 snow:/snow|blizzard/.test(id)
})]));
export function weatherProfile(id){return profiles.get(id)??profiles.get('clear')}

// Raw weather can also arrive from a standalone preview or a replay.
export function skyConditions(data){
 if(!data?.time)return data;
 const base=activeWeather(data.base,data.time);
 const visible=f=>activeWeather(f.weather,data.time)===f.weather;
 if(base===data.base&&(!data.fronts||data.fronts.every(visible)))return data;
 return {...data,base,fronts:(data.fronts??[]).filter(visible)};
}
export function weatherAt(data,point){
 data=skyConditions(data);
 if(data?.showEffects===false)return 'clear';
 return weatherAlong({weather:data?.base??'clear'},point,point,data?.fronts??[]);
}

// Stable priority, so the innermost shader/CPU pass and the HUD agree even
// on a boundary, tie or a weak front moving through a stronger global storm.
export function weatherZones(data){
 if(!data||data.showEffects===false)return [];
 const {base='clear',width=0,height=0,fronts=[]}=skyConditions(data);
 const rank=weatherStrength(base);
 const list=fronts.filter(f=>f.radius>0&&weatherStrength(f.weather)>=rank)
  .sort((a,b)=>weatherStrength(a.weather)-weatherStrength(b.weather))
  .map(f=>({...f,bearing:f.bearing??115,global:false}));
 if(base!=='clear')list.unshift({x:0,y:0,bearing:115,weather:base,global:true,radius:Math.hypot(width,height)/2});
 return list;
}

// One short discharge and a longer afterglow, shared with water reflections.
export function lightning(seconds){
 const t=seconds%6;
 if(t<.21||t>.96)return 0;
 return t<.33?(t-.21)/.12:Math.max(0,(Math.exp(-8*(t-.33))-.0065)/.9935);
}
export function lighting(data,point={x:0,y:0},time=0){
 const weather=weatherAt(data,point);
 const front=data?.fronts?.findLast(f=>f.weather===weather&&Math.hypot(point.x-f.x,point.y-f.y)<=f.radius);
 const bearing=weather==='typhoon'?Math.atan2(point.y-(front?.y??0),point.x-(front?.x??0))*180/Math.PI+180:front?.bearing??115;
 const light=daylight(data);
 if(weather==='full-moon'){
  light.palette[2]=0xcbe4ff;
  light.palette[4]+=.36;
  light.night*=.76;
 }
 return {...light,...weatherProfile(weather),weather,bearing,
  flash:weather==='thunderstorm'?lightning(time):0};
}
