import {confirmOrder} from './confirm-order.js?v=5930r413';
import {locale as lang49,t as translate49} from '../js/locale.js';
import {readFiringArc as firingArc49} from './weapon-firing-arc.js?v=blast-area-1';
import {blastCenter as center49} from './blast-area.js?v=visual-support-bridge-1';
import {word} from './focus-words.js';
import {localEnvironment} from './environment-data.js?v=5918';
import {drawCatalogSymbol} from "./catalog-symbols.js";
import {mountBattleReplay} from "./battle-replay-ui.js?v=5930r413";
import {createRangeTargetEditor} from './simulation-range-target-ui.js?v=visual-support-bridge-1';
import {readWeaponTargetScope} from './weapon-profile-runtime.js?v=visual-support-bridge-1';
import {manualPasEnabled} from './pas-control.js?v=day-catalog-pas-1';
import {AIR_ATTACK_MODES,airborneUnit,airAttackModes} from './air-ground-rules.js?v=car-return-1';
import { createFleetUnitSelector } from "./fleet-unit-selector.js?v=5920";
import { getPhaseLabel } from "./simulation-rulebook.js?v=5930r41";
import { getHitModifiers } from "./weapon-hit-runtime.js?v=visual-support-bridge-1";



// 多组选装、逐组目标、批量检查与攻击计划保存。
// 页面选择和已保存计划分开管理。
// 保存计划不扣弹、不掷随机数、不执行伤害、不推进阶段。


// Read-only operational symbols. The underlying selectors, draft, save and
// settlement checks keep their original handlers and remain authoritative.
const glyphs49 = {
  ready:'M21 12a9 9 0 1 1-3.9-7.4 M7 11.8l4 4L21 5.8',
  spent:'M21 12a9 9 0 1 1-3-6.7L20 7M20 2v5h-5 M12 7.5V12l3.5 2',
  arc:'M12 20 3 9q8-9.5 18 0l-9 11 M3 21 21 3',
  range:'M3 6v12M21 6v12M3 12h18 M6 9l-3 3 3 3m12-6 3 3-3 3',
  empty:'M9 15V8l3-5 3 5v7 M8 19h8 M3 21 21 3',
  damaged:'M3 10 10 3h4l-4 6 4 3-7 8-4-5Z M18 5l3 4v6l-6 6h-4l6-9-3-3Z',
  locked:'M5 10h14v10H5zM8 10V7a4 4 0 1 1 8 0v3M12 14v2.5',
  blocked:'M12 3 22 20H2Z M12 9v4.5m0 3v.2',
};
function paintSignal49(mark,row,state,hint){
 if(mark.dataset.icon!==state){
   row.dataset.availability=state;
   mark.dataset.icon=state;
   // All path data are local constants. Keep user-supplied names out of markup.
   const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");
   const path=document.createElementNS(svg.namespaceURI,"path");
   svg.setAttribute("viewBox","0 0 24 24");svg.setAttribute("aria-hidden","true");
   path.setAttribute("d",glyphs49[state]);svg.append(path);mark.replaceChildren(svg);
 }
 if(mark.title!==hint){mark.title=hint;mark.setAttribute("aria-label",hint)}
}

