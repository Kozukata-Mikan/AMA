import test from 'node:test';
import assert from 'node:assert/strict';
import {setLanguage} from '../js/locale.js';
import {refreshCard} from '../tactical-map/station-glass.js';

test('the card indicator follows compact editor tabs, language changes and aircraft hosts',t=>{
 t.after(()=>setLanguage('ja'));
 const vars=new Map();
 const node={style:{setProperty:(k,v)=>vars.set(k,v)},dataset:{},classList:{toggle(){}}};
 const card={id:'A',shownUnit:'A',root:node,tabs:node,tab:'区画'};
 const tabs=['概要','装備','区画'];
 const refresh=()=>refreshCard(card,{},tabs,null,()=>true);
 setLanguage('en');refresh();
 assert.equal(node.dataset.plateKey,'reference');
 assert.equal(vars.get('--tab-start'),'70%');
 assert.equal(vars.get('--tab-span'),.30);
 tabs.push('航空');card.tab='航空';refresh();
 assert.equal(vars.get('--tab-start'),'79%');
 assert.equal(vars.get('--tab-span'),.21);
 const print=vars.get('--card-print');
 setLanguage('zh');refresh();
 assert.equal(vars.get('--tab-start'),'75%');
 assert.equal(vars.get('--tab-span'),.25);
 assert.equal(vars.get('--card-print'),print);
});
