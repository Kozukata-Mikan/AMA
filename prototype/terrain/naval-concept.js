export {navalPlan} from '../../tactical-map/gaze-plan.js';

const sides=[-1,1];
// Keep group and barrel counts exact in the plan. Dense racks share one
// physical emplacement per cluster. This is only a representation budget.
function fittings(rows,limit){
 const items=[];
 if(!rows.length)return items;
 const total=rows.reduce((n,r)=>n+r.count,0);
 const represented=rows.slice(0,limit);
 let free=Math.min(total,limit);
 for(const [i,r] of represented.entries()){
  const count=Math.min(r.count,free-represented.length+i+1,Math.max(1,Math.round(r.count*limit/total)));
  for(let j=0;j<count;j++)items.push({...r,cluster:r.count>count});
  free-=count;
 }
 return items;
}
const mid=(i,n)=>i-(n-1)/2;
const supportColors={'repair-station':'steel','supply-station':'facet','damage-control-station':'white'};

// A deck-flush cell bank. The individual lids are faces, not a mesh per
// missile. Use the same cap as the large multi-tube packs below.
function verticalCells(b,pt,block,barrels){
 block(0,.035,0,.98,.11,.86,'hull',.92);
 block(0,.145,0,.86,.015,.74,'ink');
 const n=Math.min(36,barrels),cols=Math.ceil(Math.sqrt(n)),rows=Math.ceil(n/cols);
 const w=.82/cols,l=.70/rows;
 const lid=(x,z,y,a,c,k)=>b.quad(pt(x-a,y,z-c),pt(x+a,y,z-c),pt(x+a,y,z+c),pt(x-a,y,z+c),k);
 for(let i=0;i<n;i++){
  const x=mid(i%cols,cols)*w,z=mid(Math.floor(i/cols),rows)*l;
  lid(x,z,.163,.43*w,.42*l,'light');
  if(n<=12){
   lid(x,z,.166,.34*w,.32*l,'facet');
   lid(x,z-.31*l,.168,.19*w,.049*l,'steel');
  }
 }
}

// Sloped, enclosed launch canisters identify radar guidance even when the
// rack has more than eight rounds. The end caps face out, not up.
function radarRack(b,pt,block,n,cluster){
 block(0,.11,0,.64,.28,.50,'steel',.71);
 const cols=Math.min(4,n),w=Math.min(.24,.41/cols),r=Math.min(.133,w);
 if(cluster||n>4){
  // A single box with separate end caps keeps dense broadsides inexpensive.
  const rows=Math.ceil(n/cols),midY=.43+(rows-1)*r*1.18;
  const point=(x,y,z)=>pt(x,midY+.54*z+y,z-.54*y);
  const ring=z=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>point(u*w*cols*1.12,v*rows*r*1.22,z));
  b.skin([ring(-.42),ring(.40),ring(.49)],(i,j)=>!j?'light':j===2?'steel':i===2?'hull':'facet');
  for(let i=0;i<n;i++){
   const x=mid(i%cols,cols)*w*2.15,y=mid(Math.floor(i/cols),rows)*r*2.36;
   const cap=(u,v)=>point(x+u*w*.76,y+v*r*.78,.496);
   b.quad(cap(-1,-1),cap(1,-1),cap(1,1),cap(-1,1),'ink');
  }
  return;
 }
 for(let i=0;i<n;i++){
  const x=mid(i%cols,cols)*w*2.15,y=.43+Math.floor(i/cols)*r*2.36;
  const ring=(z,s)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>pt(x+u*w*s,y+.54*z+v*r*s,z-.54*v*r*s));
  b.skin([ring(-.42,.90),ring(-.36,1),ring(.41,1),ring(.49,1),ring(.49,.72)],
    (j,k)=>!k?'ink':k===1?'steel':k===2?(j===2?'hull':'facet'):'light');
 }
}

// A low, angular mantlet and a long rectangular shroud distinguish a
// high-penetration direct gun from a conventional round gunhouse.
function railTurret(b,pt,block,n,cluster){
 const ring=(y,w,back,front)=>[[-.63*w,back],[.63*w,back],[w,back+.19],
  [.86*w,front-.12],[.61*w,front],[-.61*w,front],[-.86*w,front-.12],[-w,back+.19]]
  .map(([u,z])=>pt(u,y,z));
 b.skin([ring(.08,.51,-.45,.43),ring(.18,.50,-.43,.40),ring(.61,.27,-.19,.14)],
   (i,j)=>!j?'light':j===1?'steel':i===4?'ink':i%2?'facet':'hull');
 block(0,.61,-.064,.20,.018,.089,'glass');
 const d=Math.min(.13,.32/n);
 for(let i=0;i<n;i++){
  const x=mid(i,n)*d*2.24;
  const section=(z,w,h)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>pt(x+u*d*w,.33+.12*z+v*h,z));
  if(cluster||n>4){
   b.skin([section(.1,1,.103),section(1.40,.51,.052)],(j,k)=>!k?'ink':j===2?'light':'steel');
   continue;
  }
  b.skin([section(.1,1,.103),section(.52,.83,.079),section(1.31,.51,.052),section(1.40,.51,.052)],
   (j,k)=>!k?'ink':k===1?'steel':k===3?'ink':j===2?'light':'facet');
  const rail=(a,t)=>pt(x+a*d*(.83-.32*t),.33+.12*(.52+.79*t)+.082-.027*t,.52+.79*t);
  b.quad(rail(-.26,0),rail(.26,0),rail(.26,1),rail(-.26,1),'glass');
 }
}

