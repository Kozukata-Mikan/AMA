import {navalLossLabel} from './naval-kind.js?v=catalog-layout-2';
import {drawCatalogSymbol} from "./catalog-symbols.js?v=visual-support-bridge-1";
import {drawBuildingIcon,transformBuildingPath} from "./building-runtime.js?v=facility-rules-1";
import {navalSymbolPath} from "../js/naval-symbols.js?v=naval-formation-2";
import {FACTION_OPTIONS} from "../js/faction-data.js";

const svgNS="http://www.w3.org/2000/svg";
const el=(tag,text="")=>Object.assign(document.createElement(tag),{textContent:text});
export function counterState(u) {
  const status=u.armyState?.status??u.shipState?.status ?? u.aircraftState?.status ?? u.buildingState?.status;
  if (["sunk","destroyed","rebuilding"].includes(status)) return "lost";
  return ["sinking","heavy","moderate"].includes(status)?status:"normal";
}
const labels={lost:"喪失",sinking:"沈没寸前",heavy:"大破",moderate:"中破",normal:"通常"};
export function counterIcon(u) {
  const svg=document.createElementNS(svgNS,"svg");
  svg.setAttribute("viewBox","-40 -40 80 80");
  if(u.observationLevel==="shadow") return el("span","？");
  const item={...u.snapshot,branch:u.branch};
  if(item.branch==="building") drawBuildingIcon(u,svg,p=>transformBuildingPath(p,(x,y)=>({x,y})));
  else if(!drawCatalogSymbol(svg,item)){
    const path=document.createElementNS(svgNS,"path");
    if(item.branch==="navy")svg.setAttribute("viewBox","-16 -19 32 32");
    path.setAttribute("d",item.branch==="navy"?navalSymbolPath(item.naval?.iconType??"combat"):"M0 -28 L25 0 L0 28 L-25 0 Z");path.setAttribute("fill","currentColor");svg.append(path);
  }
  return svg;
}
function effects(u){
  const fx=u.shipState?.effects;
  return [(fx?.fire||u.observedEffects?.fire||u.buildingState?.slots?.some(s=>s.effects?.fire))&&"🔥",
    fx?.flooding&&"💧"].filter(Boolean).join("");
}
// A member can appear as a tile, in a stack and in several parent headings.
// Keep all representations in sync, including ones in a collapsed branch.
export function rosterChecks(selected){
  const byMember=new Map();
  function paint(check){
    check.input.checked=check.count>0&&check.count===check.total;
    check.input.indeterminate=check.count>0&&check.count<check.total;
  }
  function track(input,members){
    const check={input,count:0,total:members.length};
    for(const {instanceId:id} of members){
      if(!byMember.has(id))byMember.set(id,[]);
      byMember.get(id).push(check);
      if(selected.has(id))check.count++;
    }
    paint(check);
  }
  function change(ids,value,dirty){
    for(const id of ids){
      if(selected.has(id)===value)continue;
      if(value)selected.add(id);else selected.delete(id);
      for(const check of byMember.get(id)??[]){
        check.count+=value?1:-1;
        dirty.add(check);
      }
    }
  }
  return {track,reset(){byMember.clear()},
    set(ids,value){
      const dirty=new Set();
      change(ids,value,dirty);
      dirty.forEach(paint);
    },
    replace(ids){
      const dirty=new Set();
      change(selected,false,dirty);
      change(ids,true,dirty);
      dirty.forEach(paint);
    }
  };
}

