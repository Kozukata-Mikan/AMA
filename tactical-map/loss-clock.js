// Shared by the replay director, journal and the compiled terrain renderer.
export const terminal=status=>status==='sunk'||status==='destroyed'||status==='rebuilding';

// Minimum screen time after a confirmed final hit, including the foam or
// settling dust. Shared by automatic camera cuts and single-record review.
export function lossWindowMs(u){
 if(!terminal(u?.status)||terminal(u.beforeStatus)||u.projectileState||u.symbol?.shadow||
    u.observationLevel!=='identified')return 0;
 if(u.branch==='building')return 1590;
 if(u.branch!=='navy')return 0;
 if(u.navalKind==='land')return 1450;
 if(u.navalKind==='air')return 2670;
 if(u.navalKind==='submarine'||u.underwater||u.z<0)return 1710;
 return 2010;
}

// A single reusable descriptor per lost model. The crash, plume and model
// sample the same curve, including when playback jumps past the contact.
export function fallPlan(u,rise,scale){
 const ship=u.navalKind==='air',rotor=u.form?.kind==='rotor';
 const time=Math.min(ship?1.80:1.02,(ship?1.30:.52)+.108*Math.sqrt(Math.max(0,rise)/scale));
 const speed=ship?2.5*scale:rotor?2.1*scale:Math.min(10*scale,u.pass?.speed*.76||8.1*scale);
 return {time,distance:time*speed};
}
