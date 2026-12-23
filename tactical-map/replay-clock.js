// Preserve a legible launch, detonation and debris frame even if a driver stalls.
// Only automatic playback uses this clock. Seeking stays exact.
export function advanceReplay(elapsed,delta,gaze=false,reduced=false,beam=false){
 const next=Math.min(2300,elapsed+Math.max(0,delta));
 if(reduced||next-elapsed<75)return next;
 const cues=gaze?(beam?[170,855,1090,1280,1370,1580]:[170,1280,1370,1580]):[303,1260,1370,1580];
 for(const cue of cues)if(elapsed<cue&&next>cue+48)return cue;
 return next;
}
