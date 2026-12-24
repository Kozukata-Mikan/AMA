// Optional standalone viewer for a shareable saved exercise. Neither the
// in-game menu nor the finished save receives any of these controls.
import {resultHorizon,projectHorizon} from '../../tactical-map/result-horizon.js?v=5926c';
import {signalStrength} from '../../js/menu-signal.js?v=5925';

const scenes={
 dawn:['黎明','04:45',['awakening','覚醒']],
 day:['白昼','12:15',['day','氷海'],['convoy','海峡']],
 dusk:['夕焼','19:45',['silence','途絶'],['afterglow','残照']],
 night:['黒夜','21:45',['title','再受信'],['relay','旧景']]
};
const css=`
.hs-preview{--serif:"Yu Mincho","Hiragino Mincho ProN","Noto Serif CJK JP",serif;--mono:Consolas,"Liberation Mono",monospace;--gold:#fddaa1;position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;border:none;margin:0;padding:0;border-radius:0;background:#060d16;color:#f1f5fd;overflow:hidden}
.hs-preview[open]{display:grid;place-items:center}
.hs-preview::backdrop{background:#060d16}
.hs-scene{position:relative;isolation:isolate;width:min(100vw,177.7778dvh);aspect-ratio:16/9;container-type:inline-size;outline:none}
.hs-screen,.hs-screen canvas{position:absolute;width:100%;height:100%;inset:0;display:block}
.hs-screen{z-index:-1}
.hs-scene .cr-brand{position:absolute;left:8.6%;top:16%;height:auto;width:24%;color:#f6f6fa;overflow:visible}
.hs-clock{position:absolute;right:5.2%;top:6%;font:1.08cqw/1.4 var(--mono);color:#e8f1f9;text-shadow:0 1px 4px #051329;padding:.7em 1em;border-right:1px solid #cee3f199}
.hs-clock::before,.hs-clock::after{content:"";position:absolute;right:-1px;width:.46em;height:1px;background:#cee3f199}
.hs-clock::before{top:0}.hs-clock::after{bottom:0}
.hs-scene button,#campaignResult .hs-bar button{display:inline-flex;align-items:center;justify-content:center;min-height:0;min-width:0;width:auto;height:auto;border:0;border-radius:0;letter-spacing:normal;background:none;box-shadow:none;color:inherit;padding:0;cursor:pointer;touch-action:manipulation}
.hs-scene button:hover,#campaignResult .hs-bar button:hover{color:white;text-shadow:0 0 9px #c2e3ff99}
.hs-scene button:focus-visible{outline:1px solid #eed39c;outline-offset:4px}
.hs-list{position:absolute;left:9.7%;top:40%;display:flex;flex-direction:column;align-items:start}
.hs-list button{font:500 1.62cqw/1.45 var(--serif);color:#c1d0df;gap:1.8em;position:relative;height:3.85cqw;justify-content:flex-start;min-width:16cqw;text-shadow:0 1px 4px #031223}
.hs-list small{font:1.1cqw var(--mono);color:#9faec2}
.hs-list [aria-pressed=true]{color:#fff}
.hs-list [aria-pressed=true] small{color:var(--gold)}
.hs-list [aria-pressed=true]::before{content:"";position:absolute;right:calc(100% + 2.7cqw);width:.55cqw;height:.55cqw;transform:rotate(45deg);border:1px solid var(--gold);background:radial-gradient(#fff5da 26%,transparent 31%);box-shadow:0 0 12px #ffb85396}
.hs-list [aria-pressed=true]::after{content:"";position:absolute;right:calc(100% + 3.8cqw);height:1px;width:4.7cqw;background:linear-gradient(90deg,#e8dcb31a,var(--gold))}
.hs-scene .hs-back{position:absolute;bottom:8%;left:9.7%;font:600 1.48cqw/1.5 var(--serif);color:#f4deb7;padding:.3em 0}
.hs-alt{position:absolute;bottom:8%;right:5.3%;display:flex;align-items:center;gap:2.3cqw;color:#bccbdb;font:1.18cqw/1.6 var(--serif)}
.hs-alt button{font:inherit;padding:.4em .15em;border-bottom:1px solid transparent}
.hs-alt button[aria-pressed=true]{border-color:var(--gold);color:#fff}
.hs-alt button[aria-pressed=true] b{color:var(--gold)}
.hs-alt b{font:1cqw var(--mono);margin-right:.7em}
.hs-alt button:last-child{margin-left:1em;font:1.06cqw "Yu Gothic UI",sans-serif}
.hs-scene[data-clean]>*:not(.hs-screen){visibility:hidden}
.hs-scene[data-clean]{cursor:zoom-out}
.hs-scene[aria-busy=true]::after{content:"";position:absolute;inset:99.8% 0 0;pointer-events:none;background:linear-gradient(90deg,transparent,#f3dfb9,transparent);animation:hs-loading 1s infinite linear}
@keyframes hs-loading{from{transform:translateX(-100%)}to{transform:translateX(100%)}}
#campaignResult.hs-active .cr-plate{bottom:50px}
#campaignResult.cr-leaving .hs-bar{display:none}
.hs-bar{position:absolute;bottom:0;left:0;right:0;height:50px;border-top:1px solid var(--rule);display:flex;align-items:center;justify-content:center;gap:1.5vw;background:var(--deep);font:15px/1.25 "Yu Gothic UI",sans-serif}
#campaignResult .hs-bar button{padding:8px .72em;color:var(--secondary);white-space:nowrap}
#campaignResult .hs-bar button[aria-pressed=true]{color:var(--gold);box-shadow:inset 0 -1px var(--gold)}
#campaignResult .hs-bar button:first-child{color:var(--button)}
.hs-bar span{min-width:5em;text-align:center;color:#f1f4ff;font:1em var(--station-title,"Yu Mincho",serif)}
@media(max-width:720px) and (orientation:portrait){
 #campaignResult.hs-active .cr-plate{grid-template-rows:minmax(0,32%) minmax(0,68%)}
 .hs-preview[open]{align-items:start;overflow-y:auto}
 .hs-scene{margin-top:6dvh}
 .hs-scene .cr-brand{width:29%}
 .hs-clock{font-size:2.7cqw}
 .hs-list{top:107%;left:6%;width:88%;display:grid;grid-template-columns:1fr 1fr;gap:2cqw}
 .hs-list button{font-size:4.6cqw;height:12cqw;gap:4cqw;border-bottom:1px solid #abb2cb36}
 .hs-list small{font-size:3.6cqw}
 .hs-list [aria-pressed=true]{color:var(--gold);border-color:var(--gold)}
 .hs-list [aria-pressed=true]::before,.hs-list [aria-pressed=true]::after{display:none}
 .hs-alt{top:165%;bottom:auto;left:6%;right:6%;font-size:4cqw;gap:4cqw}
 .hs-alt b,.hs-alt button:last-child{font-size:3.35cqw}
 .hs-alt button:last-child{margin-left:auto}
 .hs-scene .hs-back{top:200%;bottom:auto;left:6%;font-size:5cqw}
 #campaignResult .hs-bar button{font-size:13px;padding:9px .6em}
 .hs-bar span{display:none}
}
@media(prefers-reduced-motion:reduce){.hs-scene[aria-busy=true]::after{animation:none}}
`;

