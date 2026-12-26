// Find the nearest vacant span in this horizontal band. Work in window
// coordinates: the cards' lens projection preserves their layout bounds.
export function glassOffset(width,strip,blocks){
  const half=strip.width/2,mid=width/2,lo=half+6,hi=width-lo;
  const cuts=blocks.filter(b=>b.top<strip.bottom+8&&b.bottom>strip.top-8)
    .map(b=>[b.left-half-12,b.right+half+12]).sort((a,b)=>a[0]-b[0]);
  let left=lo,choice;
  function gap(right){
    if(right<left)return;
    const offset=Math.min(right,Math.max(left,mid))-mid;
    if(choice===undefined||Math.abs(offset)<Math.abs(choice))choice=offset;
  }
  for(const [a,b] of cuts){
    gap(Math.min(hi,a));
    left=Math.max(left,b);
  }
  gap(hi);
  return choice;
}

export function mountEngagementDock(nav,signal){
  const root=document.body;
  let frame;
  const cards=new Set();
  const schedule=()=>{frame??=requestAnimationFrame(layout)};
  function place(strip,rect,blocks,pad){
    let offset=glassOffset(innerWidth,{top:rect.top,bottom:rect.bottom,width:rect.width+pad},blocks);
    if(strip===nav){
      // If several cards leave no room for the text, keep both arrow keys and the index
      // accessible. Their tooltips and accessible names do not change.
      const compact=offset==null;
      strip.toggleAttribute('data-tight',compact);
      if(compact)offset=glassOffset(innerWidth,{top:rect.top,bottom:rect.bottom,width:170},blocks);
    }
    const value=(offset||0)+'px';
    if(strip.style.getPropertyValue('--glass-avoid')!==value)strip.style.setProperty('--glass-avoid',value);
  }
  function layout(){
    frame=null;
    if((nav.hidden&&signal.hidden)||root.matches('.gaze-only,.cd-clean'))return;
    const blocks=[];
    for(const card of cards){
      if(card.offsetWidth)blocks.push(card.getBoundingClientRect());
    }
    const bar=root.querySelector('.workspace>aside.tool-sidebar');
    if(bar?.offsetWidth)blocks.push(bar.getBoundingClientRect());
    if(!nav.hidden&&nav.parentNode===root){
      const rect=nav.getBoundingClientRect();
      // Do not measure the collapsed controls as the width of the full row.
      place(nav,rect,blocks,0);
    }
    if(!signal.hidden)place(signal,signal.getBoundingClientRect(),blocks,30);
  }
  const resize=new ResizeObserver(schedule);
  const moves=new MutationObserver(schedule);
  function track(el){
    cards.add(el);resize.observe(el);
    moves.observe(el,{attributes:true,attributeFilter:['style']});
  }
  const added=new MutationObserver(changes=>{
    let dirty=false;
    for(const c of changes){
      for(const el of c.addedNodes)if(el.matches?.('.uc-card,.ml-card,.ml-panel')){
        track(el);dirty=true;
      }
      for(const el of c.removedNodes)if(cards.delete(el)){
        resize.unobserve(el);dirty=true;
      }
    }
    if(dirty)schedule();
  });
  root.querySelectorAll('.uc-card,.ml-card,.ml-panel').forEach(track);
  added.observe(root,{childList:true});
  const settings=new MutationObserver(schedule);
  settings.observe(root,{attributes:true,attributeFilter:['class']});
  for(const el of [nav,signal]){
    resize.observe(el);settings.observe(el,{attributes:true,attributeFilter:['hidden']});
  }
  const tools=root.querySelector('.workspace>aside');
  if(tools)resize.observe(tools);
  window.addEventListener('resize',schedule);
  return ()=>{cancelAnimationFrame(frame);resize.disconnect();moves.disconnect();added.disconnect();
    settings.disconnect();window.removeEventListener('resize',schedule);cards.clear()};
}
