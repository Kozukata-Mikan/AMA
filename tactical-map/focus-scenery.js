// Only pass observed instances. Decorations live in the same visibility group as their owner.
export function district(parent,u,z,project,detail=1){
  const b=u.snapshot?.building;
  if(u.branch!=='building'||!b||u.observationLevel!=='identified'||detail<.24)return;
  const p=project(u.x,u.y,z), paths=new Map();
  function poly(points,fill){
    const d=points.map(([x,y,h=0])=>{
      const v=project(u.x+x,u.y+y,z+h);
      return (v.x-p.x).toFixed(2)+','+(v.y-p.y).toFixed(2);
    });
    paths.set(fill,(paths.get(fill)||'')+'M'+d.join('L')+'Z');
  }
  function block(x,y,w,l,h){
    poly([[x+w,y],[x+w,y+l],[x+w,y+l,h],[x+w,y,h]],'#151826');
    poly([[x,y+l],[x+w,y+l],[x+w,y+l,h],[x,y+l,h]],'#29293c');
    poly([[x,y,h],[x+w,y,h],[x+w,y+l,h],[x,y+l,h]],'#555369');
  }
  if(b.kind==='city'){
    const metro=b.cityType==='metro',fort=b.cityType==='fortress',n=detail<1?2:metro?4:3;
    for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++){
      if(Math.abs(i)+Math.abs(j)<2)continue;
      const f=((i+5)*17+(j+5)*31+i*j*3)%13;
      if(f<2&&!fort)continue;
      block(i*5,j*5,3.8,3.5,fort&&Math.max(Math.abs(i),Math.abs(j))===n?5:1+f*(metro?.72:.19));
    }
  }else if(b.kind==='airport'&&b.airportType!=='anchorage'){
    for(let i=0;i<Math.min(3,b.runways||1);i++)block(-17,-10-i*4,34,2.4,.3);
    for(let i=-1;i<=1;i++)block(i*8,9,6,4,2);
  }else{
    for(let i=-1;i<=1;i++){block(i*9,3,3,14,.45);block(i*9,-10,6,5,2.6)}
  }
  for(const [fill,d] of paths){
    const el=document.createElementNS('http://www.w3.org/2000/svg','path');
    el.setAttribute('d',d);el.setAttribute('fill',fill);el.setAttribute('pointer-events','none');
    el.setAttribute('class','focus-district');parent.append(el);
  }
}
