// One short interruption for the lettering. No copy of the menu, canvas
// readback or full-screen filter. The seascape keeps its own animation clock.
import {intensity} from '../tactical-map/visual-settings.js?v=5920';

let pending;
export function signalStrength(){
  if(document.hidden||matchMedia('(prefers-reduced-motion: reduce)').matches)return 0;
  try{if(localStorage.getItem('ama.signal')==='off')return 0}catch{}
  return intensity();
}

export function cancelTuning(){
  if(!pending)return false;
  const last=pending;
  pending=null;
  last.node.classList.remove('signal-out');
  return true;
}

// The classes only live for the animation. Cancelling a previous one must
// never finish an obsolete navigation or hide the currently focused item.
function play(node,phase,amount,finish){
  node.style.setProperty('--signal-amount',amount);
  node.classList.add(phase);
  const fx=node.getAnimations?.().find(a=>a.animationName===phase);
  const clear=()=>{
    if(fx&&node.getAnimations().some(a=>a.animationName===phase&&a!==fx))return;
    node.classList.remove(phase);
    if(!node.matches('.signal-in,.signal-out'))node.style.removeProperty('--signal-amount');
    finish?.();
  };
  if(fx)fx.finished.then(clear,clear);
  else clear();
}

export function receive(node){
  const amount=signalStrength();
  if(amount&&node&&!node.hidden)play(node,'signal-in',amount);
}

export function tune(button,commit,wholeList=false){
  if(pending?.button===button)return;
  cancelTuning();
  const amount=signalStrength();
  if(!amount){commit();return}
  const node=wholeList?button.closest('.choices'):button;
  const request=pending={node,button};
  node.classList.remove('signal-in');
  play(node,'signal-out',amount,()=>{
    if(request!==pending)return;
    pending=null;
    if(button.isConnected&&!button.closest('[hidden]')&&!document.querySelector('dialog[open]'))commit();
  });
}

window.addEventListener('pagehide',cancelTuning);
