import * as T from 'three';

// Serialised replays before the facility update stored only city and runways.
const strips=d=>Math.max(1,Math.min(3,Math.floor(Number(d.runways)||1)));
function subtype(kind,d){
 if(kind==='port')return d.portType==='trade'||d.portType==='supply'?d.portType:'cargo';
 if(kind==='city')return d.city==='metro'||d.city==='fortress'?d.city:'town';
 if(kind==='airport')return d.airportType==='airship'||d.airportType==='anchorage'?d.airportType:'runway'+strips(d);
}
export function facilityVariant(kind,d={}){
 const type=subtype(kind,d);
 if(type)return kind+':'+type+':'+(d.permanence==='permanent'?'P':'T');
}

// All facilities occupy the same 3.6-square footprint. The near mesh uses the
// catalogue's Lambert palette. Reduced meshes use monochrome facets so the
// chart and battle replay can still tint each instance by its observing side.
export function facilityGeometry(kind,d={},lod='near'){
 const near=lod==='near',far=lod==='far',permanent=d.permanence==='permanent';
 const type=subtype(kind,d),y=permanent?.22:.09;
 const ink=0x242b3a,slate=0x485064,steel=0x6c7483,stone=0x999b9d,white=0xd3d2c4;
 const wood=0x886855,red=0xb75740,ochre=0xc98b43,blue=0x457a90,light=0xffc488;
 const points=[],colors=[],color=new T.Color();
 function tri(a,b,c,k,shade=1){
  points.push(...a,...b,...c);
  color.set(k);
  if(near){if(k===light)color.multiplyScalar(2)}
  else color.setScalar(Math.min(1,.07+.62*(color.r+color.g+color.b))*shade);
  for(let i=0;i<3;i++)colors.push(color.r,color.g,color.b);
 }
 function quad(a,b,c,e,k,shade){tri(a,b,c,k,shade);tri(a,c,e,k,shade)}
 function rect(x,z,w,l,h){
  return [[x-w/2,h,z-l/2],[x-w/2,h,z+l/2],[x+w/2,h,z+l/2],[x+w/2,h,z-l/2]];
 }
 function stripe(x,z,w,l,h,k){quad(...rect(x,z,w,l,h),k)}
 function solid(base,top,k){
  for(let i=2;i<top.length;i++)tri(top[0],top[i-1],top[i],k);
  if(far)return;
  for(let i=0;i<top.length;i++){
   const j=(i+1)%top.length;
   quad(base[i],base[j],top[j],top[i],k,i%2?.44:.7);
  }
  if(near)for(let i=2;i<base.length;i++)tri(base[0],base[i],base[i-1],k);
 }
 function box(x,z,w,l,h,k,b=y,t=1){
  // At the far tier roofs become flat marks. Do not leave tower tops
  // suspended above the footprint when their walls are culled.
  if(far&&b>=y)return stripe(x,z,w*t,l*t,y+.02+(b+h)*.025,k);
  solid(rect(x,z,w,l,b),rect(x,z,w*t,l*t,b+h),k);
 }
 function tank(x,z,r,h,b=y,n=near?10:6){
  const ring=v=>Array.from({length:n},(_,i)=>{
   const a=i*2*Math.PI/n;
   return [x+Math.sin(a)*r,v,z+Math.cos(a)*r];
  });
  solid(ring(b),ring(b+h),stone);
  if(near){
   solid(ring(b+h),ring(b+h+.045),red);
   const cap=ring(b+h+.045);
   for(let i=0;i<n;i++)tri(cap[i],cap[(i+1)%n],[x,b+h+r*.46,z],white);
  }
 }
 function hall(x,z,w,l,h,roof){
  box(x,z,w,l,h,stone);
  if(far)return;
  const [a,b,c,e]=rect(x,z,w*1.06,l*1.04,y+h);
  const u=[x,y+h+w*.31,a[2]],v=[x,y+h+w*.31,b[2]];
  quad(a,b,v,u,roof,.67);quad(u,v,c,e,roof);
  tri(a,u,e,stone);tri(b,c,v,stone);
  if(near){
   box(x,z-l/2,w*.38,.025,h*.73,ink);
   box(x+w/2,z,.025,l*.67,.06,light,y+h*.51);
  }
 }

 // Temporary pads have exposed corners. Permanent sites have a continuous
 // lighter concrete footing, a raised second slab and four reinforced ends.
 if(permanent)box(0,0,3.6,3.6,.135,stone,0);
 box(0,0,permanent?3.29:3.6,permanent?3.29:3.6,permanent?.085:y,slate,permanent?.135:0);
 if(near)for(const x of [-1.68,1.68])for(const z of [-1.68,1.68]){
  if(permanent)box(x,z,.22,.22,.15,steel,.135);
  else stripe(x,z,.17,.08,y+.01,ochre);
 }

 if(kind==='city'){
  if(type==='town'){
   for(const x of [-.9,0,.9])for(const z of [-.69,.69]){
    if(far&&z>0&&x===0)continue;
    hall(x,z,.61,.82,x===0?.53:.33,(z<0)===(x===0)?wood:red);
   }
   if(near)box(.18,.89,.11,.15,.29,steel,y+.58);
  }else if(type==='metro'){
   const heights=[.6,1.12,.75,1.46,1.9,1.04,.96,.5,1.34];
   for(let i=0;i<9;i++){
    if(far&&i%2)continue;
    const x=(i%3-1)*.87,z=(Math.floor(i/3)-1)*.87,h=heights[i];
    box(x,z,.64,.67,h,i%3?steel:stone);
    if(near){
     for(let j=.22;j<h-.08;j+=.28)box(x,z,.654,.684,.073,j>.62?blue:ink,y+j);
     box(x,z,.39,.4,.1,stone,y+h);
    }
   }
  }else{
   for(const s of [-1,1]){
    box(s*1,0,.28,2,.51,steel);
    box(s*.63,-1,.74,.28,.51,steel);
    if(!far)for(const z of [-1,1]){
     box(s*1,z,.56,.56,.86,stone,y,.85);
     if(near){
      box(s*1,z,.59,.59,.13,steel,y+.86);
      box(s*1,z,.37,.37,.07,ink,y+.99);
     }
    }
   }
   box(0,1,1.9,.28,.51,steel);
   box(0,0,.88,.85,1.15,stone);
   if(near){
    box(0,-1,.64,.34,.12,stone,y+.42);
    box(0,0,.98,.95,.14,steel,y+1.15);
    for(const s of [-1,1])for(const z of [-.38,.38])box(s*.39,z,.19,.19,.15,stone,y+1.29);
   }
  }
 }else if(kind==='port'){
  stripe(0,-.75,2.59,1.54,y+.008,ink);
  if(type==='trade'){
   // Two bonded warehouses and a customs tower face the central quay.
   for(const x of [-.79,.79]){
    hall(x,.69,.72,1.01,.47,wood);
    box(x,-.58,.32,1.3,.13,stone);
   }
   if(!far)box(0,-.71,.55,1.54,.14,steel);
   box(0,.35,.55,.62,1.07,stone);
   if(near){
    box(0,.35,.57,.63,.13,light,y+.82);
    box(0,.35,.73,.78,.4,blue,y+1.07,.19);
   }
  }else if(type==='supply'){
   for(const x of [-.7,.7]){
    box(x,-.72,.48,1.58,.13,steel);
    if(far)box(x,.61,.83,.85,.7,white);
    else{
     tank(x,.64,.44,.71);
     box(x,-.66,.09,1.51,.12,ochre,y+.13);
     if(near)box(x,-1.34,.25,.14,.26,ochre,y+.13);
    }
   }
   if(far)box(0,0,.41,.48,.91,stone);
   else for(const z of [.29,.99])tank(0,z,.21,.42);
  }else{
   for(const x of [-.83,.83]){
    box(x,-.61,.55,1.37,.12,steel);
    box(x,-.23,.22,.23,.99,ochre,y+.12);
    if(!far){
     box(x,-.51,.16,1.61,.13,ochre,y+1.11);
     if(near){
      box(x,.18,.33,.35,.22,ink,y+1.12);
      box(x,-1.16,.03,.03,.49,ink,y+.62);
      box(x,-1.16,.1,.12,.08,ochre,y+.56);
     }
    }
   }
   if(far)box(0,.69,2.2,.8,.4,stone);
   else for(let i=0;i<3;i++)for(let j=0;j<2;j++){
    const x=(i-1)*.8,z=.43+j*.47;
    box(x,z,.71,.39,.29,[blue,red,ochre][(i+j)%3]);
    if(near&&i!==j)box(x,z,.71,.39,.28,[ochre,steel,blue][i],y+.29);
   }
  }
 }else if(type==='airship'){
  // Broad curved roof and a freestanding mooring mast, no ordinary runway.
  if(far)box(0,.33,1.64,1.91,1.19,stone);
  else{
   const n=near?10:4;
   const end=(z,rib=0)=>[[-.84-rib,y,z],...Array.from({length:n+1},(_,j)=>{
    const a=j*Math.PI/n;
    return [-(.84+rib)*Math.cos(a),y+.48+(.71+rib)*Math.sin(a),z];
   }),[.84+rib,y,z]];
   solid(end(1.27),end(-.65),steel);
   if(near){
    for(const z of [-.62,0,.62,1.22]){
     const a=end(z,.012),b=end(z+.042,.012);
     for(let j=0;j<=n+1;j++)quad(a[j],b[j],b[j+1],a[j+1],stone);
    }
    box(0,-.657,1.22,.04,.72,ink);
    box(0,-.68,.037,.035,.72,stone);
   }
  }
  box(0,-1.18,.32,.32,1.32,stone,y,.32);
  box(0,-1.18,.34,.32,.12,ochre,y+1.32);
 }else{
  if(type==='anchorage'){
   stripe(0,-.52,1.72,1.95,y+.009,blue);
   for(const x of [-.44,.44]){
    box(x,-.31,.29,2.21,.105,stone);
    if(near){
     box(x,.79,.49,.33,.13,wood);
     for(const z of [-1.24,-.88,-.52])stripe(x,z,.19,.05,y+.114,white);
    }
   }
   if(!far)for(const x of [-.58,0,.58])box(x,-1.45,.12,.12,.18,red);
  }else{
   const n=strips(d);
   for(let i=0;i<n;i++){
    const x=(i-(n-1)/2)*.56;
    box(x,0,.445,3.11,.04,near?ink:stone);
    if(near){
     for(let j=-3;j<=3;j++)stripe(x,j*.35,.042,.17,y+.05,white);
     for(const z of [-1.34,1.34])for(const dx of [-.1,0,.1])stripe(x+dx,z,.056,.21,y+.05,white);
    }
   }
  }
  box(-1.12,-.83,.27,.28,.67,stone,y,.7);
  box(-1.12,-.83,.42,.41,.15,near?light:white,y+.67);
  if(near){
   box(-1.12,-.83,.46,.46,.06,steel,y+.82);
   for(const z of [.05,.83])hall(-1.1,z,.37,.64,.26,steel);
  }
 }
 if(near){
  // Reserve the two outer verges for observed support fittings; aircraft
  // occupy their own apron and cannot intersect a runway, pier or tower.
  let slot=0;
  for(const key of ['repair','supply','control'])for(let i=0;i<Math.min(6,d[key]);i++,slot++){
   const x=slot%2?1.485:-1.485,z=1.32-Math.floor(slot/2)*.33;
   if(key==='supply')tank(x,z,.124,.29,y,6);
   else box(x,z,.245,.265,key==='repair'?.29:.56,key==='repair'?wood:stone,y,.83);
  }
  for(let i=0;i<Math.min(5,d.deck);i++){
   const x=kind==='airport'?1.13:(i-2)*.44,z=kind==='airport'?-1.16+i*.55:1.45;
   box(x,z,.056,.35,.04,white);
   box(x,z-.044,.335,.074,.03,stone,y+.04);
   box(x,z+.127,.14,.043,.04,steel,y+.04);
  }
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(points,3));
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
 if(near)g.computeVertexNormals();
 return g;
}
