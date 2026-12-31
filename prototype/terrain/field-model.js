import * as T from 'three';
import {conceptKit,roles} from './concept-kit.js';
import {drawNavy} from './naval-concept.js';
import {drawAir} from './air-concept.js';
import {drawArmy} from './army-concept.js';
import {paintColors} from './field-finish.js';
import {accent} from './study-atmosphere.js';

export const recognition=side=>accent(0,side)??'#8b989d';
// One faceted body for all identified large inertial projectiles. The
// recessed bell stays dark at rest. Flight light belongs to the replay.
function drawBallistic({skin,quad}){
 const stations=[
  [-1.8,.012,'ink'],[-1.31,.17,'light'],[-1.12,.205,'hull'],
  [-.99,.205,'mark'],[.46,.205,'white'],[.54,.228,'steel'],
  [1.43,.228,'hull'],[1.56,.116,'facet'],[1.8,.171,'steel'],
  [1.8,.129,'light'],[1.63,.084,'ink']
 ];
 skin(stations.map(([z,r])=>Array.from({length:8},(_,i)=>{
  const angle=(i+.5)*Math.PI/4;
  return [Math.cos(angle)*r,Math.sin(angle)*r,z];
 })),(_,j)=>stations[j][2]);
 for(const [x,y] of [[1,0],[-1,0],[0,1],[0,-1]]){
  const p=(r,z)=>[x*r,y*r,z];
  quad(p(.18,.73),p(.53,1.29),p(.53,1.57),p(.18,1.43),'facet');
  quad(p(.53,1.29),p(.60,1.40),p(.60,1.60),p(.53,1.57),'mark');
 }
}
const makers={navy:drawNavy,air:drawAir,army:drawArmy,ballistic:drawBallistic};
export function fieldGeometry(plan){
 const b=conceptKit(),build=makers[plan.branch];
 if(!build)return;
 build(b,plan);
 const paint=paintColors(plan.branch,'ally').map(([r,g,b])=>(r<<16)|(g<<8)|b);
 const g=b.geometry(paint);
 // -Z is the bow. Preserve the established 2.8-grid hull before the unit
 // matrix applies the size ratio. Weapons can extend beyond this footprint.
 const wing=plan.branch==='air'&&plan.wing;
 if(plan.branch==='navy')g.scale(.66,.47,.35);
 else if(plan.branch==='army')g.scale(.57,.57,.57);
 else g.scale(...(wing?[.83,.94,1.06]:[1,1,1]));
 const data=new Uint8Array(b.materials.length*3);
 for(let i=0;i<b.materials.length;i++)data.fill(roles.indexOf(b.materials[i]),3*i,3*i+3);
 g.setAttribute('paintRole',new T.Uint8BufferAttribute(data,1));
 delete g.userData.roles;
 g.userData.fieldModel=plan.branch;
 g.computeBoundingBox();g.computeBoundingSphere();
 return g;
}
// One instanced draw per shape. The per-instance colour applies to a few
// recognition panels only. World illumination and flash/shadow lights stay
// in THREE's normal light pipeline.
export function fieldMaterial(environment,fade=false){
 const m=new T.MeshLambertMaterial({vertexColors:true,flatShading:true,side:T.DoubleSide,transparent:fade});
 m.forceSinglePass=true;
 m.userData.appearance=environment;
 m.customProgramCacheKey=()=> 'ama-maritime-594-alpha';
 m.onBeforeCompile=shader=>{
  shader.uniforms.amaLight=environment;
  shader.vertexShader='attribute float paintRole,amaCover,amaSoot;varying float role,cloud,scorch;varying vec3 paintPoint;\n'+shader.vertexShader.replace('#include <color_vertex>',`
    role=paintRole;cloud=amaCover;scorch=amaSoot;
    paintPoint=position;
    // Retain Three's vertex alpha initialization. Replacing only RGB
    // leaves vColor.a undefined on transparent meshes (including a
    // future casualty long before the hit in a legacy replay).
    #include <color_vertex>
    #ifdef USE_INSTANCING_COLOR
      vColor.rgb=abs(role-7.)<0.2?instanceColor:color.rgb;
    #endif
  `);
  shader.fragmentShader=`
  varying float role,cloud,scorch;
  varying vec3 paintPoint;
  uniform vec3 amaLight; // dusk, night and cloud cover
  float grainAt(vec3 p){
   p=fract(p*vec3(.113,.119,.097));
   p+=dot(p,p.yzx+31.4);
   return fract((p.x+p.y)*p.z);
  }
  `+shader.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 wn=inverseTransformDirection(normal,viewMatrix);
    vec3 eyeDir=isOrthographic?vec3(0.,0.,1.):normalize(vViewPosition);
    float sky=clamp(wn.y*.55+.46,0.,1.);
    float rim=pow(1.-clamp(dot(normal,eyeDir),0.,1.),3.);
    float night=amaLight.y;
    float dusk=amaLight.x*(1.-cloud*.63);
    vec3 skyHue=mix(vec3(.70,.88,1.),vec3(.67,.59,.81),dusk);
    vec3 sunHue=mix(vec3(.74,.83,.89),vec3(1.,.52,.27),dusk);
    float iron=1.-step(.3,abs(role-4.));
    float windowPane=1.-step(.3,abs(role-6.));
    float mark=1.-step(.3,abs(role-7.));
    float deck=1.-step(.3,abs(role-5.));
    float glare=0.;
    #if NUM_DIR_LIGHTS > 0
      vec3 halfDirection=normalize(eyeDir+directionalLights[0].direction);
      glare=pow(clamp(dot(normal,halfDirection),0.,1.),mix(19.,58.,windowPane));
    #endif
    // Object-local paint wear, filtered away at small projected size.
    float spread=length(fwidth(paintPoint));
    float closeUp=1.-smoothstep(.006,.043,spread);
    vec3 p=paintPoint*vec3(38.,27.,31.);
    float weathering=(grainAt(floor(p))-.5)*.18
      +(grainAt(floor(p*vec3(2.5,.26,2.5)))-.5)*.13
      -deck*.13*step(.86,fract(p.x*1.6));
    vec3 fill=skyHue*(.22+.32*sky)*(.80-.52*night);
    float localSun=clamp((1.-.55*cloud)/(1.-.55*amaLight.z),.44,2.);
    outgoingLight=outgoingLight*1.45*localSun+diffuseColor.rgb*fill;
    outgoingLight*=1.+closeUp*weathering;
    outgoingLight+=sunHue*(.18+.25*iron+.44*windowPane)*glare*(1.-night*.75)*(1.-cloud*.82);
    outgoingLight+=skyHue*(.073+.056*iron+.18*windowPane)*rim*(1.-night*.62);
    outgoingLight+=windowPane*(vec3(.084,.048,.023)+skyHue*.055*sky);
    outgoingLight=mix(outgoingLight,diffuseColor.rgb*(1.02-night*.37),.81*mark);
    if(scorch>0.){
      // Char reuses the same local coordinates as paint wear. Faction
      // panels, glass, armour and decks all cool down on the same model.
      float dark=dot(outgoingLight,vec3(.25,.6,.15))*.14;
      float ash=clamp(scorch*(1.07+weathering*1.7),0.,1.);
      outgoingLight=mix(outgoingLight,vec3(.035,.027,.024)+dark,ash);
    }
    #include <opaque_fragment>
  `);
 };
 return m;
}
