// One receiver, one drawing surface. Its context and static chart may survive
// stepping between engagements. Scene-specific objects are never cached here.
const receivers=new WeakMap();

export function replayStage(pool,view,quality,forceCPU,create,mount){
 let slot=pool&&receivers.get(pool);
 if(slot&&(slot.view!==view||slot.quality!==quality||slot.forceCPU!==forceCPU||
   slot.base.canvas.parentNode!==view||slot.base.renderer.getContext?.().isContextLost())){
  slot.close();slot=null;
 }
 if(!slot){
  const base=create(view,forceCPU);
  let closed=false;
  function close(){
   if(closed)return;
   closed=true;
   if(pool){
    receivers.delete(pool);
    delete pool.dispose;
   }
   try{slot.release?.()}finally{base.dispose()}
  }
  slot={view,quality,forceCPU,base,close};
  if(pool){receivers.set(pool,slot);pool.dispose=close}
 }
 try{
  slot.release?.();
  const viewer=mount(slot.base);
  const release=()=>{
   // A delayed dispose belonging to the previous camera cannot close its successor.
   if(slot.release!==release)return;
   slot.release=null;
   try{viewer.dispose()}finally{
    if(pool)slot.base.resetReplay();
    else slot.close();
   }
  };
  slot.release=release;
  return {...viewer,dispose:release};
 }catch(error){
  // Discard a partially mounted scene rather than recycling it on retry.
  slot.close();
  throw error;
 }
}
