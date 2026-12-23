import * as T from 'three';

// The particle field is a deterministic function of the current view and
// the presentation clock. It consumes no combat dice or campaign state.
export function atmosphere(scene){
 const max=4200,positions=new Float32Array(max*6),colors=new Float32Array(max*6);
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.BufferAttribute(positions,3));
 geo.setAttribute('color',new T.BufferAttribute(colors,3));
 const material=new T.LineBasicMaterial({vertexColors:true,transparent:true,opacity:.52,depthWrite:false});
 const lines=new T.LineSegments(geo,material);
 lines.frustumCulled=false;lines.renderOrder=3;scene.add(lines);
 const mist=new T.Group();scene.add(mist);
 const disc=new T.PlaneGeometry(2,2);disc.rotateX(-Math.PI/2);
 const color=new T.Color();
 let zones=[],key='',area,limit=max;
 const sphere=new T.Sphere();
 const frustum=new T.Frustum(),vp=new T.Matrix4();
 function configure(data,budget=max){
  limit=Math.min(max,budget);
  const stamp=JSON.stringify(data);
  if(key===stamp)return;
  key=stamp;area=data;
  for(const mesh of mist.children)mesh.material.dispose();
  mist.clear();zones=[];
  if(!data)return;
  const {width,height,fronts,base}=data;
  const all=base==='clear'?fronts:[{weather:base,x:0,y:0,radius:Math.hypot(width,height)/2,global:true},...fronts];
  for(const f of all){
   const id=f.weather,storm=id==='typhoon',snow=/snow|blizzard/.test(id);
   if(/rain|thunder|typhoon/.test(id)||snow)zones.push({...f,storm,snow});
   if(/fog|cloud|typhoon|icing|temperature|thunder|tide|blizzard/.test(id)){
    const tint=id==='high-temperature'?0xffb475:id==='sea-tide'?0x58c3fb:storm?0x647789:0xcfdfef;
    const mesh=new T.Mesh(disc,new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,
      uniforms:{tint:{value:new T.Color(tint)},halfSize:{value:new T.Vector2(width/2,height/2)},
        globalZone:{value:!!f.global},clock:{value:0},density:{value:id==='dense-fog'?.48:id==='fog'?.32:.18}},
      vertexShader:`varying vec2 st,world;
      void main(){st=uv*2.-1.;vec4 p=modelMatrix*vec4(position,1.);world=p.xz;gl_Position=projectionMatrix*viewMatrix*p;}`,
      fragmentShader:`varying vec2 st,world;uniform vec3 tint;uniform float clock,density;
      uniform bool globalZone;uniform vec2 halfSize;
      void main(){
       if(any(greaterThan(abs(world),halfSize))) discard;
       float mask=globalZone?1.:1.-smoothstep(.72,1.,length(st));
       float cloud=sin(st.x*9.+clock+sin(st.y*7.))+cos(st.y*12.-clock*.6+sin(st.x*18.));
       gl_FragColor=vec4(tint,mask*density*(.85+.17*cloud));
       #include <colorspace_fragment>
      }`
    }));
    mesh.scale.set(f.radius,1,f.radius);
    mesh.position.set(f.x,.2,f.y);mesh.renderOrder=2;mist.add(mesh);
   }
  }
 }
 function paint(time,center,span,camera){
  if(camera){
   camera.updateMatrixWorld();
   frustum.setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
  }
  let n=0;
  for(const cloud of mist.children){
   cloud.visible=!camera||frustum.intersectsObject(cloud);
   if(cloud.visible)cloud.material.uniforms.clock.value=time*.35;
  }
  const fract=x=>x-Math.floor(x);
  for(const z of zones){
   if(n>=limit||Math.hypot(center.x-z.x,center.y-z.y)>span+z.radius)continue;
   const r=Math.min(z.radius,span);
   const cx=T.MathUtils.clamp(center.x,z.x-z.radius+r,z.x+z.radius-r);
   const cy=T.MathUtils.clamp(center.y,z.y-z.radius+r,z.y+z.radius-r);
   if(z.weather==='thunderstorm' && time%6>.2 && time%6<.52 && n<limit-15 &&
      Math.abs(cx)<area.width/2 && Math.abs(cy)<area.height/2){
    const high=Math.min(120,span*.36);
    for(let j=0;j<12;j++){
     const x=k=>cx+Math.sin(k*7.62+Math.floor(time/6))*Math.min(r*.1,high*.05);
     positions.set([x(j),high*(1-j/12),cy,x(j+1),high*(1-(j+1)/12),cy],n*6);
     colors.fill(1,n*6,n*6+6);n++;
    }
   }
   const density=limit/2400;
   const count=Math.min(limit-n,Math.floor(limit/zones.length),Math.ceil((z.weather.startsWith('light')?280:z.storm?1800:960)*density));
   const length=Math.max(.12,Math.min(span,500)*(z.snow?.003:.018));
   sphere.radius=length*2;
   color.set(z.snow?0xffffff:z.storm?0x9ed9ec:0x89cfe8);
   for(let i=0;i<count;i++){
    const angle=i*2.399963+time*(z.storm?.55:0);
    const d=r*Math.sqrt((i+.5)/count);
    const x=cx+Math.cos(angle)*d,y=cy+Math.sin(angle)*d;
    if(Math.abs(x)>area.width/2||Math.abs(y)>area.height/2||(x-z.x)**2+(y-z.y)**2>z.radius**2)continue;
    const h=(1-fract(i*.6317+time*(z.snow?.17:.84)))*Math.min(160,span*.38);
    sphere.center.set(x,h,y);
    if(camera&&!frustum.intersectsSphere(sphere))continue;
    const dx=z.storm?-Math.sin(angle):Math.sin((z.bearing??115)*Math.PI/180);
    const dy=z.storm?Math.cos(angle):-Math.cos((z.bearing??115)*Math.PI/180);
    const wind=z.storm?1.5:.45;
    positions.set([x,h,y,x-dx*length*wind,h+length,y-dy*length*wind],n*6);
    color.toArray(colors,n*6);color.toArray(colors,n*6+3);n++;
   }
  }
  lines.visible=n>0;geo.setDrawRange(0,n*2);
  if(n)for(const attr of [geo.attributes.position,geo.attributes.color]){
   attr.clearUpdateRanges();attr.addUpdateRange(0,n*6);attr.needsUpdate=true;
  }
 }
 return {configure,paint,get count(){return geo.drawRange.count/2},active:()=>zones.length>0||mist.children.length>0,dispose(){configure(null);scene.remove(lines,mist);geo.dispose();disc.dispose();material.dispose()}};
}
