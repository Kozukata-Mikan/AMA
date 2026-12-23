import {renderStudy,names,accent,tones} from './study-renderer.js';
import {specimen,defaults,angles,layoutMesh,catalogueSample,labels,SECTIONS} from './study-model.js';
import {plate,layoutPlate} from './study-plate.js';

const $=sel=>document.querySelector(sel), $all=sel=>Array.from(document.querySelectorAll(sel));
const node=(tag,text)=>Object.assign(document.createElement(tag),{textContent:text??''});
const controls=$('#fields'),presets=$('#source'),views=$('#views');
const notes=['青灰色の防錆塗装。明るい上面と暗い側面。','黒染めの鋼材。摩耗した稜線と弱い光沢。','紫灰色の外板。斜光を受ける薄い塗膜。'];
const conditions=()=>({light:+$('#light').value,wear:+$('#wear').value});
let branch='navy',side='ally',angle='normal',zoom=1,yaw,pitch,solo=null,frame=null,timer;
let states=structuredClone(defaults),mesh,plan,unit,catalogue=null,imported=false,index=0,loadIndex=0,spent=false;
const namesOf={navy:'艦船',air:'航空機',army:'陸軍'};
const settings=()=>states[branch];
const pressed=(e,on)=>e.setAttribute('aria-pressed',''+on);
function button(text,action,on){
 const b=node('button',text);b.type='button';b.onclick=action;if(on!==undefined)pressed(b,on);return b;
}
function view(t){
 angle=t;
 [yaw,pitch]=angles[branch];zoom=1;
 if(t==='top'){yaw=branch==='air'?Math.PI:Math.PI/2;pitch=Math.PI*.5}
 if(t==='low'){yaw=branch==='navy'?2.43:branch==='air'?-2.42:2.53;pitch=branch==='army'?.22:.135;zoom=1.09}
 if(t==='side'){yaw=Math.PI*.5;pitch=.08}
 if(t==='belly'){yaw=2.53;pitch=-1.04}
 updateAngles();queue();
}
function updateAngles(){
 for(const b of $all('#camera button'))pressed(b,b.dataset.view===angle);
}
function magnify(i){
 solo=i;
 views.classList.toggle('single',i!==null);
 figures.forEach(({figure,expand},k)=>{
  figure.hidden=i!==null&&i!==k;
  expand.textContent=i===null?'拡大　↗':'比較に戻る　↙';
  pressed($('#switcher').children[k],k===i);
 });
 $('#switcher').classList.toggle('visible',i!==null);
 $('#snapshot').hidden=i===null;
 queue();
}
const figures=names.map((name,i)=>{
 const figure=node('figure'),stage=node('div'),canvas=node('canvas'),title=node('div');
 const number=node('span','0'+(i+1));number.className='serial';
 title.className='title';title.append(number,node('h2',name));
 canvas.tabIndex=0;canvas.setAttribute('aria-label',name+'。ドラッグまたは矢印キーで回転');
 const expand=button('拡大　↗',()=>magnify(solo===null?i:null));
 const cap=node('figcaption'),swatch=node('span');swatch.className='swatch';
 cap.append(node('span',notes[i]),swatch);
 stage.className='stage';stage.append(canvas,title,expand);figure.append(stage,cap);views.append(figure);
 $('#switcher').append(button('0'+(i+1)+'　'+name,()=>magnify(i)));
 let drag=null;
 canvas.onpointerdown=e=>{
  drag=[e.clientX,e.clientY,yaw,pitch,e.pointerId];canvas.setPointerCapture(e.pointerId);
 };
 canvas.onpointermove=e=>{
  if(!drag||drag[4]!==e.pointerId)return;
  yaw=drag[2]-(e.clientX-drag[0])*.009;
  pitch=Math.max(-1.568,Math.min(1.568,drag[3]+(e.clientY-drag[1])*.008));
  angle='free';updateAngles();queue(true);
 };
 canvas.onlostpointercapture=()=>{drag=null;queue()};
 canvas.onwheel=e=>{
  e.preventDefault();zoom=Math.min(3.5,Math.max(.45,zoom*Math.exp(-e.deltaY*.001)));queue(true);
 };
 canvas.ondblclick=()=>view('normal');
 canvas.onkeydown=e=>{
  const dir=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].indexOf(e.key);
  if(dir<0)return;
  e.preventDefault();angle='free';updateAngles();
  if(dir<2)yaw+=dir?.15:-.15;else pitch=Math.min(1.57,Math.max(-1.57,pitch+(dir===2?.12:-.12)));queue();
 };
 return {figure,canvas,expand,swatch};
});
function queue(quick=false){
 if(frame!==null)cancelAnimationFrame(frame);
 clearTimeout(timer);
 frame=requestAnimationFrame(()=>{frame=null;draw(quick)});
 if(quick)timer=setTimeout(()=>queue(),155);
}
function draw(quick){
 if(!mesh)return;
 for(const [i,{canvas,figure,swatch}] of figures.entries()){
  if(figure.hidden)continue;
  const w=canvas.clientWidth,h=canvas.clientHeight;
  if(!w||!h)continue;
  const ratio=Math.min(Math.max(devicePixelRatio,1.35),1800/w);
  const W=Math.round(w*ratio),H=Math.round(h*ratio);
  if(W!==canvas.width||H!==canvas.height){canvas.width=W;canvas.height=H}
  renderStudy(canvas,mesh,i,{yaw,pitch,branch,side,zoom,range:angle==='far',size:unit.sizeLevel,domain:plan.domain,quick,...conditions()});
  const colors=tones[i];
  swatch.replaceChildren(...[colors[0],colors[4],colors[5],accent(i,side)].map(col=>{const x=node('i');x.style.background=col;return x}));
 }
}
function field(label,control,large=false){
 const box=node('label');box.className='field'+(large?' lg':'');
 box.append(node('span',label),control);controls.append(box);
 control.setAttribute('aria-label',label);
}
function select(label,choices,value,onchange,large=false){
 const sel=node('select');
 for(const [val,txt] of choices)sel.add(new Option(txt,String(val)));
 sel.value=String(value);sel.onchange=()=>onchange(sel.value);field(label,sel,large);
}
function config(){
 const d=settings();
 controls.replaceChildren();presets.replaceChildren();$('#message').textContent='';
 const title=$('#configTitle');title.textContent=imported?'図鑑から表示':namesOf[branch]+'の構成';
 if(imported){
  const choices=catalogue.units.map((u,i)=>[i,u.name]).filter(([i])=>catalogue.units[i].branch===branch);
  select('部隊',choices,index,v=>{index=+v;loadIndex=0;spent=false;config()},true);
  if(branch==='air'){
   const loads=catalogue.units[index].aircraft.loadouts??[];
   if(loads.length){
    select('搭載構成',[[-1,'搭載なし'],...loads.map((l,i)=>[i,l.name||i+1])],loadIndex,v=>{loadIndex=+v;spent=false;config()},true);
    if(loadIndex>=0)select('掛載状態',[[0,'攻撃前'],[1,'全弾投下後']],+spent,v=>{spent=!!+v;view('belly');redraw()});
   }
  }
  presets.append(button('試作の設定に戻る',()=>{imported=false;config();view('normal')}));
  redraw();return;
 }
 if(catalogue?.units.some(u=>u.branch===branch))presets.append(button('図鑑から選ぶ',()=>changeBranch(branch,true)));
 const menu=(label,key,items,wide=false)=>select(label,items,d[key],v=>{
   d[key]=typeof d[key]==='number'?+v:v;
   if(branch==='navy'&&key==='type'){
    if(v==='carrier'){d.fore=0;d.stern=0}
    else if(!d.fore&&!d.stern){d.fore=2;d.stern=1}
    config();return;
   }
   if(branch==='air'&&key==='type'&&v!=='land'){
    Object.assign(d,{size:2,engines:v==='seaplane'?2:1,load:2,expended:false});
    config();return;
   }
   if(branch==='air'&&key==='load'){d.expended=false;config();return}
   redraw();
  },wide);
 const num=(label,key,min,max,suffix='')=>menu(label,key,Array.from({length:max-min+1},(_,j)=>[j+min,(j+min)+suffix]));
 function toggle(label,key,a,b,callback){
  const el=button(d[key]?b:a,()=>{
   d[key]=!d[key];el.textContent=d[key]?b:a;pressed(el,d[key]);callback?.();redraw();
  },d[key]);el.dataset.logic=true;field(label,el);
 }
 function preset(label,values,camera='normal'){
  presets.append(button(label,()=>{states[branch]={...structuredClone(defaults[branch]),...values};config();view(camera)}));
 }
 menu('種別','type',labels[branch],true);num('体型','size',1,5);
 if(branch==='navy'){
  preset('連装砲の比較',{});preset('航空甲板',{type:'carrier',fore:0,stern:0,beam:20});preset('空中艦',{domain:'air',type:'combat',beam:4,fore:1});
  menu('航行区分','domain',[['surface','水上'],['air','空中'],['submarine','潜水'],['land','陸上']]);
  num('前部','fore',0,6,' 基');num('連装数','barrels',1,8,' 門');
  menu('誘導方式','gun',['抛射','平射','平射（水下）','レーダー','数控','射線','慣性'].map(x=>[x,x]),true);
  num('後部','stern',0,4,' 基');menu('両舷','beam',[0,2,4,6,10,18,32,60].map(n=>[n,n+' 組']));
  toggle('艦橋・艦尾の支援','support','なし','あり');
 }else if(branch==='air'){
  preset('艦載戦闘機',{type:'carrier',size:2,engines:1,load:2,pods:false,self:0});
  preset('魚雷とポッド',{type:'seaplane',size:3,engines:2,load:2,kind:'魚雷（水下）'},'belly');
  preset('十発全翼機',{});
  num('発動機','engines',1,10,' 基');num('主動武器','guns',0,6,' 組');num('自衛武器','self',0,6,' 組');
  menu('掛載兵装','kind',['慣性','魚雷（水下）','レーダー'].map(x=>[x,x]),true);
  num('搭載数','load',0,18,' 発');
  toggle('支援ポッド','pods','なし','2 基');
  toggle('掛載状態','expended','攻撃前','全弾投下後',()=>view('belly'));
 }else{
  preset('重戦車隊',{});preset('歩兵隊',{type:'infantry',size:2,zones:[1,1,0,0,1,1]});
  preset('防空隊',{type:'sam',size:3,zones:[1,0,0,1,1,0]});
  menu('残存耐性','ratio',[[100,'健全'],[60,'約 6 割'],[30,'約 3 割']]);
  for(const [j,name] of SECTIONS.entries()){
   const el=button(name,()=>{
    d.zones[j]=!d.zones[j];pressed(el,!!d.zones[j]);redraw();
   },!!d.zones[j]);field(['前衛','左翼','後衛','右翼','中央','最後方'][j],el,j===5);
  }
 }
 redraw();
}
function redraw(){
 try{
  unit=imported?catalogueSample(catalogue,index,loadIndex,spent):specimen(branch,settings());
  ({plan,model:mesh}=layoutMesh(unit));
  const label=labels[branch].find(([id])=>id===(plan.hull??plan.type))?.[1]??'';
  const description=branch==='navy'?('前部 '+plan.fore.reduce((s,r)=>s+(r.support?0:r.count),0)+' 基　／　両舷 '+plan.beam.reduce((s,r)=>s+r.count,0)+' 組'):
   branch==='air'?('発動機 '+plan.engines+' 基　／　'+(plan.wing?'全翼機':label)+'　／　'+(plan.bay?'爆弾倉 '+(plan.bay==='closed'?'閉':'開'):'外部搭載 '+plan.remaining+' 発')):
   '有効区画 '+plan.sections.filter(Boolean).length+' ／ 6';
  $('#heading').textContent=imported?catalogue.units[index].name:branch==='air'&&plan.wing?'全翼機':label;
  $('#subtitle').textContent='体型 '+unit.sizeLevel+'　／　'+description;
  const summary=$('#summary');
  const note=branch==='navy'?'前部と後部は基数・砲身を分けて表示。両舷の多数の兵装は左右最大 5 組ずつに集約します。':
   branch==='air'?'体型 4 以上、または発動機 5 基以上で全翼機に。掛載が 7 発以上なら、機体下面で爆弾倉の開閉を確認できます。':
   '戦闘部隊を前方に、指揮車を中央に配置。区画を切り替えると、その役割を示す車両や火器が現れます。';
  summary.replaceChildren(node('b',mesh.materials.length.toLocaleString('ja-JP')+' 三角形'),node('span',note));
  $('#message').textContent='';queue();
 }catch{mesh=null;for(const {canvas} of figures)canvas.getContext('2d').clearRect(0,0,canvas.width,canvas.height);$('#message').textContent='この部隊の構成を読み込めません。別の部隊を選択してください。'}
}
function changeBranch(id,fromFile=imported){
 branch=id;$('#belly').hidden=branch!=='air';
 for(const el of $all('#tabs button'))pressed(el,el.dataset.branch===branch);
 const idx=fromFile&&catalogue?catalogue.units.findIndex(u=>u.branch===id):-1;
 imported=idx>=0;index=idx;loadIndex=0;spent=false;
 view('normal');config();
}
for(const el of $all('#tabs button'))el.onclick=()=>changeBranch(el.dataset.branch);
for(const el of $all('#camera button'))el.onclick=()=>view(el.dataset.view);
for(const el of $all('#sides button')){
 pressed(el,side===el.dataset.side);
 el.onclick=()=>{side=el.dataset.side;for(const b of $all('#sides button'))pressed(b,el===b);queue()};
}
$('#clear').onclick=()=>{$('#light').value='-1';$('#wear').value='1';states[branch]=structuredClone(defaults[branch]);changeBranch(branch,false)};
for(const id of ['light','wear'])$('#'+id).onchange=()=>queue();
$('#reset').onclick=()=>view('normal');
$('#openFile').onclick=()=>$('#file').click();
$('#file').onchange=async e=>{
 const f=e.target.files[0];if(!f)return;
 try{
  if(f.size>32*1024*1024)throw Error();
  const obj=JSON.parse((await f.text()).replace(/^\uFEFF/,''));
  if(!Array.isArray(obj.equipment)||!Array.isArray(obj.units))throw Error();
  const units=obj.units.filter(t=>t&&labels[t.branch]&&Array.isArray(labels[t.branch])&&(t.branch!=='air'||t.aircraft)&&t.name);
  if(!units.length)throw Error();
  catalogue={units,equipment:obj.equipment};
  changeBranch(units.some(u=>u.branch===branch)?branch:units[0].branch,true);
 }catch{$('#message').textContent='AMA の図鑑 JSON を選択してください（32 MB 以下）。'}
 finally{e.target.value=''}
};
$('#snapshot').onclick=()=>{
 if(!mesh||solo===null)return;
 const image=Object.assign(document.createElement('canvas'),{width:2048,height:1024});
 renderStudy(image,mesh,solo,{yaw,pitch,branch,side,zoom,range:angle==='far',size:unit.sizeLevel,domain:plan.domain,...conditions()});
 savePlate(image,branch+'-'+(solo+1));
};
$('#export').onclick=()=>{
 if(!mesh)return;
 savePlate(plate({branch,unit,model:mesh,view:{yaw,pitch,side,zoom,range:angle==='far',domain:plan.domain,...conditions()},title:$('#heading').textContent,info:$('#subtitle').textContent+'　／　'+$('#light').selectedOptions[0].text+'　／　摩耗 '+$('#wear').selectedOptions[0].text}),branch);
};
function saveSeries(button,render,id){
 const label=button.textContent;
 button.disabled=true;button.textContent='画像を作成中…';
 // Give the browser a paint before generating the nine print views.
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
  try{savePlate(render(),id)}
  finally{button.disabled=false;button.textContent=label}
 }));
}
$('#overview').onclick=e=>saveSeries(e.currentTarget,plate,'overview');
$('#layouts').onclick=e=>saveSeries(e.currentTarget,layoutPlate,'layouts');
function savePlate(image,id){
 image.toBlob(blob=>{
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='AMA-'+id+'-comparison.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
 });
};
new ResizeObserver(()=>queue()).observe(views);
window.addEventListener('keydown',e=>{if(e.key==='Escape')magnify(null)});
changeBranch('navy');
