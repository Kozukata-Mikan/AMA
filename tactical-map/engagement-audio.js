// Procedural receiver and impact cues. A single reusable noise buffer and a
// minimum interval prevent mass salvos from creating hundreds of audio nodes.
export function receiverAudio(){
 let active=true,ctx,out,noise;
 function unlock(){
  if(!active||!globalThis.AudioContext)return;
  try{
   if(!ctx){
    ctx=new AudioContext();out=ctx.createGain();out.gain.value=.32;out.connect(ctx.destination);
    noise=ctx.createBuffer(1,ctx.sampleRate*1.3,ctx.sampleRate);
    const data=noise.getChannelData(0);
    for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
   }
   if(ctx.state==='suspended')ctx.resume().catch(()=>{});
  }catch{/* Silent playback remains available. */}
 }
 function fx(a,b,d,v,rough=false){
  if(!active||!out||ctx.state!=='running')return;
  const now=ctx.currentTime,g=ctx.createGain(),o=rough?ctx.createBufferSource():ctx.createOscillator();
  g.gain.setValueAtTime(.00001,now);g.gain.exponentialRampToValueAtTime(v,now+.008);
  g.gain.exponentialRampToValueAtTime(.00001,now+d);
  if(rough){
   o.buffer=noise;
   const f=ctx.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(a,now);f.frequency.exponentialRampToValueAtTime(b,now+d*.6);
   o.connect(f).connect(g);
  }else{o.frequency.setValueAtTime(a,now);o.frequency.exponentialRampToValueAtTime(b,now+d*.56);o.connect(g)}
  g.connect(out);o.start();o.stop(now+d+.01);
 }
 function cue(type){
  switch(type){
   case 'signal':fx(530,5900,.39,.18,true);fx(135,41,.47,.22);break;
   case 'open':case 'result':fx(type==='open'?144:172,45,.51,.48);fx(3340,680,.22,.28,true);fx(1160,804,.34,.055);break;
   case 'ray':fx(1450,71,.53,.21);fx(7800,220,.5,.4,true);break;
   case 'water':fx(1450,210,.74,.35,true);fx(5200,1150,1.08,.12,true);break;
   case 'rocket':fx(5090,920,1.18,.49,true);fx(84,130,1.18,.17);break;
   case 'hit':fx(137,37,.91,.53);fx(2980,89,.91,.71,true);break;
   case 'fire':fx(203,37,.48,.2);fx(2980,89,.54,.33,true);break;
  }
 }
 return {unlock,cue,get enabled(){return active},
  toggle(){active=!active;if(active)unlock();if(out)out.gain.value=active?.32:0},
  destroy(){ctx?.close().catch(()=>{});ctx=out=noise=null}};
}

export function audioTrack(plan,byId){
 const cues=[];
 for(const shot of plan.shots){
  const {start,arrival}=shot.timing??{};
  if(!Number.isFinite(start)||!Number.isFinite(arrival))continue;
  const ray=shot.kind==='ray';
  if(!shot.skipFlash&&!shot.reentry)cues.push([start+(ray?(arrival-start)*.46:0),ray?'ray':shot.large?'rocket':shot.underwater?'water':'fire']);
  if(!shot.pendingImpact){
   if(shot.hits||shot.blast)cues.push([arrival,'hit']);
   else if(byId.get(shot.targetId)?.branch==='navy')cues.push([arrival,'water']);
  }
 }
 cues.sort((a,b)=>a[0]-b[0]);
 let cursor=0,last=-Infinity;
 return (audio,start,end)=>{
  if(!audio.enabled)return;
  while(cursor>0&&cues[cursor-1][0]>start)cursor--;
  if(start<last)last=-Infinity;
  while(cursor<cues.length&&cues[cursor][0]<=end){
   const [at,kind]=cues[cursor++];
   if(at<start||at-last<(kind==='fire'?150:84))continue;
   last=at;audio.cue(kind)
  }
 };
}
