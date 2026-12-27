export {airPlan} from '../../tactical-map/gaze-plan.js';

const both=[-1,1];
export function drawAir(builder,plan){
 if(!plan)return;
 const {tri,quad,box,tube,skin}=builder;
 const {type,wing,size,active,defense,stores,pods,bay}=plan;
 const drone=type==='drone'||type==='land-drone',marine=type==='seaplane';
 const rotor=type==='rotorcraft'&&!wing,carrier=type==='carrier'||type==='drone';
 const stealth=!!plan.stealth,swept=!wing&&!stealth&&plan.forwardSwept;
 const n=Math.min(16,plan.engines);
 const span=wing?2.55+(size-4)*.048:rotor?.94:stealth?1.25+size*.034:(carrier?1.43:1.67)+size*.044;
 const width=wing?.32:rotor?.265:stealth?.302:.184+.014*size;
 // Stations [fore/aft coordinate, half beam, half height, vertical offset].
 function shell(x,y,sections,color){
  skin(sections.map(([z,w,h,dy=0])=>[
   [x-w,y+dy,z],[x-w*.56,y+dy+h,z],[x+w*.56,y+dy+h,z],
   [x+w,y+dy,z],[x+w*.64,y+dy-h,z],[x-w*.64,y+dy-h,z]
  ]),color);
 }
 const paint=(i,j)=>!j?'steel':i<=2?'hull':i===4?'steel':'facet';
 if(wing){
  shell(0,0,[[-1.32,.026,.035],[-.92,.225,.132],[-.45,.36,.208],[.24,.32,.18],[.69,.15,.083],[.95,.019,.026]],paint);
 }else if(stealth&&rotor){
  shell(0,0,[[-1.19,.034,.046],[-.66,.334,.23],[-.17,.287,.303],[.39,.232,.236],[.68,.124,.136,.072],[1.54,.044,.09,.19]],paint);
 }else if(stealth){
  shell(0,0,[[-1.44,.011,.018],[-1,.146,.109],[-.61,.234,.168],[-.19,width,.198],[.49,.268,.135],[.96,.197,.103],[1.21,.132,.062]],paint);
 }else if(rotor){
  shell(0,0,[[-1.18,.08,.08],[-.85,.29,.25],[-.24,.31,.31],[.28,.27,.27],[.65,.098,.114,.07],[1.54,.051,.08,.19]],paint);
 }else{
  shell(0,0,[[-1.38,.026,.038],[-1.06,width*.78,.14],[-.62,width,.20],[.06,width,.212],[.88,.125,.102,.03],[1.35,.04,.056,.055]],paint);
 }
 if(!drone){
  const cockpit=rotor?[[-1.12,.094,.10,-.006],[-.78,.25,.194,.031],[-.36,.252,.165,.03],[-.25,.214,.13]]:
    [[-.98,.069,.012,-.053],[-.73,.127,.113],[-.47,.14,.141],[-.12,.087,.044]];
  shell(0,rotor?.13:.14,cockpit,(i,j)=>!j?'ink':i<=2?'glass':'steel');
 }else{
  shell(0,.105,[[-.92,.075,.07],[-.59,.14,.136],[-.26,.123,.11]],'facet');
  box(0,.19,-.72,.125,.043,.085,'glass');
 }
 // Spaced wing ribs. A raised leading edge and a single colour break follow
 // the sweep. The heavy flying wing has a notched trailing edge and no tail.
 const stripeEnd=rotor?.96:wing?.958:carrier?.90:.88;
 // The nose is -Z. Move both edges forward outboard, keeping the root
 // behind the cockpit. Engines, guns and hardpoints follow these same ribs.
 // S-grade airframes keep the heavy wing or rotor, but use faceted chines,
 // clipped tips and a cranked trailing edge instead of conventional wings.
 const ribs=stealth&&wing?
  [[0,-1.23,.81,0,.142],[.23,-.74,.52,.01,.12],[.43,-.32,.87,.024,.094],[.58,.004,.59,.035,.072],
   [.76,.38,.92,.042,.058],[.86,.59,.78,.051,.043],[.958,.8,.98,.06,.028],[1,.89,1.07,.063,.018]]:
  wing?
  [[0,-1.14,.87,0,.142],[.42,-.25,.88,.012,.113],[.56,.024,.68,.018,.084],[.69,.278,.95,.026,.071],[.85,.556,1.02,.044,.05],[.958,.767,1.074,.074,.028],[1,.86,1.08,.084,.018]]:
  swept?[[0,-.28,.77,0,.087],[.18,-.31,.61,.009,.076],[.41,-.47,.28,.022,.062],
   [.72,-.73,-.21,.049,.045],[stripeEnd,-.88,-.48,.073,.033],[1,-.94,-.63,.096,.018]]:
  stealth&&rotor?[[0,-.47,.19,0,.084],[.39,-.28,.14,.01,.062],[1,.052,.24,.05,.022]]:
  stealth?[[0,-1.03,.79,0,.13],[.22,-.78,.61,.016,.105],[.38,-.49,.40,.026,.068],
   [.62,-.145,.548,.023,.047],[stripeEnd,.23,.706,.02,.03],[1,.405,.612,.013,.014]]:
  rotor?[[0,-.36,.11,0,.06],[.78,-.26,.04,.01,.05],[1,-.15,.03,.02,.021]]:
  carrier?[[0,-.66,.42,0,.078],[.46,-.38,.38,.012,.065],[.72,-.23,.32,.065,.046],[.90,-.129,.28,.13,.04],[1,-.04,.205,.181,.019]]:
  [[0,-.59,.37,0,.09],[.41,-.5,.36,.025,.066],[.73,-.37,.3,.045,.051],[.88,-.31,.25,.055,.042],[1,-.21,.155,.072,.02]];
 function at(r){
  const k=Math.max(1,ribs.findIndex(row=>row[0]>=r));
  const a=ribs[k-1],b=ribs[k],t=(r-a[0])/(b[0]-a[0]);
  return a.map((v,j)=>v+(b[j]-v)*t);
 }
 for(const side of both){
  function rib([r,f,b,y,h]){
   const x=side*span*r,c=b-f;
   return [[x,y,f],[x,y+h*.75,f+c*.115],[x,y+h,f+c*.43],[x,y+h*.37,b-c*.17],[x,y,b],[x,y-h*.72,f+c*.55],[x,y-h*.49,f+c*.12]];
  }
  // Split the existing wing surface at the paint breaks. Both sides remain
  // readable, including from below. No floating decals on the wing panels.
  const stripeStart=stripeEnd-(rotor?.075:wing?.041:.047);
  const stations=[...ribs,at(stripeStart),...(rotor&&!swept?[at(stripeEnd)]:[])].sort((a,b)=>a[0]-b[0]);
  const panels=stations.map(rib);
  skin(panels,(i,j)=>{
   if(!j)return 'steel';
   const r=stations[j][0];
   if(r>stripeStart&&r<=stripeEnd)return 'mark';
   if(r>stripeEnd&&i===0)return 'light';
   if(stealth)return ['facet','steel','hull','steel','facet','steel','facet'][i];
   return ['light','hull','hull','facet','facet','steel','steel'][i];
  });
  if(!rotor){
   // A recessed-looking flap hinge, deliberately stopping at each stripe.
   for(let j=1;j<panels.length;j++){
    if(stations[j-1][0]<(wing?.42:.41)||stations[j][0]>stripeStart)continue;
    const edge=(row,t)=>{
     const a=row[3],b=row[4];
     return [a[0],a[1]+.002+t*(b[1]-a[1]),a[2]+t*(b[2]-a[2])];
    };
    const a=panels[j-1],b=panels[j];
    quad(edge(a,0),edge(b,0),edge(b,.055),edge(a,.055),'steel');
   }
  }
  if(stealth&&!wing&&!rotor){
   // A pair of short, swept stabilators set behind the diamond wing.
   const a=[side*.114,.06,.614],b=[side*.671,.079,1.057],c=[side*.589,.071,1.319],d=[side*.112,.065,1.136];
   tri(a,b,d,'facet');tri(b,c,d,'steel');
   const lip=[side*.29,-.047,-.734],chine=[side*.39,.055,-.41];
   quad([side*.063,.022,-1.21],lip,chine,[side*.09,.034,-.61],'facet');
   quad(lip,[side*.398,.06,-.443],[side*.33,-.099,-.4],[side*.148,-.11,-.629],'ink');
  }else if(!wing){
   if(swept&&!rotor){
    quad([side*.09,.064,-.94],[side*.53,.081,-.69],[side*.53,.08,-.61],[side*.09,.057,-.58],'hull');
    tri([side*.09,.064,-.94],[side*.53,.081,-.69],[side*.17,.098,-.77],'light');
   }
   const fin=rotor?.39:carrier?.59:.705;
   quad([0,.10,.73],[side*fin,.148,1.04],[side*fin,.146,1.16],[0,.096,1.27],'hull');
   tri([0,.111,.73],[side*fin,.149,1.04],[side*fin*.56,.169,1.003],'facet');
  }
  if(marine){
   const x=side*.51;
   shell(x,-.447,[[-1.12,.03,.031,.072],[-.78,.093,.076],[.28,.119,.102],[.73,.07,.066,.04]],i=>i===1?'hull':'steel');
   tube([x,-.39,-.52],[x*.72,-.01,-.34],.03,'steel');
   tube([x,-.39,.23],[x*.74,0,.13],.03,'steel');
  }
 }
 if(stealth&&!wing){
  // The twin canted fins emerge from the shoulders, leaving the centreline
  // clear for the engine. A rotorcraft keeps its raised tail boom.
  for(const side of both){
   const fin=(h,d)=>[side*((rotor?.031:.181)+h*.63),(rotor?.223:.076)+h,d+(rotor?.34:0)];
   const a=fin(.337,.884),b=fin(.337,1.14);
   tri(fin(0,.34),a,b,'steel');
   tri(fin(0,.34),b,fin(0,1.041),'facet');
   quad(a,fin(.382,.958),fin(.382,1.153),b,'mark');
  }
 }else if(!wing){
  const z=rotor?1.69:1.31,y=rotor?.19:.077;
  const x=carrier?.11:.014;
  for(const side of carrier?both:[1]){
   const v=(h,d)=>[side*(x+h*(carrier?.36:0)),y+h,d];
   const split=.421;
   const a=v(split,z-.61+split*.36/.47),b=v(split,z+.028-split*.078/.47);
   quad(v(0,z-.61),a,b,v(0,z+.028),'hull');
   quad(a,v(.47,z-.25),v(.47,z-.05),b,'mark');
  }
 }
 // Discrete intake and exhaust apertures. Even a ten-engine airframe has
 // separate nacelles without modelling fan blades or internal machinery.
 for(let i=0;i<n;i++){
  const k=Math.floor(n/2),mid=(n%2===1&&i===n-1);
  if(stealth){
   // Recess the engines in the wing root. A thin, flattened exit replaces
   // the exposed nacelle, one for each engine including an odd centre unit.
   const r=mid?0:(wing?.136:rotor?.235:.195)+(i>>1)*(wing?.072:rotor?.285:.183);
   const [,f,b,y,h]=at(r),x=(i%2?-1:1)*r*span;
   const w=mid?.139:wing?.087:rotor?.115:.114;
   const cy=mid?(wing?.153:rotor?.245:.033):y+h*.71;
   const fore=mid?(rotor?-.37:wing?-.12:.11):f+(b-f)*.124;
   const aft=mid?(wing?.875:rotor?.513:1.294):b+(wing?.036:rotor?.174:r<.24?.541:.138);
   shell(x,cy,[[fore,w*.84,w*.48],[fore+.074,w,w*.8],[aft-.138,w*.86,w*.58],[aft,w*.80,w*.32]],
    (j,m)=>!m?'ink':m===1?'facet':j===1?'steel':'facet');
   box(x,cy-w*.11,aft+.002,w*1.27,w*.22,.01,'tip');
   continue;
  }
  const frac=mid?0:(wing?.18:.246)+(i>>1)*(wing?.51:.37)/Math.max(1,k-1);
  const [,lead,,y,h]=at(frac);
  const x=(i%2?-1:1)*frac*span;
  const r=wing?Math.min(.118,.745/Math.max(1,k)):mid?.145:.122;
  const z=mid?(wing?.08:rotor?-.08:swept?.32:-1.32):lead-.12;
  const cy=(mid&&wing?.221:mid&&rotor?.301:mid?0:wing?y+h+r*.42:y+.022);
  const l=swept&&!rotor?(mid?.96:.60-frac*.7-z):r*(wing?5.6:3.95);
  shell(x,cy,[[z,r*.84,r*.83],[z+.045,r,r],[z+l*.62,r,r*.88],[z+l,r*.67,r*.59]],(j,m)=>
    !m?'ink':m===1?'light':j===1?'facet':j<3?'steel':'ink');
  shell(x,cy,[[z-.009,r*.57,r*.56],[z-.004,r*.57,r*.56]],'ink');
  box(x,cy-r*.22,z+l,r*.72,r*.28,.017,'tip');
 }
 if(rotor){
  tube([0,.22,-.1],[0,.56,-.1],.048,'ink',6);
  for(let i=0;i<4;i++){
   const a=i*Math.PI/2+.33;
   const p=(d,b)=>[Math.cos(a)*d-Math.sin(a)*b,.555,-.1+Math.sin(a)*d+Math.cos(a)*b];
   quad(p(0,-.056),p(1.39,-.04),p(1.39,.045),p(0,.056),'steel');
   quad(p(1.39,-.04),p(1.55,-.04),p(1.55,.045),p(1.39,.045),'mark');
  }
 }
 // Fixed forward guns sit clear of the nacelles. The first defensive cupola
 // looks aft, then matched positions face outboard.
 for(const [i,barrels] of active.entries()){
  const nose=i===0&&active.length%2===1;
  const j=i-(active.length%2);
  const frac=nose?0:(wing?.285:.42)+Math.floor(j/2)*(wing?.165:.119);
  const x=(j%2?-1:1)*frac*span,[,f,,y,h]=at(frac);
  const end=nose?(wing?-1.31:rotor?-1.18:-1.38):f;
  const yy=nose?-.066:y-h*.40;
  box(x,yy-.04,end-.045,.14,.082,.254,'steel',.82);
  for(let b=0;b<barrels;b++){
   const dx=x+(b-(barrels-1)*.5)*.033;
   tube([dx,yy,end-.126],[dx,yy,end-.365],.016,'steel');
   tube([dx,yy,end-.33],[dx,yy,end-.373],.019,'light');
  }
 }
 for(const [i,barrels] of defense.entries()){
  const top=i===0,side=top?0:i%2?1:-1;
  const x=side*width*.97,y=top?(rotor?.305:.183):.058;
  const z=top?(wing?.31:.25):-.32+Math.floor((i-1)/2)*.285;
  box(x,y-.066,z,.158,.14,.16,'facet',.74);
  box(x,y+.07,z,.095,.015,.09,'light');
  for(let b=0;b<barrels;b++){
   const offset=(b-(barrels-1)*.5)*.033;
   const start=[x+(top?offset:0),y+.033,z+(top?0:offset)];
   const end=[x+side*.325+(top?offset:0),y+.127,z+(top?.36:.156)+(top?0:offset)];
   tube(start,end,.016,'steel');
   tube(start.map((v,j)=>v*.12+end[j]*.88),end,.019,'light');
  }
 }
 if(bay){
  const half=wing?.226:.146,belly=wing?-.226:rotor?-.341:-.243;
  box(0,belly,-.114,half*2,.124,1.154,'ink');
  for(const side of both){
   box(side*half,belly-.005,-.114,.05,.099,1.166,'steel');
   const inner=side*(bay==='closed'?.006:half*.76);
   const y=belly-(bay==='closed'?.009:half*1.04);
   quad([side*half,belly,-.691],[inner,y,-.691],[inner,y,.462],[side*half,belly,.462],bay==='closed'?'facet':'hull');
   if(bay==='open')box(side*half*.78,belly-.013,-.106,.016,.012,.876,'tip');
  }
 }
 const under=[...stores,...pods];
 for(let i=0;i<under.length;i++){
  const shape=under[i],mid=!bay&&under.length%2===1&&i===0;
  const j=i-(bay?0:under.length%2),side=j%2?-1:1;
  const frac=mid?0:(wing?.233:.281)+Math.floor(j/2)*.139;
  const x=frac*span*side,[,f,b,y]=at(frac);
  const z=mid?-.126:f+(b-f)*.42;
  const cy=mid?(rotor?-.52:-.366):y-(rotor?.244:.223);
  const l=shape==='torpedo'?.485:shape==='tank'?.383:shape==='pod'?.251:.285;
  tube([x,y,z],[x,cy,z],.027,'steel');
  shell(x,cy,[[z-l,.019,.019],[z-l*.67,.067,.067],[z+l*.61,.06,.06],[z+l,.03,.03]],
   (k,m)=>m===1&&shape==='pod'?'glass':m===1&&k===1?'tip':shape==='tank'?'hull':shape==='pod'?'steel':'facet');
  if(shape!=='pod'&&shape!=='tank'){
   for(const q of both)tri([x,cy,z+l],[x+q*.109,cy,z+l],[x,cy,z+l*.44],'steel');
  }
 }
}
