import {terminal,fallPlan} from '../../tactical-map/loss-clock.js';
export {terminal,fallPlan,lossWindowMs} from '../../tactical-map/loss-clock.js';
// Losses are sampled from a disclosed replay snapshot. No command, damage
// record, map position or future turn is modified by a cinematic event.
const limit=x=>Math.min(1,Math.max(0,x));
const smooth=x=>x*x*(3-2*x);
export const grounded=u=>u?.branch==='army'||u?.branch==='building'||u?.navalKind==='land'||u?.parked===true;
// Sample fracture points only once, at ignition. The hull can keep moving
// through the plume. Both effects are local to this model, never journal hits.
function fractures(d,theta,length,scale){
 const dx=Math.sin(theta),dz=-Math.cos(theta);
 const jitter=(d.i%5)*.014;
 function site(at,forward,lift,across,index){
   const b=d.start.clone();
   if(d.mode==='fall')fallAt(b,d,at/d.time);
   const offset=forward*length*scale;
   b.x+=dx*offset-dz*across*scale;
   b.z+=dz*offset+dx*across*scale;
   b.y+=lift*scale;
   if(d.mode==='depth')b.y=Math.min(-.008,b.y);
   return {at,b,i:d.i*7+index,shot:{kind:'direct',hits:1,burst3:true}};
 }
 if(d.mode==='depth')return [site(.29+jitter,.6,-.14,0,0),site(.73+jitter,-.78,-.58,0,1)];
 if(d.mode==='fall')return [site(.29+jitter,-.84,.48,0,0),site(.57*d.time+jitter,.57,.13,.14,1)];
 if(d.building)return [site(.32+jitter,.63,.52,.53,0),site(.81+jitter,-.71,.27,-.61,1)];
 return [site(.33+jitter,.79,.41,0,0),site(.82+jitter,-.87,.43,0,1)];
}
function initLoss(entry,scale,grid,oceanAt,moving){
 const {p,u,index}=entry;
 const ground=grounded(u),ship=u.navalKind==='air',plane=u.branch==='air';
 const falls=(ship||plane)&&!ground&&p.y>(u.surface??0)+.001;
 const sub=u.navalKind==='submarine'||p.y<-.01;
 const mode=ground?'ground':falls?'fall':sub?'depth':'surface';
 const start=p.clone(),b=p.clone(),rise=Math.max(0,start.y-(u.surface??0));
 const theta=(entry.heading??u.heading??0)*Math.PI/180;
 const {time,distance}=fallPlan(u,rise,scale);
 let wet=!ground;
 if(falls){
   // The nose carries on through the impact. Heavy hulls lose lift more
   // slowly. Shorten the run on a rising slope rather than clipping a ridge.
   for(let j=1;j<=10;j++){
     const f=j*.1;
     b.x=start.x+Math.sin(theta)*distance*f;
     b.z=start.z-Math.cos(theta)*distance*f;
     const y=grid?.surfaceAt?.(b.x,b.z);
     b.y=Number.isFinite(y)?y:(u.surface??0);
     if(b.y>=start.y-rise*f*f)break;
   }
   wet=b.y<=.001&&oceanAt(b);
 }
 const side=index%2?-1:1;
 const d={mode,ship,plane,side,start,b,wet,time,moving,i:index+101,
   shot:{kind:ship?'lobbed':'direct',hits:1},ash:0,vertical:1,
   size:scale*(ship?1:plane?.65:ground?.8:1),building:u.branch==='building'};
 if(u.branch==='navy'||u.navalKind||d.building)
   d.fractures=fractures(d,theta,u.form?.length??1.5,scale);
 return d;
}

export function fallAt(out,d,f){
 const {start,b}=d;
 const drift=f*(1.27-.27*f);
 out.x=start.x+(b.x-start.x)*drift;
 out.z=start.z+(b.z-start.z)*drift;
 out.y=start.y+(b.y-start.y)*f*f;
 return out;
}

