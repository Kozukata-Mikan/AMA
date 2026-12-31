import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {defaults,specimen,layoutMesh} from './study-model.js';
import {fieldGeometry} from './field-model.js';
import {unitLayer} from './unit-marker.js';
import {gazeForm} from '../../tactical-map/unit-icon-renderer.js';
import {paintColors} from './field-finish.js';
import {roles} from './concept-kit.js';

for(const branch of ['navy','air','army']){
 test(branch+' field assembly matches the exhibit, including its material roles',()=>{
   const u=specimen(branch,defaults[branch]);
   const {plan,model}=layoutMesh(u);
   const form=gazeForm(u,u.deck);
   assert.deepEqual(form.layout.plan,{branch,...plan});
   const g=fieldGeometry(form.layout.plan);
   const {paintRole,position}=g.attributes;
   assert.equal(position.count,model.materials.length*3);
   assert.equal(paintRole.count,position.count);
   assert.ok(g.boundingSphere.radius>0&&Number.isFinite(g.boundingSphere.radius));
   for(let i=0;i<model.materials.length;i++)assert.equal(roles[paintRole.getX(i*3)],model.materials[i]);
   g.dispose();
   const paint=paintColors(branch,'ally');
   for(const side of ['enemy','neutral']){
    const peer=paintColors(branch,side);
    assert.deepEqual(peer.filter((_,i)=>i!==7),paint.filter((_,i)=>i!==7));
    assert.notDeepEqual(peer[7],paint[7]);
   }
 });
}
test('two factions share a draw call, sunset changes the lighting only, concealed units do not get detailed meshes',()=>{
 const root=new T.Group(),u=specimen('navy',defaults.navy);
 const form=gazeForm(u);
 const units=['ally','enemy'].map(side=>({form,side,heading:0,lod:'near'}));
 const layer=unitLayer(root,units);
 const draw=()=>{
  layer.begin();
  units.forEach((_,i)=>layer.set(i,new T.Vector3(i*20,0,0),1));
  layer.finish();
 };
 draw();
 assert.equal(layer.models,2);
 const visible=root.children.filter(m=>m.visible&&m.geometry.userData.fieldModel);
 assert.equal(visible.length,1);
 const [mesh]=visible;
 assert.equal(mesh.count,2);
 assert.notDeepEqual(mesh.instanceColor.array.slice(0,3),mesh.instanceColor.array.slice(3,6));
 layer.lighting('dusk',.3);
 assert.deepEqual(mesh.material.userData.appearance.value.toArray(),[1,0,.3]);
 // Same mesh, only the first hull is inside the local storm.
 layer.lighting('day',0,null,{base:'clear',fronts:[{x:0,y:0,radius:9,weather:'typhoon'}]});
 draw();
 assert.ok(mesh.geometry.attributes.amaCover.getX(0)>.9);
 assert.equal(mesh.geometry.attributes.amaCover.getX(1),0);
 layer.lighting('day');
 assert.deepEqual(mesh.material.userData.appearance.value.toArray(),[0,0,0]);
 for(const observationLevel of ['classified','shadow']){
  layer.configure(units.map(x=>({...x,observationLevel})));draw();
  assert.equal(layer.models,0);assert.equal(mesh.visible,false);
 }
 layer.configure(units.map(x=>({...x,lod:'far'})));draw();
 assert.equal(layer.models,0);
 layer.dispose();assert.equal(root.children.length,0);
});

test('indexed instances retain every triangle, facet normal, paint and recognition boundary',()=>{
 const form=gazeForm(specimen('navy',defaults.navy));
 const expected=fieldGeometry(form.layout.plan);
 const scene=new T.Group(),layer=unitLayer(scene,[{form,side:'ally',lod:'near'}]);
 const mesh=scene.children.find(m=>m.geometry.userData.fieldModel);
 assert.ok(mesh.geometry.index);
 assert.ok(mesh.geometry.attributes.position.count<expected.attributes.position.count);
 const unpacked=mesh.geometry.toNonIndexed();
 for(const [key,source] of Object.entries(expected.attributes)){
  assert.deepEqual(unpacked.attributes[key].array,source.array,key);
 }
 layer.dispose();unpacked.dispose();expected.dispose();
});

test('camera-only frames keep instance buffers, and single-unit edits dirty only the affected spans',()=>{
 const root=new T.Group(),layer=unitLayer(root,[]);
 const form=gazeForm(specimen('navy',defaults.navy));
 const observed=Array.from({length:5},(_,i)=>({form,side:'ally',heading:23+i,lod:'near'}));
 const positions=observed.map((_,i)=>new T.Vector3(i*10,0,4));
 const draw=()=>{
   layer.configure(observed,1,observed);layer.begin();
   positions.forEach((point,i)=>layer.set(i,point,1.3));
   layer.finish();
 };
 layer.lighting('dusk',.35);
 draw();
 const hull=root.children.find(m=>m.geometry.userData.fieldModel);
 const shadow=root.children.find(m=>m.renderOrder===1);
 const matrix=hull.instanceMatrix,tint=hull.instanceColor,cover=hull.geometry.attributes.amaCover;
 const buffers=[matrix,tint,cover,shadow.instanceMatrix];
 const versions=()=>buffers.map(a=>a.version);
 const sent=versions();
 for(const a of buffers)a.onUploadCallback();
 draw();
 assert.deepEqual(versions(),sent);
 for(const a of buffers)assert.deepEqual(a.updateRanges,[]);
 positions[2].z++;
 observed[3].side='enemy';
 draw();
 assert.deepEqual(matrix.updateRanges,[{start:32,count:16}]);
 assert.deepEqual(shadow.instanceMatrix.updateRanges,matrix.updateRanges);
 assert.deepEqual(tint.updateRanges,[{start:9,count:3}]);
 assert.deepEqual(cover.updateRanges,[]);
 // A second edit before upload must not lose the first pending write.
 positions[1].x++;
 draw();
 assert.deepEqual(matrix.updateRanges,[{start:16,count:32}]);
 for(const a of buffers)a.onUploadCallback();
 layer.lighting('day',.35,null,{base:'clear',fronts:[]});
 draw();
 for(const a of buffers)assert.deepEqual(a.updateRanges,[]);
 layer.lighting('day',0,null,{base:'clear',fronts:[]});
 draw();
 assert.deepEqual(cover.updateRanges,[{start:0,count:5}]);
 assert.deepEqual(matrix.updateRanges,[]);
 layer.dispose();
});

