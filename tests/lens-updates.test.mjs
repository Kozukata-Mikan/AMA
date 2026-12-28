import test from 'node:test';
import assert from 'node:assert/strict';
import {opacityChange,placeCaptions} from '../tactical-map/lens-updates.js';

test('only paint-only layer edits preserve visibility, bands and interaction',()=>{
 const base={preset:'標準',navy:80,air:60,fade:42,terrain:100,flags:true,navyLock:false,level:'2'};
 const edit=patch=>opacityChange(base,{...base,...patch});
 assert.equal(edit({terrain:0}),'terrain');
 assert.equal(edit({terrain:57,navy:11,fade:87}),'symbols');
 assert.equal(edit({air:100}),'symbols');
 for(const patch of [{navy:0},{fade:0},{navyLock:true},{flags:false,air:90},{level:'3'},{'ship-surface':false},{preset:'航空戦'}]){
  assert.equal(edit(patch),null);
 }
 assert.equal(opacityChange({...base,navy:0},base),null);
 assert.equal(opacityChange({...base,'ship-surface':false},base),null);
 assert.equal(opacityChange(undefined,base),null);
});

test('caption reconciliation drops stale targets and preserves paint order without reattaching stable neighbours',()=>{
 const children=[],writes=[];
 function node(name){
  return {
   name,
   get nextSibling(){return children[children.indexOf(this)+1]??null},
   remove(){writes.push('-'+name);children.splice(children.indexOf(this),1)}
  };
 }
 const parent={insertBefore(child,before){
  writes.push('+'+child.name);
  if(children.includes(child))children.splice(children.indexOf(child),1);
  children.splice(before?children.indexOf(before):children.length,0,child);
 }};
 const [base,a,b,c,d]=['base','a','b','c','d'].map(node);
 children.push(base,a,b,c);
 const place=(...nodes)=>{
  writes.length=0;
  placeCaptions(parent,base,new Set(nodes));
  assert.deepEqual(children,[base,...nodes]);
  return writes;
 };
 assert.deepEqual(place(a,b,c),[]);
 assert.deepEqual(place(a,c),['-b']);
 assert.deepEqual(place(d,a,c),['+d']);
 assert.deepEqual(place(c,d,a),['+c']);
 assert.deepEqual(place(),['-c','-d','-a']);
 assert.deepEqual(place(b,c),['+b','+c']);
});

test('separated detachments retain the first matching anchor at both map levels',async()=>{
 const {aggregate}=await import('../tactical-map/map-levels.js');
 const path=[{id:'wing'},{id:'fleet'}];
 const rows=[];
 const at=(x,y)=>rows.push({u:{x,y,side:'ally',branch:'air',instanceId:rows.length},x,y,path});
 for(let i=0;i<40;i++)at(i*600-12600,-2000);
 // The older, more distant anchor is in a bucket searched later.
 at(48,0);at(-80,0);at(-52,0);
 for(let i=0;i<800;i++)at(i*811%1601-800,i*169%1801-900);
 function linear(teams,range){
  const groups=[];
  for(const team of teams){
   const {x,y}=team[0];
   const group=groups.find(([a])=>Math.hypot(x-a.x,y-a.y)<=range);
   if(group)group.push(...team);else groups.push([...team]);
  }
  return groups;
 }
 const wings=linear(rows.map(row=>[row]),100);
 const ids=sets=>sets.map(team=>team.map(r=>r.u.instanceId));
 assert.deepEqual(ids(aggregate(rows,1).piles.map(p=>p.rows)),ids(wings));
 assert.deepEqual(ids(aggregate(rows,0).piles.map(p=>p.rows)),ids(linear(wings,250)));
});