export function lossPose(entry,age,scale,grid,oceanAt,moving,pitch,bank){
 if(!entry.loss||entry.loss.moving!==moving)entry.loss=initLoss(entry,scale,grid,oceanAt,moving);
 const d=entry.loss,{p}=entry;
 d.age=age;d.gone=false;d.pitch=pitch;d.bank=bank;
 d.ash=smooth(limit(age/(d.fractures?1.08:.49)))*.83;
 if(d.mode==='ground'){
   // Leave an identifiable hull, vehicle or foundation at full footprint.
   // A building settles in two steps, a tracked vehicle comes off one tread.
   const u=d.fractures
     ?.36*smooth(limit((age-.095)/.36))+.64*smooth(limit((age-(d.building?.59:.47))/(d.building?.63:.48)))
     :smooth(limit((age-.075)/.31));
   d.vertical=1-u*(d.building?.61:d.fractures?.27:.19);
   d.pitch=u*(d.building?.033:-.036);
   d.bank=d.side*u*(d.building?.061:d.fractures?.124:.052);
   p.y-=scale*u*(d.building?.02:d.fractures?.12:.05);
 }else if(d.mode==='fall'){
   const u=limit(age/d.time);
   fallAt(p,d,u);
   d.pitch=pitch*(1-u)-(d.ship?.49:1.04)*u;
   d.bank=bank*(1-u)+d.side*u*(d.ship?.32:1.37);
   d.vertical=1;
   if(d.ship&&age>=d.time){
     const f=limit((age-d.time)/.43);
     // Drag the heavy hull below the foam. On land leave a burnt-out
     // superstructure in the footprint of the actual contact.
     if(d.wet){
       p.y-=scale*(1.2*f+2.4*f*f);
       d.gone=f>=1;
     }else{
       const h=smooth(f);
       d.pitch+=.38*h;d.bank-=d.side*.16*h;
       d.vertical=1-.57*h;p.y-=scale*h*.13;
     }
   }else d.gone=age>=d.time;
 }else{
   const deep=d.mode==='depth',f=limit(age/(deep?1.48:1.88));
   // The bow dips before the stern goes under. Hold the waterline through
   // the magazine flashes and accelerate only as the hull loses buoyancy.
   d.pitch=-.89*f*(deep?1:f);d.bank=d.side*.4*f*f;
   p.y-=scale*(deep?.34*f+4.2*f**3:.17*f+3.9*f**5);
   d.gone=f>=1;
 }
 return d;
}

