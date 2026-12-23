import test from "node:test";
import assert from "node:assert/strict";
import {attackFocus,drawAttackPlanLines} from "../tactical-map/attack-plan-lines.js";

const row = (instanceId, x, y, own=false, level="identified") => ({
  u:{instanceId,x,y,observationOwn:own,observationLevel:level}, z:0
});
const rows = [row("a",0,0,true), row("a2",0,10,true), row("b",150,0),
  row("c",140,30), row("unknown",200,0,false,"shadow"),
  {...row("lost",100,0),lost:true}, {...row("locked",20,30),locked:true}];
const line = Object.freeze({actorId:"a",from:{x:0,y:0,z:0},to:{x:150,y:0,z:0},curved:true});
const plans = Object.freeze([line]);
const idle = {activeIds:new Set()};
test("saved attack remains visible when idle, focused from either endpoint, and respects selected-only", () => {
  assert.deepEqual(attackFocus(plans,rows,idle).records,plans);
  assert.equal(attackFocus(plans,rows,idle).primary,undefined);
  assert.deepEqual(attackFocus(plans,rows,{...idle,onlySelected:true}).records,[]);
  for (const selection of [{actorId:"a"},{selectedId:"b"},{activeIds:new Set(["a"])}]) {
    const displayed = attackFocus(plans,rows,{...idle,...selection,onlySelected:true});
    assert.equal(displayed.primary,line);
    assert.deepEqual(displayed.records,plans);
  }
});

test("formation previews reuse existing curved paths and skip unavailable contacts", () => {
  const draft = {actor:"a",id:"b",actors:["a","a2","b","a2","hidden"],
    targets:["c","b","unknown","lost","locked","a","hidden"]};
  const focus = attackFocus(plans,rows,{...idle,draft});
  assert.equal(focus.primary,line);
  assert.deepEqual(focus.records.map(l=>[l.actorId,l.to.x]),[["a",150],["a2",150],["a",140]]);
  assert.equal(plans.length,1);
  for (const id of ["unknown","locked","lost","hidden","a2"]) {
    assert.deepEqual(attackFocus([],rows,{...idle,draft:{...draft,id}}).records,[]);
  }
});

test("warm vector retains screen-space margins, three ticks and world bearing across zoom", t => {
  const node = () => ({attrs:{},children:[],append(n){this.children.push(n)},setAttribute(k,v){this.attrs[k]=v}});
  const before = globalThis.document;
  globalThis.document = {createElementNS:node};
  t.after(()=>{if(before)globalThis.document=before;else delete globalThis.document});
  const primary = {...line,curved:false};
  for(const scale of [2,5]) {
    const layer = node();
    const box = drawAttackPlanLines(layer,[primary],(x,y)=>({x,y}),{scale,primary});
    const [stroke,arrow,text] = layer.children[0].children;
    const coords = stroke.attrs.d.split(" ");
    assert.ok(Math.abs(Number(coords[1])*scale-39)<.001);
    assert.ok(Math.abs((150-Number(coords[4]))*scale-56)<.001);
    assert.equal(arrow.attrs.d.match(/M /g).length,4);
    assert.equal(text.textContent,"090°   /   150.0 格");
    assert.ok(box.w>130);
  }
});
