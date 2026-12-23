// ===== 场景环境数据 =====
// 时间为沙盘时间，不跟随电脑时钟，也不自动推进。

export const WEATHER_GROUPS = [
  {
    level: "white",
    label: "白色天候",
    color: "#f1f5f9",
    options: [
      ["clear", "晴れ"],
      ["aurora", "オーロラ"],
      ["meteor-shower", "流星群"],
      ["full-moon", "満月"]
    ]
  },
  {
    level: "blue",
    label: "青色天候",
    color: "#70b7ff",
    options: [
      ["cloudy", "曇り"],
      ["light-rain", "小雨"],
      ["light-snow", "小雪"]
    ]
  },
  {
    level: "yellow",
    label: "黄色天候",
    color: "#f6d65b",
    options: [
      ["fog", "霧"],
      ["thunderstorm", "雷雨"],
      ["heavy-rain", "大雨"],
      ["heavy-snow", "大雪"],
      ["high-temperature", "高温"],
      ["icing", "結氷"]
    ]
  },
  {
    level: "orange",
    label: "橙色天候",
    color: "#ffa15c",
    options: [
      ["dense-fog", "濃霧"],
      ["torrential-rain", "暴雨"],
      ["blizzard", "暴雪"],
      ["sea-tide", "海潮"]
    ]
  },
  {
    level: "red",
    label: "赤色天候",
    color: "#ff7070",
    options: [
      ["typhoon", "台風"]
    ]
  }
];

const WEATHER_BY_ID = new Map();

for (const group of WEATHER_GROUPS) {
  for (const [id, label] of group.options) {
    WEATHER_BY_ID.set(id, {
      id,
      label,
      level: group.level,
      levelLabel: group.label,
      color: group.color
    });
  }
}

export function createDefaultEnvironment() {
  return {
    day: 1,
    time: "12:00",
    weather: "clear"
  };
}

export function normalizeEnvironment(value) {
  // 旧存档没有环境字段时，补充默认环境。
  if (value === undefined) {
    return createDefaultEnvironment();
  }

  if (
    value === null ||
    typeof value !== "object" ||
    Array.isArray(value)
  ) {
    throw new Error("環境設定の書式が不正です。");
  }

  const time = value.time;
  const weather = value.weather;

  if (
    typeof time !== "string" ||
    !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time)
  ) {
    throw new Error("時刻は 00:00～23:59 の形式で指定してください。");
  }

  if (
    typeof weather !== "string" ||
    !WEATHER_BY_ID.has(weather)
  ) {
    throw new Error("対応していない天候です。");
  }

  const day=value.day??1;
  if(!Number.isSafeInteger(day)||day<1)throw Error("日数は1以上の整数で指定してください。");
  return { day, time, weather, ...climateData(value.climate) };
}

const clockMinutes = time => Number(time.slice(0, 2)) * 60 + Number(time.slice(3));

function periodAt(minutes) {

  if (minutes >= 240 && minutes <= 329) {
    return { id: "dawn", label: "黎明" };
  }

  if (minutes >= 330 && minutes <= 1140) {
    return { id: "day", label: "白昼" };
  }

  if (minutes >= 1141 && minutes <= 1230) {
    return { id: "dusk", label: "夕焼" };
  }

  return { id: "night", label: "黒夜" };
}

export function getTimePeriod(time) {
  normalizeEnvironment({ time, weather: "clear" });
  return periodAt(clockMinutes(time));
}

// Keep the authored value in saves. A front still moves and expires while
// the sky is too bright to see it. Timeless callers use prefiltered IDs.
export function activeWeather(weatherId, time, ahead = 0) {
  if (!time || (weatherId !== "full-moon" && weatherId !== "aurora" && weatherId !== "meteor-shower")) {
    return weatherId;
  }
  const phase = periodAt((clockMinutes(time) + ahead * 30) % 1440).id;
  if (phase === "day" || (weatherId === "full-moon" && phase !== "night")) return "clear";
  return weatherId;
}

export function getWeatherInfo(weatherId, time) {
  const result = WEATHER_BY_ID.get(activeWeather(weatherId, time));

  if (!result) {
    throw new Error("対応していない天候です。");
  }

  return { ...result };
}

