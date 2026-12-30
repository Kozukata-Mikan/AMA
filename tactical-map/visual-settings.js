// Display preferences are device-local. Never write them to the scenario or saves.
export const tiers = Object.freeze({
 low:{cells:96,traces:100,signals:40,beams:18,pixels:1600000},
 standard:{cells:190,traces:320,signals:100,beams:60,pixels:3100000},
 high:{cells:288,traces:640,signals:180,beams:100,pixels:5000000}
});
function read(key, fallback){
 try{return localStorage.getItem('ama.'+key)??fallback}catch{return fallback}
}
export function qualityTier(){
 const id=read('quality','standard');
 return Object.hasOwn(tiers,id)?id:'standard';
}
export function setQualityTier(id){
 if(!Object.hasOwn(tiers,id))return false;
 try{localStorage.setItem('ama.quality',id);return true}catch{return false}
}
// Animation targets are independent of the visual quality budget.
export function gazeFrameRate(){
 const value=read('gazeFrameRate','auto');
 if(value==='display')return value;
 return ['30','60','120'].includes(value)?Number(value):'auto';
}
export const gazeCompatibility=()=>read('gazeCompatibility','off')==='on';
export function intensity(){
 const n=Number(read('intensity','70'));
 return Number.isFinite(n)?Math.min(100,Math.max(0,n))/100:.7;
}
export const receiverStrength=()=>read('crt','on')==='off'?0:intensity();
export const thoughtsEnabled=()=>read('thought','on')!=='off'&&intensity()>0;
export function mountPreferences(refresh){
 const field=document.getElementById('renderSettings');
 const range=field.querySelector('#effectStrength'),out=field.querySelector('output');
 range.value=Math.round(intensity()*100);
 out.value=range.value+'%';
 const rate=field.querySelector('#gazeFrameRate');
 rate.value=String(gazeFrameRate());
 rate.onchange=()=>save('gazeFrameRate',rate.value);
 for(const [id,key] of [['gazeCompatibility','gazeCompatibility'],['gazeForms','forms'],['gazeCRT','crt'],['gazeGlint','gazeGlint'],['signalEnabled','signal'],['thoughtEnabled','thought']]){
   const input=field.querySelector('#'+id);
   input.checked=id==='gazeCompatibility'?gazeCompatibility():read(key,'on')!=='off';
   input.onchange=()=>save(key,input.checked?'on':'off');
 }
 range.oninput=()=>{out.value=range.value+'%';save('intensity',range.value)};
 function save(key,value){
   try{localStorage.setItem('ama.'+key,value)}catch{}
   refresh(key==='forms');
 }
}
export function limitSignals(map,count){
 if(map.size<=count)return map;
 const result=new Map();
 for(const [key,val] of map){result.set(key,val);if(result.size>=count)break}
 return result;
}
