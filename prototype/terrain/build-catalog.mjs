import {build} from 'esbuild';
import {fileURLToPath} from 'node:url';
await build({
  absWorkingDir:fileURLToPath(new URL('.',import.meta.url)),
  entryPoints:['catalog-preview.js'],
  bundle:true,minify:true,format:'esm',
  outfile:'../../tactical-map/catalog-preview.js'
});
// Shared by the worker and the idle-callback fallback. Never ship an import
// of bare 'three' to the browser or to an installed ama:// app.
await build({
  absWorkingDir:fileURLToPath(new URL('.',import.meta.url)),
  entryPoints:['bake-raster.js'],
  bundle:true,minify:true,format:'esm',
  outfile:'../../tactical-map/plate-raster.js'
});
