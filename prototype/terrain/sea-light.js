// The polar title flight and the live sea use the same specular response.
// Coordinates are fixed to the water; only crests facing the source sparkle.
// Colours are scene-linear. `eye` and `sun` point away from the surface.
export const seaLightGLSL = /* glsl */ `
float iceCrest(vec2 point) {
 vec2 b = mod(floor(point),256.), f = fract(point);
 f *= f * (3. - 2. * f);
 // Evaluate one lattice row pair without a texture or a high frequency sine.
 vec2 nextCell = mod(b + 1.,256.);
 vec4 h = vec4(b.x,nextCell.x,b.x,nextCell.x) + vec4(b.y,b.y,nextCell.y,nextCell.y) * 71.;
 h = fract(h * .1031);
 h *= h + 31.32;
 h = fract(h * (h + h));
 return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);
}
vec3 seaLight(vec2 worldXZ, vec3 eye, vec3 sun, vec3 tint, float time, float cover) {
 vec2 axis = normalize(sun.xz + vec2(.00001));
 vec2 q = vec2(dot(worldXZ,vec2(-axis.y, axis.x)),dot(worldXZ,axis));
 // A broad shoulder survives in the distance. Fade the fine glints when
 // their projected spacing falls below a pixel rather than letting them crawl.
 float width = fwidth(q.y);
 // Outside the sun lane the strongest possible response is below
 // 2.3 * exp2(-.30 * 76). Sample derivatives before diverging.
 float align = dot(-normalize(eye.xz + vec2(.00001)),axis);
 if(align < .70)return vec3(0.);
 float swell = iceCrest(q * vec2(.31,1.16) + time*vec2(.14,.28));
 float vein = swell;
 if(width<.32){
  float facet = iceCrest(q * vec2(1.14,6.4) + vec2(swell*1.7-time*.33,time*.67));
  vein = mix(swell, mix(swell,facet,.66), 1.-smoothstep(.04,.32,width));
 }
 float column = exp2(-max(0.,1.-align) * (76.+86.*vein));
 float tilt = exp(-abs(eye.y-sun.y)*2.75);
 float glitter = smoothstep(.63,.89,vein) * (1.-smoothstep(.52,1.7,width));
 float sky = (1.-cover)*(.12+.88*tilt);
 return tint * column * sky * (.018+.135*vein+2.1*glitter);
}
`;

// Reuse one tiny deterministic noise lattice for sky and wave distortion.
// GPU mip sampling limits shimmer and avoids several octaves of hash work
// per fragment, especially in the reflected view.
export function windLattice(){
 const bytes=new Uint8Array(128*128);
 let seed=5981;
 for(let i=0;i<bytes.length;i++){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0;
  bytes[i]=seed>>>24;
 }
 return bytes;
}
