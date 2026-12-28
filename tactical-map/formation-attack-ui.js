import {word} from './focus-words.js';
import { formationMembers } from "./formation-layout.js?v=fleet-cohesion-6";
// The observed scene is immutable. Walk each eligible group path once,
// preserving the same ordering as filtering scene.groups / scene.instances.
export function formationChoices(scene) {
  const groups = new Map(scene.groups.map(g => [g.id, g]));
  const own = new Set(), hostile = new Set(), units = [];
  function includeAncestors(id, result) {
    while (groups.has(id) && !result.has(id)) {
      result.add(id);
      id = groups.get(id).parentId;
    }
  }
  for (const unit of scene.instances) {
    if (unit.branch !== "navy") continue;
    if (unit.observationOwn) includeAncestors(unit.groupId, own);
    if (unit.side !== scene.controls.observationSide &&
        unit.observationLevel === "identified" && unit.shipState?.status !== "sunk") {
      includeAncestors(unit.groupId, hostile);
      units.push([unit.name, unit.instanceId]);
    }
  }
  const actors = [], targets = [];
  for (const group of scene.groups) {
    if (own.has(group.id) && !group.observationForeign) actors.push([group.name, group.id]);
    if (hostile.has(group.id)) targets.push([group.name, group.id]);
  }
  return {actors, units, targets};
}

