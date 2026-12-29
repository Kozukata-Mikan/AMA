// The stationary aperture surrounds only the map. The camera continues to
// translate its cached plane inside it; controls and optics keep their own arcs.
const bounded=n=>Math.min(1,Math.max(-1,n));

// Destination -> source, in half-viewport units. A straight grid line bows
// across the field, while negative Y (far water) recedes. Taper the offset on
// each axis to zero at that edge, keeping the entire fitted chart reachable.
export function chartSample(x,y,strength=1){
  const u=bounded(x),v=bounded(y),a=u*u,b=v*v;
  return {
    x:x+strength*u*(1-a)**2*(.07*a+.16*b-.12*v),
    y:y+strength*v*(1-b)**2*(.29*a+.06*a*a+.05-.12*v)
  };
}

// Only external screen-space annotations need the inverse. Use the local
// Jacobian instead of projecting thousands of units on every camera frame.
export function chartAnchor(x,y,strength=1){
  let u=x,v=y;
  for(let i=0;i<8;i++){
    const p=chartSample(u,v,strength),dx=p.x-x,dy=p.y-y;
    if(Math.max(Math.abs(dx),Math.abs(dy))<1e-8)break;
    const h=1e-5,a=chartSample(u+h,v,strength),b=chartSample(u,v+h,strength);
    const xx=(a.x-p.x)/h,xy=(b.x-p.x)/h,yx=(a.y-p.y)/h,yy=(b.y-p.y)/h;
    const det=xx*yy-xy*yx;
    u-=(yy*dx-xy*dy)/det;
    v-=(xx*dy-yx*dx)/det;
  }
  return {x:u,y:v};
}

const surfaces=new WeakMap();
function project(svg,x,y,fn){
  const state=surfaces.get(svg);
  if(!state?.strength)return {x,y};
  const r=state.rect??=state.field.getBoundingClientRect();
  if(!r.width||!r.height)return {x,y};
  const p=fn(2*(x-r.left)/r.width-1,2*(y-r.top)/r.height-1,state.strength);
  return {x:r.left+(1+p.x)*r.width/2,y:r.top+(1+p.y)*r.height/2};
}
export const chartInput=(svg,event)=>project(svg,event.clientX,event.clientY,chartSample);
export const chartOutput=(svg,x,y)=>project(svg,x,y,chartAnchor);

// The displacement texture depends only on the aperture's aspect ratio.
// The GPU scales it with the original curvature preference. Never read back
// the game canvas or allocate a map-sized offscreen surface.
function texture(w,h,scale){
  const canvas=document.createElement('canvas');
  const cols=canvas.width=384,rows=canvas.height=240;
  const ctx=canvas.getContext('2d'),pixels=ctx.createImageData(cols,rows);
  for(let row=0,i=0;row<rows;row++){
    const y=(2*row+1)/rows-1;
    for(let col=0;col<cols;col++,i+=4){
      const x=(2*col+1)/cols-1,p=chartSample(x,y);
      pixels.data[i]=255*(.5+(p.x-x)*w/(2*scale));
      pixels.data[i+1]=255*(.5+(p.y-y)*h/(2*scale));
      pixels.data[i+3]=255;
    }
  }
  ctx.putImageData(pixels,0,0);
  return canvas.toDataURL();
}

export function mountChartSurface(svg,curve){
  const field=document.getElementById('chartField');
  if(!field||!curve||!window.SVGFEDisplacementMapElement||!CSS.supports('filter','url("#chart-bend")'))return ()=>{};
  const defs=document.createElementNS('http://www.w3.org/2000/svg','svg');
  defs.setAttribute('aria-hidden','true');
  defs.style.cssText='position:absolute;width:0;height:0;pointer-events:none;overflow:hidden';
  defs.innerHTML='<defs><filter id="chart-bend" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" x="0" y="0" color-interpolation-filters="sRGB">'+
    '<feImage x="0" y="0" preserveAspectRatio="none" result="field"/>'+
    '<feDisplacementMap in="SourceGraphic" in2="field" xChannelSelector="R" yChannelSelector="G"/>'+
    '</filter></defs>';
  document.body.append(defs);
  const filter=defs.querySelector('filter'),offset=filter.firstElementChild,bend=filter.lastElementChild;
  const state={field,strength:0,rect:null};
  surfaces.set(svg,state);
  let w=0,h=0,scale=0,ready=false,version=0,frame=0;
  function apply(){
    const k=ready&&!document.body.classList.contains('gaze-only')?Math.min(1.35,Math.max(0,curve.value/100)):0;
    if(state.strength===k)return;
    state.strength=k;
    bend.setAttribute('scale',scale*k);
    field.style.filter=k?'url("#chart-bend")':'';
    field.style.setProperty('--air',String(.23*k));
    svg.dispatchEvent(new Event('chartprojection'));
  }
  function fit(){
    frame=0;
    const r=state.rect=field.getBoundingClientRect();
    if(w===r.width&&h===r.height)return;
    const token=++version;
    w=r.width;h=r.height;
    ready=false;apply();
    if(!w||!h)return;
    scale=Math.max(w*.094,h*.146);
    for(const el of [filter,offset]){
      el.setAttribute('width',w);el.setAttribute('height',h);
    }
    const image=new Image();
    image.onload=()=>{
      if(version!==token)return;
      offset.setAttribute('href',image.src);
      ready=true;apply();
    };
    try{image.src=texture(w,h,scale)}catch{/* Keep native picking and rendering together on unsupported canvases. */}
  }
  const resize=new ResizeObserver(()=>{
    state.rect=null;
    if(!frame)frame=requestAnimationFrame(fit);
  });
  resize.observe(field);
  const modes=new MutationObserver(apply);
  modes.observe(document.body,{attributes:true,attributeFilter:['class']});
  const abort=new AbortController(),capture={capture:true,signal:abort.signal};
  window.addEventListener('scroll',()=>{state.rect=null},capture);
  curve.addEventListener('input',apply,{signal:abort.signal});

  // CSS filters move painted pixels, not the SVG hit tree. Route real taps
  // through that tree once, preserving screen coordinates for menus, drag
  // capture and the original compass. Leave keyboard and app events alone.
  function route(e){
    if(!state.strength||!e.isTrusted||!svg.contains(e.target)||(e.type==='click'&&!e.detail))return;
    const {x,y}=chartInput(svg,e);
    const target=document.elementsFromPoint(x,y).find(n=>svg.contains(n))||svg;
    if(target===e.target)return;
    e.stopImmediatePropagation();
    const EventType=e instanceof PointerEvent?PointerEvent:MouseEvent;
    if(!target.dispatchEvent(new EventType(e.type,e)))e.preventDefault();
  }
  for(const name of ['pointerdown','click','dblclick','contextmenu'])field.addEventListener(name,route,capture);
  fit();
  return ()=>{
    ++version;
    abort.abort();resize.disconnect();modes.disconnect();
    if(frame)cancelAnimationFrame(frame);
    surfaces.delete(svg);
    field.style.removeProperty('filter');field.style.removeProperty('--air');
    defs.remove();
  };
}
