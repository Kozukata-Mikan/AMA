// Keep separate vertex pools because the two materials assign different
// elevations to the same shallow-water point at a shoreline.
export function chartGrid(grid,colored,color,clipCoast=false){
 const width=grid[0]?.length??0,count=grid.length*width;
 function pool(land){
  const lookup=new Uint32Array(count),position=[],colors=[],indices=[];
  function add(v){
   position.push(v.x,land?Math.max(0,v.z):!clipCoast&&v.kind==='shallow'?.02:0,v.y);
   if(land){
    color.set(!colored?0x405a67:v.road?0xb09874:v.kind==='river'?0x3e98b8:v.z<=0?(clipCoast?0x516f60:0xd6bf86):v.z>28?0xacb6ac:v.z>12?0x78866b:0x467963);
    colors.push(color.r,color.g,color.b);
   }
   return position.length/3;
  }
  function vertex(id){
   if(!lookup[id])lookup[id]=add(grid[Math.floor(id/width)][id%width]);
   indices.push(lookup[id]-1);
  }
  function clipped(polygon){
   for(let i=2;i<polygon.length;i++){
    emit(polygon[0]);emit(polygon[i-1]);emit(polygon[i]);
   }
  }
  function emit(v){
   if(typeof v==='number')vertex(v);
   else indices.push(land?v.dry:v.wet);
  }
  function finish(){
   // Intersections can push a previously 16-bit grid over the limit.
   const Index=Math.max(count,position.length/3)<=65535?Uint16Array:Uint32Array;
   return {position:new Float32Array(position),colors:new Float32Array(colors),indices:new Index(indices)};
  }
  return {add,vertex,clipped,finish};
 }
 const ground=pool(true),ocean=pool(false);
 const edges=clipCoast?new Map():null,dry=[],wet=[];
 // Clip in the same signed height field as sampleTerrain before flattening
 // the sea. Reuse each horizontal, vertical or diagonal cut on both sides.
 function edge(i,j,a,b){
  if(a.z>=0)dry.push(i);
  if(a.z<=0)wet.push(i);
  if(!((a.z>0&&b.z<0)||(a.z<0&&b.z>0)))return;
  const delta=Math.abs(i-j),key=3*Math.min(i,j)+(delta===1?0:delta===width?1:2);
  let pair=edges.get(key);
  if(!pair){
   const t=a.z/(a.z-b.z);
   const p={x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,z:0};
   pair={dry:ground.add(p)-1,wet:ocean.add(p)-1};
   edges.set(key,pair);
  }
  dry.push(pair);wet.push(pair);
 }
 function face(i,j,k,a,b,c){
  const under=a.z<=0&&b.z<=0&&c.z<=0;
  if(clipCoast&&!under&&(a.z<0||b.z<0||c.z<0)){
   dry.length=wet.length=0;
   edge(i,j,a,b);edge(j,k,b,c);edge(k,i,c,a);
   ground.clipped(dry);ocean.clipped(wet);
   return;
  }
  const surface=under?ocean:ground;
  surface.vertex(i);surface.vertex(j);surface.vertex(k);
 }
 for(let r=1;r<grid.length;r++)for(let i=1;i<width;i++){
  const c=r*width+i,a=c-width-1;
  const v=grid[r-1][i-1],w=grid[r][i];
  face(a,c,a+1,v,w,grid[r-1][i]);
  face(a,c-1,c,v,grid[r][i-1],w);
 }
 return [ground.finish(),ocean.finish()];
}
