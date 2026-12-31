import {sourceText} from '../js/locale-dom.js';
import {armyPath} from '../js/army.js';
import {starPath} from '../js/special.js';
import { appendFleetOptions } from "./fleet-affiliation.js?v=5919";
import { FORMATION_EMBLEMS } from "./flagship-display.js?v=343";
import { NAVAL_ICON_SCALE, navalSymbolFor, navalSymbolPath } from "../js/naval-symbols.js?v=naval-formation-2";
import {
  formationCircleMembers,formationViews,
  formationMembers,
  formationEditingDraft,
  formationReference,
  FORMATION_RADIUS,
  normalizeFormation,
  validateFormationMembers,
} from "./formation-layout.js?v=5930r414";

// Determine eligibility for the whole menu once per scene change.
// A disallowed descendant disqualifies its ancestors. Each group's state
// changes at most twice (empty -> allowed -> blocked).
export function eligibleFormations(scene) {
  if (!scene.groups.length) return [];
  const eligible=new Map();
  const allowed=u=>['navy','army','special'].includes(u.branch) &&
    (u.observationOwn===undefined||!!u.observationOwn);
  if(scene.mode==='simulation'){
    for(const {group,members} of formationViews(scene))
      eligible.set(group.id,members.length>0 && members.every(allowed));
  } else {
    const parents=new Map(scene.groups.map(g=>[g.id,g.parentId]));
    for(const unit of scene.instances){
      const ok=allowed(unit);
      for(let id=unit.groupId;id!=null;id=parents.get(id)){
        const old=eligible.get(id);
        if(old===false||old===ok)break;
        eligible.set(id,ok);
      }
    }
  }
  return scene.groups.filter(g=>!g.observationForeign&&eligible.get(g.id));
}

