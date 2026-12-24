import {fieldGeometry} from './field-model.js';
import * as T from 'three';
// Pre-plan records carry only exposed barrel counts per mounting position.
// Derive the same hull from that record without consulting a live catalogue.
export function legacyNavalPlan(kind,d={},size=1){
 if(kind!=='sub'&&kind!=='subdeck'&&kind!=='crawler')return;
 d??={};
 size=Math.min(5,Math.max(1,size||1));
 const carrier=kind==='subdeck'||d.runway>0;
 const plan={branch:'navy',domain:kind==='crawler'?'land':'submarine',
  hull:carrier?'carrier':'combat',size,deck:Math.min(6,d.deck||0),bridge:[]};
 for(const key of ['fore','mid','mid2','beam','aft','tail']){
  const row=Array.isArray(d[key])?d[key]:[];
  plan[key]=row.slice(0,key==='beam'?10:6).map(n=>({kind:'direct',count:1,barrels:Math.max(1,Number(n)||1)}));
 }
 if(d.bridge>0)plan.bridge.push({kind:'station',support:true,count:d.bridge});
 if(d.catapult>0)plan.tail.push({kind:'catapult',support:true,count:d.catapult});
 if(d.runway>0)plan.tail.push({kind:'runway',support:true,count:d.runway});
 return plan;
}
// Local coordinates: +Y up, -Z forward. Bake each arrangement into one mesh.
export function detailedGeometry(kind,d={}){
 const plan=d?.plan??legacyNavalPlan(kind,d);
 if(plan && !kind.startsWith('star') && !['port','airport','city'].includes(kind)){
  const built=fieldGeometry(plan);
  if(built){
   // The standalone fallback preview has an ordinary Lambert material.
   if(!d?.plan)built.deleteAttribute('paintRole');
   return built;
  }
 }
 const p=[],colors=[],tone=new T.Color(),v=new T.Vector3(),rot=new T.Quaternion();
 const dark=0x222536,steel=0x535867,edge=0x949194,deck=0x8b7364,glass=0xffbf74,ink=0x191e2a;
 function tri(a,b,c,col){
  p.push(...a,...b,...c);
  tone.set(col);if(col===glass)tone.multiplyScalar(3.5);
  for(let i=0;i<3;i++)colors.push(tone.r,tone.g,tone.b);
 }
 function quad(a,b,c,e,k){tri(a,b,c,k);tri(a,c,e,k)}
 function skin(rows,k){
  const n=rows[0].length;
  for(let j=1;j<rows.length;j++)for(let i=0;i<n;i++){
   const l=(i+1)%n;
   quad(rows[j-1][i],rows[j-1][l],rows[j][l],rows[j][i],typeof k==='function'?k(i,j):k);
  }
  for(const ring of [rows[0],rows.at(-1)])for(let i=2;i<n;i++)tri(ring[0],ring[i-1],ring[i],typeof k==='function'?k(0,0):k);
 }
 function box(x,y,z,w,h,l,k=steel,taper=1){
  skin([0,1].map(i=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[x+a*w*.5*(i?taper:1),y+i*h,z+b*l*.5*(i?taper:1)])),k);
 }
 function tube(a,b,r,k=dark,n=4){
  v.set(...b).sub(new T.Vector3(...a)).normalize();rot.setFromUnitVectors(new T.Vector3(0,1,0),v);
  skin([a,b].map(pt=>Array.from({length:n},(_,i)=>{
   const angle=(i+.5)*Math.PI*2/n;
   return new T.Vector3(Math.cos(angle)*r,0,Math.sin(angle)*r).applyQuaternion(rot).add(new T.Vector3(...pt)).toArray();
  })),k);
 }
 function spindle(x,y,z,w,h,l,k){
  skin([[-1,.065],[-.8,.68],[-.36,1],[.36,.97],[.79,.62],[1,.052]].map(([a,r])=>Array.from({length:10},(_,i)=>{
   const t=i*Math.PI/5;return [x+w*r*Math.cos(t),y+h*r*Math.sin(t),z+a*l];
  })),k);
 }
 function plane(x,y,z,s){
  box(x,y,z,.18*s,.13*s,1.4*s,steel);box(x,y+.06,z-.14*s,1.4*s,.055*s,.28*s,edge);
  box(x,y+.09*s,z+.55*s,.64*s,.06*s,.14*s,steel);
 }
 function gun(x,y,z,dir,n,q,side=0){
  if(q===1&&y>.24)box(x,.23,z,.38,y-.23,.16,dark);
  box(x,y,z,.45*q,.095*q,.18*q,dark);
  box(x,y+.086*q,z,.44*q,.187*q,.19*q,steel,.79);
  box(x,y+.27*q,z,.33*q,.016*q,.14*q,edge);
  for(let j=0;j<n;j++){
   const dx=(j-(n-1)/2)*.085*q;
   tube([x+(side?0:dx),y+.176*q,z+(side?dx*.47:0)],[x+(side?side*.48*q:dx),y+.31*q,z+(side?dx*.47:.405*q*dir)],.028*q,ink);
  }
 }
 if(kind==='skyship'){
  spindle(0,.62,0,.74,.73,1.4,i=>[0x696676,0x98909a,0xb6aa9d,0x99929b,0x767481,0x4d5266,0x414658,0x34394f,0x414658,0x4d5266][i]);
  for(const s of [-1,1]){
   tri([0,.62,.83],[0,.62+s*1.04,1.36],[0,.62,1.29],steel);
   tri([0,.62,.83],[s*1.06,.62,1.36],[0,.62,1.29],edge);
   spindle(s*.65,.18,.45,.134,.114,.35,steel);
   tube([s*.65,.18,.77],[s*.65,.18,.86],.18,dark,6);
  }
  for(const z of [-.43,.43])for(const side of [-1,1])tube([side*.17,-.2,z],[side*.49,.17,z],.023,edge);
  for(const z of [-.36,.36])for(let j=0;j<10;j++){
   const pt=i=>[.745*Math.cos(i*Math.PI/5),.62+.736*Math.sin(i*Math.PI/5),z];
   tube(pt(j),pt(j+1),.013,steel);
  }
  box(0,-.29,0,.43,.28,1.32,steel,.78);box(0,-.18,0,.45,.04,1.22,glass);
  for(const [arr,sign] of [[d.fore,-1],[d.aft,1]])arr?.forEach((n,i)=>gun(0,-.42,sign*(.26+i*.17),sign,n,.48));
 }else if(['wing','rotor'].includes(kind)){
  const span=d.role==='bomber'?2.05:d.role==='attack'?1.65:1.48;
  spindle(0,0,0,.195,.19,1.36,steel);spindle(0,.16,-.48,.123,.096,.38,dark);
  for(const s of [-1,1]){
   quad([0,0,-.58],[span*s,.095,-.2],[span*s,.1,.07],[0,0,.13],edge);
   quad([0,.09,.75],[s*.64,.14,1.02],[s*.64,.14,1.2],[0,.09,1.14],steel);
   if(d.water==='float') {spindle(s*.45,-.44,-.14,.083,.105,.83,steel);tube([s*.45,-.4,0],[s*.45,.01,0],.042)}
  }
  tri([0,.04,.65],[0,.56,1.23],[0,.03,1.3],dark);
  if(d.water==='boat')spindle(0,-.19,0,.21,.14,1.28,dark);
  const n=d.engines||1;
  for(let i=0;i<n;i++){
   const x=(i-(n-1)/2)*span*1.54/Math.max(n,2),z=x===0?-1.12:-.41;
   tube([x,0,z-.24],[x,0,z+.22],.146,steel,7);tube([x,0,z-.26],[x,0,z-.23],.136,ink,7);
  }
  if(kind==='rotor'){tube([0,.1,0],[0,.52,0],.044);for(const s of [-1,1])tube([-1.18,.52,s*1.18],[1.18,.52,-s*1.18],.04,ink)}
  d.stores?.forEach((t,i)=>{
   const x=d.stores.length===1?0:(i%2?1:-1)*(.43+.26*Math.floor(i/2));
   tube([x,0,-.1],[x,-.31,-.1],.035);
   spindle(x,-.34,-.13,.09,.088,t==='torpedo'?.85:t==='tank'?.63:.4,t==='tank'?edge:dark);
  });
 }else if(['armor','column','battery'].includes(kind)){
  const type=d.type??'infantry';
  for(let i=0;i<(d.rank??3);i++){
   const x=[0,-.78,.78][i],z=[-.65,.23,.23][i];
   if(['infantry','mountain','marine','assault','sof','cavalry'].includes(type)){
    for(let j=-1;j<=1;j++){box(x+j*.198,0,z,.115,.32,.12,dark,.7);box(x+j*.198,.33,z,.098,.1,.097,edge)}
   }else{
    const heavy=type==='heavy';
    box(x,0,z,heavy?.79:.58,heavy?.4:.286,.96,steel,.83);
    for(const s of [-1,1])box(x+s*.27,0,z,.14,.16,1,ink);
    if(['ssm','sam'].includes(type))for(let j=-1;j<=1;j++)tube([x+j*.17,.34,z+.31],[x+j*.17,1,z-.53],.078,edge);
    else if(type==='signal')tube([x,.26,z],[x,1.38,z],.025);
    else if(type==='medic'){box(x,.27,z,.49,.25,.72,edge);for(const a of [0,1])box(x,.53,z,a?.37:.1,.02,a?.1:.37,0xba352f)}
    else if(['motor','transport'].includes(type))box(x,.28,z+.11,.53,.31,.63,deck,.79);
    else {if(type==='spg')box(x,.28,z+.1,.52,.21,.56,dark,.8);gun(x,type==='spg'?.47:heavy?.4:.28,z,-1,1,heavy?1.26:1)}
   }
  }
  if(d.rank!==0){
   for(let j=0;j<d.rear;j++)tube([-.5+.49*j,.14,1.18],[-.5+.49*j,.61,.62],.105,steel);
   for(let j=0;j<d.aid;j++)box(1.23,.01,-.75+j*.54,.35,.34,.43,deck,.46);
   for(let j=0;j<d.front;j++)box(-.6+j*.6,0,-1.3,.34,.16,.24,steel,.55);
   if(d.command)tube([0,.03,.49],[0,.97,.49],.023);
  }
 }else if(kind.startsWith('star')){
  const n=Number(kind.slice(4));
  for(let l=0;l<2;l++){
   const point=i=>{const a=i*Math.PI/n+l*Math.PI/n,r=(i%2?.76:1.66)*(1-l*.21);return [r*Math.sin(a),.65+l*.45+r*.31*Math.sin(a+l*3),-r*Math.cos(a)]};
   for(let i=0;i<2*n;i++)tube(point(i),point(i+1),.052,l?glass:edge);
  }
  for(let j=0;j<n;j++)box(1.94*Math.sin(j*6.28/n),.75+.43*Math.sin(j),1.94*Math.cos(j*6.28/n),.11,.21,.11,edge,.12);
 }else if(['city','airport','port'].includes(kind)){
  box(0,0,0,3.6,.09,3.6,dark);
  if(kind==='airport'){
   for(let i=0;i<(d.runways??1);i++){
    const x=(i-((d.runways??1)-1)/2)*.6;
    box(x,.09,0,.45,.05,3.48,steel);
    for(let j=-3;j<=3;j++)box(x,.14,j*.43,.033,.012,.19,edge);
   }
   box(-1.38,.09,-1,.29,.7,.31,steel);box(-1.38,.79,-1,.46,.105,.46,glass);
  }else if(kind==='city'){
   for(let j=0;j<(d.city==='town'?5:12);j++)box(j%4*.66-1,.09,Math.floor(j/4)*.77-.98,.53,.47+(j*7%5)*.32,.59,steel);
  }else for(let j=-1;j<=1;j++){
   box(j,.1,1,.49,.11,2.49,steel);tube([j,.2,.16],[j,1,.16],.076);tube([j,1,.16],[j+.48,1.23,.76],.047);
  }
  let k=0;
  for(const id of ['repair','supply','control'])for(let i=0;i<d[id];i++,k++){
   const x=k%2?1.38:-1.38,z=1.56-Math.floor(k/2)*.36;
   if(id==='supply')tube([x,.1,z],[x,.45,z],.16,edge,8);
   else box(x,.09,z,.43,id==='repair'?.32:.65,.29,id==='repair'?deck:edge,.79);
  }
  for(let i=0;i<d.deck;i++)plane(1.45,.2,-1.53+i*.4,.22);
 }else{
  const carrier=kind==='carrier'||d.runway>0;
  const w=carrier?.78:kind==='armored'?.58:kind==='recon'?.34:.46;
  const rings=[[-1.4,.018,.31],[-1.15,.6,.25],[-.72,.95,.23],[-.3,1,.23],[.61,1,.23],[1.17,.7,.21],[1.4,.33,.18]];
  skin(rings.map(([z,r,h])=>[[-r*w,h,z],[r*w,h,z],[r*w*.86,-.055,z],[-r*w*.86,-.055,z]]),i=>i===0?deck:dark);
  if(carrier)box(0,.26,0,1.63,.058,2.75,deck);
  else box(0,.23,0,w*1.46,.108,1.21,steel);
  const X=carrier?.63:0,H=kind==='armored'?4:2;
  for(let i=0;i<H;i++){
   box(X,.334+i*.125,-.24,.33-i*.037,.13,.21,steel,.82);
   box(X,.447+i*.125,-.24,.39-i*.04,.023,.22,edge);
  }
  const top=.35+H*.125;
  tube([X,.32,.53],[X,.91,.53],.016,dark);
  tube([X,top+.27,-.24],[X,.9,.53],.007,ink);
  tube([X-.21,.83,.53],[X+.21,.83,.53],.012,dark);
  for(const side of [-1,1])tube([side*w*.65,.25,-.49],[X,top+.05,-.24],.009,steel);
  box(X,top,-.24,.32,.033,.14,glass);
  tube([X,top,-.24],[X,top+.375,-.24],.021);
  for(let j=0;j<(d.bridge||1);j++)box(X,top+.093+j*.078,-.24,.34-j*.04,.015,.018,ink);
  for(let i=0;i<(kind==='armored'?2:1);i++){
   const z=.078+i*.219;tube([X,.31,z],[X,.731,z+.04],.086,steel,8);tube([X,.704,z+.04],[X,.77,z+.04],.093,ink,8);
  }
  for(const [zone,dir] of [['fore',-1],['aft',1]])(d[zone]??[]).forEach((n,i)=>gun(0,.24+i*.105,dir*(1.04-i*.245),dir,n,1));
  d.mid?.forEach((n,i)=>gun(-w*.61,.35,-.43+i*.31,-1,n,.51));
  d.mid2?.forEach((n,i)=>gun(w*.61,.35,-.26+i*.31,1,n,.51));
  d.beam?.forEach((n,i)=>gun((i%2?1:-1)*w,.23,-.51+Math.floor(i/2)*.32,0,n,.54,i%2?1:-1));
  d.tail?.forEach((n,i)=>gun((i-1)*.16,.26,1.23,1,n,.37));
  for(let j=0;j<d.catapult;j++)tube([0,.29,1.08],[j?-.63:.63,.4,1.34],.048,edge);
  for(let j=0;j<Math.min(d.deck,carrier?6:2);j++)plane((j%2?-.29:.24),.41,carrier?-.97+Math.floor(j/2)*.74:1.19,.22);
  for(const s of [-1,1])for(let i=1;i<rings.length;i++){
   const [z,r,h]=rings[i-1],[b,a,y]=rings[i];
   tube([w*r*s,h,z],[w*a*s,y,b],.009,edge);
   tube([.9*w*r*s,.02,z],[.9*w*a*s,.02,b],.012,edge);
  }
  for(const s of [-1,1])for(let i=-3;i<=3;i++)box(w*s,.145,i*.185,.017,.02,.021,i%3?ink:glass);
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals();return g;
}
