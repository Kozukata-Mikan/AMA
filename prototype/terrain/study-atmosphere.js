// All paint and backgrounds in the study are generated on the device.
// Keep atmospheric lighting independent of finish so they can be compared.
export const names=['海霧','黒鉛','残照'];
export const tones=[
 // primer, shaded plates, upper panels, recesses, steel, deck, glass,
 // side identification, warning paint, stencil, contact
 ['#91a29e','#626f72','#b1bdbb','#20272c','#505d62','#897e69','#233b47','#6897bc','#9b5134','#c4c7bf','#171f22'],
 ['#575d60','#45494b','#787e7c','#191c1c','#393e41','#585552','#22333d','#7296b6','#955535','#9c9b8e','#13171b'],
 ['#737681','#52545f','#999995','#24252b','#42434e','#746359','#2d3643','#7ca2c1','#974a36','#b5afa6','#191c24']
];
const paints={ally:['#488bbc','#548fb6','#6597c2'],enemy:['#d87a40','#ca723d','#e5824a'],neutral:['#dcb04c','#c9a04c','#dfb150']};
export function accent(style,side){return paints[side]?.[style]??'#8b989d'}
export const cap=x=>Math.max(0,Math.min(1,x));
export const rgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
export const conditions=[
 // Diffuse sky, reflected light, grazing light, overcast horizon, sea floor.
 {sky:[184,202,205],air:[73,91,100],sea:[19,37,42],land:[37,48,47],sun:[200,222,230],cast:[.84,1,1.055],key:[.98,1,.99],brightness:.57,ambient:.58,az:-.74,elevation:.88,lane:.32},
 {sky:[125,126,120],air:[55,66,75],sea:[19,25,32],land:[34,34,32],sun:[211,192,162],cast:[.82,.93,1.04],key:[1.08,1.01,.86],brightness:.83,ambient:.58,az:-.87,elevation:.63,lane:.21},
 {sky:[198,137,109],air:[63,60,80],sea:[25,26,39],land:[43,36,43],sun:[255,176,105],cast:[.79,.88,1.065],key:[1.33,.84,.56],brightness:.81,ambient:.54,az:.82,elevation:.32,lane:.76},
 {sky:[146,155,159],air:[71,81,86],sea:[24,34,39],land:[47,50,49],sun:[208,209,209],cast:[.95,1,1.045],key:[1,1,1],brightness:.64,ambient:.57,az:-.72,elevation:.80,lane:.37}
];
export function noise(i){let n=(i+252521)|0;n=Math.imul(n^n>>>15,0x1b873593);n=Math.imul(n^n>>>13,0x85ebca6b);return ((n^n>>>16)>>>0)/4294967296}
const field=Float32Array.from({length:65536},(_,i)=>noise(i));
export function sample(x,y){
 const a=Math.floor(x),b=Math.floor(y),i=(a+b*256)&65535;
 let s=x-a,t=y-b;s=s*s*(3-2*s);t=t*t*(3-2*t);
 const l=field[i],r=field[(i+256)&65535];
 return (l+s*(field[(i+1)&65535]-l))*(1-t)+(r+s*(field[(i+257)&65535]-r))*t;
}
function fbm(x,y){
 return .47*sample(x,y)+.267*sample(x*1.71+y,y*1.74-x)+.15*sample(x*3.99,y*4.15)+.075*sample(x*7.9,y*8.17)+.038*sample(x*17,y*16);
}
const mix=(a,b,t)=>a+(b-a)*t;
// Low frequency light is kept over the surface; the narrow sun gap only
// lights wave crests. The plane has clouds below it, not a contact shadow.
export function surface(ctx,w,h,branch,light){
 const img=ctx.createImageData(w,h),raw=img.data,env=conditions[light];
 const air=branch==='air',sea=branch==='navy',low=env[sea?'sea':air?'air':'land'];
 const dusk=light===2;
 for(let y=0;y<h;y++){
  const v=y/h,far=1-v,vy=82*Math.log(v+.56),shore=2.85/(v+.55);
  for(let x=0;x<w;x++){
   const u=x/w,p=4*(y*w+x),grain=(noise(p)-.5)*5;
   const lane=u-env.lane;
   const halo=cap(1-Math.abs(lane)*1.53)**3*far**1.6;
   let haze=0,sheen=0,lightness=0;
   if(sea){
    const xx=u*shore*5,yy=vy;
    const a=sample(xx*.79+5,yy*.39),b=sample(xx*1.94+13*a,yy*1.23+xx*.18);
    const c=sample(xx*5.7+3*b,yy*2.65+b+xx*.86),d=sample(xx*13,yy*5+xx*1.95);
    const swell=(a-.5)*.48+(b-.5)*.65+(c-.5)*.59+(d-.5)*.41;
    const sparkle=cap((swell-.19)*2.14);
    haze=(.027+.43*far**3.2)*(1+swell*.40);
    sheen=(.14+sparkle**3*1.6)*halo*(dusk?1.7:1.1)+.072*sparkle**3;
    lightness=swell*(12+12*far)+2.2*grain*.25;
   }else if(air){
    const xx=u*5+11.3,yy=v*4.65+3.3;
    const layer=fbm(xx,yy+.35*u),wisp=fbm(xx*1.94+layer,yy*2.75+layer*1.38);
    const cloud=cap((layer*.71+wisp*.29-.344)*3.3);
    const billow=cap((wisp-.29)*2);
    const cast=fbm(xx-.1,yy-.24);
    haze=cap(.105+.45*far**2+.29*cloud*cloud+.089*(billow-.45)-.105*cast);
    sheen=halo*(.16+cloud*.14)+Math.max(0,layer-cast+.032)*(.08+.31*billow);
    lightness=10*(cloud-cast)+3*(wisp-.4);
   }else{
    const X=11*u+v*5.5,Y=-4.8*u+v*7.2;
    const moss=fbm(X,Y),silt=fbm(X*2.2+moss,Y*2.35),stone=sample(15*X,15*Y);
    const puddle=cap((.425-(.65*moss+.35*silt))*9);
    const tyre=Math.abs((X+.38*Math.sin(Y*.37))%4-2);
    const track=cap((.29-Math.abs(tyre-.72))*7);
    lightness=36*(moss-.5)+32*(silt-.48)+18*(stone-.5)-track*6;
    haze=.057+.30*far**3+puddle*.12;
    sheen=halo*(.16+.43*puddle)+puddle*.029;
   }
   const vignette=1-.54*((u-.5)**2+(v-.47)**2);
   for(let j=0;j<3;j++)raw[p+j]=(mix(low[j],env.sky[j],haze)+env.sun[j]*sheen+lightness)*vignette+grain;
   raw[p+3]=255;
  }
 }
 ctx.putImageData(img,0,0);
}

