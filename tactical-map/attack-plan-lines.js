const namespace = "http://www.w3.org/2000/svg";
const point = ({u, z}) => ({x:u.x, y:u.y, z});
const key = (actorId, to) => [actorId, to.x, to.y, to.z].join("|");

// Saved plans are already filtered by the observer. Drafts hold IDs only and
// must be re-resolved against currently displayed, identified contacts.
export function attackFocus(plans, rows, {draft, selectedId, activeIds, actorId, onlySelected}) {
  if (!plans.length && !draft) return {records:plans};
  const visible = new Map();
  if (draft || selectedId) {
    for (const row of rows) {
      if (!row.lost && !row.locked && row.u.observationLevel === "identified")
        visible.set(row.u.instanceId, row);
    }
  }
  const selected = visible.get(selectedId);
  const targetsSelection = line => selected && !selected.u.observationOwn &&
    selected.u.x === line.to.x && selected.u.y === line.to.y && selected.z === line.to.z;
  const records = onlySelected ? plans.filter(line =>
    activeIds.has(line.actorId) || line.actorId === selectedId || line.actorId === actorId || targetsSelection(line)
  ) : plans.slice();
  let primary;
  if (draft) {
    const known = new Map(records.filter(line => !line.radius).map(line => [key(line.actorId, line.to), line]));
    const preview = (source, id) => {
      const from = visible.get(source), target = visible.get(id);
      if (!from?.u.observationOwn || !target || target.u.observationOwn) return;
      const to = point(target), k = key(source, to);
      if (!known.has(k)) {
        const line = {actorId:source, from:point(from), to};
        records.push(line);
        known.set(k, line);
      }
      return known.get(k);
    };
    primary = preview(draft.actor, draft.id);
    if (primary) {
      for (const id of draft.actors ?? []) preview(id, draft.id);
      for (const id of draft.targets ?? []) preview(draft.actor, id);
    }
  }
  primary ??= records.find(line => line.actorId === selectedId) ??
    records.find(targetsSelection) ?? records.find(line => line.actorId === actorId) ??
    records.find(line => activeIds.has(line.actorId));
  return {records, primary};
}

function appendPath(layer, path, className, style) {
  const element = document.createElementNS(namespace, "path");
  element.setAttribute("d", path);
  element.setAttribute("class", className);
  element.setAttribute("vector-effect", "non-scaling-stroke");
  element.setAttribute("fill", "none");
  if (style) element.setAttribute("style", style);
  layer.append(element);
}

function measure(overlay, line, x, y, scale, steep, pixels) {
  const compact = pixels < 290;
  const dx = line.to.x-line.from.x, dy = line.to.y-line.from.y;
  const heading = (Math.round(Math.atan2(dx,-dy)*180/Math.PI)+360)%360;
  const text = document.createElementNS(namespace, "text");
  text.setAttribute("class", "attack-plan-measure");
  text.setAttribute("transform", `translate(${x} ${y}) scale(${1/scale})`);
  text.setAttribute("x", steep ? 22 : 0);
  text.setAttribute("y", steep ? 0 : -36);
  text.setAttribute("text-anchor", steep ? "start" : "middle");
  text.setAttribute("style", `fill:#f1cea0;stroke:#061322;stroke-width:3.5px;paint-order:stroke;white-space:pre;font:500 ${compact?13:15}px Consolas,"Liberation Mono",monospace`);
  text.textContent = String(heading).padStart(3,"0")+(compact?"° / ":"°   /   ")+Math.hypot(dx,dy).toFixed(1)+" 格";
  overlay.append(text);
  // The label collision index uses scaled coordinates before view translation.
  const width = text.textContent.length*(compact?8:9.1)+16;
  return {a:x*scale+(steep?16:-width/2),b:y*scale-(steep?16:52),w:width,h:23};
}

