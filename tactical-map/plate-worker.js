// No game state, visibility information or renderer is transferred to this worker.
import {makePlates} from './plate-raster.js?v=5930r41';
async function png(width,height,pixels){
 const canvas=new OffscreenCanvas(width,height);
 canvas.getContext('2d').putImageData(new ImageData(pixels,width,height),0,0);
 const blob=await canvas.convertToBlob({type:'image/png'});
 return new FileReaderSync().readAsDataURL(blob);
}
self.onmessage=async({data})=>{
 try{
  const views=makePlates(data,png);
  if(views)await Promise.all(Object.values(views).map(async v=>{v.src=await v.src}));
  self.postMessage(views);
 }catch{self.postMessage(null)}
};
