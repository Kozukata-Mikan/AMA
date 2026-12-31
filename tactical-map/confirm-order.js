import {locale,t} from '../js/locale.js';
const copy={
 disband:['解散编队','編隊の解除','Disband formation'],
 create:['创建编队','編隊の作成','Create formation'],
 move:['确认移动','移動の確認','Resolve movement'],
 sequence:['连续结算','連続処理','Resolve in sequence'],
 attack:['结算本次攻击','攻撃の処理','Resolve attacks'],
 special:['处理特殊阶段','特殊処理','Resolve effects'],
 end:['结束回合','ラウンド終了','End round'],
 interrupt:['中止支援','支援の中止','Stop support'],
 cancelPlan:['取消计划','計画の取消','Cancel plan'],
 confirm:['确认','確認','Confirm'],
 cancel:['取消','キャンセル','Cancel']
};
const label=k=>copy[k][locale==='zh'?0:locale==='en'?2:1];
let asking=false;
export async function confirmOrder(key,message){
 if(asking)return false;
 if(typeof document==='undefined'||!document.body?.classList.contains('cd')||typeof HTMLDialogElement==='undefined')return window.confirm(message);
 asking=true;
 const dlg=document.createElement('dialog');dlg.id='field-ask';dlg.translate=false;
 dlg.setAttribute('aria-labelledby','fx-question');dlg.setAttribute('aria-describedby','fx-sub');
 dlg.innerHTML=`<section class="fx-call">
  <div class="fx-mark" aria-hidden="true"><svg viewBox="-30 -30 60 60"><path d="M0-26 V-18 M-26 0 H-18 M18 0H26 M0 18V26 M-19-6A20 20 0 0 1 -6-19 M6-19A20 20 0 0 1 19-6 M19 6A20 20 0 0 1 6 19 M-6 19A20 20 0 0 1-19 6"/><path fill="currentColor" d="M-4 0 0-13 4 0 0 13Z"/></svg></div>
  <div class="fx-question"><i class="fx-arm"></i><h2 id="fx-question"></h2><i class="fx-arm"></i></div>
  <p id="fx-sub"></p>
  <div class="fx-actions"><button type="button" value="ok"></button><button type="button" value="cancel" autofocus></button></div>
 </section>`;
 dlg.querySelector('h2').textContent=label(key);
 dlg.querySelector('p').textContent=t(message);
 dlg.querySelector('button').textContent=label('confirm');
 dlg.querySelector('[value=cancel]').textContent=label('cancel');
 let done=false;
 const result=new Promise(resolve=>{
   function finish(v){
    if(done)return;
    done=true;dlg.classList.add('fade');
    const end=()=>{if(dlg.open)dlg.close();dlg.remove();asking=false;resolve(v)};
    if(!dlg.open||document.documentElement.dataset.motion==='off'||document.documentElement.hasAttribute('data-glass-quiet')||matchMedia('(prefers-reduced-motion: reduce)').matches)end();else setTimeout(end,128)
   }
   dlg.addEventListener('click',e=>{const b=e.target.closest('button');if(b)finish(b.value==='ok');else if(e.target===dlg)finish(false)});
   dlg.onclose=()=>finish(false);
   dlg.oncancel=e=>{e.preventDefault();finish(false)};
   dlg.onkeydown=e=>{e.stopPropagation();if(e.key==='Escape'){e.preventDefault();finish(false)}else if(/^Arrow(Left|Right)$/.test(e.key)){e.preventDefault();dlg.querySelector('button:not(:focus)')?.focus()}}
 });
 document.body.append(dlg);
 try{dlg.showModal()}catch{asking=false;dlg.remove();return window.confirm(message)}
 return result;
}