export function mountAttackUI(store,deck={}) {
  const replay = mountBattleReplay(store);
  deck.endReview=replay.clearOrder;
  const aside = document.querySelector("aside");

  if (!aside) {
    throw new Error("推演画面のサイドバーが見つかりません。");
  }

  function element(tag, text = "") {
    const node = document.createElement(tag);
    node.textContent = text;
    return node;
  }

  function labeled(text, control) {
    const label = element("label");
    label.append(element("span", text), control);
    return label;
  }

  function button(text, handler) {
    const node = element("button", text);
    node.type = "button";
    node.addEventListener("click", handler);
    return node;
  }

  function restoreOption(select, value) {
    if ([...select.options].some(option => option.value === value)) {
      select.value = value;
    }
  }

  function projectionText(profile) {
    if (!profile?.projection) return "未登録／未対応";

    return profile.projection.standalone
      ? "R"
      : `${profile.projection.groups}·` +
        `${profile.projection.coinsPerGroup}R`;
  }

  const panel = element("details");
  panel.className="attack-desk";
  panel.append(element("summary", "攻撃装備・一括確認"));



  const manualPas=element("input");manualPas.type="checkbox";manualPas.style.width="auto";
  const manualPasControl=labeled("手動PAS（観察中の陣営）",manualPas);
  const manualPasNote=element("p","自動ではPASを一覧から隠し、PAS段階に自動射撃します。手動では指定した計画だけをPAS段階に実行し、未指定の組は待機します。");manualPasNote.className="note";
  manualPas.addEventListener("change",async()=>{manualPas.disabled=true;try{await store.setManualPas(manualPas.checked);}catch(e){saveFeedback.textContent=e.message;}finally{manualPas.disabled=false;}});
  const actor = element("select");
  const fleetPicker = createFleetUnitSelector(actor, {label:"攻撃する編隊",placeholder:"ユニットを選択"});
  const target = element("select");
  const attackMethod=element("select"),attackMethodControl=labeled("対地・対艦攻撃方式",attackMethod);
  function syncAttackMethod(scene){const unit=scene.instances.find(u=>u.instanceId===actor.value),old=attackMethod.value;attackMethodControl.hidden=!airborneUnit(unit);attackMethod.replaceChildren(new Option("攻撃方式を選択",""),...AIR_ATTACK_MODES.filter(m=>airAttackModes(unit).includes(m[0])).map(m=>new Option(m[1]+(m[2]?`（不利${m[2]}）`:""),m[0])));restoreOption(attackMethod,old);}

    const followFormationAttack = element("input");
  followFormationAttack.type = "checkbox";
  followFormationAttack.style.width = "auto";

  const followControl = labeled(
    "分旗艦の攻撃に編隊が追随する",
    followFormationAttack
  );

  const followNote = element("p");
  followNote.className = "note";

  function syncFollowControl(scene, reset = false) {
    const unit = scene.instances.find(
      item => item.instanceId === actor.value
    );

    const allowed =
      unit?.observationOwn === true &&
      unit.observationLevel === "identified" &&
      unit.branch === "navy" &&
      unit.isFormationFlagship === true &&
      scene.groups.some(group => group.id === unit.groupId);

    followFormationAttack.disabled = !allowed;

    if (reset || !allowed) {
      followFormationAttack.checked = false;
    }

    followNote.textContent = allowed
      ? "勾選時は、選択した単体武器の全組に同じ艦船目標を割り当ててください。" +
        "同編隊の他艦は、保存済み計画を変更せず、使用可能な単体武器だけ追随登録します。" +
        "追随の保存も発射ではありません。"
      : "攻撃追随は所属編隊の分旗艦のみ指定できます。";
  }


  const equipmentList = element("div");
  equipmentList.setAttribute("role", "group");
  equipmentList.setAttribute("aria-label", "使用する装備組");
  equipmentList.className="attack-groups";
  const rangeEditors = new Map();
  const aimModes = new Map();
  const clearedAims = new Set();
  let openAim = null;
  function rangeScope(group) {
    try { const scope=readWeaponTargetScope(group.profile?.targetScope); return scope.kind==='range'?scope:null; }
    catch { return null; }
  }
  function showGlassAim(id) {
    const targets = [...new Set([...selectedGroupIds]
      .filter(key => aimModes.get(key) === 'unit')
      .map(key => assignedTargets.get(key)).filter(Boolean))];
    let actors = [];
    if (id && followFormationAttack.checked && targets.length === 1) {
      const units = store.getSceneSnapshot().instances;
      const lead = units.find(unit => unit.instanceId === actor.value);
      if (lead?.groupId) actors = units.filter(unit => unit.groupId === lead.groupId &&
        unit.observationOwn && unit.branch === 'navy' && !['sunk','sinking'].includes(unit.shipState?.status))
        .map(unit => unit.instanceId);
    }
    document.dispatchEvent(new CustomEvent('glass-aim',{detail:{actor:actor.value,id:id||'',targets,actors}}));
  }
  function previewTargets() {
    const key = [...selectedGroupIds].find(k => aimModes.get(k) === 'unit' && assignedTargets.get(k));
    showGlassAim(assignedTargets.get(key));
  }
  followFormationAttack.addEventListener('change',previewTargets);
  function clearRangePanel() { rangeEditors.clear(); aimModes.clear(); clearedAims.clear(); }
  const isRangeAim = group => aimModes.get(group.groupId) !== "unit" && !!rangeScope(group);

  const selectionInfo = element("p");
  selectionInfo.className = "note";

  const toolbar = element("div");
  toolbar.style.display = "flex";
  toolbar.style.flexWrap = "wrap";
  toolbar.style.gap = "6px";

  const output = element("p");
  const phaseOutput = element("p");
  const diagnostics = element("details");
  diagnostics.append(element("summary","攻撃の詳細"), output);
  phaseOutput.id = "phaseCommandFeedback";
  phaseOutput.className = "note";
  phaseOutput.setAttribute("role", "status");
  phaseOutput.setAttribute("aria-live", "polite");
  output.className = "note";
  output.style.whiteSpace = "pre-wrap";
  output.setAttribute("aria-live", "polite");
  const saveFeedback = element("p");
  saveFeedback.className = "note";
  saveFeedback.style.whiteSpace = "pre-wrap";
  saveFeedback.setAttribute("role", "status");
  saveFeedback.setAttribute("aria-live", "polite");


  let report = null;
  let selectedActorId = "";
  const selectedGroupIds = new Set();
    // 当前舰船各装备组的目标分配。
  // 仅用于界面检查，尚未保存为正式攻击命令。
  const assignedTargets = new Map();


function selectableGroups() {
  if (!report) return [];

  // 恢复原列表行为。
  // 不因范围名称、解析结果或攻击次序而静默隐藏装备组。
  // 支援装备仍不列入攻击组选装。
  return report.groups.filter(
    group => group.profile?.kind !== "support" && (!group.profile?.pasOnly||manualPas.checked)
  );
}




  function selectedGroups() {
    return selectableGroups().filter(
      group => selectedGroupIds.has(group.groupId)
    );
  }

  function updateSelectionInfo() {
    selectionInfo.textContent =
      `選択中：${selectedGroups().length}組` +
      ` / ${selectableGroups().length}組`;

    selectAll.disabled = !selectableGroups().some(g=>!g.issues.length);
    target.disabled=!selectedGroupIds.size;
    saveCommands.disabled=!selectedGroupIds.size;
    clearAll.disabled = selectedGroupIds.size === 0;
  }

  diagnostics.addEventListener("toggle", () => {
    if (diagnostics.open) renderReport();
  });

  function renderReport() {
    updateSelectionInfo();
    if (!diagnostics.open) return;

    if (!report) {
      output.textContent = "行動するユニットを選択してください。";
      return;
    }

    const groups = selectedGroups();
    const lines = [
      report.unitName,
      `ラウンド${report.turnNumber} / ${getPhaseLabel(report.phaseId)}`,
      `選択装備：${groups.length}組`
    ];

       try {
      const saved = store.getAttackCommands(report.unitId);
      const visibleScene = store.getSceneSnapshot();

      lines.push(
        "",
        `保存済み攻撃計画：${saved.commands.length}組`
      );

      for (const command of saved.commands) {
        const group = report.groups.find(
          item => item.groupId === command.groupId
        );

        const savedTarget = command.targetId
          ? visibleScene.instances.find(
              unit =>
                unit.instanceId === command.targetId &&
                unit.observationLevel === "identified"
            )
          : null;

        lines.push(
          `・${group?.label ?? "装備組"}` +
          ` / 第${(group?.groupIndex ?? 0) + 1}組` +
          ` → ${command.targetRef?.kind==='point'?`座標（${command.targetRef.x}, ${command.targetRef.y}, ${command.targetRef.z}）`:command.targetRef?.kind==='group'?visibleScene.groups.find(g=>g.id===command.targetRef.id)?.name??"現在確認できない編隊":savedTarget?.name ?? "現在確認できない目標"}` +
         ` / 実行：${getPhaseLabel(command.phaseId)}` +
         (command.phaseId === saved.phaseId
         ? "［現在の段階］"
          : "［実行待ち］")

        );
      }

      lines.push("保存済み計画は未発射です。");

            const resources = store.getAttackResourceReport(
        report.unitId
      );

      lines.push(
        "",
        "【批次資源準備】",
        resources.reason
      );

      for (const entry of resources.entries) {
        const resourceGroup = report.groups.find(
          item => item.groupId === entry.groupId
        );

        lines.push(
          `・${resourceGroup?.label ?? "装備組"}` +
          ` / 第${(resourceGroup?.groupIndex ?? 0) + 1}組` +
          `：残弾 ${entry.ammoBefore}` +
          ` → 使用予定 ${entry.ammoCost}` +
          ` → 使用後予定 ${entry.ammoAfter}`
        );
      }

      lines.push("予定値です。残弾は変更していません。");

    } catch (error) {
      console.error(error);
      lines.push(`保存計画を確認できません：${error.message}`);
    }

    
    if (report.unresolvedMountIndexes.length) {
      lines.push(
        `組数未登録の配置：${report.unresolvedMountIndexes.length}件`,
        "組数未登録の配置は暫定的に戦闘対象外です。" +
        "攻撃・装備組としての損傷処理には参加しません。"
      );
    }

    if (!groups.length) {
      lines.push("", "装備組を選択してください。");
      output.textContent = lines.join("\n");
      return;
    }

    lines.push(
      "各装備組に割り当てた目標を確認します。",
      "目標の選択だけでは割り当ては変更されません。"
    );


        // 从观察副本读取环境，不读取完整战场内部状态。
    const environment = store.getSceneSnapshot().environment;

    for (const group of groups) {
      const profile = group.profile;


      lines.push(
        "",
        "────────────────",
        `${group.position} / ${group.label}` +
          ` / 第${group.groupIndex + 1}組`,
        `残弾：${group.remainingAmmo ?? "未登録"}`,
        `最終使用：${group.lastUsedTurn === null
          ? "未使用"
          : `ラウンド${group.lastUsedTurn}`}`,
        `状態：${group.destroyed ? "完全破損・修復不可": group.damaged? "損傷": "正常"}`,
        `投射率：${projectionText(profile)}`,
        `完全投射時の消費：${profile?.fullAmmoCost ?? "未登録"}`,
        "",
        "【装備・段階】",
        ...(group.issues.length
          ? group.issues.map(issue => `・${issue}`)
          : ["接続済みのチェックでは阻害条件を検出していません。"])
      );

            lines.push("", "【時刻・天候の命中修正】");

      try {
        const modifiers = getHitModifiers({
          guidance: profile?.guidance,
          environment:localEnvironment(environment,store.getSceneSnapshot().instances.find(u=>u.instanceId===actor.value),
            store.getSceneSnapshot().instances.find(u=>u.instanceId===assignedTargets.get(group.groupId))),
          targetIlluminated:store.getSceneSnapshot().instances.find(u=>u.instanceId===assignedTargets.get(group.groupId))?.searchlightIlluminated===true
        });

        const detail = modifiers.breakdown;

        lines.push(
          `時刻による不利判定：${detail.timePenalties}`,
          `天候による不利判定：${detail.weatherPenalties}`
        );

        if (profile?.projection?.standalone) {
          lines.push(
            "単独Rには束の有利・不利判定を適用しません。"
          );
        } else if (profile?.projection) {
          const stackCount = profile.projection.groups;
          const effectivePenalties = Math.min(
            stackCount,
            modifiers.penalties
          );

          lines.push(
            `環境要因だけの場合の適用回数：${effectivePenalties}`,
            `元の束数による上限：${stackCount}`,
            "最終判定では、他の有利・不利判定を合算し、" +
            "相殺してから上限を適用します。"
          );
        }

        lines.push(
          "練度・特殊能力はこの環境表示に含めていません。",
          "コインは投げていません。"
        );
      } catch (error) {
        console.error(error);
        lines.push(
          `環境修正を確認できません：${error.message}`
        );
      }

      
      if(isRangeAim(group)){
        try{const selection=rangeEditors.get(group.groupId)?.read();const ref=selection?.targetRef;const scene=store.getSceneSnapshot();const name=ref?.kind==='point'?`座標（${ref.x}, ${ref.y}, ${ref.z}）`:ref?.kind==='group'?scene.groups.find(g=>g.id===ref.id)?.name:scene.instances.find(u=>u.instanceId===ref?.id)?.name;lines.push("",`範囲目標：${name??"未指定"}`);}catch{lines.push("","範囲目標：装備組の下で指定してください。");}
        continue;
      }
      const assignedTargetId = assignedTargets.get(group.groupId);

      if (!assignedTargetId) {
        lines.push("", "目標：未割り当て");
        continue;
      }

      // 只从当前观察副本读取目标名称。
      const visibleTarget = store.getSceneSnapshot().instances.find(
        unit =>
          unit.instanceId === assignedTargetId &&
          unit.observationLevel === "identified"
      );

      if (!visibleTarget) {
        lines.push("", "割り当てた目標は現在確認できません。");
        continue;
      }

      lines.push("", `割り当て目標：${visibleTarget.name}`);

      try {
        const check = store.getAttackTargetReport({
          unitId: report.unitId,
          groupId: group.groupId,
          targetId: assignedTargetId
        });


        lines.push("", "【目標・三次元幾何】");

        if (check.distance3D !== null) {
          lines.push(
            `距離：${check.distance3D.toFixed(2)}`,
            `相対高度：${check.relativeHeight.toFixed(2)}`,
            `直線の地形内部通過：${check.terrainInterior
              ? "あり"
              : "なし"}`
          );
        }

               if (check.armorPreview?.length) {
          lines.push(
            "",
           "【威力・被害処理の確認】",
            ...check.armorPreview
          );
        }

        
        lines.push(
          ...(check.issues.length
            ? check.issues.map(issue => `・${issue}`)
            : ["接続済みのチェックでは阻害条件を検出していません。"]),
          "",
          "【実装境界】",
          ...check.boundaries.map(item => `・${item}`)
        );
      } catch (error) {
        console.error(error);

        // 一组资料异常不会阻止其他组选装结果显示。
        lines.push("", `目標確認：${error.message}`);
      }
    }

    lines.push(
      "",
      "確認結果は攻撃実行の許可ではありません。",
      "残弾の消費・使用記録の更新・被害の適用は行っていません。"
    );

    output.textContent = lines.join("\n");
  }

  function renderEquipmentList() {
    equipmentList.replaceChildren();

    const groups = selectableGroups();

    if (!groups.length) {
      equipmentList.append(element("p", "選択できる武器組がありません。"));
      updateSelectionInfo();
      return;
    }

    const openFields = new Map();
    function focusAim(id) {
      openAim = id;
      for (const [key, field] of openFields) field.hidden = key !== id;
    }
    const scene = store.getSceneSnapshot();
    const actorUnit = scene.instances.find(unit => unit.instanceId === report.unitId);
    const equipment = new Map(actorUnit?.snapshot?.equipmentSnapshots?.map(item => [item.id, item]));
    const runtime = new Map(actorUnit?.equipmentState?.groups?.map(item => [item.id, item]));
    const unitNames = new Map(scene.instances.map(unit => [unit.instanceId,unit.name]));
    const saved = new Map(store.getAttackCommands(report.unitId).commands.map(plan => [plan.groupId, plan]));
    let available;
    const targetName = ref => {
      if (ref?.kind === "point") return `X ${ref.x} / Y ${ref.y} / Z ${ref.z}`;
      if (ref?.kind === "group") return scene.groups.find(g => g.id === ref.id)?.name;
      return unitNames.get(ref?.id);
    };

    // Geometry is read once per profile, mount zone and visible target in this
    // render. A proposal never reveals the identity of an unobserved contact.
    const geometry = new Map();
    const badgeRows = [];
    const language49 = (cn,ja,en)=>lang49==='zh'?cn:lang49==='en'?en:ja;
    function updateSignal49(item, reference) {
      const {row,group,mark,ref}=item;
      // One row's coordinate editor can fire on each keystroke. Skip unchanged
      // rows unless the shared target for their initial checks also changed.
      if(!item.dirty && item.reference===reference)return;
      item.dirty=false;
      item.reference=reference;
      const reportStatus=(kind,hint)=>paintSignal49(mark,row,kind,hint);
      if(group.issues.length){
        const kind=group.destroyed||group.damaged?'damaged':
          group.lastUsedTurn===report.turnNumber?'spent':
          group.remainingAmmo===null||group.remainingAmmo<(group.profile?.fullAmmoCost??1)?'empty':'locked';
        return reportStatus(kind,group.issues.map(translate49).join(' · '));
      }
      const useReference=!ref && reference && aimModes.get(group.groupId)==='unit';
      const aim=useReference?{kind:'unit',id:reference}:ref;
      if(!aim)return reportStatus('ready',language49('可用 · 尚未指定目标','使用可能 · 目標未指定','Available · no target assigned'));
      const prefix=useReference?language49('参照 ','参照 ','Reference ')+(targetName(aim)||'')+' · ':'';
      try{
        if(aim.kind==='unit'){
          if(!unitNames.has(aim.id))return reportStatus('blocked',language49('请重新指定目标','目標の再指定が必要です','Reselect target'));
          const key=JSON.stringify([group.equipmentId,group.position,aim.id]);
          if(!geometry.has(key)){
            const check=store.getAttackTargetReport({unitId:report.unitId,groupId:group.groupId,targetId:aim.id});
            geometry.set(key,check.issues);
          }
          const problems=geometry.get(key);
          if(problems.length){
            const state=problems.some(p=>p.includes('射界外'))?'arc':
              problems.some(p=>/射高|射距/.test(p))?'range':'blocked';
            return reportStatus(state,prefix+problems.map(translate49).join(' · '));
          }
          return reportStatus('ready',prefix+language49('可用 · 目标初检通过','使用可能 · 目標の仮確認済み','Available · target pre-check passed'));
        }
        const center=center49(scene,aim);
        firingArc49(actorUnit,runtime.get(group.groupId),center);
        return reportStatus('ready',language49('可用 · 爆心在射界内','使用可能 · 爆心は射界内','Available · aim point within arc'));
      }catch(error){
        const out=error.message?.includes('射界外');
        return reportStatus(out?'arc':'blocked',out?translate49(error.message):language49('请检查目标','目標を確認してください','Check target'));
      }
    }
    // The sight shortcut preselects only eligible groups. Use the sole common
    // draft as a reference for the other symbols without assigning a target.
    let creatingRows=true;
    function syncSignals49(){
      if(creatingRows)return;
      const targets=new Set();
      for(const b of badgeRows)if(b.ref?.kind==='unit'&&selectedGroupIds.has(b.group.groupId))targets.add(b.ref.id);
      const reference=targets.size===1?targets.values().next().value:null;
      for(const b of badgeRows)updateSignal49(b,reference);
    }

    for (const group of groups) {
      const id = group.groupId;
      const current = clearedAims.has(id) ? null : saved.get(id);
      const modes = group.profile?.large ? ["point"]
        : !rangeScope(group) ? ["unit"]
        : group.profile.targetScope.trim() === "集群" ? ["unit", "group", "point"] : ["group", "point"];
      if (!aimModes.has(id)) {
        aimModes.set(id, current?.targetRef?.kind ?? (modes.includes("group") ? "group" : modes[0]));
        if (current?.targetId && !assignedTargets.has(id)) assignedTargets.set(id, current.targetId);
      }
      const row = element("div");
      row.className = "attack-weapon-card";
      const heading = element("div");
      heading.className = "attack-weapon-card-heading";
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.dataset.weaponGroup=id;
      checkbox.checked = selectedGroupIds.has(id);
      checkbox.setAttribute("aria-label", `${group.label} 第${group.groupIndex+1}組`);
      const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      icon.setAttribute("viewBox", "-42 -40 84 80");
      icon.setAttribute("aria-hidden", "true");
      drawCatalogSymbol(icon, equipment.get(runtime.get(id)?.equipmentId) ?? {kind:"weapon"});
      const mode = element("select");
      mode.setAttribute("aria-label", `${group.label}の照準方式`);
      const names = {unit:"単体",group:"集群",point:"手動指定"};
      for (const value of modes) mode.add(new Option(names[value], value));
      mode.value = aimModes.get(id);
      mode.disabled = modes.length === 1;
      const label = element("label");
      label.append(checkbox,icon,element("strong",group.label));
      const mark=element("span");
      mark.className="attack-signal49";
      mark.setAttribute("role","img");mark.tabIndex=0;
      const badge={row,group,mark,ref:null};badgeRows.push(badge);
      heading.append(label,mode,mark);
      const meta = element("small",`${group.position} · 第${group.groupIndex+1}組 · 残弾 ${group.remainingAmmo ?? "—"}`);
      const destination = button("", () => {
        checkbox.checked = true;
        selectedGroupIds.add(id);
        focusAim(openAim === id ? null : id);
        showFields();
        renderReport();
      });
      destination.className = "attack-aim-target";
      const fields = element("div");
      fields.className = "attack-aim-fields";
      fields.hidden = openAim !== id;
      openFields.set(id, fields);
      const refreshLabel = ref => {
        badge.ref=ref;badge.dirty=true;syncSignals49();
        const same = ref && (rangeScope(group)?.mode!=="specified" || !rangeEditors.has(id) || JSON.stringify(current?.specifiedTargetIds)===JSON.stringify([...fields.querySelectorAll("input:checked")].map(c=>c.value))) && current?.targetRef && ["kind","id","x","y","z"].every(k=>ref[k]===current.targetRef[k]);
        const status = same ? "保存済 · "+getPhaseLabel(current.phaseId) : ref ? "未保存" : current?.requiresReselection ? "再指定" : "";
        row.dataset.saved=String(!!same);
        destination.replaceChildren(element("span","目標　"+(targetName(ref) ?? "選択する")),element("b",status));
      };
      function showFields() {
        fields.replaceChildren();
        const kind = mode.value;
        const draft = assignedTargets.get(id);
        let ref = kind === "unit" ? (draft ? {kind,id:draft} : null)
          : current?.targetRef?.kind === kind ? current.targetRef : null;
        if (kind !== "unit" && rangeEditors.has(id)) ref = rangeEditors.get(id).preview();
        refreshLabel(ref);
        if (!checkbox.checked || (fields.hidden && !ref)) return;
        if(kind === "unit") {
          // A collapsed card only needs its draft ID, never a copy of every target.
          if (fields.hidden) return;
          const select = target.cloneNode(true);
          select.removeAttribute("id");
          select.setAttribute("aria-label", "単体目標");
          select.disabled = false;
          select.value = draft ?? "";
          select.onchange = () => {
            assignedTargets.set(id,select.value);
            if(select.value) showGlassAim(select.value); else previewTargets();
            saveFeedback.textContent=select.value?"未保存 · 単体目標を指定しました。":"この組の目標を解除しました。";
            refreshLabel(select.value ? {kind:"unit",id:select.value} : null);
            renderReport();
          };
          fields.append(select);
          return;
        }
        available ??= store.getRangeAttackTargetOptions(report.unitId);
        let editor = rangeEditors.get(id);
        if(!editor) {
          editor = createRangeTargetEditor({
            options:available.options.filter(option => option.targetRef.kind === "group"),
            coordinateMembers:available.coordinateMembers,penetration:group.profile.penetration,
            scope:rangeScope(group),fixedMode:kind,compact:true,
            initial:ref ? current : null
          });
          rangeEditors.set(id,editor);
        }
        fields.append(editor.element);
        refreshLabel(editor.preview());
        editor.element.oninput = editor.element.onchange = () => refreshLabel(editor.preview());
      }
      checkbox.onchange = () => {
        saveFeedback.textContent="";
        if (checkbox.checked) {
          selectedGroupIds.add(id);
          focusAim(id);
        } else {
          selectedGroupIds.delete(id);
          if (openAim === id) focusAim(null);
        }
        if (assignedTargets.get(id)) previewTargets();
        showFields();
        renderReport();
      };
      mode.onchange = () => {
        saveFeedback.textContent="";
        aimModes.set(id,mode.value);
        rangeEditors.delete(id);
        selectedGroupIds.add(id);
        previewTargets();
        checkbox.checked = true;
        focusAim(id);
        showFields();
        renderReport();
      };
      row.append(heading,meta,destination,fields);
      equipmentList.append(row);
      showFields();
    }

    creatingRows=false;
    syncSignals49();
    updateSelectionInfo();
  }

  const selectAll = button("使用可能な組を全選択", () => {
    selectedGroupIds.clear();
    for (const group of selectableGroups()) {
      if (!group.issues.length) selectedGroupIds.add(group.groupId);
    }

    renderEquipmentList();
    previewTargets();
    renderReport();
  });

  const clearAll = button("選択を解除", () => {
    showGlassAim('');
    saveFeedback.textContent="装備組の選択を解除しました。";
    selectedGroupIds.clear();
    openAim = null;
    renderEquipmentList();
    renderReport();
  });

  function applyCommonTarget(silent = false) {
    if (!target.value) return;
    let applied=0;
    for (const group of selectedGroups()) {
      if (group.profile?.large || (rangeScope(group) && group.profile?.targetScope?.trim() !== "集群")) continue;
      const id=group.groupId;
      aimModes.set(id,"unit");
      rangeEditors.delete(id);
      assignedTargets.set(id,target.value);
      clearedAims.delete(id);
      applied++;
    }
    openAim=null;
    renderEquipmentList();
    renderReport();
    const rest=selectedGroups().length-applied;
    saveFeedback.textContent=applied ? "未保存 · "+applied+"組に割り当て済み"+(rest?"　個別指定が必要 "+rest+"組":"") :
      (rest?"各組の目標を個別に指定してください。":"先に装備組を選択してください。");
    if(applied && silent !== true)showGlassAim(target.value);
    target.value="";
  }

  const removeAssignment = button("選択した組の目標を解除", () => {
    showGlassAim('');
    saveFeedback.textContent=selectedGroupIds.size?"選択した組の目標を解除しました。":"装備組を選択してください。";
    for (const group of selectedGroups()) {
      assignedTargets.delete(group.groupId);
      clearedAims.add(group.groupId);
      rangeEditors.delete(group.groupId);
    }

    renderEquipmentList();
    renderReport();
  });

       const saveCommands = button("攻撃計画を保存", async () => {
    saveFeedback.textContent = "";

    if (!report) {
      saveFeedback.textContent =
        "行動するユニットを選択してください。";
      return;
    }

    const groups = selectedGroups();

    if (!groups.length) {
      saveFeedback.textContent = "装備組を選択してください。";
      return;
    }

    const assignments=[];
    for (const group of groups) {
      const id=group.groupId;
      try {
        if(group.issues.length) throw Error(group.issues[0]);
        if(isRangeAim(group)&&!rangeEditors.has(id)) throw Error("目標を指定してください。");
        const data=isRangeAim(group)?rangeEditors.get(id).read():{targetId:assignedTargets.get(id)};
        if(!data.targetId&&!data.targetRef) throw Error("目標を指定してください。");
        assignments.push({groupId:id,...data});
      } catch(error) {
        openAim=id;
        renderEquipmentList();
        equipmentList.children[selectableGroups().indexOf(group)]?.scrollIntoView({block:"nearest"});
        saveFeedback.textContent=group.position+" 第"+(group.groupIndex+1)+"組 · "+error.message;
        return;
      }
    }

    // 保存通知会同步刷新report，因此先保留此次提交的标签。
    const submittedGroups = new Map(
      groups.map(group => [
        group.groupId,
        `${group.position} / ${group.label}` +
        ` / 第${group.groupIndex + 1}組`
      ])
    );

    const submittedActorName = report.unitName;
    const submittedActorId = report.unitId;
    const submittedRevision = report.revision;

    saveCommands.disabled=true;
    try {
      const receipt = await store.saveAttackCommands({
        unitId: submittedActorId,
        assignments,
        followFormationAttack: followFormationAttack.checked,
        attackMethod:attackMethod.value||null
      }, submittedRevision);


      const saved = receipt.commands;
      const skipped = receipt.skippedCommands ?? [];

      const lines = [
        submittedActorName,
        `保存した攻撃計画：${saved.length}件`,
        `登録しなかった攻撃：${skipped.length}件`
      ];

      if (saved.length && skipped.length) {
        lines.push("", "【保存済み・未発射】");

        for (const command of saved) {
          lines.push(
            `・${submittedGroups.get(command.groupId) ?? "装備組"}` +
            ` / 実行：${getPhaseLabel(command.phaseId)}`
          );
        }

        lines.push(
          "未来の次序の計画は、その次序まで待機します。"
        );
      } else if (!saved.length) {
        lines.push(
          "今回の選択から保存された攻撃計画はありません。"
        );
      }

      if (skipped.length) {
        lines.push("", "【射距・射高・射界・側別使用枠による計画除外】");

        for (const command of skipped) {
          const groupLabel = command.unitId === submittedActorId
            ? submittedGroups.get(command.groupId) ?? "装備組"
            : "別ユニットの待機計画";

          lines.push(
            `・${groupLabel}`,
            command.reason,
            ""
          );
        }


        lines.push(
          "上記の攻撃計画は保存結果に含まれていません。" +
          "目標・位置・方位を変更した後、再登録できます。"
        );
      }

            if (receipt.follow?.enabled) {
        const followed = receipt.follow.commands;
        const followSkipped = receipt.follow.skipped;

        lines.push(
          "",
          "【編隊の攻撃追随】",
          `追随登録：${followed.length}組`,
          `追随を見送った項目：${followSkipped.length}件`
        );

        for (const command of followed) {
          lines.push(
            `・${command.unitName}`,
            `  ${command.groupLabel}`,
            `  実行：${getPhaseLabel(command.phaseId)}`
          );
        }

        if (followSkipped.length) {
          lines.push("", "【追随見送り・既存計画の保持】");

          for (const item of followSkipped) {
            lines.push(
              `・${item.unitName} / ${item.groupLabel}`,
              item.reason,
              ""
            );
          }
        }

        lines.push(
          "他艦の保存済み計画は変更していません。",
          "追随計画も未発射です。実行段階で条件を再確認します。"
        );
      }

      
      lines.push(
        "",
        "発射・コイン判定・弾薬消費・被害適用は行っていません。",
        "保存された計画も、実行段階で条件を再確認します。"
      );

      receiptDetails.textContent=lines.join("\n");
      const phases=[...new Set(saved.map(item=>getPhaseLabel(item.phaseId)))];
      saveFeedback.textContent="保存済 "+saved.length+"組 · 実行 "+phases.join(" / ")+
        (skipped.length?"　除外 "+skipped.length+"組 · "+skipped[0].reason:"");
      openAim=null;
      selectedGroupIds.clear();
      assignedTargets.clear();
      refreshReport();
    } catch (error) {
      receiptDetails.textContent=error.message;
      saveFeedback.textContent="未保存 · "+error.message.split("\n").slice(0,2).join(" ");
    } finally {updateSelectionInfo();}
  });

  const cancelCommands = button(
    "選択した組の保存計画を取消",
    async () => {
      if (!report) {
        saveFeedback.textContent = "行動するユニットを選択してください。";
        return;
      }

      const groupIds = selectedGroups().map(
        group => group.groupId
      );

      if (!groupIds.length) {
        saveFeedback.textContent = "装備組を選択してください。";
        return;
      }

      try {
        await store.cancelAttackCommands({
          unitId: report.unitId,
          groupIds
        }, report.revision);

        for (const id of groupIds) assignedTargets.delete(id);
        refreshReport();
        saveFeedback.textContent =
          "選択した装備組の保存計画を取り消しました。";
      } catch (error) {
        console.error(error);
        saveFeedback.textContent = error.message;
      }
    }
  );

  const executeBatch = button("現在の攻撃段階を一括結算",()=>settleOne());
  async function settleOne(confirmed=false){
  if(executeBatch.disabled)return;
  delete phaseOutput.dataset.received;
  const scene = store.getSceneSnapshot();

  if (!/^(order-[1-5]|pas)$/.test(scene.turn.phaseId)) {
    phaseOutput.textContent =
      "次序1～5またはPASで実行してください。";
    return;
  }

  if (!confirmed&&!await confirmOrder('attack',
    "実行段階が現在の段階である全陣営の攻撃計画を一括結算します。\n" +
    "未来の次序の計画は発射せず、そのまま保存します。\n" +
    "画面で選択した装備組だけの実行ではありません。\n" +
    "成功すると弾薬・被害・射線固定・履歴をまとめて保存し、" +
    "次の段階へ移ります。\n" +
    "未対応の条件がある場合は、保存せず停止します。"
  )) {
    return;
  }

  replay.clearOrder(confirmed);
  executeBatch.disabled = true;
  document.body.classList.add("engagement-busy");

  try {
    const result = await store.settleAttackPhase(scene.revision);


    phaseOutput.textContent =
      result.message + "\n" +
      `次の段階：${getPhaseLabel(result.nextPhaseId)}`;
    try {
      if(result.replay){
        const empty=!result.replay.battles.length;
        replay.open(result.replay,scene.terrain);
        phaseOutput.dataset.received="true";
        return {empty,revision:result.revision};
      }
      else phaseOutput.textContent += "\nリプレイを表示できませんでした。結算結果は保存済みです。";
    } catch(replayError) {
      console.error(replayError);
      phaseOutput.textContent += "\nリプレイ表示に失敗しました。結算結果は保存済みです。";
    }
    } catch (error) {
    console.error(error);
    console.error("結算の内部原因：", error.cause ?? error);

    // 不向其他观察阵营直接显示完整内部异常。

   const safeMessage =
  error?.name === "SimulationSettlementError" &&
  typeof error.publicMessage === "string"
    ? error.publicMessage
    : "一括結算または保存処理を完了できませんでした。";

phaseOutput.textContent =
  safeMessage + "\n" +
  "今回の弾薬・被害・履歴・段階変更は保存していません。";

  } finally {
    document.body.classList.remove("engagement-busy");
    executeBatch.disabled =
      !/^(order-[1-5]|pas)$/.test(
        store.getSceneSnapshot().turn.phaseId
      );
  }
}

const finishPhase = button("特殊段階・回合終了を処理", async () => {
  delete phaseOutput.dataset.received;
  const scene = store.getSceneSnapshot();
  const phaseId = scene.turn.phaseId;

  if (!["special", "end"].includes(phaseId)) {
    phaseOutput.textContent =
      "特殊効果チェックまたはラウンド終了段階で実行してください。";
    return;
  }

  const confirmation = phaseId === "special"
    ? "全艦の火災・浸水・設備損管と、対応済みの判定時期に達した任務をまとめて処理します。\n" +
      "成功するとラウンド終了段階へ移ります。時刻は進めません。"
    : "自然沈没の計時とラウンド終了処理をまとめて保存します。\n" +
      "成功した場合だけ30分進めて次のラウンドへ移ります。";

  if (!await confirmOrder(phaseId==='special'?'special':'end',confirmation)) return;

  finishPhase.disabled = true;

  try {
    const result = phaseId === "special"
      ? await store.finishSpecialPhase(scene.revision)
      : await store.finishTurn(scene.revision);

    phaseOutput.textContent = result.message;
  } catch (error) {
    console.error(error);

    phaseOutput.textContent =
      "段階終了処理を完了できませんでした。\n" +
      "今回の状態・履歴・段階・時刻変更は保存していません。\n" +
      "未対応の特殊能力、装備損管、開始記録、" +
      "または保存状態を確認してください。";
  } finally {
    finishPhase.disabled =
      !["special", "end"].includes(
        store.getSceneSnapshot().turn.phaseId
      );
  }
});

// 流程布局使用这些标记取得原按钮和反馈区。
executeBatch.id = "attackExecuteBatch";
finishPhase.id = "attackFinishPhase";
phaseOutput.id = "phaseCommandFeedback";

selectAll.id="attackSelectAll";
toolbar.className="attack-group-tools";
toolbar.append(selectAll, clearAll);

const advanced=element("details"),receiptDetails=element("p");
advanced.append(element("summary","オプション · PAS / 編隊追随 / 取消"),manualPasControl,manualPasNote,followControl,followNote,removeAssignment,cancelCommands);
diagnostics.append(receiptDetails);
saveCommands.className="attack-save";
saveFeedback.className="attack-feedback";
target.id="attackCommonTarget";
actor.id="attackActor";
// Wrap the existing controls without cloning them. Compact layouts can stack
// the two source selectors without losing drafts or keyboard navigation.
const origin=element("div"), choice=element("div");
origin.className="attack-origin";
origin.append(fleetPicker.field,labeled("ユニット",actor));
choice.className="attack-group-head";
choice.append(element("h4","02　装備を選択"),selectionInfo);
panel.append(
  element("h4","01　攻撃元"),origin,attackMethodControl,
  choice,toolbar,equipmentList,
  element("h4","03　目標を指定"),labeled("選択中の組を単体目標に一括変更",target),
  element("small","個別指定は各組の「目標」から。保存後、表示された次序で結算します。"),
  saveCommands,saveFeedback,advanced,diagnostics,executeBatch,finishPhase,phaseOutput
);

aside.append(panel);



  function refillTargets(scene) {
    const previous = target.value;

    target.replaceChildren(
      new Option("選択してください", "")
    );

    const actingUnit = scene.instances.find(
      unit => unit.instanceId === actor.value
    );

    if (actingUnit) {
      for (const unit of scene.instances) {
        if (unit.observationLevel !== "identified") continue;
        if (unit.instanceId === actingUnit.instanceId) continue;
        if (unit.side === actingUnit.side) continue;
        if (unit.shipState?.status === "sunk") continue;

        target.append(new Option(unit.name, unit.instanceId));
      }
    }

     const visibleTargetIds = new Set(
      [...target.options]
        .map(option => option.value)
        .filter(Boolean)
    );

    // 目标失去识别或不再出现在候选列表时，清除检查分配。
    // 当前分配不是正式命令，因此不保留隐藏目标引用。
    for (const [groupId, targetId] of assignedTargets) {
      if (!visibleTargetIds.has(targetId)) {
        assignedTargets.delete(groupId);
      }
    }

    restoreOption(target, previous);
    target.disabled = !actingUnit;
  }

  function refreshReport() {
    const current=store.getSceneSnapshot();manualPas.checked=manualPasEnabled(current,current.controls.enemyAutonomy?"ally":current.controls.observationSide);manualPas.disabled=["special","end"].includes(current.turn.phaseId);
    report = null;

    if (!actor.value) {
      selectedGroupIds.clear();
      renderEquipmentList();
      renderReport();
      return;
    }

    try {
      clearRangePanel();
      report = store.getAttackGroupReport(actor.value);

      const validIds = new Set(
        selectableGroups().map(group => group.groupId)
      );

      // 删除已不在当前单位查询结果中的旧选择。
      for (const id of selectedGroupIds) {
        if (!validIds.has(id)) selectedGroupIds.delete(id);
      }

      for (const id of assignedTargets.keys()) {
        if (!validIds.has(id)) assignedTargets.delete(id);
      }

      renderEquipmentList();
      renderReport();
    } catch (error) {
      console.error(error);
      selectedGroupIds.clear();
      renderEquipmentList();
      output.textContent = error.message;
    }
  }

  function sync() {
    const scene = store.getSceneSnapshot();
    const attackPhase = /^(order-[1-5]|pas)$/.test(
  scene.turn.phaseId
);

executeBatch.disabled = !attackPhase;

finishPhase.disabled =
  !["special", "end"].includes(scene.turn.phaseId);

finishPhase.textContent = scene.turn.phaseId === "end"
  ? "ラウンド終了を処理（30分進行）"
  : "特殊段階を処理";


    fleetPicker.sync(scene, scene.instances.filter(unit =>
      !unit.aviationStored && unit.observationOwn === true && unit.observationLevel === "identified"));

    if (selectedActorId !== actor.value || report?.phaseId !== scene.turn.phaseId) {
      saveFeedback.textContent = receiptDetails.textContent = "";
      openAim=null;
      // 组ID只在单位内唯一，不跨单位沿用。
      selectedGroupIds.clear();
      assignedTargets.clear();
      clearRangePanel();
      target.value = "";
      selectedActorId = actor.value;
    }

   syncAttackMethod(scene);
   syncFollowControl(scene);
   refillTargets(scene);
   refreshReport();


  }

 actor.addEventListener("change", () => {
  receiptDetails.textContent="";
  saveFeedback.textContent = "";
  selectedGroupIds.clear();
  openAim = null;
  assignedTargets.clear();
  clearRangePanel();
  selectedActorId = actor.value;
  target.value = "";

  const scene = store.getSceneSnapshot();

  syncAttackMethod(scene);
  syncFollowControl(scene, true);
  refillTargets(scene);
  refreshReport();

});


  target.addEventListener("change", applyCommonTarget);

  Object.assign(deck,{settleOne,saveFeedback,actor,phaseOutput,executeBatch,finishPhase,
    aim(unit,victim,point,sight){
      if(sight && actor.value===unit.instanceId && selectedGroups().length &&
         !confirm(word("要用本次目标和可射击的装备替换当前未保存的选择吗？")))return;
      if(actor.value!==unit.instanceId){
        if(selectedGroups().length&&!confirm("攻撃元を変更し、保存前の装備選択を解除しますか？"))return;
        if(!fleetPicker.select(unit.instanceId))throw Error("攻撃元を選択できません。");
        actor.dispatchEvent(new Event("change"));
      }
      if(!victim&&!point)return;
      if(sight){
        // Keep this as a draft. Only the existing save action commits orders.
        selectedGroupIds.clear();
        for(const id of sight.groupIds)selectedGroupIds.add(id);
        attackMethod.value=sight.method||"";
        followFormationAttack.checked=false;
      }else if(!selectedGroups().length){
        if(victim)selectAll.click();
        else for(const group of selectableGroups()){
          if(!group.issues.length&&rangeScope(group))selectedGroupIds.add(group.groupId);
        }
      }
      if(victim){
        target.value=victim.instanceId;
        if(!target.value)throw Error("この目標は現在指定できません。");
        applyCommonTarget(!!sight);
      }else{
        let count=0;
        const available=store.getRangeAttackTargetOptions(unit.instanceId);
        for(const group of selectedGroups()){
          const scope=rangeScope(group);
          if(!scope)continue;
          const editor=createRangeTargetEditor({options:[],coordinateMembers:available.coordinateMembers,
            penetration:group.profile.penetration,scope,fixedMode:'point',compact:true});
          editor.setPoint(point);
          const id=group.groupId;
          clearedAims.delete(id);aimModes.set(id,'point');rangeEditors.set(id,editor);
          assignedTargets.delete(id);count++;
        }
        renderEquipmentList();renderReport();
        if(count)showGlassAim('');
        saveFeedback.textContent=count?'未保存 · '+count+'組の爆心を指定しました。':'手動指定が可能な装備を選択してください。';
      }
      return saveFeedback.textContent;
    }
  });
  const unsubscribe = store.subscribe(sync);
  sync();

 let disposed = false;

return () => {
  if (disposed) return;
  disposed = true;

  unsubscribe();
  replay.destroy();
  clearRangePanel();


  // 流程布局把这些节点移到了原面板外，需单独清理。
  executeBatch.remove();
  finishPhase.remove();
  phaseOutput.remove();
  panel.remove();
};

}
