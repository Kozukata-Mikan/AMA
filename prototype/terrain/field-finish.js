// "Sea mist" primer and stencils on gunmetal mechanics. Evening light is
// applied by the scene, never baked into the paint or the layout key.
import {tones,rgb,accent} from './study-atmosphere.js';

const olive=[['#787f6d','#515950','#9c9f88'],['#5c5b48','#48463e','#776e58'],['#7a6c5c','#554c44','#97836e']];
const graphite=[.06,.39,.07,.64,.73,.20,.42,0,.40,.18,.7];
export function paintColors(branch,side,style=0){
 const palette=tones[style].map(rgb);
 if(branch==='army')for(let k=0;k<3;k++)palette[k]=rgb(olive[style][k]);
 if(style===0)for(let i=0;i<palette.length;i++){
  const steel=rgb(branch==='army'&&i<3?olive[1][i]:tones[1][i]);
  palette[i]=palette[i].map((x,k)=>Math.round(x+(steel[k]-x)*graphite[i]));
 }
 palette[7]=rgb(accent(style,side));
 return palette;
}