export function drawAttackPlanLines(layer, records, project, {scale=1,primary}={}) {
  if (!records.length) return;
  const overlay = document.createElementNS(namespace, "g");
  overlay.setAttribute("class", "attack-plan-overlay");
  overlay.setAttribute("pointer-events", "none");
  layer.append(overlay);
  const lines = [], arrows = [], rings = new Set();
  let focus;
  for (const record of records) {
    const {from, to, curved, radius} = record;
    const start = project(from.x, from.y, from.z);
    const end = project(to.x, to.y, to.z);
    const dx = end.x-start.x, dy = end.y-start.y;
    const distance = Math.hypot(dx,dy), pixels = distance*scale;
    const lift = curved ? Math.max(10,distance*.22) : 0;
    // Trim the projected quadratic itself so a curved order keeps its tangent
    // at the arrow and clears both icons by the same screen distance at zoom.
    const a = Math.min(.2,39/Math.max(pixels,1));
    const b = 1-Math.min(.23,(radius ? 3 : 56)/Math.max(pixels,1));
    const x = t => start.x+dx*t;
    const y = t => start.y+dy*t-2*lift*t*(1-t);
    const slope = t => dy+2*lift*(2*t-1);
    const segment = curved
      ? `Q ${x((a+b)/2)} ${y(a)+slope(a)*(b-a)/2} ${x(b)} ${y(b)}`
      : `L ${x(b)} ${y(b)}`;
    const path = `M ${x(a)} ${y(a)} ${segment}`;
    const ring = [to.x, to.y, to.z, radius].join(",");
    if (radius > 0 && !rings.has(ring)) {
      rings.add(ring);
      const points = Array.from({length:48}, (_, index) => {
        const angle = index*Math.PI/24;
        const p = project(to.x+radius*Math.cos(angle), to.y+radius*Math.sin(angle), to.z);
        return `${p.x} ${p.y}`;
      });
      appendPath(overlay, `M ${points.join(" L ")} Z`, "attack-plan-radius");
    }
    const angle = Math.atan2(slope(b),dx);
    const length = Math.min(9/scale,distance*.22);
    const arrow = [-.46,.46].map(offset =>
      `${x(b)-length*Math.cos(angle+offset)} ${y(b)-length*Math.sin(angle+offset)}`);
    let marks = `M ${arrow[0]} L ${x(b)} ${y(b)} L ${arrow[1]}`;
    if (pixels>180 && (primary===record || records.length<128)) {
      for (const t of [.25,.5,.75]) {
        const k = 4/(scale*Math.hypot(dx,slope(t)) || 1);
        const w = k*slope(t), h = k*dx;
        marks += ` M ${x(t)-w} ${y(t)+h} L ${x(t)+w} ${y(t)-h}`;
      }
    }
    if (primary===record) focus = {path,marks,start:a,end:b,px:x,py:y,x:x(.5),y:y(.5),pixels,steep:Math.abs(dy)>Math.abs(dx)};
    else { lines.push(path); arrows.push(marks); }
  }
  function batch(path,marks,opacity,prefix) {
    const style = `stroke:#f1cea0;opacity:${opacity};stroke-linecap:butt;stroke-linejoin:round;`;
    appendPath(overlay,path,prefix+"-line",style+"stroke-width:1.35px;stroke-dasharray:6 6");
    appendPath(overlay,marks,prefix+"-arrow",style+"stroke-width:1.15px");
  }
  if (lines.length) batch(lines.join(" "),arrows.join(" "),focus ? .36 : .68,"attack-plan");
  if (focus) {
    // Reuse the visible segment, including curvature, endpoint trims and
    // layer filtering. The atmosphere never requests the raw order list.
    overlay.chartPrimary={actorId:primary.actorId,to:primary.to,
      start:focus.start,end:focus.end,x:focus.px,y:focus.py};
    batch(focus.path,focus.marks,.94,lines.length ? "attack-focus" : "attack-plan");
    if (focus.pixels>145) return measure(overlay,primary,focus.x,focus.y,scale,focus.steep,focus.pixels);
  }
}