// A distant shore for the shallow-angle paint inspection only. The band is
// cached independently from the water, so orbiting doesn't rebuild the sky.
export function horizon(ctx,w,h,light){
 const img=ctx.createImageData(w,h),px=img.data;
 const env=conditions[light],dusk=light===2;
 for(let x=0;x<w;x++){
  const u=x/w,lane=u-env.lane;
  const ridge1=.94-.23*fbm(u*5.2+2.2,3.32)+.115*Math.cos(lane*6);
  const ridge2=1.04-.19*fbm(u*6.6,15.3)+.055*Math.cos(lane*9);
  const bank=.02+.05*sample(u*8.2,.4),dune=.99-bank*.9*sample(u*11,40);
  for(let y=0;y<h;y++){
   const v=y/h,i=(y*w+x)*4;
   const cloud=.60*fbm(4*u,6*v+3.71)+.4*fbm(10*u+4,16*v+u*2);
   const halo=max0(1-Math.abs(lane)*1.56)**4;
   const shaft=halo*(.21+.56*max0(0.67-cloud))+.6*Math.exp(-95*(lane*lane+(v-.73)**2*.34));
   const bankShade=v>ridge2?.58:v>ridge1?.33:0;
   const fog=cap(.01+v*.88+(.51-cloud)*1.8);
   const fine=(noise(i)-.5)*5;
   for(let k=0;k<3;k++){
    let z=mix(env.air[k]*.55,env.sky[k]*.94,fog)+shaft*env.sun[k]*(dusk?.76:.46);
    if(bankShade)z=mix(z,env.air[k]*.36,bankShade);
    if(v>dune)z=mix(z,env.air[k]*.45,.18);
    const value=mix(z,env.sky[k]+env.sun[k]*halo*.30,cap((v-.937)*12)*.57);
    px[i+k]=value+fine;
   }
   px[i+3]=255;
  }
 }
 ctx.putImageData(img,0,0);
}
function max0(x){return Math.max(0,x)}
