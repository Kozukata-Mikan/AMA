// Project existing Japanese display strings onto the selected language.
// Leave form values, catalog records, save identifiers and event targets intact.
import {locale,t,setLanguage} from './locale.js';

const originals=new WeakMap();
const attributes=['title','aria-label','aria-description','placeholder','alt','label','data-tip','data-tooltip'];
const ignore='script,style,textarea,code,pre[translate=no],[translate=no],[contenteditable=true],.ama-home,.home-dialog,[data-home-link]';
function localize(node,key,input,write){
  let record=originals.get(node);
  const old=record?.[key];
  const source=old&&old.output===input?old.source:input;
  const output=t(source);
  if(input===output)return;
  if(!record){record=Object.create(null);originals.set(node,record)}
  record[key]={source,output};
  write(output);
}
export function sourceText(node){
  if(!node)return '';
  const text=node.firstChild;
  const pair=text&&originals.get(text)?.text;
  return pair&&pair.output===node.textContent?pair.source:node.textContent;
}
function apply(node){
  if(node.nodeType===3){
    const el=node.parentElement;
    if(!el||!node.data.trim())return;
    localize(node,'text',node.data,value=>{
      // Without a value attribute, an option uses its caption as its value.
      if(el.localName==='option'&&!el.hasAttribute('value'))el.value=el.value;
      node.data=value;
    });
  }else if(node.nodeType===1){
    for(const key of attributes){
      const value=node.getAttribute(key);
      if(value)localize(node,key,value,localized=>node.setAttribute(key,localized));
    }
  }
}
function scan(root){
  if(!root.isConnected)return;
  const el=root.nodeType===1?root:root.parentElement;
  if(!el||el.closest(ignore))return;
  apply(root);
  if(!root.firstChild)return;
  const walk=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,{
    acceptNode:n=>n.nodeType===1&&n.matches(ignore)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT
  });
  for(let node=walk.nextNode();node;node=walk.nextNode())apply(node);
}
function install(){
  const observer=new MutationObserver(changes=>{
    const roots=new Set();
    for(const change of changes){
      if(change.type==='attributes'){
        if(change.target.isConnected&&!change.target.closest(ignore))apply(change.target);
      }else if(change.type==='characterData')roots.add(change.target);
      else for(const node of change.addedNodes)roots.add(node);
    }
    for(const root of roots)if(!roots.has(root.parentNode))scan(root);
    // Our writes only touch text nodes, option values or the listed metadata.
    observer.takeRecords();
  });
  function refresh(){
    observer.disconnect();
    scan(document.documentElement);
    if(locale!=='ja')observer.observe(document.documentElement,{
      subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attributes
    });
  }
  document.addEventListener('ama-language',refresh);
  if(locale!=='ja')refresh();
  // Same-origin editor frames remain mounted while changing language.
  window.amaSetLanguage=setLanguage;
  window.amaTranslate=t;
  for(const name of ['alert','confirm','prompt']){
    const native=window[name];
    if(typeof native==='function')window[name]=(message,...args)=>native.call(window,t(message),...args);
  }
}
if(typeof document!=='undefined'&&typeof MutationObserver==='function'&&document.documentElement?.nodeType===1)install();
