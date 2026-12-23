import {build} from 'esbuild';
import {fileURLToPath} from 'node:url';
await build({
  absWorkingDir:fileURLToPath(new URL('.',import.meta.url)),
  entryPoints:['catalog-preview.js'],
  bundle:true,minify:true,format:'esm',
  outfile:'../../tactical-map/catalog-preview.js'
});
