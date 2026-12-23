import {focusScene} from '../../tactical-map/focus-replay.js';
import {artColor} from '../../tactical-map/guidance-art.js';
import {getGuidanceKind} from '../../tactical-map/weapon-profile-runtime.js';
import {drawSimulationCartography} from '../../tactical-map/simulation-cartography.js';
import {projectMap as P} from '../../tactical-map/map-display.js';
import {setTacticalCamera,setVerticalExaggeration} from '../../tactical-map/relief-display.js';
import {makeTerrainRenderGrid} from '../../tactical-map/terrain-render-grid.js';
import {mountBattleReplay} from '../../tactical-map/battle-replay-ui.js';
import {splitEngagements} from '../../tactical-map/battle-replay-data.js';
const $=id=>document.getElementById(id),terrain={version:1,width:1800,height:1800,rows:101,cols:101,contourInterval:7,heights:[],rivers:[],shallows:[]};
setTacticalCamera(45,27);setVerticalExaggeration(2);
const {sin,cos}=Math;
for(let y=-900;y<=900;y+=18)for(let x=-900;x<=900;x+=18){
 const d=Math.max(-x-404+32*sin(y/51),-y-384+47*sin(x/60),Math.min(x-466,y-60),Math.min(y-580,x-10))+8*sin(x/18+y/27);
 const h=Math.round(d*(d>0?.14+.09*sin(x/40)*cos(y/36):.36));
 terrain.heights.push(Math.max(-80,h));terrain.rivers.push(h>0&&y===-486?4:0);terrain.shallows.push(h<=0&&h>-10?1:0)
}
drawSimulationCartography($('terrainLayer'),terrain,makeTerrainRenderGrid(terrain));
for(let i=-900;i<=900;i+=50)for(let j=0;j<2;j++){
 const [a,b]=[-900,900].map(n=>j?P(i,n):P(n,i));
 $('gridLayer').insertAdjacentHTML('beforeend','<path d="M'+a.x+' '+a.y+'L'+b.x+' '+b.y+'" stroke="#b4def8" opacity="'+(i%200?.055:.13)+'"/>')
}
$('viewport').setAttribute('transform','translate(156 -14)');
const units=[];
function add(id,name,x,y,z,type,side=0,L=3){
 const branch=type==='air'?'air':'navy';
 units.push({id,instanceId:id,name,x,y,z,altitude:z,depth:Math.max(0,-z),underwater:z<0,surface:0,heading:side?237:57,branch,sizeLevel:L,filled:false,
 side:['ally','enemy','neutral'][side],color:['#45dfff','#ff9b65','#ffe354'][side],observationLevel:'identified',formation:side===2?'中立':side?'第 1 戦隊':'第 58 任務部隊',snapshot:branch==='air'?{aircraft:{type:'carrier'}}:{naval:{iconType:type,kind:z<0?'submarine':'surface'}},beforeHp:12,afterHp:12,beforeStatus:'intact',status:'intact'});
 return units.at(-1)
}
add('a','アイオワ',-10,280,0,'armored',0,4);
add('b','大和',207,-96,0,'armored',1,4);
add('c','VF-18',-132,44,75,'air',0,2);
add('d','第六航空隊',105,-155,46,'air',1,2);
add('e','伊 400',264,161,-24,'recon',1,3);
add('f','デンバー',143,344,0,'combat');
add('g','最上',344,-94,0,'combat',1);
add('h','ミッドウェイ',-183,234,0,'carrier',0,4);
add('n','中立商船',198,-281,0,'combat',2,3);
add('i','雪風',27,-212,0,'combat',1,1);
for(const [id,x,y,kind,name] of [['island',-100,-440,'city','南湾市'],["base",56,-437,'airport','飛行場'],['dock',-432,-101,'port','西港']]){
 const u=add(id,name,x,y,Math.max(0,Math.round((-y-384+47*sin(x/60))*.14)),'combat',1);
 u.branch='building';u.snapshot={building:{kind,cityType:'metro',runways:2}};
}
const pairs=[['抛射','a','b'],['平射','g','f'],['惯性','c','b'],['惯性（大型）','h','g'],['射线','a','d'],['雷达','d','a'],['数控','f','b'],...['平射','抛射','惯性','雷达','数控'].map((n,i)=>[n+'（水下）',i===2?'c':i<2?'e':'f',i===2?'e':i<2?'f':'e'])];
const all=pairs.map(([guidance,actorId,targetId],i)=>({guidance,actorId,targetId,weapon:guidance,hits:i===1?0:1,...(i===3?{blast:{index:1,center:{x:344,y:-94,z:0},radius:78}}:{})}));
const titles=['齐射','抛物线与弧形曳迹','短直线 · 未命中','惯性落下','高弧与范围冲击波','持续照射','弧形修正','反向修正','水下直航','水下弧线','下沉','水下转向','水下修正'];
const replay=mountBattleReplay({getRoundBattleReportStatus:()=>({rounds:[]}),getSceneSnapshot:()=>({controls:{observationSide:'ally'}}),subscribe:()=>()=>{}});
let t=.24,run=true,last=0,scene,events,roster;
function show(index){
 const solo=all[index-1];
 events=solo?[solo]:[all[0],all[1],all[2],all[4],all[5],all[7],{...all[6],targetId:'i'}];
 roster=units.map(u=>{
 const hit=events.some(e=>e.targetId===u.id&&e.hits);
 return !hit?u:{...u,afterHp:['d','i'].includes(u.id)?0:4,fire:u.id==='b',zone:'front',flood:u.id==='f',status:u.id==='d'?'destroyed':u.id==='i'?'sunk':'heavy'}
 });
 scene?.remove();scene=focusScene($('unitLayer'),roster,events,P,{fit:false,scale:1.14});
 $('desc').firstChild.textContent=solo?solo.guidance:'海空联合交战';
 $('desc').lastChild.textContent=solo?titles[index]+'　 /　'+roster.find(u=>u.id===solo.actorId).name+' → '+roster.find(u=>u.id===solo.targetId).name:'同次序并行　 /　舰炮、空袭与水下接触';
 Array.from($('controls').children).forEach((el,i)=>el.setAttribute('aria-pressed',String(i===index)));
 t=0;run=true;paint();
}
['联合交战',...all.map(e=>e.guidance)].forEach((n,i)=>{
 const b=document.createElement('button');b.innerHTML='<i style="background:'+(i?artColor(getGuidanceKind(n)):'#fff')+'"></i>'+n;
 b.onclick=()=>show(i);$('controls').append(b)
});
function paint(){scene.paint(t);$('seek').value=t*1000;$('clock').textContent=(t*2.3).toFixed(2)+' / 2.30 s';$('toggle').textContent=run?'暂停':'播放'}
$('toggle').onclick=()=>{run=!run;paint()};
$('seek').oninput=()=>{t=$('seek').value/1000;run=false;paint()};
$('again').onclick=()=>{run=true;t=0;paint()};
$('open').onclick=()=>{
 run=false;paint();scene.hide(true);$('unitLayer').style.visibility='hidden';
 replay.open({turnNumber:18,phaseId:'order-3',units:roster,battles:splitEngagements(events)},replay.captureMap(),terrain);
};
document.querySelector('dialog').addEventListener('close',()=>{$('unitLayer').style.visibility='';scene.hide(false)});
function loop(now){
 if(run){t=(t+Math.min(80,now-last)*Number($('speed').value)/2300)%1;paint()}
 last=now;requestAnimationFrame(loop)
}
show(0);requestAnimationFrame(loop);
// Move the shared projected world without modifying scenario coordinates.
let zoom=1,ox=156,oy=-14,drag=null;
const chart=$('chart');
const screenPoint=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform(chart.getScreenCTM().inverse());
function camera(){$('viewport').setAttribute('transform','translate('+ox+' '+oy+') scale('+zoom+')');paint()}
chart.style.touchAction='none';
chart.style.cursor='grab';
chart.onpointerdown=e=>{drag=screenPoint(e);chart.setPointerCapture(e.pointerId)};
chart.onpointermove=e=>{
 if(!drag)return;
 const p=screenPoint(e);ox+=p.x-drag.x;oy+=p.y-drag.y;drag=p;camera()
};
chart.onlostpointercapture=()=>drag=null;
chart.onwheel=e=>{
 e.preventDefault();const p=screenPoint(e),next=Math.min(4,Math.max(.7,zoom*Math.exp(-e.deltaY*.001)));
 ox=p.x-(p.x-ox)*next/zoom;oy=p.y-(p.y-oy)*next/zoom;zoom=next;camera()
};
chart.ondblclick=()=>{zoom=1;ox=156;oy=-14;camera()};
document.getElementById('moment').onchange=function(){if(this.selectedIndex){run=false;t=Number(this.value)/2.3;paint();this.selectedIndex=0}};
