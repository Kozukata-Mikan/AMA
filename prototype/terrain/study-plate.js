import {renderStudy,names} from './study-renderer.js';
import {specimen,defaults,angles,layoutMesh} from './study-model.js';
// Exportable overview is independently rendered at print resolution.
export function plate(current){
 const board=Object.assign(document.createElement('canvas'),{width:2424,height:current?715:1604});
 const c=board.getContext('2d');c.fillStyle='#0d1419';c.fillRect(0,0,board.width,board.height);
 function text(value,x,y,px,fill='#e7f2ff',weight=500){
  c.fillStyle=fill;c.font=weight+' '+px+'px "Yu Gothic","Noto Sans CJK JP",sans-serif';c.fillText(value,x,y);
 }
 text('A M A',48,68,35,'#bfd0d7',700);text(current?'遥望    /    '+[...current.title].slice(0,35).join(''):'遥望    /    塗装と光の比較',240,68,34);
 text('MATERIAL STUDY   01 — 03',1930,65,26,'#92adbf');
 const desc=['青灰色の塗装  ·  曇天','黒染めの鋼材  ·  薄日','紫灰色の外板  ·  夕暮れ'];
 for(let i=0;i<3;i++){
  const x=48+i*780;
  text('0'+(i+1),x,152,29,'#a7bdc5');text(names[i],x+70,152,42,'#f2f7f9',700);
  const condition=current?.view?.light??-1;
  text(condition<0?desc[i]:desc[i].split('  ·  ')[0]+'  ·  '+['曇天','薄日','夕暮れ','共通光'][condition],x+203,152,23,'#9fbbd1');
  if(current){
   const img=Object.assign(document.createElement('canvas'),{width:1048,height:618});
   renderStudy(img,current.model,i,{...current.view,size:current.unit.sizeLevel,branch:current.branch});
   c.drawImage(img,x,186,766,445);
   continue;
  }
  for(const [j,branch] of ['navy','air','army'].entries()){
   const d=defaults[branch],{model}=layoutMesh(specimen(branch,d)),[yaw,pitch]=angles[branch];
   const img=Object.assign(document.createElement('canvas'),{width:1048,height:618});
   renderStudy(img,model,i,{yaw,pitch,size:d.size,branch});
   const y=186+j*457;
   c.drawImage(img,x,y,766,445);
   c.fillStyle='#101517b8';c.fillRect(x+18,y+389,[343,329,295][j],42);
   text(['装甲艦   /   前部 2 基 × 2 連装','全翼機   /   発動機 10 基','重戦車   /   6 区画'][j],x+32,y+418,22,'#deeffb');
  }
 }
 text(current?current.info:'同一構成・同一視点     ／     試作モデル',48,board.height-23,22,'#83a7c1');text('AMA    5.9.3',2218,board.height-23,22,'#92adbf');
 return board;
}

// The showroom also exports the difference between equipment states without
// altering any of the viewer's current controls or selected catalogue.
export function layoutPlate(){
 const board=Object.assign(document.createElement('canvas'),{width:2424,height:1718});
 const c=board.getContext('2d');
 const label=(x,y,txt,sz,col='#e5f4ff',weight=500)=>{
  c.font=weight+' '+sz+'px "Yu Gothic","Noto Sans CJK JP",sans-serif';c.fillStyle=col;c.fillText(txt,x,y);
 };
 c.fillStyle='#0d1419';c.fillRect(0,0,board.width,board.height);
 label(48,68,'A M A',35,'#bfd0d7',700);label(240,68,'遥望   /   装備と配置',34);
 label(1930,66,'LAYOUT STUDY     01    —    03',26,'#92adbf');
 const rows=[
  ['navy','艦船','艦首・両舷・支援設備','ally',[
   ['装甲艦　／　前部 2 基 × 2 連装',{beam:0,stern:0,support:false}],
   ['装甲艦　／　両舷 18 組・支援設備を追加',{stern:0}],
   ['航空艦　／　飛行甲板・艦載機',{type:'carrier',fore:0,stern:0,beam:8}]
  ],[2.13,.68]],
  ['air','航空機','機体下面・爆弾倉','enemy',[
   ['双発機　／　魚雷 2 発・支援ポッド 2 基',{type:'land',engines:2,size:3,load:2,kind:'魚雷（水下）'}],
   ['全翼機　／　12 発を収納・扉閉鎖',{}],
   ['全翼機　／　投下後・扉開放',{expended:true}]
  ],[2.53,-1.04]],
  ['army','陸軍','役割ごとに代表モデルを配置','neutral',[
   ['重戦車　／　戦闘・指揮',{zones:[1,0,0,0,1,0]}],
   ['火力支援・防空を追加',{zones:[1,1,0,1,1,0]}],
   ['打撃・支援センターを追加',{}]
  ],[2.35,.78]]
 ];
 for(const [j,[branch,name,caption,side,list,[yaw,pitch]]] of rows.entries()){
  const y=156+j*505;
  label(48,y-24,'0'+(j+1),28,'#70d9e1');label(112,y-24,name,32,'#eff8fa',700);label(270,y-25,caption,24,'#a1bcd0');
  for(const [k,[txt,values]] of list.entries()){
   const x=48+k*780;
   const d={...defaults[branch],...values},{model}=layoutMesh(specimen(branch,d));
   const panel=Object.assign(document.createElement('canvas'),{width:1130,height:570});
   renderStudy(panel,model,0,{branch,yaw,pitch,size:d.size,side});
   c.drawImage(panel,x,y,766,386);
   label(x+9,y+424,txt,25);
  }
 }
 label(48,1695,'試作モデル     ／     同一行は同じ視点で表示',22,'#83a7c1');
 label(2218,1695,'AMA    5.9.3',22,'#92adbf');
 return board;
}
