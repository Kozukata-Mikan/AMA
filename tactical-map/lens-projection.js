// The map is an SVG viewBox inside a CSS pan/zoom plane. Its page-space
// rectangle is stable between layout changes. Read the *parsed* transforms
// so rounding, especially at label/clip boundaries, matches the SVG engine.
export function lensProjection(svg,viewport){
 let base;
 function invalidate(){base=null}
 function read(stationary){
  const plane=svg.parentElement;
  const transforms=viewport.transform.baseVal;
  // Only the standard translate + uniform scale has this fast path. CSS
  // previews temporarily move the SVG itself. Never cache their geometry.
  if((stationary||!plane.style.transform)&&transforms.length===2){
   const shift=transforms.getItem(0),zoom=transforms.getItem(1);
   if(shift.type===2&&zoom.type===3&&zoom.matrix.a===zoom.matrix.d){
    // The overlay lives inside the moving plane. For a complete focus
    // chart, size it for the committed SVG, before transient CSS easing.
    const frame=stationary && {root:stationary.matrix,bounds:stationary.rect};
    if(!frame&&!base){
     const root=svg.getScreenCTM(),bounds=svg.getBoundingClientRect();
     if(root?.a>0&&root.d===root.a&&!root.b&&!root.c&&bounds.width&&bounds.height){
      base={root,bounds};
     }
    }
    if(frame||base){
     const {root,bounds}=frame||base;
     return {bounds,matrix:{
      a:root.a*zoom.matrix.a,
      e:root.e+root.a*shift.matrix.e,
      f:root.f+root.d*shift.matrix.f
     }};
    }
   }
  }
  return {matrix:viewport.getScreenCTM(),bounds:svg.getBoundingClientRect()};
 }
 return {read,invalidate};
}
