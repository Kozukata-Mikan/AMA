// Position the controls along the glass without changing map coordinates.
// Read unprojected layout, so repeated zoom/resize never compounds the curve.
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function centerX(node){
 let x=node.offsetWidth/2;
 for(let p=node;p;p=p.offsetParent)x+=p.offsetLeft;
 return x;
}
function pose(dx,dy,roll,pitch,yaw){
 return 'translate('+dx.toFixed(2)+'px,'+dy.toFixed(2)+'px) perspective(660px) '+
  'rotate('+roll.toFixed(4)+'rad) rotateY('+yaw.toFixed(2)+'deg) rotateX('+pitch.toFixed(2)+'deg)';
}
export function mountLensRim(){
 const root=document.body;
 if(!root.matches('.ui-simulation.cd.glass-deck'))return;
 const rail=root.querySelector('.cd-rail');
 const steps=root.querySelector('.cd-steps');
 const curve=document.getElementById('glassCurve');
 if(!rail||!steps||!curve)return;
 const top=root.querySelectorAll(':scope>header :is(.cd-brand,#title,.cd-selected),:scope>header .toolbar>:is(button,.observation-control,select),:scope>header .toolbar>details>summary');
 const bottom=root.querySelectorAll('.cd-round,.cd-count,.cd-recover,.cd-next,.cd-options>summary');
 const corners=root.querySelectorAll('#environmentBadge,.chart-legend,.cd-focus');
 const side=Array.from(rail.children),phases=Array.from(steps.children);
 const receiver=root.querySelector('.engagement-nav');
 const nav=Array.from(receiver?.children??[]);
 const signal=root.querySelector('.engagement-none span');
 const nodes=[...top,...bottom,...side,...phases,...corners,...nav,...(signal?[signal]:[])];
 let ticket=0;
 const schedule=()=>{if(!ticket)ticket=requestAnimationFrame(layout)};
 function layout(){
  ticket=0;
  if(root.matches('.gaze-only,.cd-clean')||!rail.offsetWidth)return;
  const width=innerWidth,height=innerHeight;
  const fold=root.classList.contains('cd-fold'),wide=width>=960&&height>=590;
  const k=clamp(+curve.value/100,0,1.35);
  const fitSide=side.at(-1).offsetTop+side.at(-1).offsetHeight<=rail.clientHeight+1;
  const fitSteps=phases.at(-1).offsetLeft+phases.at(-1).offsetWidth<=steps.offsetLeft+steps.clientWidth+1;
  const wrapped=width<=970,thinFooter=width>820&&width<=1170;
  const rise=Math.min(23,k*width*(wrapped ? .008 : .015));
  const drop=Math.min(thinFooter?30:43,k*width*(width<=820 ? .012 : .029));
  // The 74px footer has only 5px of padding below the phase buttons.
  const lift=-.46*drop-(thinFooter?6*Math.min(1,k):0);
  const plans=new Map();
  // Tangent to y = y0 ± curvature * ((x−center)/radius)^2.
  function horizon(node,bow,shift,pitch){
   if(!node.offsetWidth)return;
   const u=clamp(2*centerX(node)/width-1,-1,1);
   const tilt=Math.atan(4*bow*u/width);
   plans.set(node,pose(0,shift+bow*u*u,tilt,pitch*k,-11*u*k));
  }
  for(const node of top)horizon(node,-rise,.37*rise,wrapped?-4:-10);
  for(const node of bottom)horizon(node,drop,lift,8);
  if(fitSteps)for(const node of phases)horizon(node,drop,lift,8);

  // Same 1600×900 design space as glass-map's two vertical scales.
  const origin=rail.getBoundingClientRect().top;
  const gap=fold?(wide?-9:0):clamp(3-rail.offsetLeft,-12,7);
  const reach=fold?Math.min(52,width*.027):Math.max(5,6-gap);
  if(fitSide)for(const node of side){
   const y=((origin+node.offsetTop+node.offsetHeight/2)/height-.5)*900;
   const dx=gap+Math.min(reach,y*y*.00045*width/1600*(fold?1.3:1));
   plans.set(node,pose(dx*k,0,clamp(-y*.00061,-.155,.155)*k,y*.032*k,14*k));
  }
  // The two selectors and the readout are tangents to the compass arc.
  // Offsets are measured within the strip, independent of card avoidance.
  if(receiver?.offsetWidth){
   const r=receiver.offsetWidth/2;
   for(const node of nav){
    const x=(node.offsetLeft+node.offsetWidth/2-r)/r;
    plans.set(node,pose(0,7*x*x*k,x*.098*k,-13*k,-x*17*k));
   }
  }
  if(signal){
   plans.set(signal,pose(0,0,0,-14*k,0));
  }
  for(const node of corners){
   const upper=node.id==='environmentBadge';
   const sign=upper||node.matches('.cd-focus')?1:-1;
   const a=k*clamp(width/1440,.3,1);
   plans.set(node,pose(-sign*18*a,(upper?-4:-3)*a,(upper?-.105:.09)*sign*a,(upper?-13:10)*a,-16*sign*a));
  }
  rail.toggleAttribute('data-rim-fit',fitSide);
  steps.toggleAttribute('data-rim-fit',fitSteps);
  for(const node of nodes){
   const value=k&&plans.get(node);
   node.toggleAttribute('data-rim-key',!!value);
   if(value){
    if(node.style.getPropertyValue('--rim-pose')!==value)node.style.setProperty('--rim-pose',value);
   }else node.style.removeProperty('--rim-pose');
  }
 }
 // Only react to changes in chrome geometry, never unit movement or animation.
 const geometry=new ResizeObserver(schedule);
 for(const node of [rail,steps,...nodes])geometry.observe(node);
 const visibility=new MutationObserver(schedule);
 visibility.observe(root,{attributes:true,attributeFilter:['class']});
 window.addEventListener('resize',schedule);
 curve.addEventListener('input',schedule);
 schedule();
 return ()=>{
  cancelAnimationFrame(ticket);geometry.disconnect();visibility.disconnect();
  window.removeEventListener('resize',schedule);curve.removeEventListener('input',schedule);
  rail.removeAttribute('data-rim-fit');steps.removeAttribute('data-rim-fit');
  for(const node of nodes){
   node.removeAttribute('data-rim-key');node.style.removeProperty('--rim-pose');
  }
 };
}