test('near layout keys follow the observed snapshot and cannot disclose a lost identification',()=>{
 const root=new T.Group(),layer=unitLayer(root,[]);
 const form=gazeForm(specimen('navy',defaults.navy));
 let reads=0;
 const plan=form.layout.plan;
 form.layout.plan={...plan,toJSON(){reads++;return plan}};
 const known={form,lod:'near',side:'ally'},snapshot=[known];
 layer.configure(snapshot,1,snapshot);
 const first=reads;
 assert.ok(first>0);
 layer.configure([{...known}],1,snapshot);
 assert.equal(reads,first);
 assert.equal(layer.models,1);
 layer.configure([{...known,observationLevel:'shadow'}],1,snapshot);
 assert.equal(layer.models,0);
 assert.equal(reads,first);
 layer.configure([{...known,lod:'far'}],1,snapshot);
 assert.equal(layer.models,0);
 layer.configure(snapshot,1,[...snapshot]);
 assert.ok(reads>first);
 assert.equal(layer.models,1);
 layer.dispose();
});

test('submarine and tracked ships retain their domain at the surface and in legacy replays',()=>{
 const root=new T.Group(),layer=unitLayer(root,[]);
 for(const [domain,kind] of [['submarine','sub'],['land','crawler']]){
  const u=specimen('navy',{...defaults.navy,domain});
  const f=gazeForm(u);
  assert.equal(f.kind,kind);
  if(kind==='sub')assert.deepEqual(gazeForm({...u,underwater:true,depth:11}),f);
  const {plan,...legacy}=f.layout;
  for(const layout of [f.layout,legacy])for(const lod of ['near','medium','far']){
   layer.configure(['ally','enemy'].map(side=>({form:{...f,layout},side,lod})));
   layer.begin();layer.set(0,new T.Vector3(),1);layer.set(1,new T.Vector3(4,0,0),1);layer.finish();
   const items=root.children.filter(m=>m.visible);assert.equal(items.length,1);
   const {geometry:g,material,count}=items[0];assert.equal(count,2);
   g.computeBoundingBox();const {min,max}=g.boundingBox;
   if(kind==='crawler'){
    // Both suspended track runs must clear the ground, including the keel.
    assert.ok(min.y>=0);
    if(lod==='near'){
     const p=g.attributes.position,skids=new Set();
     for(let i=0;i<p.count;i++)if(p.getY(i)===0)skids.add(Math.sign(p.getX(i))+':'+Math.sign(p.getZ(i)));
     assert.equal(skids.size,4);
    }
   }else if(lod==='near'){
    assert.ok(min.y<-.3&&max.y>.57);
   }
   if(lod==='near'){
    assert.equal(g.userData.fieldModel,'navy');
    assert.ok(material.userData.appearance);
   }
  }
  layer.configure([{form:f,lod:'near',observationLevel:'classified'}]);
  layer.begin();layer.set(0,new T.Vector3(),1);layer.finish();
  assert.equal(layer.models,0);
 }
 layer.dispose();
});

test('a future casualty shares the live batch and the sea cut is per hull and reversible',()=>{
 const form=gazeForm(specimen('navy',defaults.navy));
 for(const lod of ['near','medium','far']){
  const root=new T.Group();
  const rows=['intact','sunk'].map(status=>({form,lod,side:'enemy',heading:0,status,beforeStatus:'intact'}));
  const layer=unitLayer(root,rows,{fadeSunk:false,waterline:true});
  const hull=root.children.find(m=>m.geometry.attributes.amaWater);
  assert.ok(hull,lod);
  const draw=loss=>{
   layer.begin();layer.set(0,new T.Vector3(),1);
   layer.set(1,new T.Vector3(4,0,0),1,0,false,0,loss);layer.finish();
   assert.equal(hull.count,2);
   assert.equal(hull.material.opacity,1);
   if(lod==='near')assert.equal(hull.material.transparent,false);
   const cut=hull.geometry.attributes.amaWater;
   assert.equal(cut.getX(0),0);
   return cut.getX(1);
  };
  assert.equal(draw(null),0);
  assert.ok(draw({mode:'surface',vertical:1,ash:.6})>0);
  assert.equal(draw(null),0);
  if(lod==='near')assert.equal(hull.geometry.attributes.amaSoot.getX(1),0);
  layer.dispose();
 }
});

test('field paint preserves the Three colour initializer for transparent legacy replays',()=>{
 const root=new T.Group(),form=gazeForm(specimen('navy',defaults.navy));
 const layer=unitLayer(root,[{form,lod:'near',side:'ally',status:'sunk',beforeStatus:'intact'}]);
 const hull=root.children.find(m=>m.geometry.userData.fieldModel);
 assert.equal(hull.material.transparent,true);
 const shader={...T.ShaderLib.lambert,uniforms:{}};
 hull.material.onBeforeCompile(shader);
 assert.match(shader.vertexShader,/#include <color_vertex>/);
 layer.dispose();
});
