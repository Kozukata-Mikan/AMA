// Keep separate vertex pools because the two materials assign different
// elevations to the same shallow-water point at a shoreline.
export function chartGrid(grid,colored,color){
 const width=grid[0]?.length??0,count=grid.length*width;
 const Index=count<=65535?Uint16Array:Uint32Array;
 function pool(land){
  const lookup=new Uint32Array(count),position=[],colors=[],indices=[];
  function vertex(id){
   if(!lookup[id]){
    const v=grid[Math.floor(id/width)][id%width];
    position.push(v.x,land?Math.max(0,v.z):v.kind==='shallow'?.02:0,v.y);
    if(land){
     color.set(!colored?0x405a67:v.road?0xb09874:v.kind==='river'?0x3e98b8:v.z<=0?0xd6bf86:v.z>28?0xacb6ac:v.z>12?0x78866b:0x467963);
     colors.push(color.r,color.g,color.b);
    }
    lookup[id]=position.length/3;
   }
   indices.push(lookup[id]-1);
  }
  return {vertex,finish:()=>({position:new Float32Array(position),colors:new Float32Array(colors),indices:new Index(indices)})};
 }
 const ground=pool(true),ocean=pool(false);
 for(let r=1;r<grid.length;r++)for(let i=1;i<width;i++){
  const c=r*width+i,a=c-width-1;
  const wet=grid[r-1][i-1].z<=0&&grid[r][i].z<=0;
  const first=wet&&grid[r-1][i].z<=0?ocean:ground;
  const second=wet&&grid[r][i-1].z<=0?ocean:ground;
  first.vertex(a);first.vertex(c);first.vertex(a+1);
  second.vertex(a);second.vertex(c-1);second.vertex(c);
 }
 return [ground.finish(),ocean.finish()];
}
