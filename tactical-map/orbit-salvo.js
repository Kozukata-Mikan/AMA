// The orbital cut reuses AMA's replay trajectories and impact particles.
// This is scenery only. No save, live order, position or random roll is read.
import {artColor,flightPoint} from './guidance-art.js';
import {radiantBurst,paintShaft} from './impact-burst.js';
import {orbitTilt,spinRate} from './orbit-clock.js?v=5913';

const {PI,sin,cos}=Math, rad=PI/180, c=cos(orbitTilt),s=sin(orbitTilt);
const period=2*PI/spinRate;
const heavy={id:'inertial',large:true},light={id:'lobbed'};
const heat=artColor(heavy),amber=artColor(light);

// Inverse of the globe's texture lookup, in radii. A projectile beyond the
// limb can still be seen until it crosses behind the opaque planetary disc.
export function projectSalvo(lon,lat,lift,longitude){
 const span=(1+lift)*cos(lat),z=span*cos(lon-longitude),north=(1+lift)*sin(lat);
 const x=span*sin(lon-longitude),y=s*z-c*north,depth=c*z+s*north;
 if(depth<=0&&(!lift||x*x+y*y<=1))return null;
 return {x,y};
}

// Fictional sites fixed to the rotating surface. Stagger the launch clocks
// so the camera can linger for any number of revolutions with bounded work.
const flights=[
 [-.12,.85,114,21,148,42],
 [.39,.74,145,-10,179,-27],
 [.83,.92,198,58,223,28],
 [1.30,.74,263,19,241,37,light],
 [1.79,.91,295,-42,312,-13],
 [2.22,.86,327,51,368,31],
 [2.70,.78,391,27,411,-6],
 [3.09,.76,439,45,418,25,light]
].map(([start,duration,x,y,X,Y,kind=heavy])=>{
 // Compute the replay arc in the local east/north plane, then wrap it back
 // onto the sphere. Keep longitude unwrapped across the 180° meridian.
 const k=cos((y+Y)*rad*.5);
 return {start,duration,kind,k,a:{x:x*rad*k,y:y*rad,z:0},b:{x:X*rad*k,y:Y*rad,z:0}};
});
function position(track,f,longitude){
 const p=flightPoint(track.a,track.b,track.kind,f);
 return projectSalvo(p.x/track.k,p.y,p.z,longitude);
}
function flare(g,x,y,r,col,opacity){
 const light=g.createRadialGradient(x,y,0,x,y,r);
 light.addColorStop(0,'#fffdf3');light.addColorStop(.14,'#ffda91');
 light.addColorStop(.37,col+'92');light.addColorStop(1,col+'00');
 g.globalAlpha=Math.min(1,opacity);g.fillStyle=light;g.fillRect(x-r,y-r,2*r,2*r);
}
function pulse(g,p,r,age,scale,seed,count){
 if(!p||age<0||age>.64)return;
 const x=r*p.x,y=r*p.y,f=(1-age/.64)**2,flash=Math.max(0,1-age/.24);
 flare(g,x,y,24*scale,heat,f*.61);
 flare(g,x,y,scale*(6+8*flash),amber,1.35*f);
 if(flash>0){
  paintShaft(g,x-2*scale,y,x+20*scale,y,.85*scale,amber,flash);
  paintShaft(g,x+2*scale,y,x-20*scale,y,.85*scale,amber,flash);
 }
 if(count)radiantBurst(seed,age*1.85,false,false,count,(a,b,h,A,B,H,w,tint,opacity)=>{
  paintShaft(g,x+a*scale,y+(.47*h-.88*b)*scale,x+A*scale,y+(.47*H-.88*B)*scale,
    w*scale,'#'+tint.toString(16),.84*opacity);
 });
}
function tracer(g,track,age,r,longitude,scale,steps){
 const elapsed=age/track.duration;
 const lead=Math.min(1,elapsed)**1.55,back=Math.max(0,elapsed**1.55-.68);
 if(back>=lead)return;
 const fade=Math.min(1,Math.max(0,1-(elapsed-1)*3));
 const color=artColor(track.kind);
 let from,to,prev;
 g.beginPath();
 for(let i=0;i<=steps;i++){
  const p=position(track,back+(lead-back)*i/steps,longitude);
  if(!p){prev=null;continue}
  const x=r*p.x,y=r*p.y;
  if(!prev)g.moveTo(x,y);else g.lineTo(x,y);
  from??={x,y};to={x,y};prev=to;
 }
 if(!from||Math.hypot(to.x-from.x,to.y-from.y)<.25)return;
 function ribbon(width,col,alpha){
  const grad=g.createLinearGradient(from.x,from.y,to.x,to.y);
  grad.addColorStop(0,col+'00');grad.addColorStop(.7,col+'76');grad.addColorStop(1,col);
  g.strokeStyle=grad;g.lineWidth=width*scale;g.globalAlpha=alpha*fade;g.stroke();
 }
 ribbon(6,color,.27);ribbon(2.2,amber,.83);ribbon(.9,'#fff7e4',.98);
 if(prev&&elapsed<=1){
  const entering=lead>.71;
  flare(g,to.x,to.y,(entering?12:8)*scale,color,.93);
  const q=position(track,Math.max(0,lead-.085),longitude);
  if(q)paintShaft(g,to.x,to.y,r*q.x,r*q.y,1.7*scale,amber,1);
 }
}

// Secondary gunfire has no long trails. These brief, uneven exchanges are
// separate from the larger missiles and never leave a permanent light map.
const batteries=[
 [107,34],[123,46],[143,-26],[166,61],[198,21],[226,55],[253,32],
 [281,41],[297,3],[318,-12],[352,38],[367,13],[385,46],[408,32],[439,25]
];
export function drawSalvos(g,r,t,longitude,tier){
 const scale=Math.max(.73,Math.min(2.3,(r/260)**.64));
 const low=tier==='low',count=low?4:tier==='high'?14:9;
 g.save();g.globalCompositeOperation='lighter';g.lineJoin='round';
 for(const [i,track] of flights.entries()){
  const loop=Math.floor((t-track.start)/period);
  const age=t-track.start-loop*period;
  if(age<0||age>track.duration+.64)continue;
  if(age<.64)pulse(g,position(track,0,longitude),r,age,.78*scale,i,0);
  if(age>=track.duration)pulse(g,position(track,1,longitude),r,age-track.duration,scale,i,count);
  tracer(g,track,age,r,longitude,scale,low?10:24);
 }
 for(const [i,[lon,lat]] of batteries.entries()){
  const age=(t+period-i*period/batteries.length)%period;
  if(age>.75)continue;
  const scaleAtSite=scale*(.45+(i%3)*.11);
  pulse(g,projectSalvo(lon*rad,lat*rad,0,longitude),r,age,scaleAtSite,i,count>>1);
  if(i%3&&age>.11){
   const q=projectSalvo((lon-2.2)*rad,(lat+1.6)*rad,0,longitude);
   pulse(g,q,r,age-.11,scaleAtSite*.76,i+51,0);
  }
 }
 g.restore();
}
