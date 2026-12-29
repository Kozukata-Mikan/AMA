// R4.6 receiver transition from tactical-view.css and visual-theme.css.
// Split rxSignal at its opaque plateau so even slow scene setup is covered.
export function interference(screen,enabled=()=>true) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const layer = document.createElement('div');
  const strip = document.createElement('div');
  layer.setAttribute('aria-hidden','true');
  layer.className = 'replay-rx-transfer';
  layer.style.cssText = 'position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:90;opacity:0;display:none;background:repeating-linear-gradient(0deg,#aed5e531 0 1px,transparent 1px 4px),linear-gradient(0deg,#251841,#0a1426 53%,#24173b)';
  strip.style.cssText = 'position:absolute;inset:0;opacity:0;transform-origin:center;background:repeating-linear-gradient(176deg,#def8ff 0,#6aabab 1px,#103241 2px,#d0eafa 3px)';
  layer.append(strip);
  screen.append(layer);
  const edge = {easing:'steps(2)',opacity:0, transform:'scaleY(.03)', boxShadow:'0 0 0 #cbbaff'};
  const line = {easing:'steps(2)',opacity:.7, transform:'scaleY(.003) translateX(-3%)', boxShadow:'0 0 36px #cbbaff'};
  const sweep = [
    edge,{...line,offset:.29},
    {easing:'steps(2)',opacity:.42,offset:.38,transform:'scaleY(.08) translateX(4%)',boxShadow:'0 0 36px #cbbaff'},
    {...line,offset:.51},edge
  ];
  let serial = 0;
  function cancel() {
    ++serial;
    layer.style.display='none';
    for(const animation of layer.getAnimations({subtree:true})) animation.cancel();
  }
  function fire(direction,midpoint,done) {
    cancel();
    const stamp=serial;
    const duration=direction==='out'?720:direction==='switch'?560:600;
    const seam=direction==='out'?300:direction==='switch'?210:220;
    const motion=enabled()&&!reduced.matches&&!document.hidden;
    function finish() {
      if(stamp!==serial)return;
      cancel();
      done?.();
    }
    function reveal() {
      if(stamp!==serial)return;
      if(!motion||document.hidden){finish();return}
      const time=fraction=>(duration*fraction-seam)/(duration-seam);
      const fade=layer.animate([
        {opacity:1},{opacity:1,offset:time(.46),easing:'ease'},
        {opacity:.58,offset:time(.51),easing:'ease'},
        {opacity:.14,offset:time(.72),easing:'ease'},{opacity:0}
      ],{duration:duration-seam,fill:'both'});
      fade.onfinish=finish;
    }
    function swap() {
      if(stamp!==serial)return;
      try {
        const pending=midpoint?.();
        if(pending?.then)Promise.resolve(pending).then(reveal,error=>{
          if(stamp===serial){finish();console.error(error)}
        });
        else reveal();
      }catch(error){finish();throw error}
    }
    if(!motion){swap();return}
    layer.style.display='block';
    strip.animate(sweep,{duration:direction==='switch'?510:560,delay:direction==='out'?100:0,fill:'both'});
    const lock=layer.animate([
      {opacity:0,easing:'ease'},
      {opacity:.4,offset:duration*.25/seam,easing:'ease'},
      {opacity:1,offset:duration*.34/seam},{opacity:1}
    ],{duration:seam,fill:'both'});
    lock.onfinish=swap;
  }
  return {fire,cancel};
}
