export {armyPlan} from '../../tactical-map/gaze-plan.js';

export function drawArmy(builder,plan){
 if(!plan?.rank)return;
 const {box:B,tube:T,skin:S,tri:F}=builder;
 const {type,rank,sections:[front,fire,strike,defense,command,supply]}=plan;
 const sides=[-1,1];
 function truck(x,z,body){
  for(const a of sides)for(const b of [-.41,.29,.59])T([x+a*.23,.135,z+b],[x+a*.40,.135,z+b],.143,'ink',6);
  B(x,.17,z,.72,.18,1.54,'steel');
  B(x,.32,z-.44,.71,.41,.55,'hull',.87);
  B(x,.49,z-.45,.72,.137,.54,'ink',.89);B(x,.625,z-.45,.68,.062,.51,'hull');B(x-.148,.687,z-.45,.092,.012,.47,'mark');
  for(const a of sides)B(x+.25*a,.33,z-.72,.105,.08,.024,'glass');
  if(body==='supply'){
   B(x,.33,z+.29,.69,.44,.92,'deck',.82);
   for(const a of sides)B(x,.34,z+.28+.28*a,.71,.46,.075,'steel',.85);
  }else if(body==='command'||body==='signal'){
   B(x,.33,z+.29,.68,.39,.87,'facet');
   B(x,.7,z+.29,.71,.056,.87,'light');B(x,.75,z+.29,.15,.24,.15,'ink');
   T([x-.25,.56,z+.42],[x-.25,1.56,z+.52],.018,'steel');
   T([x-.25,1.54,z+.52],[x-.25,1.59,z+.52],.032,'tip');
   B(x,1,z+.29,.8,.17,.11,'facet',.87);
   if(body==='signal')T([x,1.06,z+.29],[x,1.25,z+.24],.41,'light',8);
  }else if(body==='medic'){
   B(x,.32,z+.23,.75,.54,1,'white',.95);
   B(x,.861,z+.23,.18,.017,.59,'tip');B(x,.862,z+.23,.55,.017,.18,'tip');
  }else if(body==='drone'){
   B(x,.35,z+.28,.71,.11,.9,'steel');
   for(const a of sides)for(const b of sides){
    T([x,1.33,z+.25],[x+a*.45,1.37,z+.25+b*.36],.04,'hull');
    B(x+a*.45,1.4,z+.25+b*.36,.48,.02,.054,'ink');
   }
   B(x,1.3,z+.25,.34,.18,.46,'light',.55);
  }else{
   const high=body==='sam';
   B(x,.32,z+.35,.64,.25,.63,'steel');
   for(const a of [-1,0,1]){
    const start=[x+a*.209,.57,z+.64],end=[x+a*.209,high?1.54:1.02,z-(high?.015:.37)];
    T(start,end,.137,'hull',4);
    T(end,[end[0],end[1]+.06,end[2]-.06],.119,a?'steel':'light',4);
   }
  }
 }
 function track(x,z,kind){
  const wide=kind==='heavy'?1.33:kind==='cruiser'?.88:1;
  const spg=kind==='spg';
  const w=wide*.5;
  for(const s of sides){
   S([.65,1.08].map(k=>[[-.91,.28],[-.71,.01],[.77,.01],[.92,.28],[.75,.405],[-.79,.405]].map(([a,b])=>[x+k*s*w,b,z+a])),i=>i===4?'facet':'ink');
   for(let i=-1;i<=1;i++)B(x+s*w*.88,.245,z+.51*i,w*.49,.19,.49,i?'steel':'facet',.88);
   B(x+s*w*1.117,.26,z,.013,.116,.209,'mark');
  }
  B(x,.21,z,w*2,.325,1.71,'facet',.84);
  B(x,.48,z,w*1.76,.079,1.61,'hull',.95);
  for(const a of sides)B(x+a*w*.65,.49,z-.799,.1,.05,.055,'glass');
  for(let j=0;j<3;j++)B(x,.56,z+.46+.09*j,w*.94,.014,.059,'ink');
  const t=spg?.26:-.065;
  B(x,.55,z+t,w*1.54,.094,.81,'ink',.93);
  S([[.62,1],[.88,.78],[.92,.57]].map(([y,k])=>[[-.55,-1],[.55,-1],[1,-.41],[1,.78],[.68,1],[-.68,1],[-1,.78],[-1,-.41]].map(([a,b])=>[x+a*w*k*.89,y,z+t+b*k*(spg?.57:.49)])),(i,j)=>j===2?'light':i===0?'steel':'hull');
  B(x+.095,.92,z+t,.29,.1,.23,'steel',.87);B(x+.095,1.02,z+t,.24,.025,.14,'facet');
  const end=spg?-1.67:-1.46,h=spg?1.38:.9;
  T([x,.74,z+t-.24],[x,h,z+end],.065,'steel',6);
  T([x,h-(spg?.07:.016),z+end+.13],[x,h,z+end],.092,'ink',6);
  T([x,h,z+end],[x,h+.004,z+end-.038],.079,'shadow',6);
  B(x-w*.42,.892,z+t+.05,.087,.043,.34,'mark',.96);
 }
 function amphibian(x,z){
  // Keel, chine, gunwale and roof. The bow rises clear of the tracks
  // and flares out over them, with a shallow wave deflector at the lip.
  const stations=[
   [-1.16,.51,.23,.56,.34,.62,.30],[-.94,.31,.31,.43,.49,.57,.45],
   [-.63,.15,.32,.37,.52,.67,.43],[.78,.15,.32,.37,.52,.67,.43],
   [.99,.24,.31,.38,.49,.64,.41]
  ];
  S(stations.map(([d,y,b,h,w,t,r])=>[
   [-b,y],[b,y],[w,h],[w,t-.09],[r,t],[-r,t],[-w,t-.09],[-w,h]
  ].map(([a,v])=>[x+a,v,z+d])),i=>i===4?'hull':i===3||i===5?'light':'facet');
  B(x,.594,z-1.12,.69,.06,.063,'hull',.84);
  for(const s of sides){
   // Only the outboard faces of the road wheels are exposed.
   const belt=[[-.91,.28],[-.65,.01],[.66,.01],[.91,.24],[.84,.38],[-.81,.38]];
   S([.31,.49].map(w=>belt.map(([d,y])=>[x+w*s,y,z+d])),'ink');
   for(let i=-3;i<=3;i++){
    const d=z+i*.252,y=Math.abs(i)===3?.253:.15;
    const rim=j=>[x+s*.493,y+.11*Math.sin(j*Math.PI/4),d+.11*Math.cos(j*Math.PI/4)];
    for(let j=0;j<8;j++)F(rim(j),rim(j+1),[x+s*.515,y,d],'steel');
   }
   B(x+s*.493,.33,z,.079,.085,1.69,'hull');
   B(x+s*.52,.424,z-.3,.012,.118,.186,'mark');
   B(x+s*.35,.56,z-.91,.093,.048,.066,'glass');
   // Stern jets straddle the full-height loading ramp.
   T([x+s*.389,.408,z+.96],[x+s*.389,.408,z+1.03],.082,'ink',6);
   B(x+s*.166,.666,z+.397,.314,.034,.71,'facet',.93);
   B(x+s*.166,.698,z+.397,.27,.019,.645,'hull');
   B(x+s*.079,.717,z+.397,.033,.021,.164,'steel');
  }
  B(x,.218,z+.99,.574,.395,.042,'ink');
  B(x,.235,z+1.01,.535,.353,.036,'hull',.96);
  B(x,.242,z+1.03,.594,.055,.058,'steel');
  B(x,.497,z+1.045,.19,.031,.027,'steel');
  // Offset turret and driver's hatch keep the rear deck clear.
  T([x+.18,.66,z-.297],[x+.18,.739,z-.297],.208,'ink',8);
  B(x+.18,.724,z-.297,.39,.176,.409,'hull',.68);
  B(x+.18,.9,z-.238,.21,.033,.129,'light');
  T([x+.18,.815,z-.43],[x+.18,.895,z-.953],.034,'steel',6);
  T([x-.231,.66,z-.452],[x-.231,.748,z-.452],.142,'steel',8);
  B(x-.231,.731,z-.452,.193,.04,.16,'light',.89);
  B(x-.231,.694,z-.579,.149,.037,.036,'glass');
  for(let i=0;i<3;i++)B(x-.222,.67,z-.241+.076*i,.265,.013,.039,'ink');
 }
 function gun(x,z,aa){
  for(const s of sides){
   T([x+.23*s,.17,z],[x+.44*s,.17,z],.189,'ink',7);
   T([x,.32,z],[x+s*.54,.04,z+.78],.074,'steel');
  }
  B(x,.27,z,.62,.15,.56,'facet',.85);
  B(x,.41,z-.12,.74,.42,.095,'hull',.65);
  if(aa)for(const a of sides)T([x+a*.16,.44,z],[x+a*.16,1.29,z-.74],.064,'mark');
  else T([x,.47,z],[x,.86,z-1.13],.078,'ink',6);
 }
 function foot(x,z,k){
  for(let a=-1;a<=1;a++){
   const X=x+a*.32,Z=z+Math.abs(a)*.21;
   for(const b of sides)T([X+b*.075,.01,Z+.06*b],[X+b*.043,.29,Z],.055,'ink');
   B(X,.27,Z,.21,.31,.168,'hull',.83);B(X,.52,Z,.235,.055,.2,'mark');
   B(X,.56,Z,.148,.15,.15,'ink');B(X,.66,Z,.193,.1,.208,k==='engineer'?'light':'steel',.7);
   if(k==='engineer'){
    // Tool packs, two spades and a pick in place of the rifle silhouettes.
    B(X,.303,Z+.13,.201,.252,.134,'deck',.88);
    B(X,.383,Z+.13,.21,.046,.15,'steel');
    T([X-.095,.5,Z],[X-.122,.293,Z-.044],.05,'facet');
    T([X+.095,.5,Z],[X+.125,.372,Z],.05,'facet');
    T([X+.125,.372,Z],[X+.15,.369,Z-.12],.047,'hull');
    T([X+.15,.116,Z-.188],[X+.15,.698,Z-.035],.025,'deck');
    if(a){
     B(X+.15,.058,Z-.19,.13,.153,.042,'steel',.7);
     B(X+.15,.672,Z-.035,.112,.033,.04,'steel');
    }
    else T([X+.15,.73,Z-.203],[X+.15,.659,Z+.128],.045,'steel');
    continue;
   }
   T([X+.109,.371,Z+.15],[X+.11,.51,Z-.427],.027,'steel');
   if(k==='mountain'||k==='assault')B(X,.32,Z+.13,.204,.32,.118,'deck');
   if(k==='sof')B(X,.6,Z-.072,.142,.052,.04,'glass');
  }
 }
 function lead(x,z){
  if(['tank','heavy','cruiser','spg'].includes(type))track(x,z,type);
  else if(type==='marine')amphibian(x,z);
  else if(['at','artillery'].includes(type))gun(x,z,false);
  else if(['motor','signal','medic','transport','ssm','sam','shortDrone'].includes(type))truck(x,z,({motor:'supply',transport:'supply',shortDrone:'drone'})[type]??type);
  else if(type==='cavalry'){
   for(const a of sides){B(x+a*.31,.28,z,.31,.33,.82,'deck');B(x+a*.31,.57,z-.32,.205,.35,.31,'steel');B(x+a*.31,.61,z,.23,.42,.26,'hull');for(const b of sides)B(x+a*.31,0,z+b*.26,.166,.32,.088,'ink')}
  }else foot(x,z,type);
 }
 // A compact echelon. The lead silhouettes identify the branch. Rear stations
 // are deliberately schematic; numerous guns do not multiply the vehicle count.
 if(front)for(let i=0;i<rank;i++)lead([0,-1.46,1.46][i],i?-.96:-1.82);
 if(fire)gun(-2.29,.94,false);
 if(command)truck(0,.38,'command');
 if(strike)truck(-1.02,1.92,'ssm');
 if(defense)truck(1.82,1.22,'sam');
 if(supply)truck(.38,2.28,'supply');
}
