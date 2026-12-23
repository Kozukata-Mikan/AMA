import {phosphor,receiverFont} from './receiver-hud.js';

// Only public labels cross the frame boundary. A save-list entry knows its
// name but not its clock. Wait for the restored scene, never show device time.
export function orbitCaption(scene={}){
 const {day,time}=scene.environment??{};
 return {
  name:typeof scene.name==='string'?scene.name.slice(0,512).replace(/\s+/g,' ').trim():'',
  day:Number.isSafeInteger(day)&&day>0?day:1,
  time:typeof time==='string'&&/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time)?time:''
 };
}

function titleRows(text,maxWidth){
 const ctx=document.createElement('canvas').getContext('2d');
 ctx.font='500 16px '+receiverFont;
 const lines=[''];
 const parts=typeof Intl.Segmenter==='function'
  ? Array.from(new Intl.Segmenter('ja').segment(text),s=>s.segment) : Array.from(text);
 for(const [i,c] of parts.entries()){
  const line=lines.length-1,next=lines[line]+c;
  const tail=line&&i<parts.length-1?'…':'';
  if(ctx.measureText(next+tail).width<=maxWidth)lines[line]=next;
  else if(line){lines[line]=lines[line].trimEnd()+'…';break}
  else lines.push(c.trimStart());
 }
 return lines;
}

// The globe can run off-thread. Rasterize a handful of glyphs once here,
// independent of render tier, worker redraws and the backing canvas size.
export function mountOrbitCaptions(root,initial){
 const clock=root.querySelector('.orb-clock'),title=root.querySelector('.orb-title');
 let model,readableAt=0;
 function paint(){
  const {name,day,time}=model;
  const small=innerWidth<760||innerHeight<450;
  if(time){
   const dayText='DAY '+String(day).padStart(2,'0');
   const date=phosphor(dayText,'#eedaff',0,small?1.55:2,true);
   const hour=phosphor(time,'#fff4ff',0,small?3:4,true);
   clock.setAttribute('aria-label',dayText+' '+time);
   clock.replaceChildren(date.sprite,hour.sprite);
  }
  if(name){
   const scale=small?1:innerWidth<1300?1.38:1.65;
   const rows=titleRows(name,innerWidth*.42/scale-2);
   title.setAttribute('aria-label',name);
   title.replaceChildren(...rows.map(row=>phosphor(row,'#fff4ff',16,scale).sprite));
  }
 }
 function update(caption){
  if(!caption)return;
  const next=orbitCaption({name:caption.name,environment:caption});
  if(model&&next.name===model.name&&next.day===model.day&&next.time===model.time)return;
  // A very large save may supply the first real clock and "ready" in the
  // same frame, long after the minimum orbit. Let it finish tuning in.
  if(!model?.time&&next.time)readableAt=performance.now()+(root.classList.contains('short')?180:850);
  model=next;
  paint();
 }
 update(initial);
 return {update,resize(){if(model)paint()},wait:()=>readableAt-performance.now()};
}
