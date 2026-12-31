import {AIRCRAFT_TYPES} from '../js/aircraft-template.js?v=self-sealing-1';
import {el,btn,readPref,writePref} from './workbench.js';
export const levels=['戦略','戦役','戦術','詳細'];
export const kinds={navy:'艦船',air:'航空機',army:'陸軍',special:'特殊',building:'施設',lost:'残骸'};
const presets={
 標準:{},戦略:{level:'0',attack:'off',support:'off',move:'off',flight:'off'},
 海戦:{air:30,army:25,flight:'off'},航空戦:{navy:35,army:15,building:55,navyLock:true},
 対潜戦:{band:'sea',air:35,army:15,range:'aswRecon'},
 地上戦:{navy:15,air:35,contour:true},偵察:{range:'seaRecon',attack:'off',move:'off'},
 損害管理:{status:true,attack:'off',support:'all',move:'off',flight:'off',level:'2'},
 配置:{level:'2',coords:true},地図のみ:{navy:0,army:0,air:0,special:0,building:0,lost:0,attack:'off',support:'off',move:'off',flight:'off',formation:false,coverage:false,supportArea:false}
};
export function mountLayers(sim,refresh){
 const key=sim?'battleLayers':'editorLayers',defaults={level:'auto',preset:'標準',band:'all',range:'off',min:0,max:50,fade:0,terrain:100,
 ...Object.fromEntries(Object.keys(kinds).map(k=>[k,100])),orderOpacity:100,moveArea:true,
 ...Object.fromEntries('names groupNames flags count status formation coverage supportArea radius altitude road coast river contour lighting link'.split(' ').map(k=>[k,true])),
 attack:'all',support:'all',move:'all',flight:'all'};
 const saved=readPref(key+'slots',{}),p={...defaults,...readPref(key,{})};
 const menu=document.querySelector('.map-view-settings'),old=menu.querySelector('.map-view-settings-content');
 const panel=el('section','','ml-panel'),tag=el('span','','ml-level');
 document.body.append(panel);panel.hidden=true;
 const summary=menu.querySelector('summary');
 summary.textContent='レイヤー';summary.append(tag);
 const toggle=e=>{e.preventDefault();panel.hidden=!panel.hidden};
 summary.addEventListener('click',toggle);
 const close=()=>panel.hidden=true;
 const esc=e=>{if(e.key==='Escape')close()};
 document.addEventListener('keydown',esc);
 const legacy=el('div','','ml-legacy');legacy.append(...old.children);
 const graphicsSettings=legacy.querySelector('#renderSettings');
 function save(){refresh();writePref(key,p)}
 function build(){
  const h=el('header');h.append(el('strong','地図レイヤー'),btn('標準に戻す',()=>{
   for(const box of graphicsSettings?.querySelectorAll('input[data-layer-default]')??[]){
    if(box.checked===box.defaultChecked)continue;
    box.checked=box.defaultChecked;box.dispatchEvent(new Event('change',{bubbles:true}));
   }
   for(const select of graphicsSettings?.querySelectorAll('select[data-layer-default]')??[]){
    const original=select.querySelector('option[selected]');
    if(!original||select.value===original.value)continue;
    select.value=original.value;select.dispatchEvent(new Event('change',{bubbles:true}));
   }
   apply('標準');
  }),btn('×',close));
  panel.replaceChildren(h);
  function apply(name){
   for(const k of Object.keys(p))delete p[k];
   Object.assign(p,defaults,presets[name]??saved[name],{preset:name});save();build();
  }
  function folder(title){
   const d=el('details');d.name='ml-fold';d.append(el('summary',title));panel.append(d);return d;
  }
  function field(parent,label,k,choices){
   const row=el('label',label),n=el(choices?'select':'input');
   if(choices)for(const [v,t]of Object.entries(choices))n.add(new Option(t,v));
   else n.type='checkbox';
   n.dataset.layer=k;
   if(choices)n.value=p[k];else n.checked=k.includes('-')?p[k]!==false:!!p[k];
   n.onchange=()=>{
    if(k==='preset'){apply(n.value);return}
    p[k]=choices?n.value:n.checked;save();
   };
   row.append(n);parent.append(row);return n;
  }
  field(panel,'表示セット','preset',Object.fromEntries([...Object.keys(presets),...Object.keys(saved)].map(x=>[x,x])));
  field(panel,'縮尺連動','level',Object.fromEntries([['auto','自動'],...levels.map((v,i)=>[String(i),v])]));
  function slider(parent,label,k){
   const row=el('label',label),n=el('input'),val=el('span',p[k]+'%');
   n.type='range';n.value=p[k];n.dataset.layer=k;n.setAttribute('aria-label',label);
   n.oninput=()=>{p[k]=+n.value;val.textContent=n.value+'%';save()};
   row.append(n,val);parent.append(row);return row;
  }
  if(graphicsSettings)folder('画質・演出').append(graphicsSettings);
  const units=folder('部隊　·　濃度と選択');
  units.append(el('small','0% で非表示　／　右端の固定で選択を禁止'));
  for(const [k,name] of Object.entries(kinds)){
   const wrap=el('div','','ml-unit');units.append(wrap);slider(wrap,name,k);
   const lock=field(wrap,'',k+'Lock');lock.title=name+'を選択禁止';lock.setAttribute('aria-label',lock.title);
  }
  const subtypes=folder('艦種・機種・施設');
  for(const [key,values] of Object.entries({ship:[['surface','水上艦'],['submarine','水中艦'],['land','陸上艦'],['air','空中艦']],plane:AIRCRAFT_TYPES,site:[['airport','飛行場'],['port','港湾'],['city','都市']]})){
   for(const [k,name] of values)field(subtypes,name,key+'-'+k);
  }
  const text=folder('名称・状態');
  for(const [k,name] of Object.entries({names:'部隊名',groupNames:'編隊名',flags:'旗艦徽章',count:'集群数',status:'損害・異常',altitude:'高度線',link:'情報カードの接続線',type:'型式',hp:'耐性',coords:'XYZ 座標',course:'速力・方位'}))field(text,name,k);
  const orders=folder('命令・範囲');
  const modes={all:'すべて',selected:'選択のみ',off:'非表示'};
  if(sim){
   for(const [k,t]of Object.entries({attack:'攻撃線',support:'支援線',move:'移動予定',flight:'航空航路'}))field(orders,t,k,modes);
   slider(orders,'命令線','orderOpacity');field(orders,'移動範囲','moveArea');field(orders,'爆発半径','radius');field(orders,'武器射界','coverage');field(orders,'支援範囲','supportArea');
  }
  field(orders,'編隊円','formation');
  field(orders,'選択部隊の範囲','range',{off:'非表示',close:'強制識別',seaRecon:'対海偵察',airRecon:'対空偵察',aswRecon:'対潜偵察',flight:'航空往復半径'});
  orders.append(el('small','水平距離の目安。航空往復は残航続の半分。無制限では円を描画しません。'));
  const band=folder('高度・深度');
  field(band,'対象','band',{all:'全高度',high:'高空 80+',mid:'中空 30–79',low:'低空 1–29',land:'地表・海面',sea:'海面・水中',under:'水中',custom:'Z 指定'});
  for(const k of ['min','max']){
   const row=el('label',k==='min'?'Z 下限':'Z 上限'),n=el('input');n.type='number';n.value=p[k];
   n.onchange=()=>{p[k]=+n.value;p.band='custom';band.querySelector('select').value='custom';save()};row.append(n);band.append(row);
  }
  slider(band,'範囲外', 'fade');
  const terrain=folder('地形・表示設定');slider(terrain,'地形','terrain');
  field(terrain,'道路','road');
  if(sim)for(const [k,t]of Object.entries({contour:'等高線',coast:'海岸線',river:'河川',lighting:'昼夜'}))field(terrain,t,k);
  terrain.append(legacy);
  const slots=folder('マイセットに保存');
  for(let i=1;i<=4;i++)slots.append(btn('保存 '+i,()=>{const name='マイセット '+i;saved[name]={...p};writePref(key+'slots',saved);apply(name)}));
 }
 build();
 return {p,tag,destroy(){document.removeEventListener('keydown',esc);summary.removeEventListener('click',toggle);if(graphicsSettings)legacy.prepend(graphicsSettings);old.append(...legacy.children);panel.remove()}};
}
