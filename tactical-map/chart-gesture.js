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
export function zoomBoundary({scale,x,y},width,height,clipped){
  // Limit magnification and never reveal clipped markers past the lens gutter.
  if(scale>1.52||scale<.66)return true;
  if(!clipped)return false;
  return Math.max(x,y,(1-scale)*width-x,(1-scale)*height-y)>132*scale;
}
export function wheelCamera({svg,plane,view,min,max,commit}){
  let base,target,rect,origin,timer,frame=null;
  function clear(){
    clearTimeout(timer);
    if(frame!==null)cancelAnimationFrame(frame);
    frame=null;
    base=target=rect=origin=null;
    plane.style.removeProperty('transform');
    plane.classList.remove('in-flight');
  }
  function finish(){
    if(!target)return;
    Object.assign(view,target);
    clear();
    commit();
  }
  function wheel(event){
    if(!target){
      const m=svg.getScreenCTM();
      if(!m||!(m.a>0)||m.b||m.c||m.a!==m.d)return false;
      rect=plane.getBoundingClientRect();
      if(!rect.width||!rect.height)return false;
      origin={x:m.e-rect.left,y:m.f-rect.top,factor:m.a};
      base=target={x:view.x,y:view.y,scale:view.scale};
      plane.classList.add('in-flight');
    }
    const anchor={x:(event.clientX-rect.left-origin.x)/origin.factor,
                  y:(event.clientY-rect.top-origin.y)/origin.factor};
    target=zoomView(target,anchor,event.deltaY<0?1.1:1/1.1,min,max);
    const sheet=sheetTransform(base,target,origin);
    plane.style.transform='translate3d('+sheet.x+'px,'+sheet.y+'px,0) scale('+sheet.scale+')';
    clearTimeout(timer);
    // A high-resolution wheel may deliver several events within one frame.
    // Rebase once before the next paint, never inside that burst of events.
    if(zoomBoundary(sheet,rect.width,rect.height,svg.chartClipped)){
      if(frame===null)frame=requestAnimationFrame(finish);
    }else if(frame===null)timer=setTimeout(finish,125);
    return true;
  }
  // Resolve the exact map coordinates before a command, drag or edit.
  const abort=new AbortController(),options={capture:true,signal:abort.signal};
  for(const type of ['pointerdown','keydown','resize','blur','pagehide'])
    window.addEventListener(type,finish,options);
  return {wheel,finish,cancel(){if(target)clear()},dispose(){abort.abort();clear()}};
}
