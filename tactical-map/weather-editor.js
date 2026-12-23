import {normalizeEnvironment,maxFronts,weatherFronts} from './environment-data.js?v=5918';
import {weatherLayer,drawWeather} from './weather-map.js?v=5918';
import {unprojectDisplayPoint} from './relief-display.js';

export function editWeather(section,svg,store,base,clock,canApply){
 const box=document.createElement('details');box.className='wx-edit';
 box.innerHTML='<summary>局地天候・移動</summary><p>北 0°・東 90°。1R＝30分、5格＝1km。開始待ち 0 は第1Rから発生。半径が0になると消滅します。</p><div class="wx-presets"><button type="button">＋ 気象圏</button><button type="button">雨雲の通過</button><button type="button">台風の接近</button></div><article></article><label><input type="checkbox">水上艦の減速（橙 −25％／赤 −50％）</label><label>地図プレビュー <output>現在</output><input type="range" min="0" max="24" value="0"></label><small></small>';
 section.append(box);
 const layer=weatherLayer(svg),list=box.querySelector('article'),slow=box.querySelector('[type=checkbox]'),time=box.querySelector('[type=range]'),note=box.querySelector('small');
 let picking=null;
 function cancel(){if(picking)picking.textContent='地図で指定';picking=null}
 function value(){
  const fronts=[...list.children].map(row=>Object.fromEntries([...row.querySelectorAll('[name]')].map(n=>[n.name,n.name==='weather'?n.value:n.valueAsNumber])));
  return fronts.length||slow.checked?{climate:{fronts,slowShips:slow.checked}}:{};
 }
 function preview(){
  try{
   const env=normalizeEnvironment({time:clock.value,weather:base.value,...value()});
   const n=Number(time.value);
   box.querySelector('output').textContent='+'+n+'R';
   drawWeather(layer,store.getSceneSnapshot().terrain,env,n);
   note.textContent='発生中 '+weatherFronts(env,n).length+' ／ 設定 '+list.children.length+'　適用で保存';
  }catch(e){note.textContent=e.message}
 }
 function add(f={}){
  if(list.children.length>=maxFronts){note.textContent='最大 '+maxFronts+' 件です。';return}
  const row=document.createElement('fieldset'),select=base.cloneNode(true);
  select.removeAttribute('id');select.name='weather';select.querySelector('[value=clear]').remove();select.value=f.weather??'heavy-rain';
  row.append(select);
  function button(label,fn){const n=document.createElement('button');n.type='button';n.textContent=label;n.onclick=fn;row.append(n);return n}
  const pick=button('地図で指定',()=>{const was=picking===pick;cancel();if(!was){picking=pick;pick.textContent='地図をクリック…'}});
  button('削除',()=>{cancel();row.remove();preview()});
  for(const [key,title,def,min,max] of [['x','中心 X',0,-50000,50000],['y','中心 Y',0,-50000,50000],['radius','半径（格）',80,1,30000],['growth','半径変化/R',0,-3000,3000],['bearing','進行方位 °',90,0,360],['speed','速度（格/R）',25,0,3000],['delay','開始待ち R',0,0,10000],['duration','持続 R',12,1,10000]]){
   const label=document.createElement('label'),input=document.createElement('input');
   Object.assign(input,{type:'number',name:key,required:true,min,max,step:['delay','duration'].includes(key)?'1':'any',value:f[key]??def});
   label.append(title,input);row.append(label);
  }
  list.append(row);
 }
 function place(e){
  if(!picking||!box.open||e.button!==0||!canApply())return;
  e.preventDefault();e.stopImmediatePropagation();
  const p=unprojectDisplayPoint(new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.querySelector('#viewport').getScreenCTM().inverse()));
  for(const k of ['x','y'])picking.parentNode.querySelector('[name='+k+']').value=Math.round(p[k]);
  cancel();preview();
 }
 svg.addEventListener('pointerdown',place,true);
 const [newZone,rain,storm]=box.querySelectorAll('.wx-presets button');
 for(const [i,btn] of [newZone,rain,storm].entries())btn.onclick=()=>{
  const t=store.getSceneSnapshot().terrain,d=Math.round(Math.min(t.width,t.height)/4);
  add([{}, {x:-d,radius:Math.max(1,Math.round(d*.6)),speed:Math.ceil(d/4),duration:11},
   {weather:'typhoon',y:d,bearing:0,speed:Math.ceil(d/6),radius:Math.max(1,Math.round(d*.35)),growth:Math.ceil(d/18),duration:15}][i]);
  preview();
 };
 box.oninput=preview;box.ontoggle=()=>{cancel();preview()};base.addEventListener('change',preview);
 clock.addEventListener('input',preview);
 return {value,load(env){cancel();list.replaceChildren();slow.checked=!!env.climate?.slowShips;time.value=0;for(const f of env.climate?.fronts??[])add(f);preview()},
 destroy(){base.removeEventListener('change',preview);clock.removeEventListener('input',preview);svg.removeEventListener('pointerdown',place,true);layer.remove()}};
}
