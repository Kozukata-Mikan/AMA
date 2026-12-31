import {coldBurst,burstFront,radiantBurst,paintShaft} from './impact-burst.js';
import {residue,residueKind,paintWisp} from './combat-residue.js?v=5930r412';
import {qualityTier,tiers,intensity} from './visual-settings.js?v=5930r49';
// Reconstruct the light layer from the replay clock. No simulation RNG or history buffers.
import {artColor} from './guidance-art.js';
const {sin,cos,PI}=Math, tau=PI*2, sat=n=>Math.min(1,Math.max(0,n));
const noise=n=>{const x=sin(n*34.142+83.61)*43758.5453;return x-Math.floor(x)};
export const seconds=2.30;
export function lightLayer(world,paths,project){
 const svg=world.ownerSVGElement,canvas=document.createElement('canvas');
 canvas.className='focus-light';canvas.setAttribute('aria-hidden','true');
 svg.after(canvas);
 const ctx=canvas.getContext('2d'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const profile=tiers[qualityTier()],power=intensity();
 const beams=paths.map(({a,b,kind,e,points},i)=>{
   const miss=!e.blast&&!e.hits&&!e.pendingImpact;
   const xs=points.map(p=>p.x),ys=points.map(p=>p.y);
   return {a,b,kind,e,points,i,miss,minX:Math.min(...xs),minY:Math.min(...ys),maxX:Math.max(...xs),maxY:Math.max(...ys),col:artColor(kind),delay:(i%7)*.011};
 });
 let time=0,lingering=Infinity;
 function paint(t,tail=Infinity){
   time=t;lingering=tail;
   if(!canvas.isConnected||canvas.hidden)return;
   const rect=svg.getBoundingClientRect(),m=world.getScreenCTM();
   if(!m||!rect.width||!rect.height)return;
   const W=rect.width,H=rect.height,dpr=Math.min(2,devicePixelRatio,Math.sqrt(profile.pixels/(W*H)));
   const w=Math.round(W*dpr),h=Math.round(H*dpr);
   if(w!==canvas.width||h!==canvas.height){canvas.width=w;canvas.height=h}
   canvas.style.cssText='position:absolute;pointer-events:none;left:0px;top:0;width:'+W+'px;height:'+H+'px';
   const box=canvas.offsetParent?.getBoundingClientRect();
   if(box){canvas.style.left=rect.left-box.left-canvas.offsetParent.clientLeft+'px';canvas.style.top=rect.top-box.top-canvas.offsetParent.clientTop+'px'}
   const screen=p=>[m.a*p.x+m.c*p.y+m.e-rect.left,m.b*p.x+m.d*p.y+m.f-rect.top];
   const c=ctx,sec=t*seconds;
   c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,H);
   if(!power||t>=1&&!Number.isFinite(tail))return;
   const size=Math.min(1.3,Math.max(.7,W/1280)),soft=reduced.matches;
   function path(arr,col,width,opacity=1){
     if(opacity<=0)return;
     c.globalAlpha=sat(opacity);c.beginPath();for(const p of arr)c.lineTo(...p);
     c.lineWidth=width;c.strokeStyle=col;c.stroke();
   }
   function halo([x,y],r,col,alpha=1,ratio=1){
     if(alpha<=0||r<.1)return;
     c.save();c.translate(x,y);c.scale(1,ratio);
     const g=c.createRadialGradient(0,0,0,0,0,r);
     g.addColorStop(0,col);g.addColorStop(.16,col+'c4');g.addColorStop(.48,col+'4a');g.addColorStop(1,col+'00');
     c.fillStyle=g;c.globalAlpha=sat(alpha);c.fillRect(-r,-r,2*r,2*r);c.restore()
   }
   function ring([x,y],r,ratio,col,alpha,width=1){
     if(r<=0||alpha<=0)return;
     c.globalAlpha=sat(alpha);c.strokeStyle=col;c.lineWidth=width;
     c.beginPath();c.ellipse(x,y,r,r*ratio,0,0,tau);c.stroke();
   }
   function smoke(p,age,scale,seed){
     if(age<=0||age>1.4||!power||soft)return;
     c.globalCompositeOperation='source-over';
     for(let j=0;j<11;j++){
       const r=noise(seed+j),q=noise(seed+j+17),v=age*(.65+q*.65);
       halo([p[0]+scale*(v*23+(r-.5)*(12+24*v)),p[1]-scale*v*(12+q*41)],
         (6+v*19)*scale,j%3?'#48546a':'#8995a2',sat(age*7)*sat(1-age/1.06)*power*.62);
     }
     c.globalCompositeOperation='lighter';
   }
   function lock(p,age,col,radar){
     const u=sat((age-.055)/.19),r=(radar?26:21)+(soft?0:23)*(1-u)**3;
     for(const dx of [-1,1])for(const dy of [-1,1]){
       const x=p[0]+dx*r,y=p[1]+dy*r*.68;
       path([[x-dx*7,y],[x,y],[x,y-dy*5]],col,1,u*.81*sat((1.22-age)*5));
     }
   }
   // Tapered energy lances aligned with the projected trajectory. No camera
   // shake or fullscreen flashes; only this local patch of the chart lights up.
   function lance(p,angle,length,width,color,opacity){
     if(opacity<=0||length<.25)return;
     const [x,y]=p,dx=cos(angle),dy=sin(angle),w=width*.5;
     c.globalAlpha=sat(opacity);c.fillStyle=color;c.beginPath();
     c.moveTo(x,y);
     c.lineTo(x+dx*length*.21-dy*w,y+dy*length*.21+dx*w);
     c.lineTo(x+dx*length,y+dy*length);
     c.lineTo(x+dx*length*.24+dy*w,y+dy*length*.24-dx*w);
     c.fill();
   }
   const gain=power*(soft?.23:1);
   function muzzle(source,front,dt,kind,col,seed){
     const a=Math.atan2(front[1]-source[1],front[0]-source[0]);
     const wet=kind.underwater,ray=kind.id==='ray',guided=['radar','computer'].includes(kind.id);
     const s=size*(kind.large?1.35:kind.id==='lobbed'?1.15:guided?.78:.92);
     const along=(d,h=0)=>[source[0]+s*(cos(a)*d-sin(a)*h),source[1]+s*(sin(a)*d+cos(a)*h)];
     const f=sat(1-dt/.34),q=1-f*f;
     if(wet){
       // Submerged discharge displaces water instead of burning propellant.
       ring(source,s*(6+39*q),.42,col,f*.68*gain,1.5);
       halo(source,s*31,'#53dfff',.52*f*gain,.56);
       for(let j=0;j<(soft?4:16);j++){
         const p=along(dt*noise(seed+j)*42,(noise(j+31)-.5)*(7+dt*47));
         p[1]-=dt*(12+noise(j+40)*45);
         ring(p,.6+noise(j+97)*1.9,1,'#a8eeff',(.86-dt)*gain);
       }
       return;
     }
     if(!ray)smoke(along(10+14*dt),dt,.75*s,seed);
     if(!f)return;
     const heat=ray||guided?col:'#ff762b';
     const tip=along(13+q*14);
     const light=sat(f*1.65)*gain;
     halo(source,83*s,heat,.38*f*gain);
     halo(tip,34*s,heat,light*.66);
     if(!soft){
       const len=(ray?34:guided?49:69)*s*(1-.72*q);
       lance(source,a,len,13*s*f,heat,.83*f*gain);
       lance(source,a,len*.87,6.5*s*f,'#fffbea',light);
       for(const sign of [-1,1]){
         lance(source,a+.39*sign,len*.52,3.5*s*f,heat,.77*f*gain);
         lance(source,a+.35*sign,len*.34,1.4*s,'#ffedcc',f*gain);
       }
       for(let j=0;j<12&&!ray;j++){
         const r=noise(seed+j+200),h=(noise(seed+j+301)-.5)*2;
         const d=(.4+r)*q*47;
         lance(along(d,h*(6+d)*.56),a+h*.64,(4+11*r)*s,.65+r,j%3?'#ffad5f':'#f6faff',f*.98*gain);
       }
     }
     halo(source,22*s,heat,light);
     halo(source,11*s,'#fffdf5',light*1.5);
     halo(source,67*s,'#ffe7c5',.54*f*gain,.027);
   }
   let puffBudget=profile.beams*7,shaftBudget=profile.beams*7;
   const perCloud=Math.min(profile.beams<30?8:18,Math.max(3,Math.ceil(puffBudget/beams.length)));
   function afterglow(p,age,bm,scale){
     if(soft||puffBudget<=0)return;
     const type=residueKind(bm.e,bm.b.z,bm.kind.underwater);
     const bubble=type==='bubbles',factor=scale*9;
     c.globalCompositeOperation=bubble?'lighter':'source-over';
     residue(type,age,bm.i,Math.min(perCloud,puffBudget),(x,y,z,r,tint,opacity,phase)=>{
       const center=[p[0]+factor*(x+.27*z),p[1]-factor*(y-.22*z)];
       const radius=r*factor;
       if(bubble)ring(center,radius*.43,1,'#83ddff',opacity*power);
       else{
         // Fade the base above the actual military symbol. Light on the
         // upper rim keeps spent soot readable over both dark and pale water.
         const clear=sat((p[1]-center[1])/(radius+11));
         paintWisp(c,...center,radius*1.23,tint,opacity*power*clear*1.27,phase);
         if(type==='smoke'){
           halo([center[0]-.16*radius,center[1]-.45*radius],radius*.8,
             age<.6?'#f0b38e':'#bfd3de',opacity*power*clear*.26,.74);
         }
       }
       puffBudget--;
     });
     c.globalCompositeOperation='lighter';
   }
   function impact(p,age,bm,seed,incoming){
     const {kind,e,b,miss}=bm,wet=kind.underwater||b.z<0,deflect=!e.blast&&!miss&&['equipment','shatter'].includes(e.cue);
     if(age<0||e.pendingImpact)return;
     const cold=coldBurst(kind.id,wet),front=burstFront(age);
     const mag=size*(kind.large?1.7:deflect?.62:1),heat=wet?'#00cfff':miss?'#7cc2ff':deflect?'#ffc263':cold?'#36dfff':'#ff761e';
     afterglow(p,age+(t>=1?tail:0),bm,mag);
     if(age>=1)return;
     const f=sat(age/.62),v=1-(1-f)**3,fade=sat(1-age/.86);
     const k=miss?.42:deflect?.72:1,impactGain=k*gain;
     const flash=sat(1-(age-.07)/.29)*impactGain;
     const splash=wet||miss;
     // Limit the recoil to light and ejected matter. The world, unit icons,
     // detonation point and the projected radius of a manual salvo stay fixed.
     if(e.blast){
       const pts=Array.from({length:81},(_,i)=>screen(project(b.x+cos(i*tau/80)*e.blast.radius*v,b.y+sin(i*tau/80)*e.blast.radius*v,b.z)));
       path(pts,heat,6,.28*sat(1-age)*gain);path(pts,wet?'#93f4ff':'#fff4d6',1.2,sat(1-age)*gain);
     }
     const direction=Math.atan2(p[1]-incoming[1],p[0]-incoming[0]);
     halo(p,136*mag,heat,.48*impactGain*fade**3);
     const radius=mag*(miss?46*v:(wet?84:94)*(front+.48*age)),ratio=wet?.69:miss?.30:.39;
     if(!soft&&!deflect&&!miss&&shaftBudget){
       const count=Math.min(shaftBudget,profile.beams<30?24:profile.beams>60?88:cold?76:60);
       const scale=11.4*mag;
       radiantBurst(bm.i,age,cold,wet,count,(x,y,z,X,Y,Z,r,tint,opacity)=>{
         paintShaft(c,p[0]+scale*x,p[1]+scale*(.47*z-.88*y),
           p[0]+scale*X,p[1]+scale*(.47*Z-.88*Y),r*scale,
           '#'+tint.toString(16).padStart(6,'0'),opacity*gain*1.43);
         shaftBudget--;
       });
     }
     if(!deflect&&!e.blast){
       ring(p,radius,ratio,heat,(1-f)*gain,1.45);
       ring(p,radius*.93,ratio,'#def7ff',(1-f)**2*gain,.85);
       ring(p,radius*.97,ratio,heat,(1-f)*gain*.18,5);
       if(wet)ring(p,mag*53*v,1,'#76eaff',.76*(1-f)*gain,1);
     }
     if(!soft&&fade>0){
       if(!splash&&!deflect&&!cold&&age<.53){
         for(let i=0;i<12;i++){
           const a=noise(i+seed+41)*tau,r=mag*(5+noise(seed+i)*24)*Math.sqrt(f);
           const amber=i%4?'#fd5915':'#ffd780';
           halo([p[0]+cos(a)*r,p[1]+sin(a)*r*.8-age*31],mag*(8+noise(i)*12),amber,(1-age/.53)**2*.73*gain);
         }
       }
       // Directional ricochet, water plume, or a fan of hot fragments.
       const count=miss?26:deflect?21:28;
       for(let j=0;j<count;j++){
         const n=seed+j,q=noise(n),life=splash?.26+q*.58:.23+q*.38,beta=age/life;
         if(beta>=1)continue;
         const cone=noise(n+71)-.5;
         const a=splash?-PI/2+cone*1.36:deflect?direction-.82+cone*1.27:direction+cone*tau;
         const speed=(20+99*noise(n+96))*mag;
         const dx=cos(a)*speed,dy=sin(a)*speed*(splash?1.05:.83);
         const pt=r=>{
           const travel=splash?1-Math.exp(-r*2.5):r*(1.31-.31*r);
           return [p[0]+dx*travel,p[1]+dy*travel+(splash?57:3)*r*r*mag];
         };
         const tip=pt(beta),origin=pt(Math.max(0,beta-.04-.14*(1-beta)));
         const tone=j%3===0?'#f5fbff':splash||cold?'#81deff':j%2?heat:'#ffbc6e';
         path([origin,tip],tone,.6+noise(n+22)*1.3,(1-beta)*gain);
         if(j%6===0){
           halo(tip,5*mag,heat,(1-beta)*gain);
           if(wet)ring(tip,1+q*2,1,'#99faff',gain*(1-beta));
         }
         if(j<8&&miss){
           const length=mag*(10+56*q)*sat(1-age/.43);
           lance(p,a,length,splash?4+q*5:1.75+q*2,tone,gain*sat(1-age/.47));
         }
       }
     }
     if(!splash&&!deflect)halo([p[0],p[1]-age*14],mag*28,heat,sat(1-age/.65)*impactGain*.67);
     halo(p,mag*(22+47*front),heat,flash*.98);
     halo(p,mag*(8+22*front),'#fffefa',flash*1.6);
     halo(p,mag*8,'#ffffff',flash*1.9);
     if(!splash){
       halo(p,mag*101,cold?'#c5f9ff':'#fff7e1',flash*.73,.023);
       if(!soft){
         lance(p,direction-.86,59*mag,1.75,'#f7faff',flash);
         lance(p,direction-.86+PI,33*mag,1.25,'#fff3dc',flash*.67);
       }
     }
   }
   c.globalCompositeOperation='lighter';
   const seen=new Set(),launched=new Set(),detonated=new Set();
   const cell=(p,kind)=>kind+Math.round(p[0]/13)+','+Math.round(p[1]/13);
   let detailed=0;
   for(const bm of beams){
     if(!m.b&&!m.c&&m.a>0&&m.d>0&&(
        bm.maxX*m.a+m.e<rect.left-190||bm.minX*m.a+m.e>rect.right+190||
        bm.maxY*m.d+m.f<rect.top-190||bm.minY*m.d+m.f>rect.bottom+190))continue;
     const {i,a,e,points,kind,col,delay,miss}=bm;
     const age=sec-delay,source=screen(points[0]),target=screen(points[32]),seed=i*89+2;
     const wet=kind.underwater,ray=kind.id==='ray',radar=kind.id==='radar',lob=kind.id==='lobbed';
     const end=miss?[target[0]+29,target[1]+17]:target;
     const rich=detailed++<Math.min(profile.beams,Math.ceil(profile.beams*48/beams.length)+Math.ceil(profile.beams*.2));
     if(age<.01||t>=1&&!rich)continue;
     if(rich&&age<1.2&&!seen.has(e.targetId)){lock(target,age,col,radar);seen.add(e.targetId)}
     if(rich&&!['classified','shadow'].includes(a.observationLevel)&&!e.ram){
       const dt=age-.245;
       const key=cell(source,wet?'water':'air');
       if(power&&dt>0&&dt<.95&&!launched.has(key)){
         launched.add(key);
         muzzle(source,screen(points[1]),dt,kind,col,seed);
       }
     }
     if(age<.31)continue;
     const run=age-.32;
     // Fit the same three visual projectiles into a single chart event.
     const triple=e.burst3&&!ray&&!kind.large&&!e.ram&&!e.reentry;
     const copies=run>.973?0:triple||rich&&lob&&!wet&&!soft?3:1;
     for(let j=0;j<copies;j++){
       const raw=triple?(run-j*.078)/.724:(run-j*.026)/.88;
       if(raw<0||raw>1.035)continue;
       const progress=sat(raw),f=kind.id==='inertial'?progress**1.55:radar?progress**1.22:progress;
       function pt(q){
         const u=sat(q),n=Math.min(31,Math.floor(u*32)),l=u*32-n;
         const p=screen({x:points[n].x*(1-l)+points[n+1].x*l,y:points[n].y*(1-l)+points[n+1].y*l});
         p[0]+=(end[0]-target[0])*u**3;
         p[1]+=(end[1]-target[1])*u**3-(triple?0:j*9*sin(PI*u));
         return p;
       }
       const tail=triple?.047:wet?.48:lob?.32:kind.id==='direct'?.105:kind.large?.56:.35;
       const lead=ray?1:f,back=ray?0:Math.max(0,f-tail),p=pt(lead),q=pt(back);
       const strength=(ray?sat((raw-.70)*15)*sat((1.035-raw)*9):1)*(j?.72:1);
       if(!strength)continue;
       const samples=Array.from({length:rich&&!triple?30:6},(_,n)=>pt(back+(lead-back)*n/(rich&&!triple?29:5)));
       const grad=color=>{
         if(ray||Math.hypot(q[0]-p[0],q[1]-p[1])<1)return color;
         const g=c.createLinearGradient(...q,...p);g.addColorStop(0,color+'00');g.addColorStop(.65,color+'88');g.addColorStop(1,color);return g
       };
       const g=grad(col),width=triple?.48:kind.large?1.6:ray?1.3:1;
       if(rich&&gain){path(samples,g,18*width,.16*strength*gain);path(samples,g,7*width,.43*strength*gain)}
       path(samples,g,2.5*width,.87*strength);path(samples,grad('#f6ffff'),1.05*width,strength);
       if(!rich||!gain)continue;
       const light=strength*gain;
       const prev=pt(lead-.02),angle=Math.atan2(prev[1]-p[1],prev[0]-p[0]);
       if(!ray){
         // The pointed white projectile remains distinct from the longer luminous wake.
         const span=Math.min(Math.hypot(p[0]-q[0],p[1]-q[1]),(wet?17:lob?29:23)*width);
         lance(p,angle,span,4.2*width,col,light);
         lance(p,angle,span*.86,2.3*width,'#ffffff',light*1.55);
       }
       halo(p,32*width,col,.86*light);halo(p,7*width,'#ffffff',light*1.6);
       halo(p,29*width,col,.77*light,.055);
       for(let h=0;h<(triple?3:16)&&!ray&&!soft;h++){
         const r=(noise(seed+h)+f*3)%1,sub=pt(lead-r*(lead-back));
         sub[0]+=(noise(88+h)-.5)*r*13;sub[1]+=(noise(67+h)-.5)*r*20;
         if(wet)ring(sub,.35+noise(h)*1.2,1,col,(1-r)*.8*light);
         else path([sub,[sub[0]+2,sub[1]-.7]],col,.9,(1-r)*.9*light);
       }
       if(kind.id==='computer'&&!j)for(const step of [.25,.5,.75])if(step>f)ring(pt(step),3,1,col,.88*gain);
     }
     if(age>=1.2&&!e.pendingImpact){
       const key=e.blast?'blast:'+end.join(',')+':'+e.blast.radius:cell(end,miss?'miss':wet?'water':e.cue==='shatter'||e.cue==='equipment'?'deflect':'hit');
       if(!detonated.has(key)){
         detonated.add(key);
         if(rich&&power)impact(end,age-1.2,bm,seed,screen(points[31]));
         else halo(end,14,miss?'#90ccff':col,sat(1-(age-1.2)*4)*gain);
       }
     }
   }
   c.globalAlpha=1;c.globalCompositeOperation='source-over';
 }
 const resize=new ResizeObserver(()=>paint(time,lingering));resize.observe(svg);
 return {paint,hide(v){canvas.hidden=v;if(!v)paint(time,lingering)},remove(){resize.disconnect();canvas.remove()}};
}
