import {thoughtsEnabled,intensity} from './visual-settings.js?v=5930r49';
const lines = [
  '…?', '愛してる', "If I hadn't killed you, would I have died ?", 'おやすみ',
  'Ah, all is ash now，Everything,This world of mine.', '祈りを、祈りを',
  'My war will last……', '月は、かくも美しい……', 'Everyone must feel the same way, right? Mm.',
  'そのまま何も言わないで', "Orange, isn't it.……war.", '雨水とともに、流れ去った'
];

// Independent of the simulation dice. One shuffled cycle, no growing timer queue.
export function thoughtSequence(random) {
  const order = lines.slice();
  for(let i=order.length-1;i>0;i--){
    const j=Math.floor(random()*(i+1));
    [order[i],order[j]]=[order[j],order[i]];
  }
  return order;
}

function mount(){
  const root=document.createElement('div');
  if(!thoughtsEnabled()){
    root.className='quiet-wait';root.textContent='推演中…';root.setAttribute('role','status');
    document.body.append(root);return root;
  }
  root.style.setProperty('--thought-strength',intensity());
  root.className='phase-thoughts';
  root.setAttribute('aria-hidden','true');
  const add=(tag,text)=>{
    const el=document.createElement(tag);
    el.textContent=text;
    root.append(el);
    return el;
  };
  add('b','Is that right？');
  const entropy=crypto.getRandomValues(new Uint32Array(32));
  let cursor=0;
  const random=()=>entropy[cursor++]/4294967296;
  const lanes=random()<.5?[49,21,74]:[49,74,21];
  thoughtSequence(random).forEach((line,i)=>{
    const el=add('i',line);
    el.style.setProperty('--at',(i*1.15+0.85)+'s');
    el.style.top=lanes[i%3]+'%';
    el.style.left=(34+32*random())+'%';
    el.style.setProperty('--drift',i%2?'3vw':'-3vw');
    if(line.startsWith('Ah,')||line.startsWith('雨水'))el.style.fontWeight='bold';
  });
  add('small','推演中');
  document.body.append(root);
  return root;
}

export function withPhaseThoughts(store,show=mount){
  const api=Object.create(store);
  for(const key of ['beginMovement','resolveMovement','settleAttackPhase','finishSpecialPhase','finishTurn','recoverBlockedCommand']){
    Object.defineProperty(api,key,{value:async(...args)=>{
      let overlay;
      const timer=setTimeout(()=>{overlay=show()},2000);
      try{return await store[key](...args)}
      finally{clearTimeout(timer);overlay?.remove()}
    }});
  }
  return api;
}
