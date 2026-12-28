import {word} from './focus-words.js';
import {printSpec,drawPrint} from './model-print.js';

const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||document.getElementById('effectStrength')?.value==='0';
const moving=new WeakMap();
function play(node,frames,duration,easing='cubic-bezier(.18,.72,.22,1)',then){
 const prev=moving.get(node);
 if(prev){prev.onfinish=null;prev.cancel();moving.delete(node)}
 if(!node?.isConnected||reduced()||!node.animate){then?.();return;}
 const a=node.animate(frames,{duration,easing,id:'ama-station'});
 moving.set(node,a);
 a.onfinish=()=>{moving.delete(node);then?.()};
}
export function railChange(aside,closed){
 const body=document.body;
 if(body.classList.contains('cd-fold')===closed)return false;
 const rail=body.querySelector('.cd-rail');
 const read=()=>Array.from(rail.children,b=>b.getBoundingClientRect());
 const before=read();
 if(!closed){
  aside.classList.remove('uc-depart');
  if(moving.has(aside)){moving.get(aside).onfinish=null;moving.get(aside).cancel();moving.delete(aside)}
 }
 body.classList.toggle('cd-fold',closed);
 const after=read();
 for(let i=0;i<after.length;i++){
  const a=before[i],b=after[i],x=a.x-b.x+(a.width-b.width)*.35,y=a.y-b.y+(a.height-b.height)*.5;
  play(rail.children[i],[{translate:x+'px '+y+'px'},{translate:'0px 0px'}],230);
 }
 if(closed){
  aside.classList.add('uc-depart');
  play(aside,[{opacity:1,translate:'0 0',scale:'1 1'},{opacity:0,translate:'-32px 0',scale:'.912 .986'}],146,'cubic-bezier(.43,.05,.67,.42)',()=>aside.classList.remove('uc-depart'));
 }else{
  // A rapid reversal never produces a display:none frame.
  if(visible.has(aside))openMotion(aside);
 }
 return true;
}
export function changePage(node){
 if(node)play(node,[{opacity:.4,translate:'0 10px'},{opacity:1,translate:'0 0'}],225);
}
const visible=new WeakSet();
function openMotion(n,project){
 const side=n.dataset.lensPanel,drawer=n.matches('.tool-sidebar'),card=n.matches('.uc-card,.ml-card');
 const dx=drawer?-56:card?side==='left'?-30:30:0;
 const dy=drawer?0:card?6:16;
 const duration=drawer?316:card?278:238;
 const scale=drawer?'.847 .974':card?'.917 .958':'.979 .968';
 play(n,[{opacity:.04,translate:dx+'px '+dy+'px',scale},{opacity:.97,offset:.69},{opacity:1,translate:'0 0',scale:'1 1'}],duration,'cubic-bezier(.19,.72,.19,1)',project);
}
export function firstPaint(n,shown,project){
 if(!shown){
  visible.delete(n);
  moving.get(n)?.cancel();moving.delete(n);return;
 }
 if(visible.has(n))return;
 visible.add(n);
 if(!n.matches('.uc-depart'))openMotion(n,project);
}
export function animating(n){return moving.get(n)?.playState==='running'}
export function closeCard(c,remove){
 if(reduced())return remove(c);
 const n=c.root;c.closing=true;n.style.pointerEvents='none';
 // An editor card measures its live bounds for drag and resize. Fade it
 // in place so a transform cannot feed a different box back to the editor.
 if(!c.optics)return play(n,[{opacity:1},{opacity:0}],138,'ease-in',()=>remove(c));
 play(n,[{opacity:1,translate:'0 0'},{opacity:0,translate:(n.dataset.lensPanel==='left'?'-':'')+'22px 0',scale:'.95 .98'}],138,'ease-in',()=>remove(c));
}
export function decorateBoard(title,u,scene){
 const spec=printSpec(u,scene);
 if(!spec)return;
 const band=document.createElement('span');
 band.className='chart-strip';
 drawPrint(band,spec);
 band.setAttribute('aria-hidden','true');
 title.append(band);
 const cap=document.createElement('span');cap.className='chart-code';cap.textContent=u.snapshot.naval?.type??({air:word('航空机'),army:word('陆军')})[u.branch]??'';
 title.append(cap);
}
