// This skin reuses the command deck's controls and leaves their handlers intact.
export function mountGlassDeck(){
  const body=document.body, header=document.querySelector('body.cd > header');
  if(!header||body.classList.contains('glass-deck')) return;
  const brand=header.querySelector('.cd-brand');
  if(brand){
    brand.setAttribute('aria-label',brand.title?'AMA · '+brand.title:'AMA');
    brand.innerHTML='<svg viewBox="-17 -1 392 107" fill="currentColor" aria-hidden="true" width="76" height="21"><path d="M0 104 50 0H54L105 104H90L47 15 5 104ZM127 104V0H130L183 85 232 0H235V104H222V25L177 104H175L132 32V104ZM253 104 303 0H307L358 104H343L300 15 258 104Z"/><path d="M-17 69H375M19 73H76M271 73H329" stroke="currentColor" stroke-width="1.6"/></svg>';
  }
  const bar=header.querySelector('.toolbar');
  if(bar)bar.setAttribute('aria-label','地図と作戦の操作');
  body.classList.add('glass-deck');
  return ()=>body.classList.remove('glass-deck');
}
