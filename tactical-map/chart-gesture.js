// Compose fast wheel input against the SVG's untransformed screen matrix.
// The full-resolution chart (including its hit targets) stays a single layer.
// Only the final view, or a newly exposed window, needs a fresh label layout.
export function zoomView(view,point,factor,min,max){
  const scale=Math.min(max,Math.max(min,view.scale*factor));
  const ratio=scale/view.scale;
  return {scale,x:point.x-(point.x-view.x)*ratio,y:point.y-(point.y-view.y)*ratio};
}
export function sheetTransform(start,end,origin){
  const scale=end.scale/start.scale;
  return {scale,x:origin.x*(1-scale)+(end.x-start.x*scale)*origin.factor,
    y:origin.y*(1-scale)+(end.y-start.y*scale)*origin.factor};
}
// The focus plane clips at 42vmax. Rebase before exposing the outer
// two percent, or earlier if the lens has culled off-screen markers.
export function focusGutter(rect){
  return .4*Math.max(rect.width,rect.height);
}
export function zoomBoundary({scale,x,y},width,height,clipped,gutter=Infinity,whole=false){
  // Limit magnification and never reveal clipped markers past the lens gutter.
  // A complete resident chart can coast through a short reversal. Keep the
  // original exposure limit for clipped maps, grids and all editing tools.
  // Retain the established positive zoom threshold. Enlarging past it
  // postpones the full-resolution handoff and blurs the unit labels.
  if(scale>1.52||scale<(whole && !clipped ? .58 : .66))return true;
  const limit=clipped?Math.min(132,gutter):gutter;
  return Math.max(x,y,(1-scale)*width-x,(1-scale)*height-y)>limit*scale;
}
// Between short drags only the translation is carried over. The logical
// camera is always exact. Adopt the offset into the next gesture or retire it
// once, after the burst. A cancelled timer must never commit a later gesture.
export function pendingPan(flush,wait=285){
  let current,timer;
  function take(){
    const offset=current;
    clearTimeout(timer);
    current=timer=null;
    return offset;
  }
  function finish(){
    if(take())flush();
  }
  function park(x,y){
    take();
    const offset=current={x,y};
    timer=setTimeout(()=>{if(current===offset)finish()},wait);
  }
  return {take,finish,park,get active(){return !!current}};
}
export function wheelCamera({svg,plane,view,min,max,commit,rebase,layout,sample,begin,compact}){
  let base,target,rect,origin,timer,frame=null;
  let shown,lastFrame,lastWheel;
  const motion=rebase && window.matchMedia?.('(prefers-reduced-motion: reduce)');
  function clear(){
    clearTimeout(timer);
    timer=null;
    if(frame!==null)cancelAnimationFrame(frame);
    frame=null;
    shown=base=target=rect=origin=null;
    plane.style.removeProperty('transform');
    plane.classList.remove('in-flight');
  }
  function finish(){
    if(!target)return;
    Object.assign(view,target);
    clear();
    commit();
  }
  function transform(sheet){
    plane.style.transform='translate3d('+sheet.x+'px,'+sheet.y+'px,0) scale('+sheet.scale+')';
  }
  function advance(){
    frame=null;
    const began=performance.now();
    // One short, time-based response, regardless of wheel polling rate.
    // Interpolate all three components together to preserve the pivot.
    const now=performance.now();
    const amount=motion?.matches||now-lastWheel>=72 ? 1 :
      1-Math.exp(-Math.max(1,now-lastFrame)/19);
    lastFrame=now;
    const mix=k=>shown[k]+(target[k]-shown[k])*amount;
    shown=amount===1?target:{scale:mix('scale'),x:mix('x'),y:mix('y')};
    let sheet=sheetTransform(base,shown,origin);
    const outside=s=>zoomBoundary(s,rect.width,rect.height,svg.chartClipped,focusGutter(rect),compact?.());
    if(outside(sheet)){
      // Letterboxing stays fixed. Update culling, without remeasuring
      // the plane or rebuilding terrain between ticks of the same gesture.
      base=shown;
      // Near the end of a wheel step, rasterize the exact requested pose
      // once. Undo only the remaining easing on the compositor. This avoids
      // painting a nearly identical SVG again on release. Never anticipate
      // unreceived input, magnify a lower-resolution target, or expose a gap.
      if(shown!==target && target.scale>=shown.scale && compact?.()){
        const residual=sheetTransform(target,shown,origin);
        if(residual.scale>=1/1.15 && !outside(residual)){
          base=target;
          sheet=residual;
        }
      }
      Object.assign(view,base);
      if(base===shown)plane.style.removeProperty('transform');
      else transform(sheet);
      rebase();
    }else if(shown===base)plane.style.removeProperty('transform');
    else transform(sheet);
    sample?.('wheelFrame',performance.now()-began);
    if(shown!==target)frame=requestAnimationFrame(advance);
  }
  function wheel(event){
    if(!event.deltaY)return true;
    if(!target){
      if(event.deltaY<0?view.scale>=max:view.scale<=min)return true;
      const start=performance.now();
      const info=layout?.read();
      const m=info?info.matrix:svg.getScreenCTM();
      if(!m||!(m.a>0)||m.b||m.c||m.a!==m.d)return false;
      rect=info?info.rect:plane.getBoundingClientRect();
      sample?.('wheelMatrix',performance.now()-start);
      if(!rect.width||!rect.height)return false;
      origin={x:m.e-rect.left,y:m.f-rect.top,factor:m.a};
      shown=target={x:view.x,y:view.y,scale:view.scale};
      const offset=begin?.();
      base=offset ? {scale:view.scale,x:view.x-offset.x/m.a,y:view.y-offset.y/m.a} : shown;
      plane.classList.add('in-flight');
    }
    const anchor={x:(event.clientX-rect.left-origin.x)/origin.factor,
                  y:(event.clientY-rect.top-origin.y)/origin.factor};
    const next=zoomView(target,anchor,event.deltaY<0?1.1:1/1.1,min,max);
    if(next.scale===target.scale)return true;
    target=next;
    clearTimeout(timer);
    if(rebase){
      const now=performance.now(),gap=now-lastWheel;
      lastWheel=now;
      if(frame===null){
        lastFrame=lastWheel;
        frame=requestAnimationFrame(advance);
      }
      // A notched wheel often pauses 200–300 ms between steps. Keep
      // just these sequences together on resident charts. Ease, picking
      // and keyboard commands do not wait for the background commit.
      const pause=gap>=125 && gap<=350;
      timer=setTimeout(finish,compact?.()?(pause?350:220):125);
    }else{
      // The editor commits at the boundary to keep brush coordinates exact.
      const sheet=sheetTransform(base,target,origin);
      transform(sheet);
      if(zoomBoundary(sheet,rect.width,rect.height,svg.chartClipped)){
        if(frame===null)frame=requestAnimationFrame(finish);
      }else if(frame===null)timer=setTimeout(finish,125);
    }
    return true;
  }
  // Resolve the exact map coordinates before a command, drag or edit.
  const abort=new AbortController(),options={capture:true,signal:abort.signal};
  for(const type of ['pointerdown','keydown','resize','blur','pagehide'])
    window.addEventListener(type,finish,options);
  return {wheel,finish,cancel(){if(target)clear()},dispose(){abort.abort();clear()}};
}

// Capture layout only from a stationary root. Panning and zooming change its
// descendants or transient CSS transform, never its normal layout rectangle.
export function cameraLayout(svg,plane,onChange){
  let cached;
  const invalidate=()=>{cached=null;onChange?.()};
  const resize=new ResizeObserver(invalidate);
  resize.observe(plane);
  const abort=new AbortController(),options={capture:true,signal:abort.signal};
  for(const type of ['resize','scroll','pageshow','fullscreenchange'])
    window.addEventListener(type,invalidate,options);
  return {
    get valid(){return !!cached},
    read(){
      if(cached)return cached;
      const matrix=svg.getScreenCTM(),rect=plane.getBoundingClientRect();
      const frame={matrix,rect};
      if(matrix?.a>0&&rect.width&&rect.height&&!plane.style.transform)cached=frame;
      return frame;
    },
    dispose(){abort.abort();resize.disconnect();cached=null}
  };
}