export function mountFormationEditor(store, parent) {
  const element = (tag, text = "") => {
    const node = document.createElement(tag);
    node.textContent = text;
    return node;
  };
  const style = element("link");
  style.rel = "stylesheet";
  style.href = new URL("./formation-editor.css", import.meta.url).href;
  document.head.append(style);
  const panel = element("details");
  panel.append(element("summary", "編隊陣形"));
  const select = element("select");
  select.setAttribute("aria-label", "陣形を編集する編隊");
  const open = element("button", "編隊陣形を編集");
  open.type = "button";
  const message = element("p");
  message.className = "note";
  message.setAttribute("role", "status");
  panel.append(select, open, message);
  parent.prepend(panel);
  const dialog = element("dialog");
  dialog.className = "formation-dialog";
  dialog.setAttribute("aria-label", "編隊陣形");
  const header = element("header");
  const title = element("h2");
  const label = element("span", "編隊陣形");
  label.className = "station-heading";
  title.append(label);
  const close = element("button", "閉じる");
  close.type = "button";
  header.append(title, close);
  const workspace = element("div");
  workspace.className = "formation-editor-workspace";
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "-29 -29 58 58");
  svg.setAttribute("aria-label", "直径50マスの陣形編集円");
  const info = element("div");
  info.className = "formation-editor-info";
  workspace.append(svg, info);
  const membersBar = element("div");
  membersBar.className = "formation-editor-members";
  const actions = element("div");
  actions.className = "formation-editor-actions";
  const overview = element("input");
  overview.type = "checkbox";
  const overviewLabel = element("label");
  overviewLabel.append(overview, element("span", "編隊名・円で表示"));
  const apply = element("button", "陣形を適用");
  apply.type = "button";
  const reset = element("button", "円内へ均等配置");
  reset.type = "button";
  const emblem = element("select");
  emblem.setAttribute("aria-label","分艦隊徽章");
  for (const [value,label] of FORMATION_EMBLEMS) emblem.append(new Option(label,value));
  const emblemLabel = element("label"); emblemLabel.append(element("span","分艦隊徽章"),emblem);
  actions.append(overviewLabel, emblemLabel, reset, apply);
  const status = element("p");
  status.className = "formation-editor-status";
  status.setAttribute("role", "status");
  const compass = element("p", "", "formation-editor-status");
  dialog.append(header, compass, workspace, membersBar, actions, status);
  document.body.append(dialog);
  let draft = [],
    members = [],
    selected = null,
    groupId = null,
    revision = null,
    drag = null;
  let applying = false;
  let heading = 0;
  const scene = () => store.getSceneSnapshot();
  const icons=new Map(),memberById=new Map();
  function sync() {
    const old = select.value;
    const current=scene(),choices=eligibleFormations(current);
    appendFleetOptions(select,current,choices);
    if ([...select.options].some((option) => option.value === old))
      select.value = old;
    const locked = scene().mode === "simulation" && scene().turn.phaseId !== "movement";
    open.disabled = !select.options.length || locked;
    select.disabled = locked;
    if (locked) message.textContent = "陣形編集は移動段階でのみ利用できます。";
    else if (sourceText(message) === "陣形編集は移動段階でのみ利用できます。") message.textContent = "";
    if (
      dialog.open &&
      !applying &&
      ((scene().revision ?? scene().updatedAt) !== revision ||
        !choices.some((group) => group.id === groupId))
    ) {
      dialog.close();
      message.textContent = "状態が更新されました。陣形を開き直してください。";
    }
  }
  function showInfo() {
    const unit = memberById.get(selected);
    if (!unit) {
      info.textContent = "艦船を選択してください。";
      return;
    }
    const point = icons.get(selected)?.point;
    if (!point) return;
    const naval = unit.snapshot?.naval;
    info.textContent = [
      unit.name,
      `耐性 ${unit.currentHp} / ${unit.snapshot?.maxHp ?? "—"}`,
      `状態 ${{ intact: "無傷", minor: "軽微", light: "小破", moderate: "中破", heavy: "大破", sinking: "沈没寸前", sunk: "沈没" }[unit.shipState?.status] ?? "配置中"}`,
      `速力 ${naval?.speedKnots ?? "—"} kn`,
      `艦種 ${naval?.type ?? "—"} / 装甲 ${naval?.armor ?? "—"}`,
      `右舷方向 ${point.x.toFixed(2)} / 艦尾方向 ${point.y.toFixed(2)} マス`,
      ...(unit.equipmentState?.groups?.map(
        (group) =>
          `${unit.snapshot?.equipmentSnapshots?.find((item) => item.id === group.equipmentId)?.name ?? group.position} / 残弾 ${group.remainingAmmo ?? "—"}${group.damaged ? " / 損傷" : ""}`,
      ) ?? []),
    ].join("\n");
  }
  function highlight(id,on){
    const marker=icons.get(id);
    if(marker)marker.body.setAttribute(marker.ink,on?'#ffd27b':'#a8d8f7');
  }
  function pick(id){
    if(selected!==id){
      highlight(selected,false);selected=id;highlight(id,true);
    }
    showInfo();
  }
  function move(point){
    const marker=icons.get(point.id);
    marker.icon.setAttribute('transform',`translate(${point.x} ${point.y})`);
    showInfo();
  }
  function draw() {
    icons.clear();
    svg.replaceChildren();
    const circle = document.createElementNS(ns, "circle");
    circle.setAttribute("r", String(FORMATION_RADIUS));
    circle.setAttribute("fill", "#132d40");
    circle.setAttribute("stroke", "#81c9f2");
    circle.setAttribute("stroke-width", ".12");
    svg.append(circle);
    for (const [x,y,label] of [[0,-26.5,"艦艏 ↑"],[26,0,"右舷"],[0,27.5,"艦尾"]]) {
      const text = document.createElementNS(ns, "text");
      text.setAttribute("x", x); text.setAttribute("y", y);
      text.setAttribute("text-anchor", "middle");
      text.setAttribute("fill", "#bce7ff"); text.setAttribute("font-size", "1.6");
      text.textContent = label;
      svg.append(text);
    }
    for (const point of draft) {
      const icon = document.createElementNS(ns, "g");
      icon.setAttribute("data-ship", point.id);
      icon.setAttribute("transform", `translate(${point.x} ${point.y})`);
      icon.setAttribute("tabindex", "0");
      icon.setAttribute("role", "button");
      const unit = memberById.get(point.id);
      icon.setAttribute("aria-label", unit.name);
      const body = document.createElementNS(ns, "path");
      body.setAttribute("d", unit.snapshot?.special?starPath(unit):unit.branch==='army'?armyPath(unit):navalSymbolPath(navalSymbolFor(unit), unit.sizeLevel));
      body.setAttribute("transform", `rotate(${(Number(unit.heading) || 0) - heading}) scale(${NAVAL_ICON_SCALE})`);
      const hit = document.createElementNS(ns, "circle");
      hit.setAttribute("r", "2.6"); hit.setAttribute("fill", "transparent");
      icon.append(hit);
      body.setAttribute("fill", selected === point.id ? "#ffd27b" : "#a8d8f7");
      if(unit.branch==='army'){
        body.setAttribute("stroke",body.getAttribute("fill"));body.setAttribute("fill","none");
      }
      icons.set(point.id,{point,icon,body,ink:unit.branch==='army'?'stroke':'fill'});
      icon.append(body);
      icon.addEventListener("pointerdown", (event) => {
        if (event.button !== 0) return;
        event.preventDefault();
        pick(point.id);
        drag = { id: event.pointerId, ship: point.id };
        svg.setPointerCapture(event.pointerId);
      });
      icon.addEventListener("keydown", (event) => {
        const offsets = {
          ArrowLeft: [-0.5, 0],
          ArrowRight: [0.5, 0],
          ArrowUp: [0, -0.5],
          ArrowDown: [0, 0.5],
        };
        if (!offsets[event.key]) return;
        event.preventDefault();
        pick(point.id);
        const [dx, dy] = offsets[event.key];
        if (Math.hypot(point.x + dx, point.y + dy) <= FORMATION_RADIUS) {
          point.x += dx;
          point.y += dy;
          move(point);
        }
      });
      svg.append(icon);
    }
    showInfo();
  }
  function arrange(repaint=true) {
    draft = members.map((unit, i) => {
      const angle = i * Math.PI * (3 - Math.sqrt(5)),
        radius =
          members.length === 1 ? 0 : (FORMATION_RADIUS - 3) * Math.sqrt((i + 0.5) / members.length);
      return {
        id: unit.instanceId,
        x: radius * Math.cos(angle),
        y: radius * Math.sin(angle),
      };
    });
    if(repaint)draw();
  }
  open.addEventListener("click", () => {
    try {
      const current = scene();
      if (current.mode === "simulation" && current.turn.phaseId !== "movement") throw new Error("陣形編集は移動段階でのみ利用できます。");
      const group = current.groups.find((item) => item.id === select.value);
      groupId = group.id;
      members = current.mode === "simulation" ? formationCircleMembers(current,group.id) : formationMembers(current, group.id);
      memberById.clear();
      for(const unit of members)memberById.set(unit.instanceId,unit);
      const flagship = members.find(unit=>unit.isFormationFlagship);
      emblem.value = flagship?.formationEmblem ?? "knight";
      emblem.disabled = !flagship;
      const editing = formationEditingDraft(members, group.formation,current.mode === "simulation");
      heading = editing.heading;
      compass.textContent = `基準：${formationReference(members).name} / 艦艏 ${heading.toFixed(1)}° · 上＝前方 / 右＝右舷 · 直径50マス`;
      revision = current.revision ?? current.updatedAt;
      overview.checked = group.formation?.overview ?? true;
      title.replaceChildren(label, ` / ${group.name}`);
      draft = editing.positions;
      selected = members[0].instanceId;
      try {
        const value = normalizeFormation({
          version: 2,
          heading,
          overview: overview.checked,
          positions: draft,
        });
        validateFormationMembers(members, value);
      } catch {
        arrange(false);
      }
      membersBar.replaceChildren();
      for (const unit of members) {
        const button = element("button", unit.name);
        button.type = "button";
        button.addEventListener("click", () => {
          pick(unit.instanceId);
        });
        membersBar.append(button);
      }
      status.textContent =
        current.mode === "simulation"
          ? "ドラッグまたは矢印キーで配置。適用すると移動計画を登録し、移動処理後に反映します。"
          : "ドラッグまたは矢印キーで配置。適用すると地図の配置を更新します。";
      draw();
      dialog.showModal();
    } catch (error) {
      message.textContent = error.message;
    }
  });
  svg.addEventListener("pointermove", (event) => {
    if (!drag || event.pointerId !== drag.id) return;
    const p = new DOMPoint(event.clientX, event.clientY).matrixTransform(
      svg.getScreenCTM().inverse(),
    );
    const point = icons.get(drag.ship)?.point;
    if (!point) return;
    const length = Math.hypot(p.x, p.y),
      factor = length > FORMATION_RADIUS ? FORMATION_RADIUS / length : 1;
    point.x = p.x * factor;
    point.y = p.y * factor;
    move(point);
  });
  const stop = () => {
    if (drag && svg.hasPointerCapture(drag.id))
      svg.releasePointerCapture(drag.id);
    drag = null;
  };
  svg.addEventListener("pointerup", stop);
  svg.addEventListener("pointercancel", stop);
  svg.addEventListener("lostpointercapture", stop);
  dialog.addEventListener("close",()=>{
    if (dialog.open) return;
    stop();icons.clear();memberById.clear();members=[];draft=[];
    svg.replaceChildren();membersBar.replaceChildren();
  });
  reset.addEventListener("click", ()=>arrange());
  close.addEventListener("click", () => dialog.close());
  apply.addEventListener("click", async () => {
    apply.disabled = true;
    applying = true;
    try {
      await store.saveFormation(groupId, {
        version: 2,
          heading,
        overview: overview.checked,
        positions: draft,
        ...(emblem.disabled ? {} : {emblem:emblem.value}),
      });
      dialog.close();
      message.textContent = "陣形を保存しました。";
    } catch (error) {
      status.textContent = error.message;
    } finally {
      apply.disabled = false;
      applying = false;
      sync();
    }
  });
  const openFromMap = event => {
    sync();
    if (!open.disabled && [...select.options].some(option=>option.value===event.detail)) {
      select.value=event.detail;open.click();
    }
  };
  document.addEventListener("formation-editor-open",openFromMap);
  const unsubscribe = store.subscribe(sync);
  sync();
  return () => {
    unsubscribe();
    document.removeEventListener("formation-editor-open",openFromMap);
    dialog.remove();
    panel.remove();
    style.remove();
  };
}
