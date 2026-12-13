const namespace = "http://www.w3.org/2000/svg";

function appendPath(layer, path, className) {
  const element = document.createElementNS(namespace, "path");
  element.setAttribute("d", path);
  element.setAttribute("class", className);
  element.setAttribute("vector-effect", "non-scaling-stroke");
  element.setAttribute("fill", "none");
  layer.append(element);
}

export function drawAttackPlanLines(layer, records, project) {
  if (!records.length) return;
  const overlay = document.createElementNS(namespace, "g");
  overlay.setAttribute("class", "attack-plan-overlay");
  overlay.setAttribute("pointer-events", "none");
  layer.append(overlay);
  const lines = [], arrows = [], rings = new Set();
  for (const {from, to, curved, radius} of records) {
    const start = project(from.x, from.y, from.z);
    const end = project(to.x, to.y, to.z);
    const lift = Math.max(10, Math.hypot(end.x-start.x, end.y-start.y) * 0.22);
    const segment = curved
      ? `Q ${(start.x+end.x)/2} ${(start.y+end.y)/2-lift} ${end.x} ${end.y}`
      : `L ${end.x} ${end.y}`;
    lines.push(`M ${start.x} ${start.y} ${segment}`);
    const key = [to.x, to.y, to.z, radius].join(",");
    if (radius > 0 && !rings.has(key)) {
      rings.add(key);
      const points = Array.from({length: 48}, (_, index) => {
        const angle = index * Math.PI / 24;
        const point = project(to.x + radius*Math.cos(angle), to.y + radius*Math.sin(angle), to.z);
        return `${point.x} ${point.y}`;
      });
      appendPath(overlay, `M ${points.join(" L ")} Z`, "attack-plan-radius");
    }
    const angle = Math.atan2(end.y-start.y+(curved?2*lift:0), end.x-start.x);
    const length = Math.min(8, Math.hypot(end.x-start.x,end.y-start.y)*0.3);
    const arrow = [-0.46,0.46].map(offset =>
      `${end.x-length*Math.cos(angle+offset)} ${end.y-length*Math.sin(angle+offset)}`);
    arrows.push(`M ${arrow[0]} L ${end.x} ${end.y} L ${arrow[1]}`);
  }
  appendPath(overlay, lines.join(" "), "attack-plan-line");
  appendPath(overlay, arrows.join(" "), "attack-plan-arrow");
}
