import * as T from 'three';

// Local north is -Z. Every volume is a folded outline, with baked facets.
// Width and length are applied later by the instance matrix.
export function formGeometry(kind,far=false){
 const xyz=[],tones=[];
 function tri(a,b,c,k){
  xyz.push(...a,...b,...c);
  for(let i=0;i<3;i++)tones.push(k,k,k);
 }
 function tier(path,y,h,scale=.8,tone=.6){
  const n=path.length,c=path.reduce(([x,z],[u,v])=>[x+u/n,z+v/n],[0,0]);
  const lo=path.map(([x,z])=>[x,y,z]);
  const hi=path.map(([x,z])=>[c[0]+(x-c[0])*scale,y+h,c[1]+(z-c[1])*scale]);
  const cap=[c[0],y+h+.022,c[1]];
  for(let i=0;i<n;i++){
   const j=(i+1)%n,k=tone*(.045+.095*(1+Math.sin(i*2.3)));
   if(!far){tri([c[0],y,c[1]],lo[i],lo[j],.07);tri(lo[i],lo[j],hi[i],k);tri(hi[i],lo[j],hi[j],k)}
   tri(hi[i],hi[j],cap,tone*(far?1:i%2?.48:.68));
   if(!far&&h>.12){
    const a=[hi[i][0],hi[i][1]-.022,hi[i][2]],b=[hi[j][0],hi[j][1]-.022,hi[j][2]];
    tri(a,b,hi[i],.98);tri(hi[i],b,hi[j],.98);
   }
  }
 }
 const block=(x,z,w,l,y,h,k=.62)=>tier([[x-w,z-l],[x+w,z-l],[x+w,z+l],[x-w,z+l]],y,h,.82,k);
 const ring=(count,r,star=false)=>Array.from({length:count},(_,i)=>{
  const a=i*2*Math.PI/count,d=star&&i%2?r*.46:r;
  return [Math.sin(a)*d,-Math.cos(a)*d];
 });
 if(kind==='ballistic'){
  // Keep the pointed nose and swept fins when individual markings fall
  // below a pixel. Both tiers use the same fore/aft anchors as the model.
  const rim=ring(far?3:8,far?.33:.23);
  for(let i=0;i<rim.length;i++){
   const a=rim[i],b=rim[(i+1)%rim.length],k=i%2?.58:.88;
   tri([0,0,-1.8],[...a,-1.1],[...b,-1.1],1);
   tri([...a,-1.1],[...b,-1.1],[...b,1.8],k);
   tri([...a,-1.1],[...b,1.8],[...a,1.8],k);
   if(i>=2)tri([...rim[0],1.8],[...rim[i-1],1.8],[...a,1.8],.16);
  }
  for(const [x,y] of [[1,0],[-1,0],[0,1],[0,-1]])
   tri([0,0,.53],[x*.60,y*.60,1.60],[0,0,1.44],.89);
 }else if(kind==='sub'||kind==='subdeck'){
  // A blunt nose and a fine tail, with planes readable from above.
  const carrier=kind==='subdeck',w=carrier?.36:.26;
  const hull=[[0,-1.4],[w*.75,-1.28],[w,-.89],[w,.52],[0,1.4],[-w,.52],[-w,-.89],[-w*.75,-1.28]];
  tier(hull,-.13,.26,1,far?.81:.53);
  tri([0,.01,.85],[.55,.01,1.2],[-.55,.01,1.2],.68);
  tri([0,.01,.89],[0,.34,1.22],[0,.01,1.28],.96);
  for(const s of [-1,1])tri([0,0,-1.17],[s*.55,.02,-.95],[0,0,-.85],.81);
  if(carrier)block(0,0,.66,1.35,.13,.07,.75);
  // The far carrier already uses all 16 triangles for its deck and planes.
  if(!carrier||!far)block(carrier?.43:0,0,.125,.26,carrier?.20:.13,.27,.98);
  if(!far)block(carrier?.43:0,-.09,.023,.026,carrier?.47:.40,.21,.63);
 }else if(kind==='crawler'){
  // Separated tracks and a continuous ship deck, even at the far tier.
  tier([[0,-1.4],[.48,-.78],[.54,1.08],[.29,1.4],[-.29,1.4],[-.54,1.08],[-.48,-.78]],.24,.24,1,far?1:.64);
  for(const side of [-1,1]){
   const x=side*.54;
   if(far){
    tri([x-.17,.26,-1.06],[x+.17,.26,-1.06],[x+.17,.26,1.06],.45);
    tri([x-.17,.26,-1.06],[x+.17,.26,1.06],[x-.17,.26,1.06],.45);
   }else for(const z of [-.55,.55])block(x,z,.183,.54,0,.27,.44);
  }
  block(0,-.02,.21,.29,.48,.36,.85);
  if(!far)block(0,-.73,.16,.19,.48,.16,.69);
 }else if(kind==='skyship'){
  tier([[0,-1.4],[.53,-1.08],[.78,-.4],[.65,.82],[0,1.4],[-.65,.82],[-.78,-.4],[-.53,-1.08]],.45,.33,1,.91);
  tri([0,.8,.65],[0,1.65,1.36],[0,.8,1.29],.84);
  tri([-1,.8,1.29],[1,.8,1.29],[0,.8,.76],.72);
 }else if(kind.startsWith('star')){
  tier(ring(2*Number(kind.slice(4)),1.8,true),0,.16,.95,.85);
  if(!far)tier(ring(4,.65),.17,.78,.08,1);
 }else if(kind==='flying-wing'){
  tier([[0,-1.35],[2.14,.77],[2.03,1.06],[.71,.51],[.49,.84],[0,.68],[-.49,.84],[-.71,.51],[-2.03,1.06],[-2.14,.77]],.02,.14,1,.94);
  if(!far)for(const side of [-1,1])block(side*.57,-.09,.16,.48,.15,.16,.82);
 }else if(kind==='wing'||kind==='rotor'){
  tier([[0,-2],[.24,-.5],[1.85,.64],[.2,.34],[.44,1.24],[0,1],[-.44,1.24],[-.2,.34],[-1.85,.64],[-.24,-.5]],0,.1,.98,.85);
  if(!far)block(0,-.24,.13,.81,.09,.17,1);
  if(kind==='rotor')block(0,0,1.7,.046,.39,.04,1);
 }else if(['armor','column','battery'].includes(kind)){
  block(0,0,1,1.3,0,.38,.47);
  if(!far){
   if(kind==='column')for(const x of [-.5,0,.5])block(x,0,.14,.78,.38,.39,1);
   else {block(0,.13,.53,.56,.38,.43,.85);block(0,-.84,.085,.87,.73,kind==='battery'?.38:.11,1)}
  }
 }else if(['port','airport','city'].includes(kind)){
  block(0,0,1.7,1.5,0,.16,.38);
  if(!far){
   if(kind==='city')for(let i=0;i<6;i++)block(i%3-1,i<3?-.6:.6,.37,.41,.16,.48+(i*7%5)*.33,.76);
   else if(kind==='airport'){block(0,0,.13,1.47,.16,.06,1);block(.94,.36,.34,.33,.16,.81,.75)}
   else for(let j=-1;j<=1;j++)block(j,1,.24,1,.16,.32,.93);
  }
 }else{
  const deck=kind==='carrier';
  const w=deck?.94:kind==='armored'?.85:kind==='recon'?.5:.7;
  const bow=deck?.8:kind==='auxiliary'?.55:.025;
  if(!far){
   // Contact shadow and short foam slivers, in the same instance as the hull.
   for(const s of [-1,1]){
    for(let i=0;i<9;i++){
     const z=-1.4+i*.31,x=s*(w+.08)*Math.min(1,(z+1.57)*1.9);
     tri([x,0,z],[x*1.15,.003,z+.28],[x*.8,0,z+.23],.034);
     tri([x,.007,z],[x*1.09,.007,z+.16],[x,.007,z+.198],.66+.46*Math.sin(i*7));
    }
   }
  }
  tier([[-bow,-1.4],[bow,-1.4],[w,-.68],[w,1.09],[w*.66,1.4],[-w*.66,1.4],[-w,1.09],[-w,-.68]],0,.30,1.03,far?1:.52);
  if(!far){
   if(deck)block(-.19,0,.048,1.33,.32,.03,1);
   if(kind==='auxiliary')for(let i=-1;i<2;i++)block(0,i*.75,.54,.27,.32,.31,.76);
   else {
    block(deck?.62:0,.12,deck?.14:w*.56,.42,.31,.35,.78);
    block(deck?.62:0,.12,.092,.11,.66,kind==='recon'?.59:.28,1);
    if(kind==='armored')for(const z of [-.74,.86])block(0,z,.25,.19,.32,.19,.88);
   }
  }
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
 g.setAttribute('color',new T.Float32BufferAttribute(tones,3));
 return g;
}
