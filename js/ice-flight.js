import {flightProfile} from './flight-profile.js?v=5926c';

// The formation is part of the painted sky, independent of the final
// aircraft count. Twin vapour streams widen and merge downwind. Sample
// the title's cloud field without advancing its seeded random sequence.
export function iceFlight(c,noise){
 const plane=new Path2D(flightProfile);
 const flight=[[896,253,.63],[882,130,.74],[765,173,.95]];
 for(const [x,y,scale] of flight){
  const angle=Math.atan2(442-y,2050-x);
  c.save();
  c.translate(x,y);c.rotate(angle);
  const length=875*scale;
  for(const side of [-1,1]){
   const field=y*.23+side*7;
   // Integrate a soft, broken edge across the wake, then a narrower core.
   for(const [spread,opacity] of [[2.2,.20],[1,.56]]){
    for(let i=0;i<length;i+=2){
     const f=i/length;
     const drift=f*(16*(noise(i/119,field)-.5)+8*(noise(i/39,field)-.5));
     const radius=spread*(.66+f*(5+9*noise(i/24,field)));
     const mid=side*3.3*scale*(1-f)+drift;
     const strength=opacity*(1-f**1.35)*(.6+.65*noise(i/9,field))*(1-Math.exp(-i/10));
     c.globalAlpha=strength*(1-f*.34);
     c.fillStyle='#4e779358';
     c.fillRect(i+18*scale,mid+radius*.23,2.1,radius*1.45);
     c.fillStyle='#fffefa';
     c.fillRect(i+18*scale,mid-radius,2.1,2*radius);
    }
   }
  }
  c.scale(scale,scale);
  c.globalAlpha=.42+scale*.48;
  c.fillStyle='#1c3246';
  c.fill(plane);
  c.fillStyle='#d2e2ed';
  c.fillRect(-9,-5.3,3,1.2);
  c.restore();
 }
}
