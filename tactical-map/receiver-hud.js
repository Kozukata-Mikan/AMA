const localized=value=>globalThis.amaTranslate?.(value)??value;
// Draw the receiver on a separate, low-resolution phosphor raster. The scene
// is never read back from the GPU. One sprite per visible, disclosed caption.
import {getTimePeriod,getWeatherInfo,weatherAlong} from './environment-data.js?v=5918';

const ink={ally:'#92ddff',enemy:'#ffad73',neutral:'#ffe680',unknown:'#d2c7e8'};
const font='"MS Gothic","Noto Sans CJK JP","Yu Gothic",monospace';
const bitmap={
 0:[14,17,19,21,25,17,14],1:[4,12,4,4,4,4,14],2:[14,17,1,6,8,16,31],3:[30,1,1,14,1,1,30],
 4:[2,6,10,18,31,2,2],5:[31,16,16,30,1,1,30],6:[6,8,16,30,17,17,14],7:[31,1,2,4,8,8,8],
 8:[14,17,17,14,17,17,14],9:[14,17,17,15,1,2,12],':':[0,4,4,0,4,4,0],
 D:[30,17,17,17,17,17,30],A:[14,17,17,31,17,17,17],Y:[17,17,10,4,4,4,4],
 '<':[2,4,8,16,8,4,2],' ':[0,0,0,0,0,0,0]
};
const canvas=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
function raster(text,size,block){
 const tmp=canvas(1,1),ctx=tmp.getContext('2d',{willReadFrequently:true});
 if(block){
  tmp.width=text.length*6-1;tmp.height=7;ctx.fillStyle='white';
  for(const [i,c] of Array.from(text).entries()){
   (bitmap[c]??bitmap[' ']).forEach((line,y)=>{
     for(let j=0;j<5;j++)if(line&(16>>j))ctx.fillRect(i*6+j,y,1,1);
   });
  }
 }else{
  // Threshold a system glyph at its native 15/16-pixel grid. Arbitrary
  // Japanese, Chinese and Latin names work without shipping a font atlas.
  const face='500 '+size+'px '+font;
  ctx.font=face;tmp.width=Math.ceil(ctx.measureText(text).width)+2;tmp.height=size+5;
  ctx.font=face;ctx.fillStyle='white';ctx.textBaseline='middle';ctx.fillText(text,1,tmp.height/2);
  const pixels=ctx.getImageData(0,0,tmp.width,tmp.height);
  for(let i=3;i<pixels.data.length;i+=4){
   const a=pixels.data[i];
   pixels.data[i]=a<63?0:a<104?147:255;
  }
  ctx.putImageData(pixels,0,0);
 }
 return tmp;
}
export function phosphor(text,color,size,scale,block=false){
 const raw=raster(text,size,block),w=Math.round(raw.width*scale),h=Math.round(raw.height*scale);
 const final=canvas(w+20,h+20),ctx=final.getContext('2d');
 const brush=raw.getContext('2d');
 brush.globalCompositeOperation='source-in';ctx.imageSmoothingEnabled=false;
 function stamp(tint,x,y,opacity,light,blur){
  brush.fillStyle=tint;brush.fillRect(0,0,raw.width,raw.height);
  ctx.globalAlpha=opacity;ctx.shadowColor=light;ctx.shadowBlur=blur;
  ctx.drawImage(raw,10+x,10+y,w,h);
 }
 stamp('#0c0619',0,1,1,'#090417',5);
 stamp('#140822',0,1,.9,'#100916',3);
 stamp('#d560bc',-1,0,.46,'#be86f0',9);
 stamp('#65a3db',1,0,.44,'#6daedc',4);
 stamp(color,0,0,1,color==='#fff4ff'?'#d5a4ff':color,3);
 return {sprite:final,w,h};
}
const pad=n=>String(n).padStart(2,'0');
const clamp=(v,min,max)=>Math.max(min,Math.min(v,max));
export function receiverHud(view,replay=false){
 const layer=canvas(1,1),ctx=layer.getContext('2d'),cache=new Map();
 layer.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;image-rendering:pixelated';
 layer.className='receiver-captions';
 if(!replay){
  layer.id='gazeHud';
  const exit=document.getElementById('gazeExit');
  if(exit){
   const t=phosphor(localized('集中に戻る'),'#fff4ff',15,1.13),a=phosphor('<','#f3daff',0,2,true);
   const out=canvas(t.w+38,Math.max(26,t.h+18)),c=out.getContext('2d');
   c.drawImage(a.sprite,0,Math.round((out.height-14)/2)-10);c.drawImage(t.sprite,19,-1);
   exit.replaceChildren(out);
  }
 }
 view.append(layer);
 const occupied=[];
 // During playback a stationary camera often produces the same captions
 // for many frames. Compare the ordered, pixel-snapped sprites themselves,
 // so reverse seeks, changed priorities and new glyphs invalidate exactly.
 // A live chart draws its leaders immediately and keeps its original path.
 const stamps=[];
 let cursor=0,changed=false;
 let w,h,total,limit,attempts,mobile;
 function glyph(text,tint,size=15,scale=1,block=false){
  const key=[text,tint,size,scale,block].join('|');
  let g=cache.get(key);
  if(!g){
   g=phosphor(text,tint,size,scale,block);
   if(cache.size>=280)cache.delete(cache.keys().next().value);
   cache.set(key,g);
  }
  return g;
 }
 function put(g,x,y){
  x=Math.round(x)-10;y=Math.round(y)-10;
  if(!replay){ctx.drawImage(g.sprite,x,y);return}
  const last=stamps[cursor++]??={};
  if(last.sprite===g.sprite&&last.x===x&&last.y===y)return;
  changed=true;last.sprite=g.sprite;last.x=x;last.y=y;
 }
 function start(width,height,weather,center,budget){
  w=width;h=height;limit=budget;attempts=budget*2;total=0;mobile=w<670||h<410;
  cursor=0;
  changed=layer.width!==w||layer.height!==h;
  if(changed){layer.width=w;layer.height=h}
  else if(!replay)ctx.clearRect(0,0,w,h);
  occupied.length=0;
  if(!replay)occupied.push([w-181,0,w,Math.max(70,h*.05+48)]);
  if(!weather?.time||w<235||h<135)return;
  const x=Math.round(clamp(w*.04,16,70)),y=Math.round(clamp(h*.06,15,68));
  const id=weatherAlong({weather:weather.base},center,center,weather.fronts??[]);
  const period=getTimePeriod(weather.time).label,sky=getWeatherInfo(id).label;
  const day='DAY '+pad(weather.day??1);
  const small=replay||mobile;
  const clock=glyph(weather.time,'#fff4ff',0,small?3:4,true);
  const date=glyph(day,'#eedaff',0,small?1.55:2,true);
  const forecast=glyph(localized(sky)+'  /  '+localized(period),'#f6e8ff',15,small?1:1.2);
  const top=y+date.h+(small?7:11);
  put(date,x,y);put(clock,x,top);put(forecast,x-1,top+clock.h+(small?4:10));
  const text=day+' '+weather.time+' '+sky+' '+period;
  if(layer.dataset.weather!==text)layer.dataset.weather=text;
  occupied.push([0,0,x+Math.max(clock.w,forecast.w)+20,top+clock.h+forecast.h+17]);
 }
 function caption(x,y,name,side,offset=20,fixed=false){
  if(!name||total>=limit||x<0||y<0||x>w||y>h||attempts--<=0)return;
  const tint=ink[side]??ink.unknown;
  const max=Math.max(5,Math.min(32,Math.floor((w-28)/18)));
  name=localized(name);
  const value=name.length>max?Array.from(name).slice(0,max-1).join('')+'…':name;
  const g=glyph(value,tint,16,replay||mobile?1:1.17);
  const gap=replay?12:16;
  const candidates=fixed?[[x-g.w/2,h-49]]:[
   [x+gap,y-offset-g.h],[x-gap-g.w,y-offset-g.h],[x+gap,y+offset],[x-gap-g.w,y+offset],
   [x-g.w/2,y-offset-g.h-20],[x-g.w/2,y+offset+20]
  ];
  for(const [a,b] of candidates){
   const u=Math.round(a),v=Math.round(b);
   if(u<8||v<9||u+g.w>w-7||v+g.h>h-8)continue;
   if(occupied.some(r=>u<r[2]+6&&u+g.w>r[0]-6&&v<r[3]+2&&v+g.h>r[1]-2))continue;
   occupied.push([u,v,u+g.w,v+g.h]);
   if(!replay&&!fixed){
    const below=v>y,dy=below?1:-1;
    const end=clamp(x,u+2,u+g.w-2),tip=below?v-2:v+g.h+1;
    ctx.fillStyle=tint;ctx.globalAlpha=.6;
    const len=Math.max(1,Math.abs(tip-y));
    for(let j=5;j<len;j++)ctx.fillRect(Math.round(x+(end-x)*j/len),Math.round(y+dy*j),1,1);
    ctx.globalAlpha=1;
   }
   put(g,u,v);total++;break;
  }
 }
 function finish(){
  if(replay&&(changed||cursor!==stamps.length)){
   stamps.length=cursor;
   ctx.clearRect(0,0,w,h);
   for(const s of stamps)ctx.drawImage(s.sprite,s.x,s.y);
  }
  const count=String(total);
  if(layer.dataset.labels!==count)layer.dataset.labels=count;
 }
 return {start,caption,finish,dispose(){cache.clear();layer.remove()}};
}

export {font as receiverFont};