// All fittings use a local basis. +Z points toward the target. This keeps
// the same twin mount usable on either beam or either end of a vessel.
function fitting(b,item,x,y,z,size,dx=0,dz=-1){
 const {kind,barrels,cluster}=item;
 const pt=(u,v,w)=>[x+size*(dz*u+dx*w),y+v*size,z+size*(dz*w-dx*u)];
 const block=(u,v,w,W,H,L,color,taper=1)=>b.box(...pt(u,v,w),size*(dx?L:W),size*H,size*(dx?W:L),color,taper);
 const rod=(a,c,r,k,n=5)=>b.tube(pt(...a),pt(...c),size*r,k,n);
 const n=Math.min(8,barrels),stagger=(i,count)=>mid(i,count)*Math.min(.242,.728/count);
 const lob=kind==='lobbed',ray=kind==='ray';
 if(kind==='runway'||kind==='parking-stand'||kind==='preparation-area'){
  block(0,0,0,.95,.025,.85,'steel');
  for(const sign of sides)block(.32*sign,.024,0,.04,.013,.63,'white');
  block(0,.024,-.30,.65,.012,.046,'light');return;
 }
 block(0,0,0,.89,.11,.72,'ink',.90);
 if(item.support){
  if(kind==='catapult'){
   block(0,.11,0,.29,.16,.70,'steel');
   for(const sign of sides)block(.12*sign,.26,.12,.07,.08,1.28,'light');
   block(0,.34,-.29,.28,.05,.18,'facet');
  }else if(kind==='smoke-generator'||kind==='bubble-launcher'||kind==='flare'){
   for(let i=-1;i<=1;i++)rod([i*.22,.08,-.16],[i*.22,.54,.16],.114,'steel');
   for(let i=-1;i<=1;i++)rod([i*.22,.54,.16],[i*.22,.63,.22],.112,'white');
  }else if(kind==='searchlight'||kind==='night-observation'){
   block(0,.1,0,.24,.32,.29,'steel');
   rod([0,.52,-.25],[0,.52,.17],.30,'light',8);
   rod([0,.52,.17],[0,.52,.26],.25,'glass',8);
  }else if(/signal|electronic|remote|observation|spotter/.test(kind)){
   rod([0,.08,0],[0,.89,0],.08,'steel');
   block(0,.54,0,1.05,.28,.15,'light',.88);
   block(0,.60,.078,.89,.09,.025,'ink');
  }else if(/boat/.test(kind)){
   block(0,.1,0,.51,.24,1.18,'white',1.17);block(0,.34,0,.43,.02,.93,'deck');
  }else{
   block(0,.11,0,.94,.46,.68,'facet',.92);
   block(0,.57,0,.88,.065,.64,'light');
   block(0,.636,0,.26,.014,.63,supportColors[kind]??'steel');
   if(kind==='repair-station'||kind==='damage-control-station')block(0,.637,0,.62,.015,.23,supportColors[kind]);
  }
  return;
 }
 if(kind==='computer')return verticalCells(b,pt,block,barrels);
 if(kind==='radar')return radarRack(b,pt,block,n,cluster);
 if(item.railgun)return railTurret(b,pt,block,n,cluster);
 if(!cluster&&barrels>8){
  // Smaller multi-round launch packs retain a per-tube hatch on the roof.
  block(0,.11,0,.94,.29,.78,'facet',.90);
  block(0,.4,0,.85,.035,.70,'ink');
  const cells=Math.min(barrels,36),cols=Math.ceil(Math.sqrt(cells)),rows=Math.ceil(cells/cols);
  for(let j=0;j<cells;j++){
   const x=mid(j%cols,cols)*.79/cols,z=mid(Math.floor(j/cols),rows)*.65/rows;
   const w=.53/cols,l=.43/rows;
   b.quad(pt(x-w/2,.438,z-l/2),pt(x+w/2,.438,z-l/2),pt(x+w/2,.438,z+l/2),pt(x-w/2,.438,z+l/2),'light');
  }
  return;
 }
 if(kind==='inertial'){
  block(0,.11,0,.92,.27,.68,'steel',.94);
  const slots=Math.min(8,n),cols=Math.min(4,slots);
  for(let i=0;i<slots;i++){
   const off=mid(i%cols,cols)*.81/cols,h=.36+.15*Math.floor(i/cols);
   rod([off,h,-.4],[off,h+.24,.45],.072,'light',4);
   rod([off,h+.24,.45],[off,h+.27,.55],.074,'facet',4);
  }
  return;
 }
 if(kind==='underwater'){
  block(0,.11,0,.90,.15,.59,'steel');
  const cols=Math.min(n,4);
  for(let i=0;i<n;i++){
   const off=mid(i%cols,cols)*.78/cols,h=.29+.19*Math.floor(i/cols);
   rod([off,h,-.50],[off,h,.49],.096,'light',6);
   rod([off,h,.49],[off,h,.54],.075,'ink',6);
  }
  return;
 }
 // Chamfered cheeks, a dark rotating plinth, and an optically separable
 // barrel for each tube. High-count rocket packs use a launch rack.
 const ring=(h,w,l)=>[[-.7,-1],[.7,-1],[1,-.6],[1,.48],[.70,1],[-.70,1],[-1,.48],[-1,-.6]]
   .map(([a,c])=>pt(a*w,h,c*l));
 const top=lob?.49:.37;
 b.skin([ring(.1,.47,.38),ring(.28,.46,.37),ring(top,.40,.30)],(i,j)=>!j?'light':i===4?'ink':j===2?'hull':'facet');
 block(0,top+.002,-.12,.48,.015,.062,'facet');
 if(cluster){
  block(0,top+.025,.14,.78,.11,.46,'steel');
  for(const sign of sides)rod([.2*sign,top,.18],[.2*sign,top+.24,.9],.060,'ink');
  return;
 }
 for(let i=0;i<n;i++){
  const off=stagger(i,n),start=lob?.31:.20,r=Math.min(.054,.24/n),end=ray?1.42:lob?1.19:.96;
  const bore=t=>[off,start+t*(lob?.30:.094),.20+(end-.20)*t];
  rod(bore(0),bore(.31),r*1.24,'steel');
  rod(bore(.30),bore(1),r,ray?'light':lob?'facet':'ink',6);
  rod(bore(.83),bore(.93),r*1.21,ray?'glass':'white',5);
 }
}

