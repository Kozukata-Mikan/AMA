import test from 'node:test';
import assert from 'node:assert/strict';
import {orbiterMesh} from './build-orbiter.mjs';
import {raster as viewerRaster} from './software-3d.js';
import {points,faces,paint,signal,raster} from '../../tactical-map/orbit-mesh.js';

test('orbiter retains the viewer mesh, field finish and software depth kernel',()=>{
 const compiled={points,faces,paint,signal};
 assert.deepEqual(compiled,orbiterMesh(),'Run node prototype/terrain/build-orbiter.mjs');
 const source=f=>f.toString().replaceAll('\r\n','\n');
 assert.equal(source(raster),source(viewerRaster));
 assert.ok(faces.length>0&&faces.length<=300);
 assert.ok(points.every(v=>v.every(Number.isFinite)));
 for(const [i,j,k,role] of faces)assert.ok(points[i]&&points[j]&&points[k]&&paint[role]);
});
