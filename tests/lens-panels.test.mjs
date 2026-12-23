import test from 'node:test';
import assert from 'node:assert/strict';
import {panelProjection} from '../tactical-map/lens-panels.js';

const panel={left:90,top:100,width:400,height:700};
const project=(block,curve=1)=>panelProjection(block,1600,900,curve);
function corner(m,x,y){
 const z=m[3]*x+m[7]*y+1;
 assert.ok(z>0);
 return [(m[0]*x+m[4]*y+m[12])/z,(m[1]*x+m[5]*y+m[13])/z];
}

test('half the unprojected viewport or more stays flat, even at maximum curvature',()=>{
 const box={...panel,width:1000,height:720};
 assert.equal(project(box,1.35),null);
 assert.equal(project({...box,height:721}),null);
 assert.ok(project({...box,height:719}));
 assert.equal(project(panel,0),null);
 assert.equal(project({...panel,width:0}),null);
});

test('the left and right panels taper toward the map and mirror each other',()=>{
 const l=project(panel),r=project({...panel,left:1110});
 assert.equal(l.side,'left');assert.equal(r.side,'right');
 const near=corner(l.matrix,-200,350)[1],far=corner(l.matrix,200,350)[1];
 assert.ok(near-far>25&&near-far<65);
 assert.equal(corner(r.matrix,200,350)[1],near);
 assert.equal(corner(r.matrix,-200,350)[1],far);
 assert.ok(corner(project(panel,.5).matrix,200,350)[1]>far);
 const centered=project({...panel,left:600});
 assert.equal(centered.side,'center');
 assert.ok(centered.matrix[3]===0);
 assert.ok(centered.matrix[7]>0);
});

test('the projection never enlarges the hit box or shifts a panel after repeated layouts',()=>{
 for(const [vw,vh] of [[1440,838],[800,600],[390,844],[1920,1080]]){
  for(const [width,height] of [[180,70],[350,350],[vw*.3,vh*.88],[vw*.9,vh*.2]]){
   for(const left of [0,(vw-width)/2,vw-width])for(const top of [0,vh-height]){
    const {matrix}=panelProjection({left,top,width,height},vw,vh,1.35);
    const xs=[],ys=[];
    for(const x of [-width/2,width/2])for(const y of [-height/2,height/2]){
     const [a,b]=corner(matrix,x,y);xs.push(a);ys.push(b);
    }
    for(const [values,length] of [[xs,width],[ys,height]]){
     assert.ok(Math.abs(Math.min(...values)+length/2)<1e-6);
     assert.ok(Math.abs(Math.max(...values)-length/2)<1e-6);
    }
   }
  }
 }
});
