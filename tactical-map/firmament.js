import {locale} from '../js/locale.js';
import {unprojectDisplayPoint} from './relief-display.js';
const words={
 zh:['远空星光','海图外的微弱星光。关闭动态海图时保持静止。'],
 ja:['遠景の星明かり','海図の外側に星を表示します。海図の動きがオフのときは静止します。'],
 en:['Distant stars','Faint stars beyond the chart. Stars stay still when chart motion is off.']
};

// A single, seeded far exposure behind the curved chart. The chart draws its
// own occlusion, even while the cached camera plane moves. No hit-test proxy.
const clamp=t=>Math.min(1,Math.max(0,t));
const smooth=t=>(t=clamp(t),t*t*(3-2*t));
function sequence(seed) {
 return ()=>(seed=Math.imul(seed^seed>>>15,1597334677)+1013904223>>>0)/4294967296;
}
function nebula(){
 const r=sequence(90264);
 const a=Float32Array.from({length:256*256},()=>r());
 function fog(x,y){
  const u=Math.floor(x),v=Math.floor(y),i=u&255,j=v&255,i2=(u+1)&255,j2=(v+1)&255;
  const h=smooth(x-u),k=smooth(y-v);
  return (a[i+j*256]*(1-h)+a[i2+j*256]*h)*(1-k)+(a[i+j2*256]*(1-h)+a[i2+j2*256]*h)*k;
 }
 const c=document.createElement('canvas'),w=c.width=396,h=c.height=214;
 const ctx=c.getContext('2d'),im=ctx.createImageData(w,h);
 let ix=0;
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
   const x=i/w,y=j/h;
   const axis=y-.88+x*.77+.048*Math.cos(x*7.2);
   const u=x*5.7+6,v=axis*6.5+8;
   const patch=fog(u+2,v*.8);
   const t=v+.78*(patch-.5)+.37*(fog(u*4,v*2)-.5);
   const structure=.45*fog(u*1.7,t*2.2)+.29*fog(u*4,t*4.5)+.17*fog(u*10,t*11)+.09*fog(u*29,t*23);
   const dust=(.31*Math.exp(-t*t*.26)+.72*Math.exp(-t*t*1.2))*(.36+patch*.8)*Math.max(0,(structure-.22)*2.7);
   const blue=fog(x*3+2,y*4+12);
   const energy=Math.max(0,dust*(1-0.58*Math.exp(-((t-.03)**2)*26)));
   im.data[ix++]=48+29*(1-blue);im.data[ix++]=64+37*blue;im.data[ix++]=114+17*blue;im.data[ix++]=Math.min(45,energy*48);
 }
 ctx.putImageData(im,0,0);return c;
}
function draw(canvas,haze,w,h,dpr){
 const rnd=sequence(7071586);
 const g=canvas.getContext('2d');
 canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
 g.setTransform(dpr,0,0,dpr,0,0);
 g.imageSmoothingEnabled=true;
 g.drawImage(haze,0,0,w,h);
 const colors=['#b7d6f2','#8cb5df','#cee6ff','#d8e6f0','#f7e4c8','#c9d0ff'];
 const power=clamp(Math.sqrt(w*h/1580000));
 function pin(x,y,mag,extra=false){
   const color=colors[Math.floor(rnd()*colors.length)];
   const energy=(.74+.26*power)*(.17+.56*mag);
   if(mag>.76){
    const radius=2.8+mag*4.8;
    let gl=g.createRadialGradient(x,y,0,x,y,radius);
    gl.addColorStop(0,color+'76');gl.addColorStop(.28,color+'26');gl.addColorStop(1,color+'00');
    g.globalAlpha=.13+.53*mag;g.fillStyle=gl;g.fillRect(x-radius,y-radius,2*radius,2*radius);
   }
   g.globalAlpha=energy;g.fillStyle=color;
   g.beginPath();g.arc(x,y,(extra ? .32 : .45)+mag*.59,0,Math.PI*2);g.fill();
 }
 for(let i=0,n=Math.min(530,Math.round(w*h/3870));i<n;i++){
   const x=rnd()*w,y=rnd()*h;
   const brightness=.15+.79*rnd()**3.7;
   const nearHUD=y<.16*h||y>.88*h||x<.135*w||x>.94*w;
   pin(x,y,brightness*(nearHUD ? .57 : 1));
 }
 // Finer dust follows a tilted band. It never becomes a HUD line or a grid.
 for(let i=0,n=Math.min(1150,Math.round(w*h/1510));i<n;i++){
   const x=rnd(),dev=(rnd()+rnd()+rnd()-1.5);
   const y=.88-.77*x-.048*Math.cos(x*7.2)+dev*(.12+rnd()*.24);
   pin(x*w,y*h,.05+.45*rnd()**3,true);
 }
 g.globalAlpha=1;
}
export function mountSky({view,viewport,plane,project,scene,editor=false}){
 const field=editor?plane:document.querySelector('#chartField');
 const motion=document.querySelector(editor?'#editorMotion':'#chartMotion');
 const strength=document.querySelector('#effectStrength');
 if(!field||!motion||(!editor&&!strength))return ()=>{};
 const choice=document.createElement('label'),sw=document.createElement('input');
 sw.type='checkbox';sw.id='distantStars';sw.checked=sw.defaultChecked=true;sw.dataset.layerDefault='';
 choice.translate=false;
 const caption=document.createTextNode('');
 function localize(){
   const [name,hint]=words[locale]??words.ja;
   caption.data=name;
   choice.title=editor?hint.split(/[。.]/)[0]+(locale==='en'?'.':'。'):hint;
 }
 localize();
 try{sw.checked=localStorage.getItem('ama.distantStars')!=='off'}catch{}
 choice.append(sw,caption);motion.closest('label').after(choice);
 const wrap=document.createElement('div');wrap.id='far-sky';wrap.setAttribute('aria-hidden','true');
 const canvas=document.createElement('canvas'),lights=document.createElement('div');
 lights.className='sky-points';wrap.append(canvas,lights);field.before(wrap);
 const seed=sequence(3091);
 // Only these pinpoints slowly vary. Static background textures stay cached.
 for(const [x,y,m] of [[.167,.255,.82],[.208,.616,.6],[.321,.178,.48],[.713,.243,.83],[.90,.408,.53],[.823,.706,.64],[.133,.761,.75],[.634,.82,.52],[.796,.347,.39],[.266,.731,.38],[.415,.261,.51],[.58,.35,.52],[.611,.682,.62]]){
   const i=document.createElement('i');
   i.style.cssText='left:'+x*100+'%;top:'+y*100+'%;--m:'+m+';--period:'+(8+seed()*12)+'s;--lag:-'+(seed()*15)+'s';
   lights.append(i);
 }
 const mq=matchMedia('(prefers-reduced-motion: reduce)');
 const root=document.documentElement,body=document.body,events=new AbortController();
 const listen=(el,name,cb)=>el.addEventListener(name,cb,{signal:events.signal});
 let quiet,exposed,lastX,lastY,w=0,h=0,haze,resizeTimer,tag,paintedSize,low=false;
 let timer=0,spark=null,covered=false;
 const glimmer=document.createElement('span');
 glimmer.className='sky-glimmer';lights.append(glimmer);
 // A single rare, self-extinguishing light. No continuous JS animation
 // and no per-unit work. Keep it independent of the simulation RNG.
 function stopGlimmer(){
   clearTimeout(timer);timer=0;
   if(spark){spark.onfinish=null;spark.cancel();spark=null}
 }
 function queueGlimmer(first=false){
   if(timer||spark||!exposed||quiet||covered||!w||!h)return;
   timer=setTimeout(()=>{
     timer=0;
     const x=seed()<.5 ? .155+seed()*.18 : .69+seed()*.218;
     const y=.19+seed()*.63;
     glimmer.style.left=x*100+'%';glimmer.style.top=y*100+'%';
     spark=glimmer.animate([
       {opacity:0,scale:.52},{opacity:.38,scale:.75,offset:.33},
       {opacity:.90,scale:1.04,offset:.44},{opacity:.42,scale:.88,offset:.62},
       {opacity:0,scale:.56}
     ],{duration:2300+seed()*1060,easing:'ease-in-out'});
     spark.onfinish=()=>{spark=null;queueGlimmer()};
   },first?3300+seed()*1600:5100+seed()*6300);
 }
 // When zoom fills the aperture, suspend even the small pin lights.
 // Test the four corners once per camera update, independent of map size.
 function fillsView(){
   if(!w||!h||view.scale<=0)return false;
   const t=scene().terrain;
   const f=Math.min(w/1000,h/650)*view.scale;
   const rx=w*.54/f,ry=h*.54/f;
   const c=unprojectDisplayPoint({x:(500-view.x)/view.scale,y:(325-view.y)/view.scale});
   const a=unprojectDisplayPoint({x:500+rx,y:340});
   const b=unprojectDisplayPoint({x:500,y:340+ry});
   return Math.abs(c.x)+Math.abs(a.x)+Math.abs(b.x)<t.width*.49&&
          Math.abs(c.y)+Math.abs(a.y)+Math.abs(b.y)<t.height*.49;
 }
 const ground=document.getElementById('terrainLayer'),film=document.querySelector('dialog.battle-replay');
 // If the player dials terrain opacity down, keep the footprint in shadow
 // so the stars can't turn into apparent contacts on the sea.
 function shadow(){
   // The editor draws contours on an otherwise transparent grid. Keep stars
   // outside the projected sea footprint, including while the chart is dragged.
   const translucent=editor||(ground.style.opacity!=='' && +ground.style.opacity<1);
   if(!translucent||!exposed){tag?.remove();tag=null;return}
   const t=scene().terrain,x=t.width/2,y=t.height/2;
   if(!tag){
    tag=document.createElementNS('http://www.w3.org/2000/svg','polygon');
    tag.setAttribute('pointer-events','none');tag.setAttribute('aria-hidden','true');tag.setAttribute('fill',editor?'url(#workingSea)':'#081223');
    viewport.prepend(tag);
   }
   const points=[[-x,-y],[x,-y],[x,y],[-x,y]].map(([a,b])=>{const p=project(a,b,0);return p.x+','+p.y}).join(' ');
   if(tag.getAttribute('points')!==points)tag.setAttribute('points',points);
 }
 function paint(){
   resizeTimer=0;
   if(!exposed||!w||!h||paintedSize===w+':'+h)return;
   const wide=w+64,tall=h+64,d=Math.min(1.5,window.devicePixelRatio||1,Math.sqrt((low?1050000:2600000)/(wide*tall)));
   haze??=nebula();
   draw(canvas,haze,wide,tall,d);paintedSize=w+':'+h;
 }
 function move(){
   if(!exposed||quiet)return;
   const next=fillsView();
   if(next!==covered){
     covered=next;wrap.classList.toggle('occluded',next);
     if(covered)stopGlimmer();else queueGlimmer(true);
   }
   if(covered)return;
   const f=motion.value==='2'?1.18:1;
   const x=Math.round(Math.tanh((view.x+500*view.scale-500)/550)*166*f)*.1;
   const y=Math.round(Math.tanh((view.y+340*view.scale-325)/550)*140*f)*.1;
   if(x===lastX&&y===lastY)return;
   lastX=x;lastY=y;
   canvas.style.transform='translate3d('+x+'px,'+y+'px,0)';
   lights.style.transform='translate3d('+(x*1.73)+'px,'+(y*1.73)+'px,0)';
 }
 let onscreen=true;
 function sync(){
   exposed=sw.checked&&!film?.open&&!body.matches('.gaze-only,.engagement-busy,.engagement-sequence');
   const perf=root.dataset.stationQuality==='low';
   if(low!==perf){low=perf;paintedSize=null}
   quiet=mq.matches||low||!onscreen||document.hidden||
     (editor?!motion.checked:+motion.value===0||+strength.value===0);
   wrap.classList.toggle('quiet',quiet);
   if(wrap.hidden===exposed)wrap.hidden=!exposed;
   if(quiet||!exposed)stopGlimmer();
   if(quiet&&lastX!=null){lastX=lastY=null;canvas.style.transform=lights.style.transform=''}
   if(exposed){paint();move();queueGlimmer(true)}
   shadow();
 }
 const size=new ResizeObserver(([entry])=>{
   const {width,height}=entry.contentRect;w=Math.round(width);h=Math.round(height);
   clearTimeout(resizeTimer);
   if(!paintedSize)paint();else resizeTimer=setTimeout(paint,140);
   move();queueGlimmer(true);
 });
 const camera=new MutationObserver(move);
 camera.observe(viewport,{attributes:true,attributeFilter:['transform']});
 camera.observe(plane,{attributes:true,attributeFilter:['style']});
 const modes=new MutationObserver(sync);
 if(film)modes.observe(film,{attributes:true,attributeFilter:['open']});
 modes.observe(root,{attributes:true,attributeFilter:['data-motion','data-station-quality']});
 modes.observe(body,{attributes:true,attributeFilter:['class']});
 const mask=new MutationObserver(shadow);
 if(editor)mask.observe(document.getElementById('gridLayer'),{childList:true});
 else mask.observe(ground,{attributes:true,attributeFilter:['style']});
 // A retained editor iframe can be hidden without document.hidden changing.
 const visibility=new IntersectionObserver(([entry])=>{
   if(onscreen!==entry.isIntersecting){onscreen=entry.isIntersecting;sync()}
 });
 visibility.observe(wrap.parentElement);
 listen(document,'ama-language',localize);
 listen(window,'storage',e=>{
   if(e.key==='ama.distantStars'||e.key===null){sw.checked=e.newValue!=='off';sync()}
 });
 size.observe(field);
 listen(sw,'change',()=>{
   try{localStorage.setItem('ama.distantStars',sw.checked?'on':'off')}catch{}
   sync();
 });
 listen(motion,'change',sync);if(strength)listen(strength,'input',sync);
 listen(mq,'change',sync);listen(document,'visibilitychange',sync);
 listen(document.getElementById('map'),'chartprojection',shadow);
 sync();
 return ()=>{stopGlimmer();clearTimeout(resizeTimer);visibility.disconnect();size.disconnect();camera.disconnect();modes.disconnect();mask.disconnect();events.abort();choice.remove();wrap.remove();tag?.remove()};
}