// Append to the existing bounded billboard stream. The caller reserves
// room for the original 02 fireball before adding debris or smoke.
export function makeLossEffects(emit,p,room,radiantImpact,splash,profile){
 function earth(c,t,s,density=0){
   if(t<0||t>=3)return;
   const {b,i}=c;
   const count=Math.ceil(15*profile.density*(1-.6*density));
   const clear=limit(1-t/1.68),born=1-Math.exp(-8*t),angle=c.a?Math.atan2(b.z-c.a.z,b.x-c.a.x):i;
   // A dark, matte impression lies flat on the ground. No emissive ring.
   p.copy(b);p.y+=s*.037;
   emit(14,p,null,s*(.61+.77*born),0x30251f,.89*limit((3-t)*1.5),i);
   if(clear<=0)return;
   for(let j=0;j<count&&room();j++){
     const theta=angle+2.39996*j+i*.47,h=.5+.5*Math.sin(i*.58+j*5.17);
     const x=Math.cos(theta),z=Math.sin(theta),reach=s*born*(.62+2.23*h);
     const d=reach*(.86+.31*Math.cos(theta-angle));
     p.set(b.x+d*x+s*t*.35,b.y+s*(.12+(.35+1.12*(1-h))*born+t*.24),b.z+d*z);
     emit(4,p,null,s*(.45+born*(.79+.47*h)+.58*t),j%3?0x93775a:0xb29372,clear*clear*.82,i+j*.95+.13*t);
     // The dirt clumps have a much shorter lifetime than the suspended dust.
     const v=t/(.36+.48*h);
     if(v>=1)continue;
     const jump=4*v*(1-v);
     p.set(b.x+x*s*(2+h*4)*v,b.y+s*(.08+jump*(1.3+h*2.9)),b.z+z*s*(2+h*4)*v);
     emit(4,p,null,s*(.14+h*.16),j%3?0x46362c:0x71503b,1.44*limit((1-v)*4),i*2+j);
     if(j%3===0){
       p.y-=jump*s*.54;
       emit(4,p,null,s*(.52+v*.59),0x806346,.68*(1-v),i+j+.27);
     }
   }
 }
 function render(d,density=0){
   const {age:t,i,start,b,size:s,mode,ship,wet,time}=d;
   // Reuse the compact original 02 treatment. Extra details spend only
   // unclaimed capacity from this loss's share of the billboard stream.
   if(d.fractures&&t<2.42){
     for(let j=1;j>=0&&room();j--){
       const site=d.fractures[j],age=t-site.at;
       if(age<0)continue;
       if(mode==='depth'){
         if(age>.55)continue;
         const k=age/.55;
         emit(1,site.b,null,s*(2.9+4.1*k),0x88d7ef,1.23*(1-k)**3);
         for(let m=0;m<6&&room();m++){
           p.copy(site.b);p.x+=s*Math.sin(m*2.4)*k;p.z+=s*Math.cos(m*2.4)*k;
           p.y=Math.min(-.008,p.y+s*k*(.74+.23*m));
           emit(4,p,null,s*(.25+.41*k),0x83c9d6,.64*(1-k*k),i+m);
         }
       }else radiantImpact(site,age*1.18,s*(j?1.19:.91)*(1-.28*density));
     }
   }
   if(mode==='burn'){
     const count=Math.ceil((d.heavy?17:9)*profile.density*(1-.54*density));
     const dx=-Math.sin(d.angle),dz=Math.cos(d.angle);
     for(let j=0;j<count&&room();j++){
       const u=(t*(d.plane?.97:.51)+j/count)%1;
       const reach=d.plane?u*9.2:0;
       p.set(start.x+s*(dx*reach+u*(.88+.26*Math.sin(j*1.37))),
         start.y+s*(.29+u*(d.plane?1.16:5.2)),start.z+s*(dz*reach+.33*Math.cos(j)*u));
       emit(4,p,null,s*(.66+1.78*u),j%2?0x272b34:0x3a3942,(d.heavy?.84:.56)*(1-u*u),i+j+t*.27);
     }
     if(d.fire)for(let j=0;j<4&&room();j++){
       const u=(t*2.14+j*.25)%1;
       p.set(start.x+s*(d.plane?dx*1.8*u:.44*Math.sin(j*2)),start.y+s*(.29+u*(d.plane?.45:1.36)),
         start.z+s*(d.plane?dz*1.8*u:.4*Math.cos(j*1.5)));
       emit(2,p,null,s*(.76+.42*(1-u)),j%2?0xffac42:0xff5f19,1.14*(1-u),j+t*.84);
     }
   }else if(mode==='fall'){
     const after=t-time;
     if(after>=0&&after<2.56){
       if(wet)splash(b,after,s*(ship?1.33:.73),i,true,1-.6*density);
       else earth(d,after,s,density);
       // A crash is a second visual contact, never a new combat event.
       radiantImpact(d,after,s*(ship?1.21:.79));
     }
     const span=ship?1.14:.77,step=(1+.58*density)/Math.max(.61,profile.density);
     for(let j=0;j<24&&room();j++){
       const ago=(j*step+.45)*.035,when=t-ago;
       if(ago>=span||when<0)break;
       if(when>time)continue;
       const u=ago/span;
       fallAt(p,d,when/time);
       p.x+=s*(.38*Math.sin(i+when*17)+.61)*u;p.y+=s*(.23+u*.8);
       emit(4,p,null,s*(.91+1.65*u),j%3?0x262729:0x414040,.93*(1-u*u),i+when*2.31);
       if(ago<.099)emit(2,p,null,s*(.82+.45*Math.sin(when*16+i)**2),0xff6c17,.97*(1-ago/.099),i+when*6);
     }
   }else if(mode==='ground'){
     const fade=limit((5-t)*.55);
     if(t<.18)return;
     const n=Math.ceil((d.fractures?14:9)*profile.density*(1-.52*density));
     for(let j=0;j<n&&room();j++){
       const u=(t*.46+j/n)%1;
       if(u>t*.46)continue;
       const m=d.fractures?1.12:.68;
       p.set(start.x+s*(Math.cos(i+j*4.17)*.74*m+u*1.43),start.y+s*(.33+u*3.84),start.z+s*m*Math.sin(i+j*1.99));
       emit(4,p,null,s*m*(.8+1.13*u),j%2?0x373439:0x46423f,.81*fade*(1-u*u),i+j+.14*t);
     }
     p.copy(start);p.y+=.46*s;
     emit(2,p,null,s*(.88+.21*Math.cos(t*13+i)),0xf46518,.88*fade,i+t*.82);
   }else if(mode==='depth'){
     // Keep bubble trains below the surface. No dry explosion above a sub.
     if(t>2.2)return;
     const n=Math.ceil(16*profile.density*(1-.61*density));
     for(let j=0;j<n&&room();j++){
       const u=t-.031*j;
       if(u<0)break;
       const x=s*Math.sin(i+j*2.58),z=s*Math.cos(i+j*.71);
       p.set(start.x+x*(.58+u),Math.min(-.008,start.y+s*(u*2.26-.02*j)),start.z+z*(.61+u*.4));
       emit(4,p,null,s*(.21+.17*u),0x7eb8c2,.72*limit(1.65-u),i+j);
     }
   }else if(t>.52&&t<3.11){
     splash(b,t-.52,s*.57,i,false,.7-density*.42);
     if(t>1.41&&room())splash(b,t-1.41,s*.69,i+1,false,.39);
   }
 }
 return {earth,render};
}
