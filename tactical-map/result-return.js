import {entryMotion} from './arrival.js?v=5930r49';
import {signalStrength} from '../js/menu-signal.js?v=5925';

// There are three owners of the active simulation: the offline preview, the
// live editor frame, or the browser/Electron window itself. Only the owner
// switches pages. The save has already been committed by the simulation.
function goHome(signal){
 if(window.amaLeaveResult){window.amaLeaveResult(signal);return}
 try{
   if(parent!==window&&parent.amaReturnHome?.(window,signal))return;
 }catch{/* A foreign embedding page cannot navigate the app. */}
 const home=new URL('../index.html',document.baseURI);
 if(signal)home.hash='reception';
 location.replace(home.href);
}

export function confirmResult(dialog,plate){
 if(!dialog.open||dialog.hasAttribute('aria-busy'))return;
 dialog.setAttribute('aria-busy','true');
 plate.inert=true;
 const prevent=e=>e.preventDefault();
 dialog.addEventListener('cancel',prevent);
 let finished=false;
 const finish=()=>{
   if(finished||!dialog.open)return;
   finished=true;
   clearTimeout(timer);
   try{goHome(amount)}
   catch{
     // Keep the chart and the record accessible if navigation is denied.
     dialog.classList.remove('cr-leaving');
     dialog.removeAttribute('aria-busy');
     dialog.removeEventListener('cancel',prevent);
     plate.inert=false;
     dialog.querySelector('.cr-confirm').focus();
   }
 };
 const mode=entryMotion(),amount=mode?signalStrength():0;
 let timer;
 if(!amount){finish();return}
 const duration=mode==='short'?250:540;
 dialog.style.setProperty('--signal',amount);
 dialog.style.setProperty('--cut',duration+'ms');
 dialog.classList.add('cr-leaving');
 // Resolve even if an animation is cancelled or the window stops painting.
 const fx=plate.getAnimations?.().find(a=>a.animationName==='cr-off-air');
 if(!fx){finish();return}
 timer=setTimeout(finish,duration+140);
 fx.finished.then(finish,finish);
}
