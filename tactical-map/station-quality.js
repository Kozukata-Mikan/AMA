import {qualityTier} from './visual-settings.js?v=5920';

// The editor can stay mounted in an iframe while a simulation is in progress.
export function syncStationQuality(){
 const refresh=()=>{document.documentElement.dataset.stationQuality=qualityTier()};
 refresh();
 window.addEventListener('storage',refresh);
 window.addEventListener('pageshow',refresh);
 document.addEventListener('change',event=>{
   if(event.target.id==='qualityTier')refresh();
 });
}
