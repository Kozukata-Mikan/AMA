import test from 'node:test';
import assert from 'node:assert/strict';
import {glassMotion} from '../tactical-map/glass-motion.js';
test('glass responds on both axes, reverses, then settles exactly without drift',()=>{
 const m=glassMotion();
 assert.equal(m.moving,false);
 m.pan(.25,-.25);m.advance(100);
 assert.ok(m.x>.7&&m.y<-.7);
 m.pan(-.25,.25);m.advance(100);
 assert.ok(m.x<-.6&&m.y>.6);
 m.pan(0,0);m.advance(140);
 assert.ok(Math.abs(m.x)<.13&&Math.abs(m.y)<.13);
 m.advance(500);
 assert.deepEqual([m.x,m.y,m.moving],[0,0,false]);
});
test('glass is stable on a dropped frame, bounded over long pans and can be stopped',()=>{
 const a=glassMotion(),b=glassMotion();
 for(const m of [a,b])m.pan(50,-80);
 for(let i=0;i<10;i++)a.advance(12);
 b.advance(120);
 assert.ok(Math.abs(a.x-b.x)<1e-9&&Math.abs(a.y-b.y)<1e-9);
 assert.ok(a.x<1.12&&a.y> -1.12);
 a.advance(5000);
 assert.deepEqual([a.x,a.y,a.moving],[1,-1,false]);
 b.reset();assert.deepEqual([b.x,b.y,b.moving],[0,0,false]);
});
