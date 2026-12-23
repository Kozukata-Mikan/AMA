import {build} from '../terrain/node_modules/esbuild/lib/main.js';
import {readFile,writeFile} from 'node:fs/promises';
const src='../../tactical-map/';
const license=await readFile("../terrain/node_modules/three/LICENSE","utf8");
const css=await Promise.all(['simulation-cartography','focus','battle-replay'].map(n=>readFile(src+n+'.css','utf8')));
const result=await build({entryPoints:['demo.js'],bundle:true,format:'iife',write:false,legalComments:'inline',minify:true,define:{'import.meta.url':'"file:///focus/"'},plugins:[{
 name:'inline-css',setup(b){b.onLoad({filter:/battle-replay-ui\.js$/},async({path})=>({contents:(await readFile(path,'utf8')).replace(/style.href=new URL\(.*?\);document.head.append\(style\);/,'')}))}
}]});
await writeFile(process.argv[2]||'AMA-5.3.html',(await readFile('page.html','utf8')).replace('/*shared*/',()=>css.join('\n')).replace('/*bundle*/',()=>"/*"+license+"*/\n"+result.outputFiles[0].text.replace(/<\/script/gi,'<\\/script')));
