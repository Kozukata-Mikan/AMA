import {t as localized,locale as uiLanguage} from '../js/locale.js';
import {groupUnits,readPref,writePref,btn} from './workbench.js';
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

export function mountAssemblyBoard(store,catalog,editor,spatial){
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
  const display=select('表示形式',[['tiles','算子'],['fold','級別'],['rows','一覧']]);
  const filter=select('絞り込み',[['all','すべて'],['unused','未使用'],['star','お気に入り'],['recent','最近使用']]);
  const stars=new Set(readPref('stars',[])),chosen=new Set(),collapsed=new Set();
  let recent=readPref('recent',[]),last=null,ordered=[],pending=Promise.resolve();
  function batch(keys,targetId=destination){
    if(!keys.length)return;
    const entries=keys.map(k=>{const [unitId,name]=JSON.parse(k);return {unitId,name,side:side.value,groupId:targetId}});
    pending=pending.then(async()=>{
      await store.addUnits(entries);
      chosen.clear();last=null;
      notice.textContent=entries.length+' 件を追加しました。';
      recent=[...new Set([...entries.map(e=>e.unitId),...recent])].slice(0,25);
      render();writePref('recent',recent);
    }).catch(report);
  }
  const add=button('選択を追加',()=>batch([...chosen]));
  const reset=()=>{chosen.clear();last=null;limit=120;renderChoices()};
  right.querySelector('small').replaceWith(row(display,filter,add,button('解除',reset)),node('small','クリックで追加 · Ctrl 複数 / Shift 範囲 · 右クリックで比較'));
  display.onchange=filter.onchange=reset;
  const menu=node('dialog');menu.className='wb-dialog';document.body.append(menu);
  function actions(id,name){
    const scene=store.getSceneSnapshot(),g=scene.groups.find(a=>a.id===id),all=groupUnits(scene,id);
    const here=all.filter(u=>u.side===side.value),placed=here.filter(deployed),remaining=here.filter(u=>!deployed(u));
    menu.replaceChildren(node('h3',name+' · '+placed.length+' / '+here.length));
    function item(title,fn){menu.append(btn(title,async()=>{menu.close();await fn()}))}
    item('名称変更',()=>{const value=prompt('編隊名',name);if(value?.trim())return store.updateGroup(id,{name:value})});
    if(g.kind!=='cluster')item('下位編隊を作成',()=>{destination=id;pinned=true;render();groupName.focus()});
    if(placed.length===all.length&&placed.length&&placed.every(u=>['navy','special','army'].includes(u.branch)&&u.branch===placed[0].branch)){
      item('陣形を編集',()=>document.dispatchEvent(new CustomEvent('formation-editor-open',{detail:id})));
      item('現在の配置をテンプレートに保存',()=>{
        const name=prompt('陣形名',g.name);if(!name?.trim())return;
        const templates=readPref('layouts',[]),first=placed[0];
        templates.push({name,heading:0,points:placed.map(u=>({x:u.x-first.x,y:u.y-first.y}))});
        writePref('layouts',templates);notice.textContent='同じ部隊数の一括配置で選択できます。';
      });
    }
    if(placed.length)item('地図で表示',()=>left.dispatchEvent(new CustomEvent('ama-focus',{detail:placed})));
    if(remaining.length)item('一括配置 · 未配置 '+remaining.length,()=>deploy(remaining,g));
    if(placed.length)item('配置解除',()=>{if(window.confirm(placed.length+' 件の配置を解除しますか？'))return store.updateUnits(placed.map(u=>({instanceId:u.instanceId,patch:{x:null,y:null}})))});
    item('複製',()=>{const value=prompt('複製先の名称',name+'（複製）');if(value?.trim())return store.duplicateGroup(id,value)});
    const parent=select('新しい上位編隊',[['','最上位'],...scene.groups.filter(a=>a.id!==id&&a.kind!=='cluster'&&(!a.side||a.side===side.value)).map(a=>[a.id,a.name])]);parent.value=g.parentId??'';menu.append(parent);
    item('上位編隊を変更',()=>store.updateGroup(id,{parentId:parent.value||null}));
    item('解散 · 部隊を残す',()=>askRemoval(id,name,false));
    item('削除 · 下位を含む',()=>askRemoval(id,name,true));
    item('閉じる',()=>{});menu.showModal();
  }
  function deploy(units,g){left.dispatchEvent(new CustomEvent('ama-deploy',{detail:{units,formation:g?.formation}}))}

  function assign(id,name,groupId){
    batch([key(id,name)],groupId);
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
  function askRemoval(id,name,remove=true){
    pending=pending.then(()=>{
      const size=store.groupBranchSize(id);
      removalId=id;exclude.checked=remove;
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
  // Roster counts only change on a scene or side change. Filtering candidates
  // must not recreate the entire roster or run spatial checks for every unit.
  let counts = new Map(), catalogIndex;
  const choiceButtons = new Map();
  function render(){
    if(left.hidden&&right.hidden)return;
    const scene=store.getSceneSnapshot(),groups=new Map(scene.groups.map(g=>[g.id,g]));
    const totals=new Map(),errors=new Set();
    const visible=new Set(),claimed=new Set(),children=new Map(),members=new Map();
    counts = new Map();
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
      const error=deployed(u)&&spatial&&!spatial(u).valid;
      for(let id=u.groupId;;id=groups.get(id)?.parentId){
        if(error)errors.add(id);
        const value=totals.get(id)??[0,0];value[1]++;if(deployed(u))value[0]++;totals.set(id,value);
        if(!id||!groups.get(id)?.parentId)break;
      }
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
        const [done,total]=totals.get(id)??[0,0],progress=node('small',done+' / '+total);
        progress.style.color=done===total&&total?'#88ecdd':done?'#ffd17d':'#acc2d2';
        if(errors.has(id)){progress.textContent+=' ⚠';progress.style.color='#ff9681'}
        head.append(fold,choose,progress);
        if(id)head.append(button('⋯',()=>actions(id,name)));
        if(id===destination&&done<total&&!isClosed)head.append(button('一括配置',()=>deploy((id?groupUnits(scene,id):units).filter(u=>u.side===side.value&&!deployed(u)),groups.get(id))));
        s.append(head);
        if(id){
          choose.title="右クリックで編隊メニュー";
          head.oncontextmenu=e=>{
            if(!choose.contains(e.target)&&!(cluster&&e.target===head))return;
            e.preventDefault();actions(id,name);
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
    renderChoices();
  }
  function updateSelection() {
    add.textContent='追加 '+chosen.size;
    add.disabled=!chosen.size;
    for (const [k,b] of choiceButtons) {
      const selected=String(chosen.has(k));
      if (b.getAttribute('aria-pressed')!==selected) b.setAttribute('aria-pressed',selected);
    }
  }
  function indexCatalog() {
    const order = new Map(branches.map(([id],i)=>[id,i]));
    return [...catalog].sort((a,b) => a.branch === b.branch
      ? (a.branch==="navy" ? compareNavalCatalogEntries(a,b) : a.name.localeCompare(b.name,"ja"))
      : (order.get(a.branch) ?? -1) - (order.get(b.branch) ?? -1)
    ).map(u => ({
      unit: u,
      names: [...new Set(u.hullNames?.length ? u.hullNames : [u.name])].map(name => ({
        name, k: key(u.id,name), label: foldText([u.name,u.naval?.type,name,localized(u.name),localized(name)].join(" "))
      }))
    }));
  }
  let indexLanguage=uiLanguage;
  function renderChoices(){
    if(right.hidden)return;
    const terms=foldText(search.value).trim().split(/\s+/);
    if(indexLanguage!==uiLanguage){catalogIndex=null;indexLanguage=uiLanguage}
    catalogIndex ??= indexCatalog();
    const items=catalogIndex.filter(({unit:u})=>(branch.value==="*"||branch.value===u.branch)&&(faction.value==="*"||faction.value===u.faction));
    list.replaceChildren();choiceButtons.clear();let total=0;ordered=[];
    if(filter.value==='recent')items.sort((a,b)=>recent.indexOf(a.unit.id)-recent.indexOf(b.unit.id));
    updateSelection();
    list.classList.toggle('compact-list',display.value==='rows');
    for(const {unit:u,names} of items){
      if(filter.value==='recent'&&!recent.includes(u.id)||filter.value==='star'&&!stars.has(u.id))continue;
      const keys=[],folded=display.value==='fold'&&!collapsed.has(u.id);
      let grid;
      for(const {name,label,k} of names){
        if(!terms.every(t=>label.includes(t)))continue;
        if(filter.value==='unused'&&counts.has(k))continue;
        keys.push(k);total++;
        if(folded)continue;
        ordered.push(k);
        if(ordered.length>limit)continue;
        if(!grid){grid=node("div");grid.className="assembly-grid";}
        const b=counter(u,name),count=counts.get(k)??0;
        choiceButtons.set(k,b);
        if(count){b.classList.add("used");b.append(node("b",String(count)));}
        b.title=name+" · 選用 "+count;b.draggable=true;
        b.ondragstart=e=>{e.dataTransfer.setData(dragType,k);e.dataTransfer.effectAllowed="copy";};
        b.setAttribute('aria-pressed',String(chosen.has(k)));
        b.oncontextmenu=e=>{e.preventDefault();document.dispatchEvent(new CustomEvent('ama-template',{detail:{...u,name,snapshot:u,unitId:u.id}}))};
        b.onclick=e=>{
          if(left.hidden)open(true,true);
          if(e.shiftKey&&ordered.includes(last)){
            const a=ordered.indexOf(last),z=ordered.indexOf(k);
            for(const value of ordered.slice(Math.min(a,z),Math.max(a,z)+1))chosen.add(value);
          }else if(e.ctrlKey||e.metaKey||chosen.size){
            if(chosen.has(k))chosen.delete(k);else chosen.add(k);
          }else {assign(u.id,name,destination);return}
          last=k;updateSelection();
        };grid.append(b);
      }
      if(!keys.length||(!folded&&!grid))continue;
      if(!grid){grid=node("div");grid.className="assembly-grid";}
      const star=button(stars.has(u.id)?'★':'☆',()=>{if(!stars.delete(u.id))stars.add(u.id);writePref('stars',[...stars]);reset()});
      const title=button((folded?'▸ ':'')+u.name+' · '+keys.length,()=>{if(folded)collapsed.add(u.id);else if(display.value==='fold')collapsed.delete(u.id);else search.value=u.name;renderChoices()});
      const many=btn('一括',()=>{
        const number=Number(prompt(u.hullNames?.length?'絞り込み結果の先頭から追加する数':'追加数',keys.length));
        if(!number)return;
        if(!Number.isSafeInteger(number)||number<1||number>(u.hullNames?.length?keys.length:1000))throw Error('追加数を確認してください。');
        batch(u.hullNames?.length?keys.slice(0,number):Array(number).fill(keys[0]));
      });
      list.append(row(star,title,many),grid);
    }
    if(!total)list.append(node("p","該当する候補はありません。"));
    if(ordered.length>limit)list.append(button("さらに表示（残り "+(ordered.length-limit)+"）",()=>{limit+=120;renderChoices();}));
  }
  function fromCatalog(e){
    branch.value=branches.some(([id])=>id===e.detail.branch)?e.detail.branch:"*";
    faction.value=e.detail.faction||"*";search.value=catalog.find(u=>u.id===e.detail.id)?.name??"";
    chosen.clear();last=null;filter.value="all";limit=120;open(true,true);
  }
  document.addEventListener("ama-open-counters",fromCatalog);
  side.onchange=()=>{destination=null;pinned=false;notice.textContent="";chosen.clear();last=null;limit=120;render();};
  search.oninput=branch.onchange=faction.onchange=reset;
  rosterBranch.onchange=rosterFaction.onchange=placement.onchange=render;
  const unsubscribe=store.subscribe(render),unsubscribeCatalog=getCatalogStore().subscribe(()=>{catalogIndex=null;render()});
  return {left,right,launcher,open,destroy(){menu.remove();unsubscribe();unsubscribeCatalog();document.removeEventListener("ama-open-counters",fromCatalog);workspace.classList.remove("assembly-active");left.remove();right.remove();dialog.remove();launcher.remove();}};
}
