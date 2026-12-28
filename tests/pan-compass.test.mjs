import {test} from 'node:test';
import assert from 'node:assert/strict';
import {panCompass, wrapDegrees} from '../tactical-map/pan-compass.js';
import {projectDisplayPoint, setTacticalCamera} from '../tactical-map/relief-display.js';

function pointTo(dial, degrees) {
  const a=degrees*Math.PI/180;
  const point=projectDisplayPoint(150*Math.sin(a),-150*Math.cos(a));
  dial.start(0,0);
  dial.drag(500-point.x,340-point.y);
}
function settle(dial){
  for(let i=0;i<80&&dial.moving;i++)dial.advance(16);
  assert.equal(dial.moving,false);
  return Math.round(dial.heading)%360;
}

test('pan reports the ground direction of the viewport, inverse to dragging the chart',()=>{
  const dial=panCompass();
  assert.equal(dial.heading,315);
  for(const [x,y,expected] of [[-80,0,45],[0,-60,135],[80,0,225],[0,80,315]]){
    dial.start(300,300);
    dial.drag(300+x,300+y);
    assert.equal(settle(dial),expected);
  }
});

test('tiny movements accumulate, clicks and later idle frames retain the last heading',()=>{
  const dial=panCompass();
  dial.start(0,0);
  for(let x=1;x<=3;x++)assert.equal(dial.drag(x,0),false);
  assert.equal(dial.moving,false);
  dial.drag(4,0);
  assert.equal(settle(dial),225);
  dial.start(300,300);
  dial.advance(2000);
  assert.equal(dial.heading,225);
});

test('the tape takes the short arc across north in either direction',()=>{
  const dial=panCompass();
  for(const [from,to,sign] of [[357,3,1],[2,358,-1]]){
    pointTo(dial,from);settle(dial);
    pointTo(dial,to);
    const old=dial.heading;
    dial.advance(16);
    const turn=wrapDegrees(dial.heading-old+180)-180;
    assert.ok(turn*sign>0&&Math.abs(turn)<6);
    assert.equal(settle(dial),to);
  }
});

test('a continuous drag can reverse, even with reduced motion',()=>{
  const dial=panCompass();
  dial.start(0,0);
  dial.drag(-80,0);dial.advance(16,false);
  assert.equal(dial.heading,45);
  dial.drag(0,0);dial.advance(16,false);
  assert.equal(dial.heading,225);
  assert.equal(dial.moving,false);
});

test('oblique map projection is undone before reading the bearing',()=>{
  try{
    for(const [yaw,pitch] of [[0,60],[113,24],[299,87]]){
      setTacticalCamera(yaw,pitch);
      const dial=panCompass();
      for(const expected of [0,29,90,180,235,270,359]){
        pointTo(dial,expected);
        assert.equal(settle(dial),expected);
      }
    }
  }finally{setTacticalCamera(null)}
});