// Width stations run from bow to stern. Keep length normalised for the common
// body-size scale, while varying bow flare, beam and freeboard by size.
const stations=[-4,-3.55,-2.88,-1.58,-.82,.88,1.55,2.82,3.52,4];
const lines={
 combat:   [.024,.30,.64,.95,1,1,.99,.93,.82,.52],
 armored:  [.034,.38,.74,1,1,1,.99,.91,.68,.42],
 carrier:  [.27,.73,.95,1,1,1,1,.98,.89,.62],
 auxiliary:[.30,.78,.97,1,1,1,1,.99,.96,.87],
 recon:    [.015,.21,.44,.73,.84,.98,1,.94,.71,.15]
};
const beam={combat:.63,armored:.79,carrier:.82,recon:.55,auxiliary:.88};
function surfaceHull(b,plan,w,h){
 const {hull,size,modern}=plan;
 const armored=hull==='armored',aux=hull==='auxiliary',carrier=hull==='carrier';
 const widths=lines[hull];
 const sideRows=stations.map((z,i)=>{
  const x=w*widths[i]*(i===2?1+(size-3)*.04:1)*(modern&&i===9?1.12:1);
  const rise=carrier||aux?0:i===0?(modern?.20:.13):i===1?.055:0;
  if(modern){
   // Continuous chine, flared stem, flat transom and inward-canted sides.
   const stem=i===0?.48:i===1?.27:i===2?.095:0;
   return [[-x,h+rise,z],[x,h+rise,z],[x*1.035,h-.10,z+stem*.23],
    [x*1.09,.092,z+stem*.78],[x*.83,.015,z+stem],[x*.6,-.15,z*.96+stem],
    [-x*.6,-.15,z*.96+stem],[-x*.83,.015,z+stem],[-x*1.09,.092,z+stem*.78],[-x*1.035,h-.10,z+stem*.23]];
  }
  return [[-x,h+rise,z],[x,h+rise,z],[x*.97,h-.10,z],[x*.85,.092,z],
    [x*.73,.015,z],[x*.50,-.15,z*.96],[-x*.50,-.15,z*.96],
    [-x*.73,.015,z],[-x*.85,.092,z],[-x*.97,h-.10,z]];
 });
 b.skin(sideRows,(i,j)=>{
  if(!j)return 'facet';
  if(i===0)return modern?'facet':'deck';
  if(i===1||i===9)return 'hull';
  if(i===3||i===7)return 'ink';
  if(i===2||i===8)return armored?'steel':'facet';
  return 'steel';
 });
 // Satin gunwales, a narrow boot stripe and two recognition slashes.
 // Fit paint to the section rings instead of floating badges beside the hull.
 for(let i=0;i<sideRows.length-1;i++)for(const side of [0,1]){
  const [x,y,z]=sideRows[i][side],[a,c,d]=sideRows[i+1][side];
  b.quad([x,y+.005,z],[a,c+.005,d],[a*.955,c+.005,d],[x*.955,y+.005,z],'hull');
  const s=side?1:-1;
  const edge=(row,t)=>{
   const p=row[side?3:8],q=row[side?4:7];
   return [p[0]+(q[0]-p[0])*t+s*.003,.092-.077*t,p[2]+(q[2]-p[2])*t];
  };
  b.quad(edge(sideRows[i],.02),edge(sideRows[i+1],.02),edge(sideRows[i+1],.24),edge(sideRows[i],.24),'facet');
 }
 if(!carrier)for(const i of [2,3,5,6,7]){
  const [width,y,z]=sideRows[i][1],x=width*.92;
  b.quad([-x,y+.004,z],[x,y+.004,z],[x,y+.004,z+.012],[-x,y+.004,z+.012],'facet');
 }
 for(const sign of sides){
  const side=sign>0?1:0;
  // Restrict hull paint to a pair of small identifiers ahead of the armour.
  const slash=(t,v)=>{
   const r=t+.056*v;
   const x=sideRows[2][side][0]*(1-r)+sideRows[3][side][0]*r;
   return [x*(modern?1.09-.055*v:.85+.12*v)+sign*.009,.092+(h-.192)*v,stations[2]+r*(stations[3]-stations[2])];
  };
  if(plan.domain!=='land')for(const [a,c] of [[.037,.146],[.191,.235]])
   b.quad(slash(a,.05),slash(c,.05),slash(c,.98),slash(a,.98),'mark');
  // Restrained aft gun-deck ports sit against the pale top strake.
  const port=(t,v)=>{
   const x=sideRows[7][side][0]*(1-t)+sideRows[8][side][0]*t;
   return [x*(1+(modern?.035:-.03)*v)+sign*.004,h-.10*v,stations[7]+t*(stations[8]-stations[7])];
  };
  for(const t of [.13,.32,.51,.70])b.quad(port(t,.28),port(t+.064,.28),port(t+.064,.64),port(t,.64),'steel');
  if(armored&&!modern){
   const rows=[[-2.4,.74],[-1.58,.96],[1.55,.955],[2.4,.905]].map(([z,r])=>
    [[r,.12],[r+.073,.19],[r+.078,h-.14],[r,h-.11]].map(([x,y])=>[x*w*sign,y,z]));
   b.skin(rows,(i,j)=>i===2?'light':j===2?'steel':'facet');
  }
 }
}
function flightDeck(b,h,plan){
 const z=h+.145;
 b.box(0,h,0,1.75,.125,7.23,'steel',1.05);
 const ring=y=>[[-.88,-3.96],[.73,-3.96],[1.03,-3.24],[1.03,3.59],[.85,4],[-.84,4],[-1.11,3.52],[-1.11,-1.63]].map(([x,d])=>[x,y,d]);
 b.skin([ring(z-.055),ring(z)],(i,j)=>!j?'steel':'hull');
 for(const sign of sides)b.box(-.16+sign*.665,z,.02,.028,.010,7.56,'light');
 for(let i=0;i<15;i++)b.box(-.16,z,-3.52+.50*i,.038,.012,.235,'white');
 for(const sign of sides){
  for(const d of [-3.6,2.0])b.quad([-.16,z+.019,d],[-.16+sign*.57,z+.019,d+.42],
   [-.16+sign*.57,z+.019,d+.493],[-.16,z+.019,d+.073],'light');
  for(let i=0;i<4;i++)b.box(-.16+sign*(.17+.13*i),z,3.5,.054,.012,.36,'white');
 }
 for(const d of [-2.19,2.87]){
  b.box(.735,z,d,.28,.012,.73,'facet');
  b.box(.735,z+.013,d,.239,.007,.685,'steel');
 }
 b.box(-1.062,z,.90,.028,.012,4.78,'facet');
 // Runways share the deck. Side lifts and approach bars distinguish carriers
 // with different service and sortie capacities without multiplying aircraft.
 const mounts=[...plan.fore,...plan.mid,...plan.mid2,...plan.aft,...plan.tail];
 const total=kind=>mounts.filter(r=>r.kind===kind).reduce((n,r)=>n+r.count,0);
 for(let i=0;i<Math.min(3,total('runway'));i++)b.box(-.16,z+.016,3.14-.105*i,.94,.009,.043,'light');
 for(let i=0;i<Math.min(4,total('preparation-area'));i++){
  b.box(-.92,z+.006,.98-i*.49,.248,.014,.4,'facet');
  b.box(-.92,z+.02,.98-i*.49,.135,.008,.24,'steel');
 }
 return z+.025;
}
// Clipped planar antenna tiles, built in the local basis of the wall.
function arrayPanel(b,point){
 const edge=[[-.63,-1],[.63,-1],[1,-.61],[1,.61],[.63,1],[-.63,1],[-1,.61],[-1,-.61]];
 const ring=(r,d)=>edge.map(([u,v])=>point(u*r,v*r,d));
 const rim=ring(1,.007),face=ring(.84,.018);
 for(let i=0;i<8;i++)b.quad(rim[i],rim[(i+1)%8],face[(i+1)%8],face[i],'light');
 for(let i=2;i<8;i++)b.tri(face[0],face[i-1],face[i],'steel');
}
function integratedBridge(b,plan,x,h,w){
 const deck=plan.hull==='carrier',scout=plan.hull==='recon';
 const r=deck?.242:w*.87,H=(scout?.88:.76)+plan.size*.062;
 const ring=(y,t)=>[[-.31,-1],[.31,-1],[1,-.31],[1,.31],[.31,1],[-.31,1],[-1,.31],[-1,-.31]]
  .map(([a,d])=>[x+a*r*t,h+y*H,-.15+d*.58*t]);
 b.skin([ring(0,1.09),ring(.19,1.04),ring(.70,.84),ring(.75,.89),
    ring(.83,.91),ring(.86,.94),ring(.92,.87)],
    (i,j)=>!j?'light':j===1?'steel':j===4?'glass':j===5?'light':i%2?'hull':'facet');
 // Narrow mullions break up the uninterrupted ribbon of bridge glazing.
 const sill=ring(.75,.895),lintel=ring(.83,.915);
 for(let i=0;i<8;i++){
  const pane=(ring,t)=>ring[i].map((v,k)=>v+(ring[(i+1)%8][k]-v)*t);
  for(const t of [.31,.67])b.quad(pane(sill,t),pane(sill,t+.048),pane(lintel,t+.048),pane(lintel,t),'steel');
 }
 // Four faces follow the inclined corners and remain visible from astern.
 for(const a of sides)for(const d of sides){
  arrayPanel(b,(u,v,offset)=>{
   const t=.94-.077*v;
   return [x+a*(r*(.655+.31*u)*t+offset),h+(.445+v*.195)*H,
    -.15+d*(.58*(.655-.31*u)*t+offset)];
  });
 }
 const top=h+.92*H;
 b.box(x,top,-.15,r,.39,.49,'hull',.5);
 b.box(x,top+.38,-.15,r*.60,.075,.25,'steel',.94);
 b.tube([x,top+.45,-.15],[x,top+.68,-.15],.026,'ink');
 b.box(x,top+.49,-.15,r*1.48,.026,.056,'light');
 for(const side of sides){
  b.box(x+side*r*.60,top+.51,-.15,.021,.11,.022,'steel');
  b.box(x+side*r*.46,top,-.29,r*.19,.106,.093,'light',.76);
 }
 if(scout)b.spindle(x,top+.69,-.15,.147,.132,.151,'white');
 // The funnel is enclosed by a sloping trunk with two black exhaust slots.
 b.box(x,h,.484,r*1.69,.63*H,.47,'facet',.77);
 for(const side of sides)b.box(x+side*r*.318,h+.63*H,.484,r*.45,.017,.268,'ink');
 fittings(plan.bridge,4).forEach((m,i)=>{
  const side=i%2?1:-1;
  const y=h+.23,z=.05+Math.floor(i/2)*.40;
  b.box(x+side*r*.93,y-.072,z,r*.61,.072,.35,'steel');
  fitting(b,m,x+side*r*.99,y,z,deck?.205:.306,side,0);
 });
}
function superstructure(b,plan,h,w){
 const {hull,size}=plan;
 const flat=hull==='carrier',scout=hull==='recon',supply=hull==='auxiliary',heavy=hull==='armored',sleek=hull==='combat';
 const x=flat?.793:0, z=flat?-.23:-.32;
 if(plan.modern)return integratedBridge(b,plan,x,h,w);
 const breadth=flat?.45:supply?1.08:scout?.63:heavy?1.0:.79;
 const d=flat?.99:1;
 const H=(scout?.59:supply?.60:heavy?.85:.67)*(.82+size*.062);
 const tower=(y,W,D,T,K,t=1)=>b.box(x,h+y*H,z,breadth*W,T*H,d*D,K,t);
 b.box(x,h,0,breadth*1.26,.19,1.45,'facet',.91);
 b.box(x,h+.18,0,breadth*1.19,.055,1.36,'steel');
 tower(.285,1,.65,.30,'hull',.72);
 tower(.55,.96,.62,.13,'steel',.89);
 tower(.67,.87,.54,.16,'hull',.81);
 tower(.82,1,.60,.10,'ink');
 for(let i=-1;i<=1;i++)b.box(x+i*.294*breadth,h+.92*H,z,.225*breadth,.039*H,.628,'glass');
 for(const sign of sides)b.box(x+sign*.504*breadth,h+.92*H,z-.108,.018,.036*H,.26,'glass');
 tower(.97,1.09,.63,.071,'light',.97);
 tower(1.04,.63,.43,.095,'hull',.86);
 if(heavy){
  tower(1.13,.68,.42,.20,'facet',.72);
  tower(1.32,.70,.46,.078,'ink');
  tower(1.39,.72,.50,.047,'light');
  for(const sign of sides){
   b.tube([x+sign*.32,h+.43,z-.29],[x+sign*.32,h+.93,z-.19],.034,'steel');
   b.box(x+sign*.37,h+.55,z-.27,.105,.34,.15,'light',.64);
  }
 }
 const top=h+(heavy?1.44:1.13)*H,head=top+(scout?.8:.43+size*.046);
 const rake=sleek?.25:.06;
 b.tube([x,top,z],[x,head,z+rake],.038,'ink');
 if(!supply){
  for(const side of sides)b.tube([x+breadth*side*.28,top-.08,z+.065],[x,head-.12,z+rake-.02],.018,'light');
  b.box(x,head-.12,z+rake-.02,scout?1.22:.76,.041,.061,'steel');
  b.box(x,head-.081,z+rake-.02,scout?1.04:.51,.13,.059,'facet',.86);
  if(scout){
   b.spindle(x,head+.15,z+.05,.30,.17,.289,'white');
   b.box(x,head-.40,z,.91,.06,.14,'light');
  }else b.box(x,head+.05,z+rake,.05,.11,.055,'light');
 }
 // Funnel profiles, command towers and cargo booms differentiate silhouettes
 // even when the same gun layout is fitted to multiple templates.
 if(supply){
  for(const side of sides){
   const boom=[w*side*.62,h+.95,1];
   b.tube([.28*side,h,.34],boom,.059,'hull');
   b.tube([.28*side,h+.53,.34],boom,.018,'ink');
   b.tube(boom,[boom[0],h+.49,1],.015,'steel');
   b.box(.28*side,h,.34,.15,.58,.22,'steel');
  }
 }else{
  const count=(heavy||size===5&&!flat)&&!scout?2:1;
  for(let i=0;i<count;i++){
   const p=count===1?.36:.174+.354*i,r=flat?.14:count===1?.20:.166;
   b.tube([x,h+.18,p],[x,h+.67,p+.079],r,'hull',7);
   b.tube([x,h+.54,p+.056],[x,h+.621,p+.071],r+.009,'facet',7);
   b.tube([x,h+.65,p+.079],[x,h+.758,p+.093],r+.017,'ink',7);
  }
 }
 const fittingsOnBridge=fittings(plan.bridge,4);
 fittingsOnBridge.forEach((m,i)=>{
  const side=i%2?1:-1;
  fitting(b,m,x+side*breadth*.487,h+.235,.094+Math.floor(i/2)*.36,flat?.205:.306,side,0);
 });
}
function layout(b,plan,w,h){
 const {hull,domain}=plan;
 const carrier=hull==='carrier',sub=domain==='submarine';
 for(const [key,sign,back,front,maxWidth] of [
  ['fore',-1,1.78,2.74,.83],['aft',1,1.81,2.67,.82],['mid',-1,.95,1.21,.46],
  ['mid2',1,.95,1.21,.46],['tail',1,3.05,3.46,.39]
 ]){
  const rows=plan[key].filter(r=>!carrier||!['parking-stand','preparation-area','runway'].includes(r.kind));
  const midship=key==='mid'||key==='mid2',tail=key==='tail';
  const groups=fittings(rows,midship?4:6),n=groups.length;
  const cols=midship?Math.min(2,n):tail?Math.min(3,n):Math.ceil(n/3);
  if(!n)continue;
  const lines=Math.ceil(n/cols);
  groups.forEach((m,i)=>{
   const line=Math.floor(i/cols),row=Math.min(n-line*cols,cols),col=i%cols;
   const level=midship||tail||carrier||sub||m.kind==='computer'?0:(m.railgun?.32:.25)*line;
   const dz=lines===1?(front+back)*.5:front-line*(front-back)/(lines-1);
   const width=tail?w*1.29:midship?w*1.58:hull==='recon'&&sign<0?w*1.025:1.54*w;
   const size=Math.min(sub&&!carrier?w*.96/cols:Infinity,maxWidth*(hull==='combat'?.84:1),width/cols,lines===1?1:(front-back)/(lines-1)*1.07);
   const x=mid(col,row)*size*(carrier?1.26:1.07);
   const z=sign*dz;
   if(level)b.box(x,h,z,.80*size,level,.61*size,'facet',.90);
   fitting(b,m,x,h+level,z,size,0,sign);
  });
 }
 // One port/starboard pair per representative cluster, capped at five per side.
 const groups=fittings(plan.beam,10);
 for(const [i,item] of groups.entries()){
  const side=i%2?1:-1,n=Math.ceil((groups.length-(i%2))/2);
  const z=mid(Math.floor(i/2),n)*Math.min(.79,3.16/Math.max(1,n-1));
  const x=side*(carrier?1.11:w*(hull==='recon'?.80:.94));
  const s=carrier?.345:sub?.235:.354;
  b.box(x,h-.16,z,.39,.16,.487,'facet',1.06);
  b.box(x,h-.061,z,.421,.060,.51,'hull');
  fitting(b,item,x,h,z,s,side,0);
 }
 if(plan.deck){
  for(let i=0;i<Math.min(carrier?6:2,plan.deck);i++){
   const x=carrier?-.53+.78*(i%2):i%2?-.37:.37;
   const z=carrier?-2.46+2.21*Math.floor(i/2):3.28;
   if(carrier)b.box(x,h,z,.44,.01,.48,'shadow');
   // Fleet paint belongs to the ship. Do not transfer it to parked aircraft.
   const y=h+(carrier?.018:.20),s=carrier?.37:.235;
   b.box(x,y,z,.18*s,.13*s,1.4*s,'hull');b.box(x,y+.06*s,z-.14*s,1.4*s,.055*s,.28*s,'light');
   b.box(x,y+.09*s,z+.55*s,.64*s,.06*s,.14*s,'facet');b.box(x,y+.12*s,z-.27*s,.12*s,.035*s,.27*s,'ink');
  }
 }
}
function zeppelin(b,plan){
 const w=.76+plan.size*.043,y=1;
 const sections=[[-4,.025],[-3.73,.56],[-3.1,.88],[-1.83,1],[1.2,1],[2.62,.78],[3.53,.44],[4,.094]];
 const hoops=sections.map(([z,r])=>Array.from({length:12},(_,i)=>{
  const phi=Math.PI*i/6;
  return [Math.cos(phi)*w*r,y+Math.sin(phi)*w*r,z];
 }));
 b.skin(hoops,(i,j)=>!j?'facet':i===0||i===5?'light':i<6?'hull':i===8||i===9?'steel':'facet');
 for(const side of sides){
  const stencil=(z,t)=>[side*(w*(1-.134*t)+.004),y+w*.5*t,z+.109*t];
  for(const [a,c] of [[-1.74,-1.54],[-1.45,-1.38]])b.quad(stencil(a,.02),stencil(c,.02),stencil(c,.94),stencil(a,.94),'mark');
  b.tri([0,y,2.2],[side*1.46,y,3.81],[0,y,3.69],'light');
  b.tri([0,y,2.22],[0,y+side*1.33,3.9],[0,y,3.77],'steel');
  for(const z of [-.97,1.20]){
   b.tube([side*.39,-.19,z],[side*.67,.64,z-.31],.034,'steel');
   b.spindle(side*w,.37,z,.15,.16,.65,'hull');
   b.tube([w*side,.37,z+.51],[w*side,.37,z+.68],.14,'ink',8);
  }
 }
 b.box(0,-.43,0,.92,.49,4.76,'steel',.81);
 b.box(0,-.39,0,.65,.047,6.21,'facet');
 b.box(0,-.39,0,1.23,.086,2.61,'steel');
 b.box(0,-.28,0,.902,.078,4.70,'facet');
 for(const side of sides)for(let i=0;i<4;i++){
  const x=side*.457,z=-2.20+i*.31;
  b.quad([x,-.27,z],[x,-.27,z+.18],[x,-.217,z+.18],[x,-.217,z],'glass');
 }
 if(plan.modern)for(const side of sides){
  b.box(side*.445,-.39,.51,.072,.41,1.12,'hull',.82);
  for(const z of [.25,.78])arrayPanel(b,(u,v,d)=>[side*(.48+d),-.185+v*.158,z+u*.195]);
 }
 for(const [rows,dir] of [[plan.fore,-1],[plan.aft,1],[plan.tail,1]]){
  const guns=fittings(rows,3);
  guns.forEach((m,i)=>fitting(b,m,mid(i,guns.length)*.33,-.28,dir*(rows===plan.tail?2.94:2.43),.343,0,dir));
 }
 for(const [rows,z] of [[plan.mid,-.94],[plan.mid2,.94],[plan.beam,0]]){
  const guns=fittings(rows,4);
  guns.forEach((m,i)=>fitting(b,m,i%2?.47:-.47,-.33,z+(i>=2?.44:0),.30,i%2?1:-1,0));
 }
 fittings(plan.bridge,2).forEach((m,i)=>fitting(b,m,0,y+w,i*.44,.39));
}
// A pressure hull with a raised, narrow casing. The waterline is y=0 in
// this model's local space. Changing depth moves the whole assembly.
function submarine(b,plan){
 const {size,hull}=plan;
 const carrier=hull==='carrier';
 const w=.32+.027*size+.10*(beam[hull]-.55),r=.342+.023*size,y=-.088;
 const h=y+r+.027;
 const sections=[[-4,.47],[-3.87,.69],[-3.48,.92],[-2.86,1],[-1.4,1],
  [1.32,1],[2.67,.86],[3.36,.61],[3.79,.32],[4,.13]];
 const rings=sections.map(([z,k])=>Array.from({length:10},(_,i)=>{
  const a=i*Math.PI/5;
  return [w*k*Math.cos(a),y+r*k*Math.sin(a),z];
 }));
 b.skin(rings,(i,j)=>!j?'ink':i===2?'hull':i===1||i===3?'facet':i<5?'steel':'ink');
 const casing=[[-3.70,.13],[-3.1,.47],[-1.6,.56],[1.36,.56],[3.06,.44],[3.51,.15]];
 b.skin(casing.map(([z,q])=>[[-q*w,h,z],[q*w,h,z],[q*w*1.17,y+.13,z],[-q*w*1.17,y+.13,z]]),
  (i,j)=>j&&i===0?'steel':'facet');
 for(const side of sides){
  // Stencil strips sit on the upper facets, clear of the forward planes.
  const mark=(z,t)=>[side*(w*(1-.191*t)+.003),y+r*.588*t,z+.065*t];
  for(const [a,c] of [[-2.75,-2.58],[-2.50,-2.43]])
   b.quad(mark(a,.15),mark(c,.15),mark(c,.99),mark(a,.99),'mark');
  for(const [z,width] of [[-2.95,.43],[3.05,.45]]){
   const edge=side*(w+width);
   b.quad([0,y,z-.14],[edge,y+.041,z+.08],[edge,y+.041,z+.29],[0,y,z+.31],'facet');
   b.quad([0,y,z-.14],[edge,y+.041,z+.08],[edge,y+.055,z+.115],[0,y,z-.093],'light');
  }
  b.quad([0,y,2.84],[0,y+side*.63,3.26],[0,y+side*.61,3.53],[0,y,3.68],'steel');
  // Twin shafts and three contrasting blades, baked into the pressure hull.
  const x=side*w*.72;
  b.tube([x,y-.082,2.6],[x,y-.12,3.83],.049,'steel',5);
  for(let i=0;i<3;i++){
   const point=(a,d,z)=>[x+Math.sin(a)*d,y-.12+Math.cos(a)*d,z];
   const a=i*2*Math.PI/3;
   b.quad(point(a,.02,3.8),point(a+.38,.142,3.76),point(a+.93,.146,3.8),point(a+1.1,.024,3.84),'facet');
  }
 }
 // Fore and aft torpedo mounts are tube doors in the hull, not deck guns.
 // Keep exact counts in the plan and cap only the visible rows of doors.
 for(const dir of sides){
  const groups=dir<0?plan.fore:[...plan.aft,...plan.tail];
  const count=Math.min(8,groups.reduce((n,m)=>n+(m.kind==='underwater'?m.count*m.barrels:0),0));
  for(let i=0;i<count;i++){
   const x=(i%2?1:-1)*w*(dir<0?.23:.28),z=dir<0?-4.006:3.86;
   const Y=y+(.5*(Math.ceil(count/2)-1)-Math.floor(i/2))*.073;
   b.tube([x,Y,z-dir*.22],[x,Y,z],.041,'facet',6);
   b.tube([x,Y,z],[x,Y,z+dir*.009],.032,'ink',6);
  }
 }
 // A submarine carrier retains the same sail beside its flight strip.
 const deck=carrier?flightDeck(b,h,plan):h;
 const x=carrier?.793:0;
 const sail=(level,width,start,end)=>[[-.43,start],[.43,start],[1,start+.18],[1,end-.28],
  [.24,end],[-.24,end],[-1,end-.28],[-1,start+.18]].map(([a,z])=>[x+a*width,deck+level,z]);
 b.skin([sail(-.04,w*.58,-.76,.79),sail(.43,w*.46,-.68,.61),
  sail(.515,w*.46,-.68,.61),sail(.58,w*.41,-.65,.56)],
  (i,j)=>!j?'steel':j===1?'facet':j===2?(i<=2||i===7?'glass':'ink'):'hull');
 if(plan.modern)for(const side of sides)for(const z of [-.29,.12]){
  arrayPanel(b,(u,v,d)=>[x+side*(w*(.518-.04*v)+d),deck+.21+.16*v,z+.178*u]);
 }
 for(const z of [-.24,.021]){
  const top=deck+(z<0?1.04:.93);
  b.tube([x,deck+.55,z],[x,top,z],.034,'steel');
  b.box(x,top-.048,z-.038,.068,.056,.144,'light');
 }
 fittings(plan.bridge,4).forEach((m,i)=>fitting(b,m,x+(i%2?1:-1)*w*.29,deck+.58,i<2?-.48:.21,w*.54));
 const external=rows=>rows.filter(m=>m.kind!=='underwater');
 layout(b,{...plan,fore:external(plan.fore),aft:external(plan.aft),tail:external(plan.tail)},carrier?beam.carrier:w,deck);
}

