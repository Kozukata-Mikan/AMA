import {locale} from '../js/locale.js';
import {etching} from './station-glass.js?v=5930r414';

// No listeners on counters or catalogue rows. A single observer drives the
// six-tab rail, also when it is opened via shortcuts or a search result.
const sections={operation:'progress',terrain:'reference',units:'units',
  formations:'formations',catalog:'aviation',simulation:'movement'};
const caption={zh:'编辑动效',en:'Editor motion',ja:'編集画面の動き'};
export function mountEditorMotion(){
 const editor=document.getElementById('editor'),nav=editor.querySelector('.tool-tabs');
 const root=document.documentElement,setting=document.getElementById('editorMotion');
 const field=setting.closest('fieldset'),abort=new AbortController(),opt={signal:abort.signal};
 const tabs=Array.from(nav.querySelectorAll('[role=tab]'));
 const marker=document.createElement('i');
 marker.className='em-track';
 marker.setAttribute('aria-hidden','true');
 nav.append(marker);
 const sync=()=>{root.dataset.motion=setting.checked?'on':'off'};
 function localize(){
   setting.nextElementSibling.textContent=caption[locale]||caption.ja;
 }
 localize();
 field.hidden=false;
 try{setting.checked=localStorage.getItem('ama.editorMotion')!=='off'}catch{}
 sync();
 setting.addEventListener('change',()=>{
   try{localStorage.setItem('ama.editorMotion',setting.checked?'on':'off')}catch{}
   sync();
 },opt);
 window.addEventListener('storage',e=>{
   if(e.key==='ama.editorMotion'||e.key===null){setting.checked=e.newValue!=='off';sync()}
 },opt);
 document.addEventListener('ama-language',localize,opt);
 function update(){
   const index=tabs.findIndex(n=>n.getAttribute('aria-selected')==='true');
   marker.hidden=index<0;
   if(index<0)return;
   const name=tabs[index].id.slice('tool-tab-custom-'.length);
   if(name===editor.dataset.etch)return;
   editor.dataset.etch=name;
   marker.style.setProperty('--em-slot',index%3);
   marker.style.setProperty('--em-col',index);
   marker.style.setProperty('--em-row',Math.floor(index/3));
   editor.style.setProperty('--em-print',etching(sections[name]));
 }
 const observer=new MutationObserver(update);
 observer.observe(nav,{subtree:true,attributes:true,attributeFilter:['aria-selected']});
 update();
 const left=document.querySelector('.assembly-left'),right=document.querySelector('.assembly-right');
 left.style.setProperty('--em-print',etching('formations'));
 right.style.setProperty('--em-print',etching('units'));
 return ()=>{
   abort.abort();observer.disconnect();marker.remove();
   for(const n of [editor,left,right])n.style.removeProperty('--em-print');
   delete editor.dataset.etch;delete root.dataset.motion;
 };
}
