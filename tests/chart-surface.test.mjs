import test from 'node:test';
import assert from 'node:assert/strict';
import {chartAnchor,chartSample,chartInput,chartOutput} from '../tactical-map/chart-surface.js';

test('The existing flat view and non-focus maps keep native positions',()=>{
  assert.deepEqual(chartInput({}, {clientX:13,clientY:87}),{x:13,y:87});
  assert.deepEqual(chartOutput({},33,40),{x:33,y:40});
  assert.deepEqual(chartSample(-.4,.6,0),{x:-.4,y:.6});
});

test('Chart, picking and external annotations agree at all curvature settings',()=>{
  for(let step=0;step<=135;step+=5)for(let i=-20;i<=20;i++)for(let j=-20;j<=20;j++){
    const x=i/20,y=j/20,s=step/100;
    const p=chartSample(x,y,s),q=chartAnchor(p.x,p.y,s);
    assert.ok(Math.abs(p.x)<=1&&Math.abs(p.y)<=1);
    assert.ok(Math.hypot(q.x-x,q.y-y)<1e-6);
    if(Math.abs(x)===1)assert.equal(p.x,x);
    if(Math.abs(y)===1)assert.equal(p.y,y);
    assert.ok(Math.abs(x-p.x)<=.094*s+1e-10&&Math.abs(y-p.y)<=.146*s+1e-10);
  }
});

test('Depth recedes toward the far shore and bends the chart away from the centre',()=>{
  assert.ok(chartAnchor(.45,-.55).x<chartAnchor(.45,.55).x);
  assert.ok(chartAnchor(.85,.36).y<chartAnchor(0,.36).y);
  assert.deepEqual(chartAnchor(0,0),{x:0,y:0});
});
