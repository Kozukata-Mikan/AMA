// Self-contained, offline study. No campaign, catalogue or external art embedded.
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {build} from 'esbuild';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('./',import.meta.url)));
const b=(await build({absWorkingDir:process.cwd(),entryPoints:['study-ui.js'],bundle:true,format:'iife',minify:true,legalComments:'inline',write:false})).outputFiles[0].text;
const html=read('study.html','utf8').replace('<!--STUDY-->',()=>'<script>'+b.replace(/<\/script/gi,'<\\/script')+'</script>');
write(process.argv[2]??'/tmp/study.html',html+'\n<!-- '+read('../../THREE-LICENSE.txt','utf8')+' -->');
