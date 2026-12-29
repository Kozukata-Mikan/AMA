let receiverId=0;
import * as T from 'three';
import {windLattice} from './sea-light.js';

import {lighting,lightning} from './climate.js';
import {surfaceWeather} from './sea-weather.js';
export {lighting};

export function horizon(scene,water,sun,ambient,view){
 const u=water.uniforms,configureSurface=surfaceWeather(u);
 u.flash={value:0};u.stormLight={value:0};u.skyFlow={value:new T.Vector2()};u.night={value:0};
 const wind=new T.DataTexture(windLattice(),128,128,T.RedFormat);
 wind.wrapS=wind.wrapT=T.RepeatWrapping;
 wind.minFilter=T.LinearMipmapLinearFilter;wind.magFilter=T.LinearFilter;
 wind.generateMipmaps=true;wind.needsUpdate=true;
 u.windField={value:wind};
 for(const key of ['high','haze','lightTint','sea'])u[key]={value:new T.Color()};
 u.solar={value:new T.Vector3()};u.cover={value:0};u.range={value:1};u.focus={value:new T.Vector3()};
 const sky=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
  depthTest:false,depthWrite:false,uniforms:u,
  vertexShader:`varying vec3 ray;
  void main(){
   vec3 d=vec3(position.x/projectionMatrix[0][0],position.y/projectionMatrix[1][1],-1.);
   if(isOrthographic){
    // The chart has parallel world rays. Use the horizontal camera axes
    // to turn the sky with it. The simulated skyline stays above the chart.
    vec2 right=vec2(viewMatrix[0][0],viewMatrix[2][0]);
    vec2 forward=vec2(right.y,-right.x);
    vec2 horizontal=forward+right*position.x*1.85;
    ray=vec3(horizontal.x,(position.y-.5)*.64,horizontal.y);
   }else ray=(vec4(d,0.)*viewMatrix).xyz;
   gl_Position=vec4(position.xy,1.,1.);
  }`,
  fragmentShader:`varying vec3 ray;
  uniform vec3 high,haze,lightTint,solar;
  uniform float clock,cover,glare,flash,night,stormLight;uniform vec2 skyFlow;
  uniform sampler2D windField;
  float cloudAt(vec2 p){return texture2D(windField,p/128.).r;}
  void main(){
   vec3 r=normalize(ray);
   vec3 key=lightTint*(1.-.85*night);
   float h=max(0.,r.y),d=length(r-solar);
   if(glare<.5 || r.y<-.04){
    // No textured cloud pass for the performance preset or below the skyline.
    vec3 low=mix(haze,high,1.-exp(-h*6.4));
    low+=key*(1.-cover)*(.49*exp(-3.85*d)+1.9*(1.-smoothstep(.023,.026,d)));
    gl_FragColor=vec4(low+vec3(.21,.29,.43)*stormLight,1.);
    #include <colorspace_fragment>
    return;
   }
   vec2 q=r.xz/(h+.115)*1.47-skyFlow*clock;
   float bank=cloudAt(q);
   float grain=cloudAt(q*2.69+bank);
   float density=.62*bank+.38*grain;
   float gauze=cloudAt(q*6.13+grain*.7);
   float wisps=cloudAt(q*15.+gauze*1.28);
   density=.68*density+.21*gauze+.11*wisps;
   float cloud=smoothstep(.34-cover*.34,.71-cover*.21,density)*smoothstep(.0,.135,h);
   vec3 c=mix(haze,high,1.-exp(-h*6.4));
   vec3 veil=high*.68+haze*(.12+.19*grain);
   c=mix(c,veil,cloud*.93);
   // Blue-grey shore haze, underlit clouds and a soft-edged solar disc.
   float skyline=smoothstep(-.04,.0,r.y);
   float sunBand=skyline*exp(-abs(r.y-solar.y)*33.-d*3.);
   float rim=cloud*(1.-cloud)*2.;
   c+=key*(1.-cover)*(
     (.49+rim-cloud*.36)*exp(-3.85*d)+.13*sunBand+
     (1.-cloud)*(.56*skyline*exp(-21.*d)+1.9*(1.-smoothstep(.023,.026,d))));
   gl_FragColor=vec4(c+vec3(.28,.37,.56)*stormLight*(.43+cloud),1.);
   #include <colorspace_fragment>
  }`
 }));
 sky.frustumCulled=false;sky.renderOrder=-100;scene.add(sky);
 scene.fog=new T.FogExp2();
 const glass=document.createElement('div');
 glass.className='receiver-glass';
 glass.style.cssText=`position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:1;
 background:repeating-linear-gradient(0deg,#0b061534 0 1px,#efddff08 1px 2px,transparent 2px 4px),
 radial-gradient(ellipse at center,transparent 43%,#34155744 76%,#10071eec 107%),
 linear-gradient(90deg,#45167992,transparent 13% 87%,#54167886),
 linear-gradient(0deg,#3d116e9c,transparent 15% 85%,#53197473);
 box-shadow:inset 0 0 5vmin #13072199,inset 0 0 1.3vmin #07040de0`;
 const tracking=document.createElement('div');
 tracking.style.cssText='position:absolute;inset:-22% 0 100% 0;background:linear-gradient(0deg,transparent,#ccbbff06 60%,#e9bbff15 83%,transparent 84%,#dac6ff07 90%,transparent)';
 glass.append(tracking);
 const roll=tracking.animate([{transform:'translateY(0)'},{transform:'translateY(650%)'}],{duration:11400,iterations:Infinity});
 const grain=document.createElement('canvas');grain.width=grain.height=96;
 const ctx=grain.getContext('2d'),img=ctx.createImageData(96,96);
 for(let i=0;i<img.data.length;i+=4){
  const g=(Math.sin(i*91.13)*43133.46%1+1)*127;
  img.data.set([g,g,g,255],i);
 }
 ctx.putImageData(img,0,0);
 const specks=document.createElement('div');
 specks.style.cssText='position:absolute;inset:-22px;opacity:.113;background-image:url('+grain.toDataURL()+')';
 glass.append(specks);view.append(glass);
 const grainAnim=specks.animate([{transform:'translate(-20px,-18px)'},{transform:'translate(22px,21px)'}],{duration:426,easing:'steps(6)',iterations:Infinity});
 const flutter=glass.animate([{offset:0,backgroundColor:'transparent'},{offset:.342,backgroundColor:'transparent'},{offset:.352,backgroundColor:'#9c74d916'},{offset:.357,backgroundColor:'transparent'},{offset:.91,backgroundColor:'transparent'},{offset:.919,backgroundColor:'#b299ec14'},{offset:.933,backgroundColor:'transparent'},{offset:1,backgroundColor:'transparent'}],{duration:13600,iterations:Infinity});
 let running=true;
 const grey=new T.Color(0x657486);
 // Small displaced scan band. Apply only to this WebGL canvas, never HUD text.
 const surface=view.querySelector('canvas');
 const uid='ama-rx-'+(++receiverId);
 const NS='http://www.w3.org/2000/svg';
 const defs=document.createElementNS(NS,'svg');
 defs.setAttribute('width','0');defs.setAttribute('height','0');
 defs.style.cssText='position:absolute;pointer-events:none';
 defs.setAttribute('aria-hidden','true');
 view.append(defs);
 function part(parent,tag,attrs){
   const node=document.createElementNS(NS,tag);
   for(const [k,v] of Object.entries(attrs))node.setAttribute(k,v);
   parent.append(node);return node;
 }
 const filter=part(defs,'filter',{id:uid,x:0,y:0,width:1,height:1});
 const displacement=part(filter,'feOffset',{in:'SourceGraphic',result:'shifted'});
 const band=part(filter,'feFlood',{'flood-color':'white',y:'35%',height:'2.2%',result:'mask'});
 part(filter,'feComposite',{in:'shifted',in2:'mask',operator:'in',result:'line'});
 part(filter,'feComposite',{in:'line',in2:'SourceGraphic',operator:'over',result:'signal'});
 const split=part(filter,'feOffset',{in:'signal',result:'lag'});
 part(filter,'feColorMatrix',{in:'lag',values:'1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0',result:'red'});
 part(filter,'feColorMatrix',{in:'signal',values:'0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0',result:'gb'});
 part(filter,'feBlend',{in:'red',in2:'gb',mode:'screen'});
 let timer=0,pulse=0,power=0,mode='';
 function interrupt(){
   if(!surface||!running||!power||mode==='low'||document.hidden){timer=0;return}
   const n=++pulse;
   band.setAttribute('y',(18+(n*31)%62)+'%');
   displacement.setAttribute('dx',power*(mode==='high'?7:4)*(n%2?1:-1));
   split.setAttribute('dx',power*(mode==='high'?1.8:1));
   surface.style.filter='url(#'+uid+')';
   timer=setTimeout(()=>{
    surface.style.filter='';
    timer=setTimeout(interrupt,3800+(n*1571)%4200);
   },mode==='high'?112:78);
 }
 function adjust(crt,motion,quality){
   const strength=Math.min(1,Math.max(0,Number(crt)||0));
   const active=!!(strength&&motion&&!document.hidden);
   // Panning should not restart the grain animation or invalidate CSS.
   if(mode===quality&&power===strength&&running===active&&(!active||mode==='low'||timer))return;
   mode=quality;power=strength;
   glass.hidden=!power;glass.style.opacity=String(power);
   if(running!==active){
     running=active;
     for(const a of [grainAnim,flutter,roll]){if(active)a.play();else {a.pause();a.currentTime=0}}
   }
   grainAnim.playbackRate=mode==='low'?.35:mode==='high'?1.2:.85;
   if(active&&mode!=='low'){if(!timer)timer=setTimeout(interrupt,2600)}
   else if(timer){clearTimeout(timer);timer=0;if(surface)surface.style.filter=''}
 }
 const warm=new T.Color(0xb9add7),soil=new T.Color(0x68546b);
 function move(center,span,light,crt,motion,quality){
  adjust(crt,motion,quality);
  u.focus.value.set(center.x,0,center.y);u.range.value=Math.max(span,1);
  scene.fog.density=(light.fog?1.32:.25+light.cover*.45)/u.range.value;
 }
 function set(data,center,span,crt=true,motion=true,quality='standard'){
  configureSurface(data);
  const light=lighting(data,center);
  const {palette,cover,storm,snow,night,dusk,wind,bearing}=light;
  const angle=bearing*Math.PI/180;
  ['high','haze','lightTint','sea'].forEach((name,i)=>u[name].value.set(palette[i]));
  grey.set(0x82909d).multiplyScalar(1-.89*night-.26*dusk);
  u.haze.value.lerp(grey,cover*.86);u.high.value.lerp(grey,cover*.55);
  u.solar.value.fromArray(light.solar);u.cover.value=cover;u.night.value=night;
  u.skyFlow.value.set(Math.sin(angle),-Math.cos(angle)).multiplyScalar(.008+wind*.087);
  move(center,span,light,crt,motion,quality);
  scene.fog.color.copy(u.haze.value);
  sun.color.copy(u.lightTint.value);sun.position.copy(u.solar.value);
  sun.position.y=Math.max(.12,sun.position.y);
  ambient.color.set(0xd6edff).lerp(warm,dusk);
  ambient.groundColor.set(0x627583).lerp(soil,dusk);
  light.key=sun.intensity=palette[4]*(1-cover*.78);
  light.fill=ambient.intensity=palette[4]*(snow?1.29:storm?.67:1.01);
  light.motion=motion;
  return light;
 }
 function tick(light,time){
  // The global light rig follows the observer. Reflections and individual
  // weather banks sample the same discharge only inside a thunderstorm.
  u.flash.value=light.motion?lightning(time):0;
  u.stormLight.value=light.flash=light.weather==='thunderstorm'?u.flash.value:0;
  sun.intensity=light.key+.81*light.flash;
  ambient.intensity=light.fill+1.02*light.flash;
  u.clock.value=time*.8;
 }
 return {set,tick,move,dispose(){clearTimeout(timer);defs.remove();if(surface)surface.style.filter='';grainAnim.cancel();flutter.cancel();roll.cancel();glass.remove();wind.dispose();sky.geometry.dispose();sky.material.dispose();scene.remove(sky)}};
}
