import {createCatalogSeed} from '../../js/catalog-seed.js';
import {harbor} from './harbor.js';
import * as T from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {stage} from './tactical.js';
import {unitLayer} from './unit-marker.js';
import {atmosphere} from './weather.js';
import {gazeForm} from '../../tactical-map/unit-icon-renderer.js';
import {getTimePeriod} from '../../tactical-map/environment-data.js';
const catalog=createCatalogSeed();
const $=s=>document.querySelector(s),host=$('#view');
const base=stage(host),{scene,renderer,canvas,ocean,ground,world}=base;
const camera=new T.PerspectiveCamera(38,1,.2,2000),controls=new OrbitControls(camera,canvas);
controls.maxPolarAngle=Math.PI*.49;controls.minDistance=14;controls.maxDistance=185;controls.enablePan=false;
const sky=atmosphere(scene),port=harbor(scene);let alt=false,spent=false,jettison=false;
const times=['04:55','13:00','19:45','22:30'];
let shot=0,hour=2,markers,units=[],time=0,run=!matchMedia('(prefers-reduced-motion: reduce)').matches;
function height(x,y){
 const bank=Math.max(x-52+6*Math.sin(y*.09),-x-70+10*Math.cos(y*.08),-y-119+9*Math.sin(x*.04));
 const ridge=2.9*Math.sin(x*.22+y*.15)+2*Math.cos(y*.35)+5*Math.cos(x*.12-y*.08)+6*Math.sin(y*.1);
 return Math.min(12+ridge*.64,bank*.38+ridge*.31);
}
const grid=Array.from({length:221},(_,i)=>Array.from({length:221},(_,j)=>{
 const x=(j-110)*3,y=(i-110)*3,z=height(x,y);
 return {x,y,z,kind:z<-2?'sea':z<=0?'shallow':'land'};
}));
base.terrain(grid);
function add(kind,side,x,y,z,heading,size=4,scale=2.7,variant=alt){
 const branch=kind==='wing'||kind==='rotor'?'air':kind==='star'?'special':['tank','artillery','infantry'].includes(kind)?'army':['city','port','airport'].includes(kind)?'building':'navy';
 const snapshot={naval:{kind:kind==='sky'?'air':kind==='subdeck'?'submarine':'surface',iconType:kind==='subdeck'?'carrier':kind},aircraft:{type:kind==='rotor'?'rotorcraft':'carrier'},special:branch==='special'?{star:6}:undefined,army:{type:kind},building:{kind}};
 const u={branch,snapshot,sizeLevel:size,currentHp:variant?4:12};
 snapshot.maxHp=12;snapshot.mounts=[];snapshot.equipmentSnapshots=[];
 function mount(position,count,barrelCount=1,supportEffect){
  const id='fixture'+snapshot.mounts.length;
  snapshot.mounts.push({equipmentId:id,position,count});
  snapshot.equipmentSnapshots.push({id,barrelCount,kind:supportEffect?'support':'weapon',supportEffect});
 }
 if(branch!=='air')delete snapshot.aircraft;
 if(branch!=='building')delete snapshot.building;
 if(branch!=='army')delete snapshot.army;
 if(kind==='armored'||kind==='combat'||kind==='sky'){
  mount('前部',variant?1:2,variant?2:3);mount('後部',variant?2:1,variant?2:3);
  mount('艦橋',variant?1:3,1,'searchlight');mount('両舷',variant?2:6,2);mount('中部①',1,3);
  if(!variant)mount('尾部',1,1,'catapult');
 }
 if(branch==='air'){
  snapshot.aircraft.engines=variant?4:2;
  snapshot.aircraft.type=kind==='rotor'?'rotorcraft':variant?'seaplane':'carrier';
  snapshot.name=variant?'爆撃機':'攻撃機';
  if(!variant){
   if(!jettison)mount('ポッド',2,1,'drop-tank');
   snapshot.equipmentSnapshots.push({id:'torpedo',kind:'weapon',name:'魚雷'});
   snapshot.aircraft.loadouts=[{id:'strike',mounts:[{equipmentId:'torpedo',count:1}]}];
   u.aircraftState={activeLoadoutId:'strike'};
   u.equipmentState={groups:[{mountIndex:snapshot.mounts.length,remainingAmmo:spent?0:1}]};
  }
 }
 if(branch==='army'){mount('戦闘',2);mount('打撃',variant?1:3);mount('指揮',1);mount('火力支援',variant?1:2)}
 if(branch==='building'){snapshot.building.runways=variant?1:3;mount('支援',variant?1:3,1,'repair-station');mount('支援',variant?2:4,1,'supply-station')}
 let carried=kind==='airport'?3:0;
 if(kind==='armored'&&!variant){
  const entry=catalog.units.find(v=>v.id==='navy-yamato-class-1941');
  u.snapshot={...entry,equipmentSnapshots:catalog.equipment};u.sizeLevel=entry.sizeLevel;
  carried=entry.embarked.reduce((n,e)=>n+e.count,0);
 }
 units.push({form:gazeForm(u,carried),side,x,y,z,heading,scale,far:shot===4});
}
function reset(){
 controls.maxPolarAngle=Math.PI*(shot===5?.68:.49);
 const [x,y,z,d,h]=[[-3,4.4,0,45,11.5],[0,21,0,54,24],[0,-14,0,44,-7],[79,11,0,60,28],[0,2,0,122,115],[0,16,0,27,14],[0,1,0,26,22],[0,2,0,38,19]][shot];
 camera.position.set(x,h,d);controls.target.set(x,y,z);controls.update();
}
function layout(){
 units=[];markers?.dispose();
 if(shot===0){
  add('armored','ally',-4,1,0,296,5,4.12);add('combat','ally',21,-24,0,258,3,3.25,true);
  add('combat','enemy',-20,-34,0,260,3);add('auxiliary','neutral',27,-29,0,211,2);
  for(let j=0;j<3;j++)add('wing','ally',-17+j*5,-19-j*3,10+j*.7,66,1,1.1);
 }else if(shot===1){
  add('sky','ally',-5,7,22,61,5,3.6);add('star','neutral',16,-14,24,22,2,1.7);
  for(let j=0;j<4;j++)add('wing','enemy',-20+j*7,-23+j*2,26-j,228,2,1.15);
  add('rotor','ally',10,6,16,56,2,1.2);
 }else if(shot===2){
  add('subdeck','ally',-4,5,-14,66,5);add('sub','enemy',12,-15,-9,268,2);
  add('combat','neutral',-9,-32,0,77,3);
 }else if(shot===3){
  for(const [kind,x,y] of [['city',95,-24],['tank',74,11],['infantry',68,0],['artillery',85,7],['airport',84,-28]])add(kind,x>90?'enemy':'ally',x,y,Math.min(12,height(x,y)),53,2,1.8);
 }else if(shot===5){add('wing','ally',0,0,16,220,3,2.4)}
 else if(shot===6){add('airport','ally',0,0,0,29,3,3.4)}
 else if(shot===7){add('armored','ally',0,8,0,285,5,3.4,alt);add('armored','ally',0,-8,0,285,5,3.4,!alt)}
 else for(let i=0;i<1000;i++)add(['wing','combat','armored','carrier'][i%4],i%3?'ally':'enemy',(i%40-19.5)*3.2,(Math.floor(i/40)-12)*4,i%4===0?10:0,i%3?34:220,2,.54);
 markers=unitLayer(scene,units);markers.begin();
 units.forEach((u,i)=>markers.set(i,new T.Vector3(u.x,u.z,u.y),u.scale));markers.finish();
 ocean.material.uniforms.tint.value=shot===2?.24:1;
 ground.visible=![0,2].includes(shot);$('#swap').hidden=[2,4].includes(shot);$('#swap').textContent=alt?'配置 B → A':'配置 A → B';
 $('#drop').textContent=jettison?'恢复副油箱':'抛副油箱';
 $('#drop').hidden=$('#fire').hidden=shot!==5||alt;
 $('#fire').textContent=spent?'恢复鱼雷':'投放鱼雷';
 $('#title').textContent=[alt?'改装配置 · 前一后二':'大和级（1941） · 前二后一','云层之上','水下接触','海岸守备区','密集编队',alt?'四发 · 水上机':('双发'+(spent?'':' · 鱼雷')+(jettison?'':' · 副油箱')),alt?'单跑道 · 维修 1 / 补给 2':'三跑道 · 维修 3 / 补给 4','同型舰 · 不同炮位'][shot];
 reset();sync();
}
let data;
function sync(){
 for(const [id,key] of [['hours',hour],['shots',shot]])[...$('#'+id).children].forEach((b,i)=>b.setAttribute('aria-pressed',i===key));
 data={time:times[hour],period:getTimePeriod(times[hour]).id,base:$('#wx').value,fronts:[],width:660,height:660};
 sky.configure(shot===2||renderer.software?null:data);
 $('#loc').textContent='DAY 01　/　'+times[hour]+'　·　'+$('#wx').selectedOptions[0].textContent;
 $('#play').textContent=run?'暂停':'播放';dirty=true;
}
let dirty=true;
const torpedo=new T.Mesh(new T.SphereGeometry(1,8,6),new T.MeshLambertMaterial({color:0x282937}));
torpedo.scale.set(.42,.42,4.02);torpedo.rotation.y=-220*Math.PI/180;torpedo.visible=false;scene.add(torpedo);
const tanks=[-1,1].map(side=>{
 const m=torpedo.clone();m.material=new T.MeshLambertMaterial({color:0x878894});m.scale.z=2.92;
 m.visible=false;scene.add(m);return m;
});
let tankTime=-10,release=-10;
$('#drop').onclick=()=>{
 jettison=!jettison;tankTime=jettison?time:-10;
 const pos=camera.position.clone();layout();camera.position.copy(pos);controls.update();
};
$('#fire').onclick=()=>{
 spent=!spent;release=spent?time:-10;
 const pos=camera.position.clone();layout();camera.position.copy(pos);controls.update();
};
$('#swap').onclick=()=>{alt=!alt;const pos=camera.position.clone();layout();camera.position.copy(pos);controls.update()};
[...document.querySelectorAll('#hours button')].forEach((b,i)=>b.onclick=()=>{hour=i;sync()});
[...$('#shots').children].forEach((b,i)=>b.onclick=()=>{shot=i;alt=false;spent=false;jettison=false;tankTime=-10;release=-10;layout()});
$('#wx').onchange=$('#crt').onchange=sync;$('#play').onclick=()=>{run=!run;sync()};
controls.addEventListener('change',()=>dirty=true);canvas.ondblclick=reset;
new ResizeObserver(()=>{const w=host.clientWidth,h=host.clientHeight||1;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);dirty=true}).observe(host);
let last=0;
function frame(now){
 requestAnimationFrame(frame);
 if(!dirty&&(!run||now-last<31))return;
 if(run)time+=Math.min(100,now-last)/1000;
 last=now;dirty=false;
 const center={x:controls.target.x,y:controls.target.z},span=camera.position.distanceTo(controls.target);
 const light=world.set(data,center,span,$('#crt').checked,run&&!matchMedia('(prefers-reduced-motion: reduce)').matches);
 world.tick(light,time);
 base.stars.paint(light,camera,time,canvas.width,canvas.height);
 markers.lighting(data.period,light.cover,light,data);
 renderer.setClimate?.(shot===2?null:data,center,span,time,light);
 sky.paint(time,center,span,camera,light);
 const elapsed=time-tankTime;
 tanks.forEach((m,i)=>{
   m.visible=shot===5&&!alt&&jettison&&elapsed<1.6;
   if(m.visible){
    const s=(i?1:-1)*(2.06+elapsed*1.6);
    m.position.set(-.77*s+.4+elapsed*1.6,14.37-elapsed*elapsed*6,-.643*s+.48+elapsed*2.3);
    m.rotation.x=elapsed*1.5;
   }
 });
 const dt=time-release;
 torpedo.visible=shot===5&&!alt&&spent&&dt<1.35;
 if(torpedo.visible)torpedo.position.set(.41+dt*3,14.37-dt*dt*8,.48+dt*3.6);
 port(shot===0,time);markers.animate(time);base.render(camera,shot!==4);
 $('output').textContent=units.length+' UNITS　 /　'+renderer.info.render.calls+' MAIN DRAWS';
}
layout();requestAnimationFrame(frame);
