import {playOrbit} from './orbit-player.js?v=5913';
let player;
self.onmessage=({data})=>{
 if(data.canvas)player=playOrbit(data,phase=>self.postMessage(phase));
 else if(data.ready)player?.ready();
};
