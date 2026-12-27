import {word} from './focus-words.js';
// Read-only card path. No triangles, canvas, damage or camera parameters.
import {catalogForm,labels} from './catalog-form.js';
const known=new WeakMap();
export const atlas=new Map();
export function printSpec(u){
 if(!u||u.observationLevel!=='identified'||u.projectileState||!u.snapshot)return null;
 let spec=known.get(u.snapshot);
 if(!spec){
  const desc=catalogForm(u.snapshot,u.branch,u.sizeLevel);
  const views=desc&&atlas.get(desc.key);
  if(!views)return null;
  spec={key:desc.key,views,branch:u.branch,preferred:u.branch==='army'?'angle':'side'};
  known.set(u.snapshot,spec);
 }
 return spec;
}
export function drawPrint(container,spec,direction=spec?.preferred){
 const item=spec?.views[direction];
 if(!item)return false;
 const image=document.createElement('img');
 image.alt=word('图鉴剪影')+' · '+word(labels[direction]);
 image.src=item.src;image.width=item.width;image.height=item.height;image.draggable=false;
 image.dataset.faces=item.faces;image.dataset.view=direction;image.dataset.source='catalog';
 container.replaceChildren(image);
 return true;
}
