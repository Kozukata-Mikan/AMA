import {test} from 'node:test';
import assert from 'node:assert/strict';
import {passagePose} from './passage.js';

test('polar flythrough starts on the menu frame and stays above the ice',()=>{
 const start=passagePose(0),end=passagePose(1);
 assert.deepEqual(passagePose(-1),start);
 assert.deepEqual(passagePose(2),end);
 assert.ok(start.z>10*end.z && end.z>0);
 let previous=start;
 for(let frame=1;frame<=240;frame++){
  const at=passagePose(frame/240);
  assert.ok(at.z<previous.z&&at.y>2&&Math.abs(at.x-previous.x)<1);
  previous=at;
 }
 assert.ok(passagePose(.5).y<start.y && passagePose(.5).y<end.y);
 assert.ok(start.z-passagePose(.001).z<.01);
 assert.ok(passagePose(.999).z-end.z<.01);
});
