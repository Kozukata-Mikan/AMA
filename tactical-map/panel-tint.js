// The station surface is a three-stop, translucent ramp. Cache only the
// colours, never pixels from the map. The 4px backdrop stays live beneath it.
// Keep in sync with --station-surface in station.css.
export function panelTint(){
 const tile=document.createElement('canvas');
 const side=256;
 tile.width=tile.height=side;
 const image=new Image();
 try{
  const ctx=tile.getContext('2d');
  if(!ctx)return ()=>{};
  // In the visible triangle the gradient parameter is u + v. Scaling
  // each axis by the projected length preserves the CSS angle at any size.
  const gradient=ctx.createLinearGradient(0,0,side/2,side/2);
  gradient.addColorStop(0,'#061321db');
  gradient.addColorStop(.65,'#09192bc2');
  gradient.addColorStop(1,'#0b1d30b0');
  ctx.fillStyle=gradient;
  ctx.fillRect(0,0,side,side);
  image.src=tile.toDataURL();
  if(!image.src.startsWith('data:image/png'))return ()=>{};
  image.decode().catch(()=>{});
 }catch{
  // Canvas extraction can be disabled. The original CSS is the fallback.
  return ()=>{};
 }
 // Parse the image once. Resizing a pane changes only two lengths.
 const sheet=document.createElement('style');
 sheet.textContent='body.cd :is(aside.tool-sidebar,dialog.aviation-board){--panel-tint:url("'+image.src+'") 0 0 / var(--tint-size) no-repeat}';
 document.head.append(sheet);
 const slope=Math.tan(22*Math.PI/180); // 112deg clockwise from vertical
 const sizes=new WeakMap();
 function tint(entry){
  const el=entry.target;
  if(!el.matches('aside.tool-sidebar,dialog.aviation-board'))return;
  const box=entry.borderBoxSize?.[0];
  if(!box?.inlineSize||!box.blockSize)return;
  const {inlineSize:w,blockSize:h}=box;
  const size=Math.round(w+h*slope)+'px '+Math.round(h+w/slope)+'px';
  if(sizes.get(el)===size)return;
  sizes.set(el,size);
  el.style.setProperty('--tint-size',size);
 }
 tint.dispose=()=>sheet.remove();
 return tint;
}
