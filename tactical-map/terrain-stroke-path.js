// Resample distance, not the event rate. Always include a released endpoint,
// and never bridge two disconnected visits through the outside of the map.
export function strokePath(brush, anchor = null) {
  const step = Math.max(1, brush.radius / 3);
  let last=anchor, stamped=anchor, carry=0;
  function flush(points) {
    if(last && last!==stamped && (!stamped || Math.hypot(last.x-stamped.x,last.y-stamped.y)>1e-6))points.push(last);
    stamped=last;
    carry=0;
  }
  return {
    add(point,points) {
      if(!point){
        flush(points);
        last=stamped=null;
        return;
      }
      if(!last){
        points.push(point);
        last=stamped=point;
        return;
      }
      const dx=point.x-last.x, dy=point.y-last.y, distance=Math.hypot(dx,dy);
      if(distance<1e-8)return;
      for(let t=step-carry;t<=distance;t+=step){
        stamped={x:last.x+dx*t/distance,y:last.y+dy*t/distance};
        points.push(stamped);
      }
      carry=(distance+carry)%step;
      last=point;
    },
    flush,
    end:()=>last
  };
}
