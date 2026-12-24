import {sampleTerrain} from './terrain-data.js';
import {projectDisplayPoint as project} from './relief-display.js';

const tools = [
  ['raise','隆起','標高を上げる','M2 17 8 9l6 8m-4-6 4-5 6 11M14 8V2m-3 3 3-3 3 3'],
  ['lower','低下','標高を下げる','M2 5l5 12 5-7 4 7 4-12M11 2v6m-3-3 3 3 3-3'],
  ['smooth','平滑','平滑化','M1 9q4-9 9 0t11 0M1 15q4-5 9 0t11 0'],
  ['land','陸地','陸地を描く','M2 14Q1 9 7 8Q12 0 18 7Q25 17 15 17Q3 20 2 14ZM7 13Q10 6 15 12Z'],
  ['sea','海域','海域を描く','M1 7q3 3 7 0 3 3 7 0 3 3 6 0M1 13q3 3 7 0 3 3 7 0 3 3 6 0'],
  ['level','標高指定','指定標高に近づける','M2 17 7 9h9l4 8M2 5h18M9 13h5'],
  ['road','道路','道路を描く','M4 18 9 3m9 15L13 3m-2 1v2m0 3v2m0 3v3'],
  ['river','河川','河川を描く','M6 2c16 7-12 9 3 16M12 2c16 7-12 9 3 16'],
  ['shallow','浅海','浅海を描く','M1 7q3 3 7 0 3 3 7 0 3 3 6 0M3 13h1m3 3h1m3-3h1m3 3h1m3-3h1'],
  ['eraseRoad','道路消去','道路を消す'],
  ['eraseRiver','河川消去','河川を消す'],
  ['eraseShallow','浅海消去','浅海を消す']
];
const kinds={land:'陸地',river:'河川',sea:'海域',shallow:'浅海'};
const element=(tag,cls,text='')=>Object.assign(document.createElement(tag),{className:cls,textContent:text});
function vector(parent,tag,attrs) {
  const el=document.createElementNS('http://www.w3.org/2000/svg',tag);
  for(const [key,value] of Object.entries(attrs))el.setAttribute(key,value);
  parent.append(el);
  return el;
}

export function mountBrushTools(container) {
  const mode=element('select','brush-list'), palette=element('div','brush-palette');
  mode.setAttribute('aria-label','ブラシ');
  palette.setAttribute('role','group');
  palette.setAttribute('aria-label','ブラシ');
  const buttons=new Map();
  container.append(mode,palette);
  for(const [id,title,description,d] of tools) {
    mode.append(new Option(description,id));
    const b=element('button','brush-tool');
    b.type='button';
    b.title=description;
    b.setAttribute('aria-label',description);
    b.dataset.brush=id;
    if(d && document.createElementNS) {
      const icon=vector(b,'svg',{viewBox:'0 0 22 20',width:21,height:20,'aria-hidden':true});
      vector(icon,'path',{d,stroke:'currentColor','stroke-width':1.3,'stroke-linejoin':'round','stroke-linecap':'round',fill:'none'});
    }
    b.append(element('span','',title));
    b.addEventListener('click',()=>{mode.value=id;sync()});
    palette.append(b);
    buttons.set(id,b);
  }

  function control(label,key,value,min,max,step) {
    const row=element('div','brush-value');
    const slider=element('input',''), input=element('input','');
    for(const field of [slider,input]){
      Object.assign(field,{type:field===slider?'range':'number',min,max,step:field===input?'any':step,value});
      field.setAttribute('aria-label',label+(field===input?'':' 調整'));
      field.dataset.setting=key;
    }
    slider.addEventListener('input',()=>{input.value=slider.value;sync()});
    input.addEventListener('input',()=>{slider.value=input.value;sync()});
    row.append(element('span','',label),slider,input);
    container.append(row);
    return {row,input,slider};
  }
  const radius=control('半径','radius',30,5,200,1);
  const strength=control('強度','strength',5,.1,50,.1);
  const target=control('指定標高','target',20,-200,600,1);
  const sample=element('div','brush-sample');
  const kind=element('span','','—'),coord=element('span','brush-position','X —　Y —　Z —');
  sample.append(kind,coord);
  container.append(sample);
  function sync(){
    for(const [id,button] of buttons)button.setAttribute('aria-pressed',String(mode.value===id));
    strength.row.hidden=!['raise','lower','smooth','level','land','sea'].includes(mode.value);
    target.row.hidden=mode.value!=='level';
  }
  mode.addEventListener('change',sync);
  sync();
  function read(){
    sync();
    const brush={mode:mode.value};
    for(const field of [radius,strength,target]){
      const input=field.input;
      if(!field.row.hidden && (input.value===''||!Number.isFinite(+input.value)||+input.value<+input.min||+input.value>+input.max))
        throw Error(input.getAttribute('aria-label')+'は '+input.min+'～'+input.max+' で指定してください。');
      brush[input.dataset.setting]=field.row.hidden ? 5 : +input.value;
    }
    return brush;
  }
  return {
    read, mode, radius:()=>Math.min(200,Math.max(5,+radius.input.value||5)),
    changeRadius(step) {
      radius.input.value=radius.slider.value=String(Math.min(200,Math.max(5,+radius.input.value+step)));
    },
    describe(point,terrain){
      if(!point){kind.textContent='—';coord.textContent='X —　Y —　Z —';return}
      const s=sampleTerrain(terrain,point.x,point.y);
      kind.textContent=(kinds[s.kind]??'—')+(s.road?'・道路':'');
      coord.textContent='X '+point.x.toFixed(1)+'　Y '+point.y.toFixed(1)+'　Z '+s.height.toFixed(1);
    }
  };
}

// A non-interactive contour projected onto the live terrain, under the
// same SVG viewport transform as the map. Never stored in the scene.
export function mountBrushCursor(svg,tools){
  const viewport=svg.querySelector?.('#viewport');
  if(!viewport)return {draw(){},clear(){},destroy(){}};
  const g=vector(viewport,'g',{'class':'brush-cursor','pointer-events':'none','aria-hidden':'true'});
  const area=vector(g,'path',{'class':'brush-footprint','vector-effect':'non-scaling-stroke'});
  const line=vector(g,'path',{'class':'brush-guide','vector-effect':'non-scaling-stroke'});
  function clear(){g.setAttribute('display','none');tools.describe(null)}
  clear();
  function draw(p,terrain,anchor,brush) {
    if(!p){clear();return}
    const r=brush?.radius??tools.radius(), mode=brush?.mode??tools.mode.value;
    const xy=(x,y)=>{
      x=Math.max(-terrain.width/2,Math.min(terrain.width/2,x));
      y=Math.max(-terrain.height/2,Math.min(terrain.height/2,y));
      const q=project(x,y,sampleTerrain(terrain,x,y).surface);
      return q.x.toFixed(2)+' '+q.y.toFixed(2);
    };
    let d='';
    for(let i=0;i<64;i++){
      const a=i*Math.PI/32;
      d+=(i?'L':'M')+xy(p.x+r*Math.cos(a),p.y+r*Math.sin(a));
    }
    area.setAttribute('d',d+'Z');
    line.setAttribute('d',anchor?'M'+xy(anchor.x,anchor.y)+'L'+xy(p.x,p.y):'');
    g.setAttribute('display','inline');
    g.style.color=mode.startsWith('erase')?'#ffae83':['river','shallow','sea'].includes(mode)?'#8cf2e6':'#ffdf9d';
    tools.describe(p,terrain);
  }
  return {draw,clear,destroy(){g.remove()}};
}