// Keep the lower run on the terrain plane. Four articulated bogies support
// a flattened keel; their suspension, covers and pads all share one draw.
function tracks(b,w){
 b.box(0,.38,0,w*1.8,.22,5.7,'ink',.92);
 for(const side of sides)for(const z of [-1.57,1.57]){
  const x=side*w*.93,outer=x+side*.249;
  const face=(d,y,r=0)=>[outer+side*r,y,z+d];
  const profile=[[-1.49,.35],[-1.32,.55],[1.31,.55],[1.49,.36],
   [1.49,.21],[1.21,0],[-1.21,0],[-1.49,.21]];
  const cross=offset=>profile.map(([d,y])=>face(d,y,offset));
  b.skin([cross(-.497),cross(0)],(i,j)=>j&&i!==5?'steel':'ink');
  // Road wheel faces are shallow, bevelled discs cut into the outer band.
  for(let j=-2;j<=2;j++){
   const ring=(i,r,t)=>face(j*.548+Math.cos(i*Math.PI/4)*r,.27+Math.sin(i*Math.PI/4)*r,t);
   for(let i=0;i<8;i++){
    b.quad(ring(i,.223,.003),ring(i+1,.223,.003),ring(i+1,.168,.025),ring(i,.168,.025),'steel');
    b.tri(ring(i,.168,.025),ring(i+1,.168,.025),face(j*.548,.27,.021),'facet');
   }
   b.box(outer+side*.036,.216,z+j*.548,.025,.107,.108,'steel');
  }
  for(let i=-7;i<=7;i++){
   const d=i*.159;
   b.quad(face(d-.033,.013,.002),face(d+.033,.013,.002),face(d+.033,.068,.002),face(d-.033,.068,.002),'steel');
  }
  // Short transverse shoes pick up light around the curved ends of each belt.
  for(const dir of sides)for(const [d,y,D,Y] of [[1.306,.072,1.36,.112],[1.49,.24,1.49,.303],[1.43,.42,1.39,.468]]){
   const shoe=(a,c,x)=>face(dir*(a+.005),c,x);
   b.quad(shoe(d,y,-.488),shoe(D,Y,-.488),shoe(D,Y,.01),shoe(d,y,.01),'facet');
  }
  b.box(x,.53,z,.56,.105,2.94,'facet',.93);
  b.box(x,.636,z,.527,.032,2.72,'hull');
  for(let i=-1;i<=1;i++)b.box(x+side*.181,.395,z+i*.88,.212,.23,.79,'steel',.91);
  if(z<0){
   const stripe=(d,t)=>face(d+.082*t,.40+.208*t,.039-.01*t);
   for(const [a,c] of [[-1.16,-1.02],[-.953,-.892]])
    b.quad(stripe(a,0),stripe(c,0),stripe(c,1),stripe(a,1),'mark');
  }
 }
}
export function drawNavy(b,plan){
 if(!plan)return;
 if(plan.domain==='air')return zeppelin(b,plan);
 if(plan.domain==='submarine')return submarine(b,plan);
 const land=plan.domain==='land',start=b.positions.length;
 const w=beam[plan.hull]*(.855+.042*plan.size);
 let h=.318+plan.size*.043+(plan.hull==='auxiliary'?.105:0);
 surfaceHull(b,plan,w,h);
 if(plan.hull==='carrier')h=flightDeck(b,h,plan);
 superstructure(b,plan,h,w);
 layout(b,plan,w,h);
 if(land){
  // Ship fittings keep their deck-relative heights above the suspension.
  for(let i=start+1;i<b.positions.length;i+=3)b.positions[i]+=.59;
  tracks(b,w);
 }
}
