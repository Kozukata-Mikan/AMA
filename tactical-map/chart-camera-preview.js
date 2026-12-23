// Bake static chart paths once per detail window. Units, orders and map picking
// stay on the live SVG viewport, and scale-independent strokes return on settle.
export function createChartPreview(layer) {
  let revision = 0, url = null, frame = null;
  function clear() {
    revision++;
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
    layer.replaceChildren();
    if (url) URL.revokeObjectURL(url);
    url = null;
  }
  function capture(source, scale) {
    clear();
    const token = revision;
    frame = requestAnimationFrame(() => {
      frame = null;
      const bounds = source.getBBox();
      if (!bounds.width || !bounds.height) return;
      const pixels = Math.min(scale * (window.devicePixelRatio || 1), 1600 / Math.max(bounds.width, bounds.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.ceil(bounds.width * pixels));
      canvas.height = Math.max(1, Math.ceil(bounds.height * pixels));
      // This layer is read back once for SVG. Avoid a GPU upload and readback
      // while the 3D entry scene is using the graphics queue.
      const ctx = canvas.getContext("2d", {willReadFrequently:true});
      if (!ctx) return;
      ctx.setTransform(canvas.width / bounds.width, 0, 0, canvas.height / bounds.height,
        -bounds.x * canvas.width / bounds.width, -bounds.y * canvas.height / bounds.height);
      const styles = new Map();
      for (const path of source.children) {
        const key = path.getAttribute("class") + ":" + path.getAttribute("fill");
        if (!styles.has(key)) {
          const css = getComputedStyle(path);
          styles.set(key, {fill:css.fill, stroke:css.stroke, width:parseFloat(css.strokeWidth),
            opacity:Number(css.strokeOpacity), cap:css.strokeLinecap, join:css.strokeLinejoin});
        }
        const style = styles.get(key), shape = new Path2D(path.getAttribute("d"));
        if (style.fill !== "none") { ctx.fillStyle = style.fill; ctx.fill(shape); }
        if (style.stroke !== "none") {
          ctx.strokeStyle = style.stroke; ctx.lineWidth = style.width / scale;
          ctx.lineCap = style.cap; ctx.lineJoin = style.join;
          ctx.globalAlpha = style.opacity; ctx.stroke(shape); ctx.globalAlpha = 1;
        }
      }
      canvas.toBlob(blob => {
        if (!blob || token !== revision) return;
        const image = document.createElementNS("http://www.w3.org/2000/svg","image");
        url = URL.createObjectURL(blob);
        for (const attr of ["x","y","width","height"]) image.setAttribute(attr,bounds[attr]);
        image.setAttribute("preserveAspectRatio","none");
        image.setAttribute("href",url);
        layer.append(image);
      });
    });
  }
  return {capture,clear};
}