export function compareHorizon(d,art,initial,day,signal){
 function make(tag,cls='',text=''){
  const el=document.createElement(tag);el.className=cls;el.textContent=text;return el;
 }
 function button(parent,text,fn){
  const b=make('button','',text);b.type='button';b.onclick=fn;parent.append(b);return b;
 }
 const style=make('style','',css),preview=make('dialog','hs-preview');
 preview.setAttribute('aria-label','風景の比較');
 const scene=make('div','hs-scene'),screen=make('div','hs-screen'),clock=make('div','hs-clock');
 scene.tabIndex=-1;scene.autofocus=true;
 const bar=make('div','hs-bar'),list=make('div','hs-list'),options=make('div','hs-alt'),caption=make('span');
 const mapClock=d.querySelector('.cr-time');
 const variants=new Map(),frames=new Map([[initial.dataset.view,initial]]);
 let active=initial.dataset.period,selected=initial,stop,serial=0;
 const keys=Object.keys(scenes);
 button(bar,'全景',()=>{preview.showModal();present()});
 for(const key of keys){
  const [name,t]=scenes[key];
  const b=button(list,name,()=>choose(key));
  b.append(make('small','',t));b.dataset.period=key;
  button(bar,name,()=>choose(key)).dataset.period=key;
 }
 bar.append(caption);d.append(bar);d.classList.add('hs-active');
 const back=button(scene,'終局図で見る　→',()=>preview.close());back.className='hs-back';
 scene.append(screen,d.querySelector('.cr-brand').cloneNode(true),clock,list,options);
 preview.append(scene);document.body.append(style,preview);
 function present(){
  stop?.();
  stop=projectHorizon(preview.open?screen:art,selected,signalStrength()>0);
 }
 function show(){
  const [name,time,...views]=scenes[active];
  const index=variants.get(active)??0;
  for(const b of [...list.children,...bar.querySelectorAll('[data-period]')]){
   b.setAttribute('aria-pressed',b.dataset.period===active);
  }
  d.dataset.period=active;
  mapClock.textContent='DAY '+String(day||1).padStart(2,'0')+'　'+time;
  clock.textContent=mapClock.textContent;
  caption.textContent=views[index][1];
  if(options.contains(document.activeElement))scene.focus();
  options.replaceChildren();
  for(const [i,[,title]] of views.entries()){
   const btn=button(options,title,()=>choose(active,i));
   btn.prepend(make('b','','0'+(i+1)));btn.setAttribute('aria-pressed',index===i);
  }
  button(options,'風景のみ',()=>{scene.focus();scene.setAttribute('data-clean','')});
  present();
 }
 async function choose(period,index=variants.get(period)??0){
  const current=++serial,[,time,...views]=scenes[period],view=views[index][0];
  scene.setAttribute('aria-busy','true');
  try{
   if(!frames.has(view))frames.set(view,resultHorizon(time,{view,signal}));
   const plate=await frames.get(view);
   if(current!==serial||signal.aborted)return;
   active=period;selected=plate;variants.set(period,index);show();
  }catch(error){
   frames.delete(view);
   if(!signal.aborted)throw error;
  }finally{if(current===serial)scene.removeAttribute('aria-busy')}
 }
 preview.addEventListener('close',()=>{if(d.open)present()});
 preview.addEventListener('cancel',e=>{
  if(scene.hasAttribute('data-clean')){e.preventDefault();scene.removeAttribute('data-clean')}
 });
 scene.addEventListener('click',e=>{if(!e.target.closest('button')){scene.focus();scene.toggleAttribute('data-clean')}});
 preview.addEventListener('keydown',e=>{
  if(['ArrowLeft','ArrowRight'].includes(e.key)){
   e.preventDefault();choose(keys[(keys.indexOf(active)+(e.key==='ArrowRight'?1:3))%4]);
  }
 });
 show();
 return ()=>{serial++;stop?.();style.remove();preview.remove();bar.remove();frames.clear()};
}
