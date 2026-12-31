import {sheetTransform,focusGutter} from './chart-gesture.js?v=5930r3';

// Work exclusively from visible replay points. Fit projected positions rather
// than the corners of a world-space box (the Focus map is isometric).
export function engagementPath(view,box,points,project){
  let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity;
  for(const p of points){
    if(!Number.isFinite(p?.x)||!Number.isFinite(p?.y))continue;
    const {x,y}=project(p.x,p.y,Number.isFinite(p.z)?p.z:0);
    if(!Number.isFinite(x)||!Number.isFinite(y))continue;
    left=Math.min(left,x);right=Math.max(right,x);
    top=Math.min(top,y);bottom=Math.max(bottom,y);
  }
  if(left>right||!box.width||!box.height)return null;
  const cx=box.x+box.width/2,cy=box.y+box.height/2;
  // Reserve the edges for the curved command rails, names and phase strip.
  const scale=Math.max(.01,Math.min(8,Math.max(5,view.scale),
    .58*box.width/Math.max(1,right-left),.5*box.height/Math.max(1,bottom-top)));
  const end={x:cx-(left+right)*scale/2,y:cy-(top+bottom)*scale/2,scale};
  const start={x:view.x,y:view.y,scale:view.scale};

  // A hyperbolic camera path pulls back on long jumps and eases in on
  // approach. This avoids whipping across an ocean at the close-up zoom.
  const ratio=scale/start.scale;
  const dx=((start.x-cx)*ratio-(end.x-cx))/(box.width*.48);
  const dy=((start.y-cy)*ratio-(end.y-cy))/(box.height*.48);
  // Measure travel in viewport units at the geometric mean zoom. Pull back
  // further on multi-screen jumps to keep the middle of the pan readable.
  const span=Math.hypot(dx,dy)/Math.sqrt(ratio);
  const pullback=1+Math.min(.8,Math.max(0,span-2)*.12);
  const distance=Math.acosh(Math.max(1,(ratio+1/ratio+(span*pullback)**2)/2));
  const norm=Math.sinh(distance);
  // A neighbouring engagement deserves a visible flight too. Only an
  // already settled view bypasses the animation.
  const duration=distance<1e-6?0:Math.round(1600-700*Math.exp(-.44*distance));
  const ramp=.08,cruise=Math.min(2.75,.22*distance);
  function at(t){
    if(t>=1||!duration)return end;
    if(t<=0)return start;
    // Ramp velocity over the first 8%, then decelerate to rest. Stretch
    // the cruise portion for long flights so the overview is not rushed.
    const q=(t<ramp?t*t/(2*ramp):t-ramp/2)/(1-ramp/2);
    const u=q+q*(1-q)/(1+cruise*(1-q));
    const a=Math.sinh((1-u)*distance)/norm,b=Math.sinh(u*distance)/norm;
    const raw=a*start.scale+b*scale,k=Math.max(.01,raw);
    const mix=(key,c)=>c+(a*(start[key]-c)+b*(end[key]-c))*k/raw;
    return {x:mix('x',cx),y:mix('y',cy),scale:k};
  }
  return {duration,at};
}

// Unlike an open-ended wheel gesture, the entire flight is known up front.
// Interpolate translation and scale together on one composited layer. Each
// edge of the overscan rect is linear between the sampled keyframes, so a
// clipped label or map edge cannot enter the view between two safe poses.
function transform(sheet){
  return 'translate3d('+sheet.x+'px,'+sheet.y+'px,0) scale('+sheet.scale+')';
}
function covers({x,y,scale},rect,clipped){
  const gutter=focusGutter(rect),limit=clipped?Math.min(132,gutter):gutter;
  // Allow a transient zoom from the strait's full view to a close-up,
  // but bound texture magnification and never expose culled markers.
  return scale<=3.6&&Math.max(x,y,(1-scale)*rect.width-x,(1-scale)*rect.height-y)<=limit*scale;
}
function planFlight(path,origin,rect,clipped){
  const start=path.at(0),poses=[];
  // Avoid a full-resolution raster at the maximum animated zoom. Substantially
  // enlarging the whole sheet leaves a costly surface behind for later pans.
  if(path.at(1).scale>start.scale*1.7)return null;
  // The compositor interpolates these poses at the actual display refresh.
  const count=Math.ceil(path.duration*60/1000);
  for(let i=0;i<=count;i++)poses.push(path.at(i/count));
  function frames(base){
    const result=[];
    for(const pose of poses){
      const sheet=sheetTransform(base,pose,origin);
      if(!covers(sheet,rect,clipped))return null;
      result.push({transform:transform(sheet)});
    }
    return result;
  }
  const direct=frames(start);
  if(direct)return {frames:direct};
  if(clipped)return null;

  // Fit the union of all sampled viewports into the overscan once, before a
  // large pan begins. A compensating first keyframe preserves the exact start.
  let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity;
  for(const pose of poses){
    const {x,y,scale}=sheetTransform(start,pose,origin);
    left=Math.min(left,-x/scale);right=Math.max(right,(rect.width-x)/scale);
    top=Math.min(top,-y/scale);bottom=Math.max(bottom,(rect.height-y)/scale);
  }
  const pad=focusGutter(rect)-2;
  const z=Math.min(1,(rect.width+2*pad)/(right-left),(rect.height+2*pad)/(bottom-top));
  if(z<.6)return null;
  const offset=(u,c,length,lo,hi)=>u*z+(c*(z-1)+(length-(hi+lo)*z)/2)/origin.factor;
  const base={
    x:offset(start.x,origin.x,rect.width,left,right),
    y:offset(start.y,origin.y,rect.height,top,bottom),scale:start.scale*z
  };
  const wide=frames(base);
  return wide?{frames:wide,base}:null;
}

