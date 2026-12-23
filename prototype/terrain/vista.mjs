import {build} from 'esbuild';
import {readFile,writeFile} from 'node:fs/promises';
const bundle=await build({entryPoints:['vista.js'],bundle:true,format:'iife',minify:true,write:false});
const license=await readFile('node_modules/three/LICENSE','utf8');
await writeFile(process.argv[2]||'AMA-5.6.html',(await readFile('vista.html','utf8')).replace('/*bundle*/',()=> '/*'+license+'*/'+bundle.outputFiles[0].text.replace(/<\/script/gi,'<\\/script')));