export function mountFormationBoard(store,{inspect,highlight}){
  const selected=new Set(),expanded=new Set(),folded=new Set();
  const trigger=el("button","編隊管制");trigger.id="openFormationBoard";document.querySelector(".toolbar").append(trigger);
  const dialog=el("dialog");dialog.className="formation-board";dialog.setAttribute("aria-label","編隊管制");
  const header=el("header"),close=el("button","地図に戻る"),body=el("div"),detail=el("output"),status=el("output");
  header.append(el("h2","編隊管制"),close);close.onclick=()=>dialog.close();
  const bar=el("div");bar.className="fb-bar";
  function filter(label,options){
    const wrap=el("label",label),input=el("select");
    for(const [value,name] of options)input.add(new Option(name,value));
    wrap.append(input);bar.append(wrap);return input;
  }
  const side=filter("観察陣営",[["ally","味方"],["enemy","敵"],["neutral","中立"]]);
  const faction=filter("色陣営",[["*","すべて"],...FACTION_OPTIONS]);
  const kind=filter("種別",[["*","すべて"],["army","陸軍"],["surface","水上艦"],["submarine","水中艦"],["land","陸上艦"],["airship","空中艦"],["air","航空機"],["building","施設"],["special","特殊"]]);
  const clear=el("button","選択解除"),cancel=el("button","選択分の移動計画を取消");
  bar.append(clear,cancel);body.className="fb-tree";detail.className="fb-detail";
  dialog.append(header,bar,status,detail,body);document.body.append(dialog);
  const checks=rosterChecks(selected);
  let observer,focus="",receipt="",renderedScene,renderedFaction,renderedKind;
  let showDetail;
  function showStatus(scene){
    status.textContent="選択 "+selected.size+"　"+(receipt||"地図で選択中の算子をドラッグして一括移動");
    cancel.disabled=scene.turn.phaseId!=="movement"||!selected.size;
  }
  function setReceipt(text){receipt=text;render();}
  async function run(action){try{await action();}catch(error){setReceipt(error.message);}}
  side.onchange=()=>run(()=>store.setObservationSide(side.value));
  function resetFilter(){checks.replace([]);focus="";receipt="";highlight(selected);render();}
  faction.onchange=kind.onchange=clear.onclick=resetFilter;
  function toggle(members,value){
    checks.set(members.map(u=>u.instanceId),value);
    highlight(selected);render();
  }
  function check(members,name){
    const input=el("input");input.type="checkbox";input.setAttribute("aria-label",name+"を選択");
    checks.track(input,members);
    input.onchange=()=>toggle(members,input.checked);return input;
  }
  function tile(u,stack){
    const members=stack?.members??[u],name=stack?.name??u.name;
    const order=["normal","moderate","heavy","sinking","lost"];
    const states=members.map(counterState);
    const state=states.every(s=>s==="lost")?"lost":states.filter(s=>s!=="lost").reduce((a,b)=>order.indexOf(a)>order.indexOf(b)?a:b,"normal");
    const tile=el("div");tile.className="fb-tile "+state+(stack?" stacked":"");tile.title=name+" · "+(navalLossLabel(u)??labels[state]);tile.dataset.unitId=u.instanceId;
    const btn=el("button");btn.className="fb-face";btn.append(counterIcon(u),el("span",name));
    if(stack)btn.append(el("b","×"+members.length));
    if(state==="lost")btn.append(Object.assign(el("strong","×"),{className:"fb-cross"}));
    const marks=el("i",["🔥","💧"].filter(sign=>members.some(m=>effects(m).includes(sign))).join(""));btn.append(marks);
    btn.onclick=()=>{if(stack)stack.toggle();else{focus=u.instanceId;inspect(u);showDetail?.()}};
    tile.append(btn,check(members,name));if(!stack&&u.observationOwn){
      tile.draggable=true;tile.ondragstart=e=>e.dataTransfer.setData("application/x-ama-unit",u.instanceId);
    }return tile;
  }
  function drop(node,id){
    node.ondragover=e=>{if(e.dataTransfer.types.includes("application/x-ama-unit")){e.preventDefault();e.stopPropagation();}};
    node.ondrop=e=>{const unit=e.dataTransfer.getData("application/x-ama-unit");if(!unit)return;e.preventDefault();e.stopPropagation();run(async()=>{await store.transferRosterUnit(unit,id);setReceipt("所属を変更しました。");});};
  }
  function render(){
    const scene=store.getSceneSnapshot(),current=scene.controls.observationSide;
    if(observer!==current){selected.clear();expanded.clear();folded.clear();focus="";receipt="";observer=current;highlight(selected);}
    // The store reuses one immutable observed snapshot until a commit.
    // A filter or a new snapshot invalidates the entire view, including
    // detached tiles, so stale contacts never survive a side change.
    if(renderedScene && (renderedScene!==scene||renderedFaction!==faction.value||renderedKind!==kind.value)){
      renderedScene=null;showDetail=null;checks.reset();body.replaceChildren();
      detail.textContent="";
    }
    if(!dialog.open)return;
    showStatus(scene);
    if(renderedScene===scene){showDetail();return}
    renderedScene=scene;renderedFaction=faction.value;renderedKind=kind.value;
    side.value=current;side.disabled=scene.controls.enemyAutonomy;
    const all=scene.instances.concat(store.getRosterLosses()),byId=new Map(all.map(u=>[u.instanceId,u]));
    const units=all.filter(u=>{
      let k=u.snapshot?.special?"special":u.branch==="navy"?u.snapshot?.naval?.kind??"surface":u.branch;
      if(u.branch==="navy"&&k==="air")k="airship";
      return (faction.value==="*"||u.faction===faction.value)&&(kind.value==="*"||kind.value===k);
    });
    body.classList.toggle("large-roster",units.length>=256);
    const groups=new Map(scene.groups.map(g=>[g.id,g])),nodes=new Map(),roots=[];
    function node(id){if(!nodes.has(id))nodes.set(id,{id,units:[],members:[],children:[]});return nodes.get(id);}
    const parentHints=new Map();
    for(const u of units){
      const air=u.aircraftState,host=byId.get(air?.hostId??air?.sortieHomeId);
      let formation=air?.formationId;
      if(formation && !groups.has(formation)){
        const key=JSON.stringify(["squadron",host?.instanceId??u.side,formation]);
        groups.set(key,{id:key,name:(host?host.name+" / ":"")+formation,parentId:host?.groupId,kind:"squadron",formationId:formation});
        formation=key;
      }
      const ids=[u.groupId,formation,host?.groupId].filter(id=>groups.has(id));
      for(let i=0;i<ids.length-1;i++)if(ids[i]!==ids[i+1]&&!groups.get(ids[i]).parentId)parentHints.set(ids[i],ids[i+1]);
      node(ids[0]??"").units.push(u);
    }
    function link(n,path){
      if(n.linked)return;n.linked=true;
      const parent=groups.get(n.id)?.parentId??parentHints.get(n.id);
      if(parent&&!path.has(parent)&&parent!==n.id){const p=node(parent);p.children.push(n);link(p,new Set([...path,n.id]));}
      else roots.push(n);
    }
    for(const n of nodes.values())link(n,new Set());
    if(!nodes.has(""))roots.push(node(""));
    function collect(n){n.members=n.units.concat(n.children.flatMap(collect));return n.members;}
    roots.forEach(collect);
    function branch(n){
      const g=groups.get(n.id),section=el("section"),heading=el("div"),grid=el("div");
      section.className="fb-branch";grid.className="fb-grid";heading.className="fb-heading";

      const name=g?.name??"編隊なし",fold=el("button");
      fold.setAttribute("aria-label",name+"を開閉");
      heading.append(fold,check(n.members,name),el("strong",name),el("small",String(n.members.length)));
      section.append(heading);if(!g?.observationForeign)drop(section,g?.kind==="squadron"?{formationId:g.formationId}:n.id||null);
      // Build the branch lazily. Folding detaches only its own children and
      // keeps all sibling DOM, keyboard focus and drag handlers untouched.
      let children;
      function paintBranch(){
        const closed=folded.has(n.id);
        fold.textContent=closed?"▸":"▾";
        fold.setAttribute("aria-expanded",String(!closed));
        if(closed){
          if(children)while(heading.nextSibling)children.append(heading.nextSibling);
          return;
        }
        if(!children){
          children=document.createDocumentFragment();
          children.append(grid);
          if(g?.kind==="cluster"&&n.units.length){
            let pop;
            function paintStack(){
              if(!expanded.has(g.id)){pop?.remove();return}
              if(!pop){
                pop=el("div");pop.className="fb-members";
                for(const u of n.units)pop.append(tile(u));
              }
              grid.after(pop);
            }
            function toggle(){
              if(expanded.has(g.id))expanded.delete(g.id);else expanded.add(g.id);
              paintStack();
            }
            grid.append(tile(n.units[0],{name,members:n.units,toggle}));
            paintStack();
          }else for(const u of n.units)grid.append(tile(u));
          for(const child of n.children)children.append(branch(child));
        }
        section.append(children);
      }
      fold.onclick=()=>{
        if(folded.has(n.id))folded.delete(n.id);else folded.add(n.id);
        paintBranch();
      };
      paintBranch();
      return section;
    }
    body.append(...roots.map(branch));
    showDetail=()=>{
      const u=byId.get(focus);detail.hidden=!u;
      if(u)detail.textContent=[u.name,navalLossLabel(u)??labels[counterState(u)],"耐性 "+(u.currentHp??"？")+" / "+(u.snapshot?.maxHp??"？"),effects(u),u.aircraftState?.mission,groups.get(u.groupId)?.name,Number.isFinite(u.x)?"X "+u.x+"　Y "+u.y:""].filter(Boolean).join("　");
    };
    showDetail();
  }
  async function command(delta){
    const result=await store.commandSelection([...selected],delta);
    setReceipt("適用 "+result.applied+"　スキップ "+result.skipped);return receipt;
  }
  cancel.onclick=()=>run(()=>command(null));trigger.onclick=()=>{dialog.showModal();render();};
  const unsub=store.subscribe(render);render();
  return {selected,command,pick(units){checks.replace(Array.from(units,u=>u.instanceId));highlight(selected);render()},dispose(){unsub();dialog.remove();trigger.remove();}};
}
