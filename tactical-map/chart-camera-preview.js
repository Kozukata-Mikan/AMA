import {paintChartPaths} from './simulation-cartography.js?v=5930r49';
import {chartRegion,detailRegion} from './chart-mesh.js';
import {chartSampleBuffer,sampleChartRows} from './terrain-render-grid.js?v=5930r44';
import {cameraSample} from './camera-sampling.js';
export {meshResolution} from './chart-mesh.js';

const ns='http://www.w3.org/2000/svg';
function release(images) {
  for (const image of images) URL.revokeObjectURL(image.getAttribute('href'));
}
function imageNode({blob,x,y,width,height}) {
  const image=document.createElementNS(ns,'image');
  for (const [key,value] of Object.entries({x,y,width,height,preserveAspectRatio:'none'}))
    image.setAttribute(key,value);
  image.setAttribute('href',URL.createObjectURL(blob));
  return image;
}

// Keep one worker per live chart layer. Only the newest request waits behind
// an active job. A changed terrain or projection invalidates all older results.
export function createChartPreview(holder, source, svg, view) {
  const overview=holder.id==='terrainCameraBase';
  let worker,active,queued,timeout,idle,token=0,serial=0,disabled=false;
  let atlas=[],tiles=[],base,inset,size,vectorFallback;
  let inMotion=false,parked;
  function moving(){inMotion=true}
  function still(){
    inMotion=false;
    const resume=parked;
    parked=null;
    resume?.();
  }
  // Only the optional high-resolution inset waits for a stable camera.
  // A new base, a style change, or teardown always supersedes an old crop.
  function pauseInset(){
    clearTimeout(timeout);
    return new Promise(resolve=>{parked=resolve});
  }
  function latestCrop(){
    return chartRegion(view,{...size,dpr:window.devicePixelRatio||1});
  }
  function wanted(){
    const crop=latestCrop();
    return detailRegion(base,crop,inset)!==inset &&
      detailRegion(base,crop,active.region)===active.region;
  }
  const resize=new ResizeObserver(([entry])=>{
    const {width,height}=entry.contentRect;
    if (width && height) {size={width,height,box:svg.viewBox.baseVal};refine()}
  });
  if(!overview)resize.observe(svg);

  function cancelIdle() {
    if(idle==null)return;
    if(window.cancelIdleCallback)cancelIdleCallback(idle);
    else clearTimeout(idle);
    idle=null;
  }
  function later(fn) {
    cancelIdle();
    const run=deadline=>{idle=null;fn(deadline)};
    idle=window.requestIdleCallback?requestIdleCallback(run,{timeout:80}):setTimeout(run,0);
  }
  function disposeImages() {
    release(atlas);release(tiles);
    atlas=[];tiles=[];base=inset=null;
    holder.replaceChildren();
  }
  function stop() {
    token++;still();cancelIdle();clearTimeout(timeout);
    worker?.terminate();
    worker=active=queued=null;
    source.classList.remove('chart-pending');
    disposeImages();
  }
  function dispose() {resize.disconnect();stop();vectorFallback=null}
  function fail() {
    // File-scheme embeds, old WebViews and blocked workers retain exact SVG.
    if(disabled)return;
    disabled=true;
    stop();
    vectorFallback?.();
    cameraSample('vectorFallback',0);
  }
  function connect() {
    if(disabled)return false;
    if(worker)return true;
    try {
      worker=new Worker(new URL('./chart-mesh-worker.js?v=5930r49',import.meta.url),{type:'module'});
      worker.onmessage=receive;
      worker.onerror=e=>{e.preventDefault();fail()};
      worker.onmessageerror=fail;
      return true;
    } catch {disabled=true;return false}
  }
  function submit(job) {
    if(active){queued=job;return}
    active={...job,id:++serial,dpr:window.devicePixelRatio||1,token};
    timeout=setTimeout(fail,12000);
    const samples=active.samples;
    try {
      worker.postMessage(active,samples?[samples.heights.buffer,samples.markers.buffer]:[]);
    } catch {fail()}
  }
  async function receive({data}) {
    if(data.id!==active?.id)return;
    let pending=[];
    try {
      if(data.token!==token)return;
      if(data.failed)return fail();
      if(data.geometryMs)cameraSample('workerGeometry',data.geometryMs);
      cameraSample('workerRaster',data.ms-data.geometryMs);
      if(data.kind==='detail'){
        if(inMotion){
          await pauseInset();
          if(data.token!==token)return;
          timeout=setTimeout(fail,12000);
        }
        if(!wanted()){cameraSample('insetSkip',0);return}
      }
      const start=performance.now();
      pending=data.images.map(imageNode);
      await Promise.all(pending.map(n=>n.decode()));
      if(data.token!==token)return;
      cameraSample('imageDecode',performance.now()-start);
      if(data.kind==='detail'){
        if(inMotion)await pauseInset();
        if(data.token!==token)return;
        if(!wanted()){cameraSample('insetSkip',0);return}
      }
      const apply=performance.now();
      if(data.kind==='base'){
        const fragment=document.createDocumentFragment();
        paintChartPaths(fragment,data.lines);
        disposeImages();
        atlas=pending;base=data.base;
        holder.replaceChildren(...atlas);
        source.replaceChildren(holder,fragment);
        source.classList.remove('chart-pending');
      } else {
        // Leave the large atlas attached and decoded. Only the small
        // overlapping crop changes when a new area comes into view.
        for(const tile of tiles)tile.remove();
        holder.append(...pending);
        release(tiles);tiles=pending;inset=active.region;
      }
      pending=[];
      cameraSample('meshInstall',performance.now()-apply);
    } catch {if(data.token===token)fail()}
    finally {
      release(pending);
      if(data.id===active?.id){
        active=null;clearTimeout(timeout);
        if(queued){const next=queued;queued=null;submit(next)}
        else if(data.token===token)refine();
      }
    }
  }
  function refine() {
    if(overview||active||!base||!size||disabled||inMotion)return;
    const region=latestCrop();
    const next=detailRegion(base,region,inset);
    if(next && next!==inset)submit({kind:'detail',region:next});
    // Reversing the wheel often crosses the atlas threshold twice. Keep
    // exactly one crop, invisible at lower magnification, until replaced.
    if(tiles.length && (!next || next===inset)){
      const hide=!next;
      for(const tile of tiles){
        if(hide && !tile.style.display)tile.style.display='none';
        if(!hide && tile.style.display){
          tile.style.removeProperty('display');
          cameraSample('insetReuse',0);
        }
      }
    }
  }

  function render({draw,terrain,window:area,scale,colored,relief,immediate}) {
    token++;still();cancelIdle();queued=null;base=null;
    vectorFallback=draw;
    if(!connect()){draw();return}
    const job={kind:'base',overview,colored,relief,scale,interval:terrain.contourInterval};
    if(immediate) {
      // The first frame and semantic edits must be correct before the worker
      // is ready. Reuse that exact geometry, without an SVG readback.
      disposeImages();
      source.classList.remove('chart-pending');
      job.chart=draw();
      if(job.chart.bounds.width)submit(job);
      return;
    }
    // Only a camera move can keep the old region visible during preparation.
    // Sample a few rows per idle slice, never serialize the entire save.
    source.classList.add('chart-pending');
    const samples=chartSampleBuffer(terrain,area);
    let row=0;
    function sample(deadline) {
      const start=performance.now();
      while(row<area.rows.length) {
        const end=Math.min(row+6,area.rows.length);
        sampleChartRows(terrain,samples,row,end);
        row=end;
        if(performance.now()-start>=3||deadline?.timeRemaining()<1)break;
      }
      cameraSample('meshSample',performance.now()-start);
      if(row<area.rows.length)later(sample);
      else submit({...job,samples});
    }
    later(sample);
  }
  return {render,refine,clear:stop,dispose,moving,still};
}
