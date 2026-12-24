// Only the opaque, static triangle mesh is expensive to repaint. Keep line
// work, weather, symbols, orders and hit targets on the live SVG at all times.
export function meshResolution(bounds, scale, dpr, overview) {
  // Limit the decoded texture even for a nearly square or very large chart.
  const edge = overview ? 1536 : 3584;
  const budget = overview ? 1500000 : 6000000;
  const {width, height} = bounds;
  const density = Math.min(scale * dpr * (overview ? 1 : 3),
    edge / Math.max(width, height), Math.sqrt(budget / (width * height)));
  return {width: Math.max(1, Math.floor(width * density)),
    height: Math.max(1, Math.floor(height * density))};
}

// The root viewBox uses xMidYMid meet. Include both letterbox margins:
// the chart has overflow:visible and can extend into them. Work in map units.
export function chartRegion(view, size) {
  const {width,height,dpr,box} = size;
  const factor = Math.min(width / box.width, height / box.height);
  const w = width / factor / view.scale, h = height / factor / view.scale;
  return {x:(box.x+box.width/2-view.x)/view.scale-w/2,
    y:(box.y+box.height/2-view.y)/view.scale-h/2,width:w,height:h,
    density:factor*view.scale*dpr};
}

// Keep one overscanned, screen-resolution inset in addition to the atlas.
// Reuse the inset across short pans and neighbouring zoom levels. No low
// resolution fallback at a stationary camera, even on high-DPI monitors.
export function detailRegion(base, region, inset) {
  const {density:d} = region;
  // Reconstructing a clipped edge with x + width may be one ulp short.
  // Otherwise an unchanged view can continuously request its own inset.
  const eps=1e-8;
  if (!Number.isFinite(d) || d<=base.density+eps) return null;
  const x=Math.max(base.x,region.x),y=Math.max(base.y,region.y);
  const right=Math.min(base.x+base.width,region.x+region.width);
  const bottom=Math.min(base.y+base.height,region.y+region.height);
  if (right<=x || bottom<=y) return null;
  if (inset && inset.density+eps>=d && inset.x<=x+eps && inset.y<=y+eps &&
      inset.x+inset.width+eps>=right && inset.y+inset.height+eps>=bottom) return inset;
  const pixels=(right-x)*(bottom-y)*d*d;
  const pad=Math.min(1.25,Math.max(1,Math.pow(6000000/pixels,0.25)));
  const left=Math.max(base.x,x-(right-x)*(pad-1)/2);
  const top=Math.max(base.y,y-(bottom-y)*(pad-1)/2);
  return {x:left,y:top,width:Math.min(base.x+base.width,right+(right-x)*(pad-1)/2)-left,
    height:Math.min(base.y+base.height,bottom+(bottom-y)*(pad-1)/2)-top,density:d*pad};
}

export function meshTiles(region) {
  const {width,height,density}=region;
  if (![width,height,density].every(n=>Number.isFinite(n) && n>0))
    throw new RangeError('Invalid chart inset');
  const nx=Math.ceil(width*density/2560),ny=Math.ceil(height*density/2048);
  const tiles=[];
  for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){
    const w=width/nx,h=height/ny;
    tiles.push({x:region.x+i*w,y:region.y+j*h,width:w,height:h,
      pixels:{width:Math.ceil(w*density),height:Math.ceil(h*density)}});
  }
  return tiles;
}
