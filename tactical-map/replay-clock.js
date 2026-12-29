// Preserve a legible launch, detonation and debris frame even if a driver stalls.
// Only automatic playback uses this clock. Seeking stays exact.
export function advanceReplay(elapsed,delta,gaze=false,reduced=false,beam=false,end=2300){
 const next=Math.min(end,elapsed+Math.max(0,delta));
 if(reduced||next-elapsed<75)return next;
 // Do not jump straight past whole waves on a stalled display.
 if(end>2300)return Math.min(next,elapsed+180);
 const cues=gaze?(beam?[170,510,665,930,1280,1370,1580]:[170,1280,1370,1580]):[303,1260,1370,1580];
 for(const cue of cues)if(elapsed<cue&&next>cue+48)return cue;
 return next;
}

// Keep deadlines on the display clock. Resetting to the *last* rendered
// timestamp costs a frame on every rounding error (e.g. 60 on a 144 Hz panel).
export function filmClock(rate){
 const interval=typeof rate==='number'&&rate>0?1000/rate:0;
 let last=null,next=0;
 return {
   reset(){last=null},
   step(now){
     if(last===null){last=now;next=now+interval;return 0}
     const spare=now+.5-next;
     if(interval&&spare<0)return 0;
     if(interval)next+=interval*(1+Math.floor(spare/interval));
     const dt=now-last;
     last=now;
     return Math.max(0,Math.min(150,dt));
   }
 }
}