export function mountFormationAttackUI(store, parent, selection = () => null) {
  const element = (tag, text = "") => {
    const node = document.createElement(tag);
    node.textContent = text;
    return node;
  };
  const panel = element("details");
  const heading = element("summary", "編隊一括攻撃");
  heading.className = "station-heading";
  panel.append(heading);
  const actor = element("select");
  actor.setAttribute("aria-label", "攻撃する編隊");
  const kind = element("select");
  kind.setAttribute("aria-label", "目標の種類");
  kind.append(new Option("単艦", "unit"), new Option("編隊", "group"));
  const target = element("select");
  target.dataset.formationTarget = "";
  target.setAttribute("aria-label", "編隊攻撃の目標");
  const save = element("button", "編隊攻撃計画を保存");
  save.type = "button";
  const output = element("p");
  output.className = "note";
  output.setAttribute("role", "status");
  function label(text, input) {
    const node = element("label");
    node.append(element("span", text), input);
    return node;
  }
  panel.append(
    label("攻撃編隊", actor),
    label("目標の種類", kind),
    label("目標", target),
    save,
    element(
      "p",
      "使用可能な単体武器を一括登録します。編隊目標は識別済みの艦から無作為に選び、射距・射界を再確認します。範囲専用武器は従来の攻撃欄で指定してください。",
    ),
    output,
  );
  parent.append(panel);
  let observed, choices, actorChoices = [], targetChoices = [];
  let rosterOption, rosterSize = 0;
  function fill(select, options, previous) {
    if (previous === options || (options.length === previous.length &&
        options.every(([label, id], i) => previous[i][0] === label && previous[i][1] === id))) return;
    const old = select.value;
    const fragment = document.createDocumentFragment();
    for (const [name, id] of options) fragment.append(new Option(name, id));
    select.replaceChildren(fragment);
    if (options.some(([, id]) => id === old)) select.value = old;
  }
  function sync() {
    const scene = store.getSceneSnapshot();
    if (scene !== observed) {
      observed = scene;
      choices = formationChoices(scene);
    }
    fill(actor, choices.actors, actorChoices);
    actorChoices = choices.actors;
    // Selecting one ship only changes the roster option. Do not recreate
    // all the targets and actor options for every checkbox click.
    const size = selection()?.size ?? 0;
    if (size) {
      rosterOption ??= new Option("", "@roster");
      if (rosterSize !== size) rosterOption.textContent = "管制盤の選択 (" + size + ")";
      if (!rosterOption.parentNode) actor.add(rosterOption, 0);
      actor.value = "@roster";
    } else {
      rosterOption?.remove();
    }
    rosterSize = size;
    const targets = kind.value === "unit" ? choices.units : choices.targets;
    fill(target, targets, targetChoices);
    targetChoices = targets;
    save.disabled =
      !actor.value ||
      !target.value ||
      !/^(order-[1-5]|pas)$/.test(scene.turn.phaseId) ||
      store.getSimulationStatus().ended;
  }
  // Only retire a preview that still belongs to this drawer. Collapsing a
  // formation after switching to individual weapons must not clear their aim.
  let ownsPreview = false;
  let sightDraft = false;
  panel.prefillSight = (row, ref) => {
    kind.value = ref.kind;
    sync();
    actor.value = row.id;
    target.value = ref.id;
    if (!actor.value || !target.value || save.disabled) {
      sync();
      throw Error(word("当前编队或目标不可用"));
    }
    sightDraft = true;
    panel.open = true;
    output.textContent = word("未保存 · 可射击 ") + row.ids.length + " / " + row.total + word(" 艘");
  };
  const noteAim = ({detail}) => { ownsPreview = detail?.source === "formation"; };
  document.addEventListener("glass-aim", noteAim);
  function preview() {
    if (sightDraft || save.disabled || !panel.open || kind.value !== "unit") {
      if (ownsPreview) document.dispatchEvent(new CustomEvent("glass-aim", {detail:{id:"", actor:""}}));
      return;
    }
    const scene = store.getSceneSnapshot();
    const members = actor.value === "@roster"
      ? scene.instances.filter(unit => selection()?.has(unit.instanceId))
      : formationMembers(scene, actor.value);
    const ships = members.filter(unit => unit.branch === "navy" && unit.observationOwn &&
      unit.observationLevel === "identified" && !["sunk", "sinking"].includes(unit.shipState?.status));
    const lead = ships.find(unit => unit.isFormationFlagship) ?? ships[0];
    // The simulation assigns a random ship per group target only upon save.
    document.dispatchEvent(new CustomEvent("glass-aim", {detail:{
      actor:lead?.instanceId, actors:ships.map(unit => unit.instanceId),
      source:"formation", id:target.value
    }}));
  }
  for (const control of [actor, kind, target])
    control.addEventListener("change", () => { sightDraft = false; });
  kind.addEventListener("change", sync);
  for (const control of [actor, kind, target]) control.addEventListener("change", preview);
  panel.addEventListener("toggle", preview);
  save.addEventListener("click", async () => {
    sightDraft = false;
    save.disabled = true;
    try {
      const result = await store.saveFormationAttack(
        {
          ...(actor.value==="@roster"?{memberIds:[...selection()]}:{groupId:actor.value}),
          targetRef: { kind: kind.value, id: target.value },
        },
        store.getSceneSnapshot().revision,
      );
      output.textContent = document.documentElement.lang.startsWith("zh") &&
        Number.isInteger(result.planned) && Number.isInteger(result.skipped)
        ? "已登记 " + result.planned + " 组编队攻击，" + result.skipped + " 组未登记。将在对应次序统一结算。"
        : result.message;
    } catch (error) {
      output.textContent = error.message;
    } finally {
      sync();
    }
  });
  const selectFormation = (event) => {
    sightDraft = false;
    if ([...actor.options].some((option) => option.value === event.detail))
      actor.value = event.detail;
    else {
      kind.value = "group";
      sync();
      if ([...target.options].some((option) => option.value === event.detail))
        target.value = event.detail;
    }
    preview();
  };
  document.addEventListener("formation-select", selectFormation);
  const rosterChanged = () => {sightDraft=false;sync();preview()};
  document.addEventListener("roster-selection-change",rosterChanged);
  const unsubscribe = store.subscribe(sync);
  sync();
  return () => {
    document.removeEventListener("glass-aim",noteAim);
    document.removeEventListener("roster-selection-change",rosterChanged);
    unsubscribe();
    document.removeEventListener("formation-select", selectFormation);
    panel.remove();
  };
}
