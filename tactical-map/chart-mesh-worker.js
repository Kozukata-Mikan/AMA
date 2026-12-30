import {unpackChartSamples} from './terrain-render-grid.js?v=5930r44';
import {chartPaths} from './simulation-cartography.js?v=5930r49';
import {setVerticalExaggeration} from './relief-display.js';
import {meshResolution,meshTiles} from './chart-mesh.js';

let mesh,revision;
async function raster({x,y,width,height,pixels},dpr) {
  const canvas=new OffscreenCanvas(pixels.width,pixels.height);
  const g=canvas.getContext('2d',{willReadFrequently:true});
  const sx=pixels.width/width,sy=pixels.height/height;
  g.setTransform(sx,0,0,sy,-x*sx,-y*sy);
  g.lineJoin='round';
  for (const {shape,fill,stroke} of mesh) {
    g.fillStyle=g.strokeStyle=fill;
    g.lineWidth=stroke*dpr/sx;
    g.fill(shape);
    g.stroke(shape);
  }
  const blob=await canvas.convertToBlob({type:'image/png'});
  canvas.width=canvas.height=1;
  return {x,y,width,height,blob};
}

self.onmessage=async ({data})=>{
  const {id,token,kind,dpr}=data;
  const start=performance.now();
  try {
    let base,lines,tiles,geometryMs=0;
    if (kind==='detail') {
      if (revision!==token) throw Error('Stale chart');
      tiles=meshTiles(data.region);
    } else {
      setVerticalExaggeration(data.relief);
      const {bounds,paths}=data.chart ?? chartPaths({contourInterval:data.interval},unpackChartSamples(data.samples),{colored:data.colored});
      lines=paths.filter(p=>p.class!=='chart-face');
      mesh=paths.filter(p=>p.class==='chart-face').map(p=>({
        fill:p.fill,stroke:Number(p['stroke-width']),shape:new Path2D(p.d)
      }));
      revision=token;
      const pixels=meshResolution(bounds,data.scale,dpr,data.overview);
      const {width,height}=bounds;
      base=width&&height?{...bounds,density:Math.min(pixels.width/width,pixels.height/height)}:null;
      tiles=base?[{...base,pixels}]:[];
      geometryMs=performance.now()-start;
    }
    const images=[];
    for(const tile of tiles)images.push(await raster(tile,dpr));
    self.postMessage({id,token,kind,images,base,lines,geometryMs,ms:performance.now()-start});
  } catch {
    self.postMessage({id,token,kind,failed:true});
  }
};
