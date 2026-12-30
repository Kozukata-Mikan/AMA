import {locale} from '../js/locale.js';
import {chartInput} from './chart-surface.js?v=5930r46';
import {activeWeather,getTimePeriod,weatherFronts,getWeatherInfo,weatherAlong,advanceEnvironment,environmentTimeLabel} from './environment-data.js?v=5918';
import {projectDisplayPoint as project,unprojectDisplayPoint} from './relief-display.js';

const ns='http://www.w3.org/2000/svg';
function shape(parent,tag,attrs){
 const n=document.createElementNS(ns,tag);
 for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);
 parent.append(n);return n;
}
export function weatherLayer(svg){
 const g=document.createElementNS(ns,'g');
 g.setAttribute('class','wx-layer');g.setAttribute('pointer-events','none');
 svg.querySelector('#terrainLayer').after(g);
 return g;
}
const pair=p=>p.x+','+p.y;
function outline(terrain){
 const x=terrain.width/2,y=terrain.height/2;
 return [[-x,-y],[x,-y],[x,y],[-x,y]].map(v=>pair(project(...v))).join(' ');
}
export function drawWeather(layer,terrain,env,ahead=0,visible=true){
 layer.replaceChildren();
 if(!visible||!env)return;
 const boundary=outline(terrain);
 const clip=shape(layer,'clipPath',{id:'wx-bounds'});
 shape(clip,'polygon',{points:boundary});
 const g=shape(layer,'g',{'clip-path':'url(#wx-bounds)'});
 const base=activeWeather(env.weather,env.time,ahead);
 if(base!=='clear'){
  const info=getWeatherInfo(base);
  shape(g,'polygon',{points:boundary,fill:info.color,opacity:.065});
 }
 for(const f of weatherFronts(env,ahead)){
  const info=getWeatherInfo(f.weather),c=project(f.x,f.y);
  const points=Array.from({length:96},(_,i)=>{
   const a=i*Math.PI/48;
   return pair(project(f.x+Math.cos(a)*f.radius,f.y+Math.sin(a)*f.radius));
  }).join(' ');
  shape(g,'polygon',{points,stroke:info.color,'stroke-width':1.6,'stroke-dasharray':'6 4','vector-effect':'non-scaling-stroke',fill:info.color,'fill-opacity':.13});
  if(f.speed){
   const end=project(f.x+f.dx,f.y+f.dy);
   shape(g,'line',{x1:c.x,y1:c.y,x2:end.x,y2:end.y,stroke:info.color,'stroke-width':2,'vector-effect':'non-scaling-stroke'});
   shape(g,'circle',{cx:end.x,cy:end.y,r:2,fill:info.color});
  }
  shape(g,'text',{x:c.x,y:c.y-6,fill:info.color,'text-anchor':'middle',class:'wx-name'}).textContent=(f.index+1)+' · '+info.label;
 }
}
export function mountForecast(svg,scene,refresh){
 const panel=document.createElement('section');
 panel.id='wxForecast';panel.hidden=true;
 panel.innerHTML='<div><strong>気象予報</strong><button type="button" aria-label="予報を閉じる">×</button></div><label>予測時刻<select><option value="0">現在</option><option value="1">30分後</option><option value="2">1時間後</option><option value="6">3時間後</option><option value="12">6時間後</option></select></label><output></output><article></article><label><input type="checkbox" checked>気象図</label><label><input id="wxEffects" type="checkbox" checked>3D 気象演出</label><small>予測は表示のみ。判定は現在の天候を使用します。</small>';
 // Keep interactive forecast controls above the decorative projection layers.
 document.body.append(panel);
 const [zones,fx]=panel.querySelectorAll('input'),ahead=panel.querySelector('select'),list=panel.querySelector('article');
 const layer=weatherLayer(svg);
 let cursor=null,trigger=null,forecast,fronts;
 function read(){
  const env=scene().environment;
  forecast=advanceEnvironment(env,Number(ahead.value)*30);
  fronts=weatherFronts(forecast);
  const baseLabel=locale==='en'?'Base weather':locale==='zh'?'基础天气':'基本';
  panel.querySelector('output').textContent=environmentTimeLabel(forecast)+' · '+baseLabel+' '+getWeatherInfo(forecast.weather,forecast.time).label;
  list.replaceChildren();
  for(const f of fronts){
   const row=document.createElement('p');
   const info=getWeatherInfo(f.weather);row.style.borderColor=info.color;
   const left=f.growth<0?Math.min(f.left,Math.ceil(f.radius/-f.growth)):f.left;
   row.textContent=(f.index+1)+'　'+info.label+'　残り '+left+'R\nX '+Math.round(f.x)+'  Y '+Math.round(f.y)+'　半径 '+Math.round(f.radius)+'格\n'+f.bearing+'°　'+f.speed+'格/R　半径変化 '+(f.growth>0?'+':'')+f.growth;
   list.append(row);
  }
  if(!fronts.length)list.textContent='局地天候なし';
  if(env.climate?.slowShips)list.append(document.createElement('br'),'水上艦の減速あり');
  cursor=document.createElement('p');list.append(cursor);cursor.textContent='地図上にカーソルを合わせて確認';
 }
 function render(){
  const s=scene();
  drawWeather(layer,s.terrain,s.environment,Number(ahead.value),zones.checked);
  if(!panel.hidden)read();
 }
 function close(){panel.hidden=true;trigger?.setAttribute('aria-expanded','false');ahead.value='0';render()}
 panel.querySelector('button').onclick=close;
 ahead.onchange=()=>{zones.checked=true;render()};zones.onchange=render;
 fx.onchange=()=>{refresh()};
 function pointer(e){
  if(panel.hidden||!cursor)return;
  const p=unprojectDisplayPoint(DOMPoint.fromPoint(chartInput(svg,e)).matrixTransform(svg.querySelector('#viewport').getScreenCTM().inverse()));
  cursor.textContent='海面基準 X '+Math.round(p.x)+'  Y '+Math.round(p.y)+' · '+getWeatherInfo(weatherAlong(forecast,p,p,fronts)).label;
 }
 svg.addEventListener('pointermove',pointer);
 return {render,enabled:()=>fx.checked,badge(b,env){
  const btn=document.createElement('button');btn.type='button';btn.className='wx-open';
  const info=getWeatherInfo(env.weather,env.time),fronts=weatherFronts(env).length;
  const hint='気象予報 · '+info.levelLabel+' · 局地天候 '+fronts+' 件';
  btn.title=hint;
  btn.setAttribute('aria-label',b.dataset.readout+' · '+hint);
  btn.setAttribute('aria-controls',panel.id);
  btn.setAttribute('aria-expanded',String(!panel.hidden));
  btn.append(...b.children);b.append(btn);trigger=btn;
  btn.onclick=()=>{if(!panel.hidden)return close();panel.hidden=false;btn.setAttribute('aria-expanded','true');read()};
 },destroy(){svg.removeEventListener('pointermove',pointer);panel.remove();layer.remove()}};
}

export function weatherScene(env,terrain,enabled=true){
 const period=getTimePeriod(env?.time??'12:00').id;
 if(!enabled||!env)return {width:terrain.width,height:terrain.height,period,base:'clear',fronts:[]};
 return {width:terrain.width,height:terrain.height,period,base:activeWeather(env.weather,env.time),fronts:weatherFronts(env)};
}
