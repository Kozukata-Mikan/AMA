// Both the full chart and the card use this world-space emitter. At distant
// map scales use the original signal sized for readability. At inspection
// scale use deck-height particles attached to the ship and its flooded pitch.
// Never infer a damage compartment or intensity from the other side's data.
const TAU=Math.PI*2;
const ember=[0xfff4ac,0xffd259,0xff9a2e,0xf65c24,0xdf3c14];
const soot=[0x302d32,0x3d3940,0x50484a,0x65585b,0x75696b];
export function chartDamage(fx,u,time,density){
 const p=u.point,plan=u.form?.layout?.plan;
 if(!u.form?.ship||u.far||!plan||u.extent<16){
  fx.damage(p,u.size,time,u.heavy,u.fire,u.air?u.heading??0:null);
  return;
 }
 const a=(u.heading||0)*Math.PI/180,st=Math.sin(a),ct=Math.cos(a);
 const len=u.form.length,sy=Math.sqrt(len)*u.size,sz=len*u.size;
 const lift=plan.domain==='land'?.59:plan.hull==='carrier'?.145:plan.hull==='auxiliary'?.105:0;
 const deck=plan.domain==='air'?.72:plan.domain==='submarine'?.32:(.318+plan.size*.043+lift)*.47;
 const pitch=u.flood?.18:0;
 const dz=sz*(.37*Math.cos(pitch)+deck*Math.sin(pitch));
 const x=p.x-st*dz,y=p.y+sy*(deck*Math.cos(pitch)-.37*Math.sin(pitch)),z=p.z+ct*dz;
 const s=sy*(.86+.14*Math.min(2,50/u.extent));
 // The frame clock, rather than frame count, advances the plume. The same
 // visible world position therefore produces the same phase in either lens.
 const seed=Math.sin(u.x*.71+u.y*.97)*.5+.5;
 const black=Math.ceil((u.heavy?16:10)*density);
 for(let i=0;i<black&&!fx.full;i++){
  const t=(seed+time*(u.heavy?.32:.54)+i/black)%1;
  const w=.036+t*.095,drift=t*t*(u.heavy?1.12:.58);
  const r=s*(.065+.142*t)*(1-t**5)*(u.heavy?1.45:.89);
  const rise=(u.fire?.41:.09)+t*(u.heavy?2.05:1.12);
  const k=TAU*(seed+.31*i+.17*t);
  fx.puff(x+s*(w*Math.cos(k)+drift),y+s*rise,z+s*(w*Math.sin(k)+.3*drift),r,
   soot[Math.min(4,Math.floor(t*3)+i%2)],1.28);
 }
 if(!u.fire)return;
 const count=Math.ceil(density*25);
 for(let i=0;i<count&&!fx.full;i++){
  const t=(seed+time*(1.07+.11*(i%4))+i/count)%1,k=TAU*(seed+.382*i+.018*Math.sin(t*TAU));
  const w=(.073+.040*(i%3))*(1-.4*t);
  const r=(1-t*.89)*(.086+.018*(i%3))*s;
  const l=w*Math.cos(k),b=w*Math.sin(k);
  fx.puff(x+s*(l*ct-b*st+t*t*.14),y+s*(.092+t*(.53+.10*(i%3))),z+s*(l*st+b*ct),r,
   ember[Math.min(4,Math.floor(t*5))],1.8+.52*Math.sin(i));
 }
}