export function mountEngagementCamera({svg,plane,layout,view,project,available,animate,prepare,moving,rebase,commit}){
  const doc=svg.ownerDocument,win=doc.defaultView;
  const reduced=win.matchMedia('(prefers-reduced-motion: reduce)');
  let cancel;
  function focus(event){
    const {points,signal,done,leadIn}=event.detail??{};
    if(!Array.isArray(points)||typeof done!=='function')return;
    event.preventDefault(); // acknowledge ownership of the hand-off to the receiver
    if(signal?.aborted)return;
    cancel?.();
    if(!available())return done(true);
    prepare();
    const path=engagementPath(view,svg.viewBox.baseVal,points,project);
    if(!path)return done(true);
    const {matrix:m,rect}=layout.read();
    if(!path.duration||doc.hidden||reduced.matches||!animate()||!rect.width||!rect.height||
       !m||!(m.a>0)||m.a!==m.d||m.b||m.c){
      Object.assign(view,path.at(1));
      commit();
      return done(true);
    }
    // Same compositor plane and overscan as manual zoom. Only rebase when
    // approaching a clip edge. Terrain refinement waits for the final view.
    const origin={x:m.e-rect.left,y:m.f-rect.top,factor:m.a};
    const {duration}=path;
    let base=path.at(0),shown=base,frame,flight,start,approach;
    const trip=new AbortController(),opts={signal:trip.signal,capture:true};
    function finish(reached){
      if(trip.signal.aborted)return;
      cancel=null;
      approach?.remove();
      trip.abort();
      if(frame!=null)win.cancelAnimationFrame(frame);
      if(flight){
        if(!reached)shown=path.at((flight.currentTime??0)/duration);
        flight.onfinish=flight.oncancel=null;
        flight.cancel();
      }
      plane.style.removeProperty('transform');
      plane.classList.remove('in-flight');
      Object.assign(view,reached?path.at(1):shown);
      commit();
      if(!signal?.aborted)done(reached);
    }
    function tick(now){
      if(trip.signal.aborted)return;
      if(!available())return finish(false);
      // Begin on the first drawable frame. Closing the old receiver and
      // preparing its replacement must not eat into the camera travel.
      if(start==null){start=now;approach=leadIn?.(duration)}
      const t=(now-start)/duration;
      if(t>=1||reduced.matches)return finish(true);
      shown=path.at(t);
      let sheet=sheetTransform(base,shown,origin);
      if(!covers(sheet,rect,svg.chartClipped)){
        base=shown;
        // Centre the next chart window a little ahead of the camera. The
        // inverse transform preserves this frame while using both sides of
        // the gutter, reducing SVG work on large and clipped charts.
        for(let lead=.12;lead>=.015;lead/=2){
          const ahead=path.at(t+lead);
          const residual=sheetTransform(ahead,shown,origin);
          if(residual.scale<=1.35&&covers(residual,rect,svg.chartClipped)){
            base=ahead;sheet=residual;break;
          }
        }
        if(base===shown)plane.style.removeProperty('transform');
        else plane.style.transform=transform(sheet);
        Object.assign(view,base);
        rebase();
      }else{
        plane.style.transform=transform(sheet);
      }
      frame=win.requestAnimationFrame(tick);
    }
    cancel=()=>finish(false);
    signal?.addEventListener('abort',cancel,opts);
    for(const type of ['pointerdown','wheel'])svg.addEventListener(type,cancel,opts);
    for(const id of ['fit','viewMode'])doc.getElementById(id)?.addEventListener('click',cancel,opts);
    win.addEventListener('keydown',e=>{if(e.key==='Escape')finish(false)},opts);
    win.addEventListener('pagehide',cancel,opts);
    win.addEventListener('resize',()=>finish(true),opts);
    doc.addEventListener('visibilitychange',()=>{if(doc.hidden)finish(true)},opts);
    moving();
    plane.classList.add('in-flight');
    const plan=plane.animate&&planFlight(path,origin,rect,svg.chartClipped);
    if(plan){
      if(plan.base){Object.assign(view,plan.base);rebase()}
      approach=leadIn?.(duration);
      flight=plane.animate(plan.frames,{duration,fill:'forwards'});
      flight.onfinish=()=>finish(available());
      flight.oncancel=cancel;
      reduced.addEventListener?.('change',()=>finish(true),opts);
      return;
    }
    frame=win.requestAnimationFrame(tick);
  }
  doc.addEventListener('ama-engagement-focus',focus);
  return ()=>{doc.removeEventListener('ama-engagement-focus',focus);cancel?.()};
}