export function advanceEnvironment(environment,minutes){
  const value=normalizeEnvironment(environment);
  if(!Number.isSafeInteger(minutes)||minutes<0)throw Error('経過時間が不正です。');
  const total=clockMinutes(value.time)+minutes;
  const day=value.day+Math.floor(total/1440);
  if(!Number.isSafeInteger(total)||!Number.isSafeInteger(day))throw Error('日数の上限を超えています。');
  if(value.climate){
    value.climate.age+=minutes;
    if(!Number.isSafeInteger(value.climate.age))throw Error('気象経過時間の上限を超えています。');
  }
  const clock=total%1440;
  return {...value,day,time:String(Math.floor(clock/60)).padStart(2,'0')+':'+String(clock%60).padStart(2,'0')};
}
export const environmentTimeLabel=environment=>{const value=normalizeEnvironment(environment);return `DAY${value.day} ${value.time}`;};

// An authored front is anchored at its first active turn. Age is stored in
// simulation minutes, never derived from wall time or from animation frames.
const ranks=['white','blue','yellow','orange','red'];
export const maxFronts=24;
function frontData(raw){
  if(!raw||typeof raw!=='object'||Array.isArray(raw)||!WEATHER_BY_ID.has(raw.weather)||raw.weather==='clear')
    throw Error('局地天候の種類が不正です。');
  const front={weather:raw.weather};
  for(const [key,min,max,initial] of [
    ['x',-50000,50000],['y',-50000,50000],['radius',1,30000],
    ['bearing',0,360,90],['speed',0,3000,0],['growth',-3000,3000,0],
    ['delay',0,10000,0],['duration',1,10000,12]
  ]){
    const n=raw[key]===undefined?initial:raw[key];
    if(!Number.isFinite(n)||n<min||n>max||(['duration','delay'].includes(key)&&!Number.isInteger(n)))
      throw Error('局地天候の数値が範囲外です（'+key+'）');
    front[key]=n;
  }
  return front;
}
function climateData(c){
  if(c===undefined)return {};
  if(!c||!Array.isArray(c.fronts)||c.fronts.length>maxFronts||
    (c.slowShips!==undefined&&typeof c.slowShips!=='boolean'))throw Error('局地天候の設定が不正です。');
  const age=c.age===undefined?0:c.age;
  if(!Number.isSafeInteger(age)||age<0)throw Error('気象経過時間が不正です。');
  return {climate:{age,slowShips:c.slowShips===true,fronts:c.fronts.map(frontData)}};
}

export function weatherFronts(env,ahead=0){
  const climate=env?.climate;
  if(!climate)return [];
  const active=[];
  for(const [index,f] of climate.fronts.entries()){
    const t=Math.floor(climate.age/30)+ahead-f.delay;
    if(t<0||t>=f.duration||activeWeather(f.weather,env.time,ahead)==='clear')continue;
    const radius=Math.min(30000,f.radius+f.growth*t);
    if(radius<=0)continue;
    const angle=f.bearing*Math.PI/180,dx=Math.sin(angle)*f.speed,dy=-Math.cos(angle)*f.speed;
    active.push({...f,index,radius,x:f.x+t*dx,y:f.y+t*dy,dx,dy,left:f.duration-t});
  }
  return active;
}

function strength(id){
  return id==='high-temperature'||id==='icing'?0:ranks.indexOf(WEATHER_BY_ID.get(id)?.level);
}
// Renderers use the same ordering as weatherAlong. Equal ranks keep the later front.
export {strength as weatherStrength};
export function weatherAlong(env,a,b=a,fronts=weatherFronts(env)){
  let result=activeWeather(env?.weather??'clear',env?.time);
  if(!fronts.length||![a?.x,a?.y,b?.x,b?.y].every(Number.isFinite))return result;
  const dx=b.x-a.x,dy=b.y-a.y,d2=dx*dx+dy*dy;
  for(const f of fronts){
    const t=d2?Math.min(1,Math.max(0,((f.x-a.x)*dx+(f.y-a.y)*dy)/d2)):0;
    if((a.x+dx*t-f.x)**2+(a.y+dy*t-f.y)**2<=f.radius**2&&strength(f.weather)>=strength(result))
      result=f.weather;
  }
  return result;
}
export function localEnvironment(env,a,b=a){
  if(!env?.climate){
    const weather=activeWeather(env?.weather,env?.time);
    return weather===env?.weather?env:{...env,weather};
  }
  return {day:env.day,time:env.time,weather:weatherAlong(env,a,b)};
}
export function seaSpeedFactor(env,unit){
  if(!env?.climate?.slowShips)return 1;
  const rank=strength(weatherAlong(env,unit));
  return rank===4?.5:rank===3?.75:1;
}
