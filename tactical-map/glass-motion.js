// A damped response in screen space. The tactical projection, map and hit tests
// never see these offsets. Integrating analytically keeps the return independent
// of pointer event rate and avoids instability on slow frames.
export function glassMotion(){
 const axis=()=>({position:0,speed:0,goal:0});
 const x=axis(),y=axis();
 function step(a,dt){
   const z=a.position-a.goal, v=a.speed;
   const decay=Math.exp(-17*dt), c=Math.cos(24*dt), s=Math.sin(24*dt)/24;
   a.position=a.goal+decay*(z*c+(v+17*z)*s);
   a.speed=decay*(v*c-(17*v+865*z)*s);
   if(Math.abs(a.position-a.goal)<.001 && Math.abs(a.speed)<.04){
     a.position=a.goal;a.speed=0;
   }
 }
 function reset(){Object.assign(x,axis());Object.assign(y,axis())}
 return {
   get x(){return x.position},get y(){return y.position},
   get moving(){return x.position!==x.goal||y.position!==y.goal||!!(x.speed||y.speed)},
   // A quarter-screen pan should be easy to see. Limit travel on long drags.
   pan(dx,dy){x.goal=Math.tanh(dx*4.5);y.goal=Math.tanh(dy*5)},
   advance(ms){const dt=Math.max(0,ms)*.001;step(x,dt);step(y,dt)},
   reset
 };
}
