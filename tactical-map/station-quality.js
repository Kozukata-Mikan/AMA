import {qualityTier} from './visual-settings.js?v=5930r3s';

// The editor can stay mounted in an iframe while a simulation is in progress.
export function syncStationQuality(){
 const refresh=()=>{document.documentElement.dataset.stationQuality=qualityTier()};
 refresh();
 window.addEventListener('storage',event=>{
   if(event.key===null||event.key==='ama.quality')refresh();
 });
 window.addEventListener('pageshow',refresh);
}
