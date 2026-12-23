let receiverId=0;
import * as T from 'three';
import {windLattice} from './sea-light.js';

// Zenith, horizon, reflection, sea, land key intensity and solar elevation.
const palettes={
 dawn:[0x324867,0xe9b5a7,0xffd4aa,0x244559,1.03,.1],
 day:[0x284d72,0xb7d1d2,0xffedd0,0x165166,1.7,.39],
 dusk:[0x373045,0xc98870,0xffb576,0x211e33,1.88,.115],
 night:[0x05091c,0x39486a,0xc4dfff,0x09162c,.29,.19]
};
export function lighting(data,center){
 const period=data?.period??'day';
 let weather=data?.base??'clear';
 for(const f of data?.fronts??[])if(Math.hypot(center.x-f.x,center.y-f.y)<=f.radius)weather=f.weather;
 const fog=/fog|blizzard/.test(weather),storm=/typhoon|thunder|heavy/.test(weather);
 const cover=weather==='clear'?0:fog?.95:storm?.84:.5;
 return {palette:palettes[period]??palettes.day,cover,fog,storm,snow:/snow|blizzard/.test(weather),weather};
}
export function horizon(scene,water,sun,ambient,view){
 const u=water.uniforms;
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
  uniform float clock,cover,glare;
  uniform sampler2D windField;
  float cloudAt(vec2 p){return texture2D(windField,p/128.).r;}
  void main(){
   vec3 r=normalize(ray);
   float h=max(0.,r.y),d=length(r-solar);
   if(glare<.5 || r.y<-.04){
    // No textured cloud pass for the performance preset or below the skyline.
    vec3 low=mix(haze,high,1.-exp(-h*6.4));
    low+=lightTint*(1.-cover)*(.49*exp(-3.85*d)+1.9*(1.-smoothstep(.023,.026,d)));
    gl_FragColor=vec4(low,1.);
    #include <colorspace_fragment>
    return;
   }
   vec2 q=r.xz/(h+.115)*1.47+vec2(clock*.012,0.);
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
   c+=lightTint*(1.-cover)*(
     (.49+rim-cloud*.36)*exp(-3.85*d)+.13*sunBand+
     (1.-cloud)*(.56*skyline*exp(-21.*d)+1.9*(1.-smoothstep(.023,.026,d))));
   gl_FragColor=vec4(c,1.);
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
   mode=quality;power=Math.min(1,Math.max(0,Number(crt)||0));
   glass.hidden=!power;glass.style.opacity=String(power);
   const active=!!(power&&motion&&!document.hidden);
   if(running!==active){
     running=active;
     for(const a of [grainAnim,flutter,roll]){if(active)a.play();else {a.pause();a.currentTime=0}}
   }
   grainAnim.playbackRate=mode==='low'?.35:mode==='high'?1.2:.85;
   if(active&&mode!=='low'){if(!timer)timer=setTimeout(interrupt,2600)}
   else if(timer){clearTimeout(timer);timer=0;if(surface)surface.style.filter=''}
 }
 function set(data,center,span,crt=true,motion=true,quality='standard'){
  adjust(crt,motion,quality);
  const {palette,cover,fog,storm,snow}=lighting(data,center);
  ['high','haze','lightTint','sea'].forEach((name,i)=>u[name].value.set(palette[i]));
  u.haze.value.lerp(grey,cover*.78);u.high.value.lerp(grey,cover*.34);
  u.solar.value.set(-.085,palette[5],-1).normalize();u.cover.value=cover;
  u.focus.value.set(center.x,0,center.y);u.range.value=Math.max(span,1);
  scene.fog.color.copy(u.haze.value);scene.fog.density=(fog?1.32:.25+cover*.45)/u.range.value;
  sun.color.copy(u.lightTint.value);sun.position.copy(u.solar.value);sun.position.y+=.27;
  sun.intensity=palette[4]*(1-cover*.69);
  ambient.intensity=palette[4]*(snow?1.56:storm?.65:1.01);
  const dusk=data?.period==='dusk';
  ambient.color.set(dusk?0xb9b5de:0xd6edff);
  ambient.groundColor.set(dusk?0x635674:0x627583);
  return cover;
 }
 return {set,dispose(){clearTimeout(timer);defs.remove();if(surface)surface.style.filter='';grainAnim.cancel();flutter.cancel();roll.cancel();glass.remove();wind.dispose();sky.geometry.dispose();sky.material.dispose();scene.remove(sky)}};
}
