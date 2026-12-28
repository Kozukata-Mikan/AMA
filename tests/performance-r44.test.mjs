import test from 'node:test';
import assert from 'node:assert/strict';
import {createDemoTerrain,gridPosition,readTerrainVertex,resizeTerrain,freezeTerrainSnapshot,
  forkTerrainForEditing,writeTerrainOverride} from '../tactical-map/terrain-data.js';
import {makeTerrainRenderGrid,terrainRenderWindow,chartSampleBuffer,sampleChartRows,
  unpackChartSamples} from '../tactical-map/terrain-render-grid.js';
import {editorAppearance,sameFields,groupRosterRows} from '../tactical-map/chart-refresh.js';

function checkWindow(terrain,area) {
  const expected=area.rows.map(row=>area.cols.map(col=>{
    const [z,flags,shoal]=readTerrainVertex(terrain,col,row);
    return {...gridPosition(terrain,col,row),col,row,z,road:z>0&&!!(flags&4),
      kind:z<=0?shoal?'shallow':'sea':flags&1?'river':'land'};
  }));
  assert.deepEqual(makeTerrainRenderGrid(terrain,area),expected);
  const buf=chartSampleBuffer(terrain,area);
  for(let r=0;r<area.rows.length;r+=6)sampleChartRows(terrain,buf,r,Math.min(r+6,area.rows.length));
  const job=structuredClone(buf,{transfer:[buf.heights.buffer,buf.markers.buffer]});
  assert.equal(buf.heights.byteLength,0);
  assert.deepEqual(unpackChartSamples(job),expected);
  assert.deepEqual(makeTerrainRenderGrid(terrain,area),expected);
}

test('chart worker preserves clipped edges, precision and road/river/shoal flags in all terrain formats',()=>{
  const t=createDemoTerrain();
  t.heights[0]=2.125;t.rivers[0]=5;
  t.heights[1]=0;t.rivers[1]=4;t.shallows[1]=1;
  checkWindow(t,{cols:[0,1,2,37,64,80],rows:[0,2,5,9,12,24,42,62,80]});
  const big=resizeTerrain(t,{width:14401,height:14401,cols:14402,rows:14402,contourInterval:6});
  big.vertices[14402*14402-1]=[Math.PI,5,0];
  const area=terrainRenderWindow(big,null,null,48,8);
  assert.equal(area.cols.at(-1),14401);
  assert.notEqual(area.cols.at(-1)-area.cols.at(-2),area.cols[1]-area.cols[0]);
  checkWindow(big,area);
  const stroke=forkTerrainForEditing(big);
  writeTerrainOverride(stroke,14402*14402-1,[-0.001,0,1]);
  checkWindow(stroke,area);
  checkWindow(stroke,{cols:[],rows:[]});
});

test('overlap reuse requires the same frozen terrain and matching source coordinates',()=>{
  const a=freezeTerrainSnapshot(createDemoTerrain());
  const window={cols:[0,8,16],rows:[0,8,16]};
  const previous={terrain:a,window,grid:makeTerrainRenderGrid(a,window)};
  const moved={cols:[8,12,16,20],rows:[8,12,16,20]};
  const panned=makeTerrainRenderGrid(a,moved,previous);
  assert.deepEqual(panned,makeTerrainRenderGrid(a,moved));
  assert.equal(panned[0][0],previous.grid[1][1]);
  const b=freezeTerrainSnapshot(createDemoTerrain());
  assert.notEqual(makeTerrainRenderGrid(b,moved,previous)[0][0],panned[0][0]);
  const t=createDemoTerrain(),last={terrain:t,window,grid:makeTerrainRenderGrid(t,window)};
  t.heights[8*t.cols+8]=47.125;
  assert.equal(makeTerrainRenderGrid(t,moved,last)[0][0].z,47.125);
});

test('editor counter updates follow identity, position, label, silhouette and projection changes',()=>{
  const u={instanceId:'a',side:'blue',branch:'navy',x:0,y:1,sizeLevel:2,heading:120,
    snapshot:{naval:{iconType:'one'}}};
  const key=(patch={},height=0,name='汐風',compact=false,scale=1)=>
    editorAppearance({...u,...patch},height,name,compact,scale);
  assert.ok(sameFields(key(),key(structuredClone(u))));
  for(const change of [{instanceId:'b'},{x:1},{y:0},{branch:'air'},{side:'orange'},{heading:11},
    {sizeLevel:3},{filled:true},{underwater:true},{labelHeight:30},{snapshot:{naval:{iconType:'two'}}}]){
    assert.ok(!sameFields(key(),key(change)));
  }
  for(const other of [key({},2),key({},0,'朝霧'),key({},0,'汐風',false,10)])assert.ok(!sameFields(key(),other));
  for(const other of [key({branch:'building'}),key({clusterMembers:['a']}),key({snapshot:{special:true}}),
    key({},0,'汐風',true)]) assert.equal(other,null);
});

test('group roster follows observer order, retains empty groups and terminates on cycles',()=>{
  const groups=['fleet','team','pair','other'].map((id,i,a)=>({id,name:id,kind:'formation',parentId:i===3?null:a[i-1]}));
  const instances=['pair','team','fleet','pair',null,'unknown'].map((groupId,i)=>({name:'n'+i,groupId}));
  const rows=()=>groupRosterRows({instances,groups},u=>u.name).map(row=>row.slice(3));
  assert.deepEqual(rows(),[[4,'n0\nn1\nn2\nn3'],[3,'n0\nn1\nn3'],[2,'n0\nn3'],[0,'']]);
  groups[0].parentId='pair';
  assert.deepEqual(rows().slice(0,3),Array(3).fill([4,'n0\nn1\nn2\nn3']));
});

test('dry terrain batches match the original winding, even with a new projection or very steep faces',async t=>{
  const {drawEditorSurfaces}=await import('../tactical-map/terrain-surfaces.js');
  const {projectDisplayPoint,setVerticalExaggeration,setTacticalCamera}=await import('../tactical-map/relief-display.js');
  const terrain=createDemoTerrain();
  terrain.heights=terrain.heights.map((_,i)=>1+(i*7)%19);
  terrain.rivers.fill(0);
  const grid=makeTerrainRenderGrid(terrain,{cols:[0,2,3,4],rows:[1,2,3,4]});
  const old=globalThis.document;
  t.after(()=>{
    if(old===undefined)delete globalThis.document;
    else globalThis.document=old;
    setVerticalExaggeration(1);
    setTacticalCamera(null);
  });
  globalThis.document={createElementNS:()=>({setAttribute(k,v){this[k]=v}})};
  for(const factor of [1,20]){
    setVerticalExaggeration(factor);
    setTacticalCamera(factor===1?null:32,44);
    const output=[];
    drawEditorSurfaces({layer:{append:p=>output.push(p.d)},terrain,grid,colored:true});
    function face(vertices){
      const pts=vertices.map(v=>projectDisplayPoint(v.x,v.y,v.z));
      const area=pts.reduce((sum,p,i)=>{
        const q=pts[(i+2)%3];return sum+(q.x*p.y-q.y*p.x);
      },0);
      if(area<0)pts.reverse();
      return 'M'+pts.map(p=>[p.x,p.y].map(n=>Math.round(n*1000)/1000).join(',')).join('L')+'Z';
    }
    let expected='';
    for(let y=0;y<3;y++)for(let x=0;x<3;x++){
      const a=grid[y][x],b=grid[y][x+1],c=grid[y+1][x+1],d=grid[y+1][x];
      expected+=face([a,b,c])+face([c,d,a]);
    }
    assert.deepEqual(output,[expected]);
  }
});
