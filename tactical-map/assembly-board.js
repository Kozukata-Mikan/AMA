import {FACTION_OPTIONS} from "../js/faction-data.js";
import {compareNavalCatalogEntries} from "../js/naval-catalog-order.js";
import {counterIcon} from "./formation-board.js";
import {getCatalogStore} from "../js/catalog-store.js?v=visual-support-bridge-1";

const branches=[["*","全軍種"],["navy","海軍"],["army","陸軍"],["air","航空機"],["building","施設"],["special","特殊"]];
const sides=[["ally","味方"],["enemy","敵"],["neutral","中立"]];
const dragType="application/x-ama-candidate";
const node=(tag,text="")=>Object.assign(document.createElement(tag),{textContent:text});
function button(label,action){
  const b=node("button",label);b.type="button";b.onclick=action;return b;
}
function select(label,options){
  const s=node("select");s.setAttribute("aria-label",label);
  for(const [value,name] of options)s.add(new Option(name,value));
  return s;
}
const foldText=value=>String(value??"").normalize("NFKC").toLowerCase();
const deployed=u=>Number.isFinite(u.x)&&Number.isFinite(u.y);
const key=(id,name)=>JSON.stringify([id,name]);

export function mountAssemblyBoard(store,catalog,editor){
  const left=node("aside"),right=node("aside"),workspace=editor.parentElement;
  left.className="assembly-pane assembly-left";right.className="assembly-pane assembly-right";
  left.hidden=right.hidden=true;editor.after(left);workspace.append(right);
  const controls=document.querySelector(".controls");
  const launcher=button("編隊編成",()=>open(true,true));controls.prepend(launcher);
  const side=select("作戦関係",sides),branch=select("図鑑の軍種",branches);
  const faction=select("図鑑の色陣営",[["*","全色陣営"],...FACTION_OPTIONS]);
  const rosterBranch=select("編隊の軍種",branches),rosterFaction=select("編隊の色陣営",[["*","全色陣営"],...FACTION_OPTIONS]);
  const placement=select("配置状態",[["*","全配置状態"],["pending","未配置"],["placed","配置済"]]);
  const tree=node("div"),list=node("div"),search=node("input"),groupName=node("input"),notice=node("output");
  const target=node("strong"),rightSide=node("span");
  tree.className=list.className="assembly-scroll";
  groupName.placeholder="新しい編隊名";groupName.setAttribute("aria-label",groupName.placeholder);
  search.type="search";search.placeholder="艦級・候補名・艦種記号を検索";search.setAttribute("aria-label",search.placeholder);
  const closed=new Set();let destination=null,pinned=false,limit=120;
  function header(title,...actions){const h=node("header");h.append(node("h2",title),...actions);return h;}
  function row(...children){const r=node("div");r.className="assembly-row";r.append(...children);return r;}
  function open(showLeft,showRight){
    left.hidden=!showLeft;right.hidden=!showRight;
    workspace.classList.toggle("assembly-active",showLeft);render();
  }
  function report(error){notice.textContent=error.message??String(error);}
  async function create(child){
    const name=groupName.value.trim();
    if(!name){groupName.focus();return;}
    try{
      const parent=child?destination:null;
      const g=await store.addGroup(name,parent,side.value);
      closed.delete(parent);destination=g.id;pinned=true;groupName.value="";render();
    }catch(error){report(error);}
  }
  const sub=button("下位に作成",()=>create(true));
  left.append(header("編隊一覧",button("図鑑",()=>open(true,right.hidden)),button("閉じる",()=>open(false,!right.hidden))),
    row(side,rosterBranch,rosterFaction,placement),target,
    row(groupName,button("最上位に作成",()=>create(false)),sub),notice,tree);
  right.append(header("図鑑算子",button("編隊一覧",()=>open(left.hidden,true)),button("閉じる",()=>open(!left.hidden,false))),
    row(rightSide,branch,faction),search,node("small","編隊名を選択すると、左欄のどこにドロップしてもその編隊に追加します。"),list);
  let pending=Promise.resolve();
  function assign(id,name,groupId){
    const chosenSide=side.value;
    pending=pending.then(async()=>{
    try{
      const unit=await store.addUnit(id,{name,groupId,side:chosenSide});
      notice.textContent=unit.name+" を追加しました。";
    }catch(error){report(error);}
    });
  }
  const dialog=node("dialog"),question=node("p"),exclude=node("input"),option=node("label");
  exclude.type="checkbox";option.append(exclude," 所属ユニットも参戦から除外（外すと配置を保ち、編隊なしに移動）");
  let removalId=null;
  const cancel=button("キャンセル",()=>dialog.close());
  const confirm=button("編隊を解除",()=>{
    const id=removalId,withUnits=exclude.checked;
    dialog.close();
    pending=pending.then(()=>store.removeGroupBranch(id,withUnits)).catch(report);
  });
  dialog.className="assembly-confirm";dialog.setAttribute("aria-label","編隊解除の確認");
  dialog.append(node("h3","編隊解除の確認"),question,option,row(cancel,confirm));document.body.append(dialog);
  function askRemoval(id,name){
    pending=pending.then(()=>{
      const size=store.groupBranchSize(id);
      removalId=id;exclude.checked=true;
      question.textContent="「"+name+"」と下位編隊 "+(size.groups-1)+" 件を解除しますか？ 所属ユニットは全陣営・全軍種で "+size.units+" 件です。";
      dialog.showModal();cancel.focus();
    }).catch(report);
  }
  function targetZone(section,groupId){
    section.ondragover=e=>{if(e.dataTransfer.types.includes(dragType)){e.preventDefault();e.stopPropagation();e.dataTransfer.dropEffect="copy";}};
    section.ondrop=e=>{
      const data=e.dataTransfer.getData(dragType);if(!data)return;
      e.preventDefault();e.stopPropagation();
      const [id,name]=JSON.parse(data);
      const to=pinned?destination:groupId;
      closed.delete(to);assign(id,name,to);
    };
  }
  targetZone(left,null);
  function counter(item,name){
    const b=node("button");b.type="button";b.className="assembly-counter";b.title=name;
    b.append(counterIcon({branch:item.branch,snapshot:item}),node("span",name));return b;
  }
  function render(){
    if(left.hidden&&right.hidden)return;
    const scene=store.getSceneSnapshot(),groups=new Map(scene.groups.map(g=>[g.id,g]));
    const visible=new Set(),claimed=new Set(),children=new Map(),members=new Map(),counts=new Map();
    function mark(id,collection){
      while(id&&!collection.has(id)){collection.add(id);id=groups.get(id)?.parentId;}
    }
    for(const g of groups.values()){
      if(g.side){mark(g.id,claimed);if(g.side===side.value)mark(g.id,visible);}
    }
    for(const u of scene.instances){
      mark(u.groupId,claimed);
      if(u.side!==side.value)continue;
      mark(u.groupId,visible);
      const k=key(u.unitId,u.candidateName??u.name);counts.set(k,(counts.get(k)??0)+1);
      if((rosterBranch.value!=="*"&&rosterBranch.value!==u.branch)||(rosterFaction.value!=="*"&&rosterFaction.value!==u.faction))continue;
      if(placement.value!=="*"&&deployed(u)!==(placement.value==="placed"))continue;
      if(!members.has(u.groupId))members.set(u.groupId,[]);
      members.get(u.groupId).push(u);
    }
    // Legacy empty formations inherit the nearest known parent; an unowned root remains available.
    function available(g){
      while(g&&!claimed.has(g.id))g=groups.get(g.parentId);
      return !g||visible.has(g.id);
    }
    for(const g of groups.values()){
      if(!available(g))continue;
      if(!children.has(g.parentId))children.set(g.parentId,[]);
      children.get(g.parentId).push(g);
    }
    if(destination&&(!groups.has(destination)||!available(groups.get(destination)))){destination=null;pinned=false;}
    target.textContent="追加先 · "+(groups.get(destination)?.name??"編隊なし");
    rightSide.textContent=sides.find(([id])=>id===side.value)[1];sub.disabled=!destination;
    if(!left.hidden){
      function section(id,name,descendants){
        const s=node("section"),head=node("div"),content=node("div");
        s.className="assembly-group";head.className="assembly-heading";
        const units=members.get(id)??[],isClosed=closed.has(id);
        const fold=button(isClosed?"▸":"▾",()=>{if(isClosed)closed.delete(id);else closed.add(id);render();});
        fold.setAttribute("aria-expanded",String(!isClosed));fold.setAttribute("aria-label",name+"を開閉");
        const cluster=groups.get(id)?.kind==="cluster";
        const choose=button(cluster?name+" · 集群":name,()=>{destination=id;pinned=true;render();});choose.disabled=cluster;choose.setAttribute("aria-pressed",String(destination===id));
        head.append(fold,choose,node("small",String(units.length)));s.append(head);
        if(id){
          choose.title="右クリックで編隊を解除";
          head.oncontextmenu=e=>{
            if(!choose.contains(e.target)&&!(cluster&&e.target===head))return;
            e.preventDefault();askRemoval(id,name);
          };
          if(cluster){choose.disabled=false;choose.onclick=()=>{notice.textContent="集群への追加は集群設定から行ってください。";};}
        }
        if(cluster&&!pinned)s.ondrop=e=>{e.stopPropagation();e.preventDefault();notice.textContent="集群の変更は集群設定から行ってください。";};
        else targetZone(s,id);
        if(isClosed)return s;
        content.className="assembly-grid";
        for(const u of units){
          const b=counter(u.snapshot,u.name);b.dataset.deployInstanceId=u.instanceId;
          b.title=u.name+" · 右クリックで参戦から除外";
          b.oncontextmenu=e=>{
            e.preventDefault();e.stopPropagation();
            pending=pending.then(()=>store.removeUnit(u.instanceId)).then(()=>{notice.textContent=u.name+" を参戦から除外しました。";}).catch(report);
          };
          b.append(node("small",deployed(u)?"配置済":"未配置"));content.append(b);
        }
        s.append(content);
        for(const child of descendants)s.append(section(child.id,child.name,children.get(child.id)??[]));
        return s;
      }
      tree.replaceChildren(...(children.get(null)??[]).map(g=>section(g.id,g.name,children.get(g.id)??[])),section(null,"編隊なし",[]));
    }
    if(right.hidden)return;
    const terms=foldText(search.value).trim().split(/\s+/);
    const items=catalog.filter(u=>(branch.value==="*"||branch.value===u.branch)&&(faction.value==="*"||faction.value===u.faction)).sort((a,b)=>
      a.branch===b.branch?(a.branch==="navy"?compareNavalCatalogEntries(a,b):a.name.localeCompare(b.name,"ja")):branches.findIndex(([k])=>k===a.branch)-branches.findIndex(([k])=>k===b.branch));
    list.replaceChildren();let total=0;
    for(const u of items){
      const names=[...new Set(u.hullNames?.length?u.hullNames:[u.name])];
      const grid=node("div");grid.className="assembly-grid";
      for(const name of names){
        const label=foldText([u.name,u.naval?.type,name].join(" "));
        if(!terms.every(t=>label.includes(t)))continue;
        if(++total>limit)continue;
        const b=counter(u,name),count=counts.get(key(u.id,name))??0;
        if(count){b.classList.add("used");b.append(node("b",String(count)));}
        b.title=name+" · 選用 "+count;b.draggable=true;
        b.ondragstart=e=>{e.dataTransfer.setData(dragType,key(u.id,name));e.dataTransfer.effectAllowed="copy";};
        b.onclick=()=>{if(left.hidden)open(true,true);assign(u.id,name,destination);};grid.append(b);
      }
      if(grid.childElementCount)list.append(node("h3",u.name),grid);
    }
    if(!total)list.append(node("p","該当する候補はありません。"));
    if(total>limit)list.append(button("さらに表示（残り "+(total-limit)+"）",()=>{limit+=120;render();}));
  }
  function fromCatalog(e){
    branch.value=branches.some(([id])=>id===e.detail.branch)?e.detail.branch:"*";
    faction.value=e.detail.faction||"*";search.value=catalog.find(u=>u.id===e.detail.id)?.name??"";
    limit=120;open(true,true);
  }
  document.addEventListener("ama-open-counters",fromCatalog);
  side.onchange=()=>{destination=null;pinned=false;notice.textContent="";render();};
  search.oninput=branch.onchange=faction.onchange=()=>{limit=120;render();};
  rosterBranch.onchange=rosterFaction.onchange=placement.onchange=render;
  const unsubscribe=store.subscribe(render),unsubscribeCatalog=getCatalogStore().subscribe(render);
  return {left,destroy(){unsubscribe();unsubscribeCatalog();document.removeEventListener("ama-open-counters",fromCatalog);workspace.classList.remove("assembly-active");left.remove();right.remove();dialog.remove();launcher.remove();}};
}
