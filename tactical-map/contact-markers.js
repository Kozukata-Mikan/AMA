export function drawLastContacts(parent,contacts,project){
  if(!contacts?.length)return;
  const ns='http://www.w3.org/2000/svg';
  const layer=document.createElementNS(ns,'g');
  layer.setAttribute('class','last-contacts');
  layer.setAttribute('pointer-events','none');
  for(const m of contacts){
    const {x,y}=project(m.x,m.y,m.z);
    const g=document.createElementNS(ns,'g');
    g.setAttribute('transform','translate('+x+' '+y+')');
    const ring=document.createElementNS(ns,'circle');
    ring.setAttribute('r',12);
    ring.setAttribute('fill','#142735bb');
    ring.setAttribute('stroke','#ffda93');
    ring.setAttribute('stroke-dasharray','4 3');
    g.append(ring);
    for(const [dx,text] of [[0,'?'],[16,m.name+' · 最終確認 R'+m.turn]]){
      const label=document.createElementNS(ns,'text');
      label.setAttribute('x',dx);
      label.setAttribute('y',4);
      label.setAttribute('text-anchor',dx?'start':'middle');
      label.setAttribute('font-size',dx?12:16);
      label.setAttribute('stroke','#102130');
      label.setAttribute('stroke-width',3);
      label.setAttribute('paint-order','stroke');
      label.setAttribute('fill','#ffda93');
      label.textContent=text;
      g.append(label);
    }
    layer.append(g);
  }
  parent.append(layer);
}
