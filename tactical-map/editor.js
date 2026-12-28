import {identityPanel} from "./editor-display.js";
import {t} from "../js/locale.js";
import {specialRange,specialZ,setSpecialZ} from '../js/special.js';
import {mountSimulationSaveUI,enterSimulation} from './simulation-save-ui.js?v=5930';
import {beginDeployment,abortDeployment} from './orbit-transition.js?v=5926c';
import {mountAviationComplementEditor} from './aviation-complement-ui.js?v=field-support-1';
import { buildingDetailLines } from "./building-runtime.js?v=facility-rules-1";
import { navalKind, airshipCeiling } from "./naval-kind.js?v=catalog-layout-2";
import { appendFleetOptions } from "./fleet-affiliation.js?v=5919";
import { FORMATION_EMBLEMS } from "./flagship-display.js?v=343";
import { getBranchName } from "../js/data-store.js?v=visual-support-bridge-1";
import { MAX_SCENE_FILE_BYTES } from "../js/save-limits.js";
import { createSimulation } from "./simulation-store.js?v=5926";
import { mountSceneLibrary } from "./scene-library.js?v=5930";
import { assessCluster } from "./cluster-engine.js?v=5930r44";
import { mountCatalogEditor } from "./catalog-editor.js?v=5930r32";
import { FACTION_OPTIONS,getFactionName} from "../js/faction-data.js";
import { createCampaignIntroEditor } from "./campaign-intro.js";
import { prepareSimulationAmmoSource } from "./equipment-runtime.js?v=5930";
import { getFlagshipDisplayName } from "./flagship-display.js?v=343";





// ===== 编辑器 DOM 工具 =====
// 所有动态文字都通过 textContent 或表单 value 写入。

function node(tag, text = "", className = "") {
  const result = document.createElement(tag);
  result.textContent = text;
  if (className) result.className = className;
  return result;
}

// Keep designation text separate from descriptions, numbers and drag handles.
function itemTitle(name) {
  return node("strong", name, "editor-item-title");
}

function button(text, action) {
  const result = node("button", text);
  result.type = "button";
  result.addEventListener("click", action);
  return result;
}

function field(parent, labelText, control) {
  const label = node("label");
  label.append(node("span", labelText), control);
  parent.append(label);
  return control;
}

function select(options, value = "") {
  const result = node("select");

  for (const [id, name] of options) {
    result.append(new Option(name, id));
  }

  result.value = value;
  return result;
}

function input(value, type = "text") {
  const result = node("input");
  result.type = type;

  if (type === "checkbox") {
    result.checked = value === true;
  } else {
    result.value = value ?? "";
  }

  if (type === "number") result.step = "any";
  return result;
}

function numberValue(control, label, nullable = false) {
  if (!control.value.trim()) {
    if (nullable) return null;
    throw new Error(`${label}は空欄にできません。`);
  }

  const value = Number(control.value);

  if (!Number.isFinite(value)) {
    throw new Error(`${label}は有効な数値で指定してください。`);
  }

  return value;
}

export function mountEditor({
  container,
  catalog,
  store,
  spatialState,
  renderMap,
  getView,
  setView,
  waitForTerrain = () => {},
  onSceneLoaded = () => {}
}) {

  let selectedId = "";
  let selectedGroupId = "";
  let lastSavedView = "";

  container.replaceChildren();

  const status = node("p", "", "editor-note editor-status");
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");

  container.append(node("h2", "作戦編集"), status);

  function message(text, error = false) {
    status.textContent = [
      text,
      store.getStorageWarning()
    ].filter(Boolean).join("\n");

    status.classList.toggle("error", error);
  }

  function safely(action) {
    return async (...args) => {
      try {
        await action(...args);
      } catch (error) {
        console.error(error);
        message(error.message, true);
      }
    };
  }

    function section(title) {
    const details = node("details", "", "editor-disclosure");

    // 相同 name 的折叠面板组成一组。
    // 支持该属性的浏览器会在展开新面板时关闭旧面板。
    details.setAttribute("name", "ama-editor-sections");

    const summary = node("summary", title, "editor-disclosure-title");
    const body = node("div", "", "editor-disclosure-body");

     details.addEventListener("toggle", () => {
      if (!details.open) return;

      const panel = container.closest("#editor") ?? container;

      for (const other of panel.querySelectorAll(
        "details.editor-disclosure"
      )) {
        if (other !== details) other.open = false;
      }
    });

      
    details.append(summary, body);
    container.append(details);

    // 原有代码继续向 body 中添加表单和按钮。
    return body;
  }

  function openSection(body) {
    const details = body.closest("details.editor-disclosure");
    if (!details) return;

    // 显式关闭其他面板，也兼容不支持 details.name 的浏览器。
    const panel = container.closest("#editor") ?? container;

    for (const other of panel.querySelectorAll(
      "details.editor-disclosure"
    )) {
      if (other !== details) other.open = false;
    }

    details.open = true;
  }

  // ===== 地图库 =====

  const librarySection = section("地図ライブラリ・保存スロット");

  // Slot loads, file imports and resets must all discard the old selection
  // and restore the saved camera, even when the two stored views are equal.
  async function resetLoadedScene() {
    selectedId = "";
    selectedGroupId = "";
    const scene = store.getSceneSnapshot();
    setView(scene.view);
    lastSavedView = JSON.stringify(scene.view);
    await onSceneLoaded();
    refresh();
    syncCampaignIntro(true);
  }

  const libraryController = mountSceneLibrary({
    container: librarySection,
    store,
    getView,
    waitForTerrain,
    onLoaded: resetLoadedScene
  });

  // ===== 场景操作 =====

  const sceneSection = section("作戦データ");
  const sceneName = field(
    sceneSection,
    "作戦名",
    input(store.getSceneSnapshot().name)
  );

  const sceneActions = node("div", "", "editor-actions");
  const fileInput = input("", "file");
  fileInput.accept = ".json,application/json";
  fileInput.hidden = true;
  fileInput.setAttribute("aria-label", "作戦データのファイル");

  const exportScene = safely(async () => {
    await waitForTerrain();
    // 本地保存失败时仍允许导出内存中的有效场景。
    try {
      await store.updateView(getView());
    } catch (error) {
      console.warn("表示位置を保存できませんでした。確定済みの作戦をバックアップします。", error);
    }

    const blob = new Blob(
      [store.exportScene()],
      { type: "application/json;charset=utf-8" }
    );

    const url = URL.createObjectURL(blob);
    const link = node("a");
    link.href = url;
    link.download = t("作戦データ.json");
    document.body.append(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
    message("作戦データを書き出しました。");
  });

  sceneActions.append(
    button("作戦名を保存", safely(async () => {
      await store.renameScene(sceneName.value);
      message("作戦名を保存しました。");
    })),
    button("表示位置を保存", safely(async () => {
      await store.updateView(getView());
      message("地図の表示位置を保存しました。");
    })),
    button("JSON 書き出し", exportScene),
    button("JSON 読み込み", () => {
      fileInput.value = "";
      fileInput.click();
    }),
    button("作戦を初期化", safely(async () => {
      if (!confirm(
        "現在のユニット、編隊、行動記録、表示設定を初期化しますか？必要なデータは先に書き出してください。復元に失敗している場合は、保存領域の元データを先にバックアップしてください。"
      )) return;

      await waitForTerrain();
      await store.clear();
      await resetLoadedScene();
      message("作戦を初期化しました。");
    }))
  );

  fileInput.addEventListener("change", async () => {
    const file = fileInput.files[0];
    if (!file) return;

    try {
      if (file.size > MAX_SCENE_FILE_BYTES) {
        throw new Error("作戦JSONは128 MiB以内で指定してください。");
      }

      const text = await file.text();

      if (!confirm(
        "現在の作戦を読み込んだデータで置き換えますか？"
      )) return;

      // 存储层先完整验证，失败时不修改当前场景。
      await waitForTerrain();
      await store.importScene(text);
      await resetLoadedScene();
      message(
        "作戦データを読み込みました。配置条件に合わないユニットは一覧から修正してください。"
      );
    } catch (error) {
      message(error.message, true);
    }
  });

  sceneSection.append(sceneActions, fileInput);

  // ===== 战役开场介绍 =====

const introSection = section("戦役紹介");

introSection.append(node(
  "p",
  "徽章と紹介文を編集できます。" +
  "紹介を保存してから、保存スロットへの保存や推演開始を行ってください。",
  "editor-note"
));

const introHost = node("div");
introSection.append(introHost);

let introEditor = null;
let introSavedKey = "";

function syncCampaignIntro(force = false) {
  const value = store.getSceneSnapshot().campaignIntro ?? {};
  const key = JSON.stringify(value);

  // 普通单位、地形及视角更新不清掉介绍的未保存输入。
  if (!force && introEditor && key === introSavedKey) return;

  introEditor = createCampaignIntroEditor(value);
  introSavedKey = key;
  introHost.replaceChildren(introEditor.element);
}

introSection.append(
  button("紹介を保存", safely(async () => {
    const value = introEditor.read();

    await store.setCampaignIntro(value);

    // 即使保存内容没有变化，也明确重新读取正式场景值。
    syncCampaignIntro(true);

    message(
      store.getStorageWarning()
        ? "紹介を作戦に反映しましたが、ブラウザー保存に失敗しました。"
        : "戦役紹介を保存しました。"
    );
  })),

  button("未保存の編集を戻す", safely(() => {
    syncCampaignIntro(true);
    message("保存済みの戦役紹介を再表示しました。");
  }))
);


  // ===== 图鉴新增 =====

  const catalogSection = section("図鑑から追加");

  const branchSelect = field(
    catalogSection,
    "軍種",
    select([
      ["navy", "海軍"],
      ["air", "航空機"],
      ["army", "陸軍"],
      ["special", "特殊"],
      ["building", "建築"]
    ], "navy")
  );

  const catalogSelect = field(
    catalogSection,
    "ユニット資料",
    select([])
  );

    function updateCatalog() {
    const previous = catalogSelect.value;

    catalogSelect.replaceChildren();

    for (const unit of catalog) {
      if (unit.branch === branchSelect.value) {
        catalogSelect.append(new Option(unit.name, unit.id));
      }
    }

    if ([...catalogSelect.options].some(
      option => option.value === previous
    )) {
      catalogSelect.value = previous;
    }
  }


  branchSelect.addEventListener("change", updateCatalog);
  updateCatalog();

  // 独立的图鉴查看与编辑入口。
  const catalogEditorSection = section("図鑑 / 資料編集");

    const catalogController = mountCatalogEditor({
    container: catalogEditorSection,
    battleStore: store,

    onAdded(added) {
      selectedId = added.instanceId;
      refreshSelection();
      openSection(listSection);

      const handle = unitRows.get(added.instanceId)?.handle;

      handle?.scrollIntoView({
        block: "nearest"
      });

      message(
        `「${added.name}」を追加しました。` +
        "そのユニットの「↗ ドラッグ配置」を地図へドラッグしてください。"
      );
    },

    onChanged() {
      updateCatalog();
      renderClusters(store.getSceneSnapshot().instances);
    }
  });



  catalogSection.append(
    button("参戦ユニットを追加", safely(async () => {
      const added = await store.addUnit(catalogSelect.value);
      selectedId = added.instanceId;
      refreshSelection();
      openSection(unitSection);
      message("追加しました。座標を入力して配置してください。");
    }))
  );

   // ===== 集群编辑 =====

  const clusterSection = section("集群");
  const clusterHost = node("div");
  clusterSection.append(clusterHost);

  function indexBy(items, property) {
    const result = new Map();
    for (const item of items) {
      const key = item[property];
      if (!result.has(key)) result.set(key, []);
      result.get(key).push(item);
    }
    return result;
  }

  function renderClusters(instances, byGroup = indexBy(instances, "groupId")) {
    clusterHost.replaceChildren();

    clusterHost.append(node(
      "p",
      "図鑑種別・サイズ・陣営が同じで、全メンバー間の距離が 10 以下の編隊を集群として表示します。" +
      "個体の耐性と行動記録は独立して保持します。",
      "editor-note"
    ));

    // ----- 直接新增集群 -----

    const newForm = node("form");
    newForm.append(node("h3", "新しい集群を追加"));

    const catalogOptions = catalog.map(unit => [
      unit.id,
      `${getBranchName(unit.branch)} · ${unit.name}`
    ]);

    const catalogControl = field(
      newForm,
      "ユニット資料",
      select(catalogOptions, catalogOptions[0]?.[0] ?? "")
    );

    const nameControl = field(
      newForm,
      "集群名",
      input("新しい集群")
    );

    const sizeControl = field(
      newForm,
      "サイズレベル",
      select(
        [1, 2, 3, 4, 5].map(value => [
          String(value),
          String(value)
        ]),
        "1"
      )
    );

    const countControl = field(
      newForm,
      "個体数（2～100）",
      input(2, "number")
    );

    countControl.min = "2";
    countControl.max = "100";
    countControl.step = "1";

    const add = node("button", "未配置の集群を追加");
    add.type = "submit";
    newForm.append(add);

    newForm.addEventListener("submit", event => {
      event.preventDefault();

      safely(async () => {
        const created = await store.addCluster(
          catalogControl.value,
          numberValue(countControl, "個体数"),
          Number(sizeControl.value),
          nameControl.value
        );

        selectedId = created.members[0].instanceId;
        refreshSelection();
        openSection(listSection);

        message(
          "集群を追加しました。メンバーのドラッグ配置ハンドルから、集群全体を配置できます。"
        );
      })();
    });

    clusterHost.append(newForm);

    // ----- 合并已有单体 -----

    const mergeForm = node("form");
    mergeForm.className = "editor-section";
    mergeForm.append(node("h3", "配置済みユニットを合併"));

    const mergeName = field(
      mergeForm,
      "集群名",
      input("新しい集群")
    );

    const memberList = node("div", "", "cluster-member-list");
    const checks = [];

    for (const unit of byGroup.get(null) ?? []) {
      const check = input(false, "checkbox");

      field(
        memberList,
        `${unit.name} · サイズ ${unit.sizeLevel}`,
        check
      );

      checks.push({
        instanceId: unit.instanceId,
        control: check
      });
    }

    if (!checks.length) {
      memberList.append(node(
        "p",
        "所属なしのユニットはありません。",
        "editor-note"
      ));
    }

    mergeForm.append(memberList);

    const mergeButton = node("button", "選択ユニットを集群に合併");
    mergeButton.type = "submit";
    mergeForm.append(mergeButton);

    mergeForm.addEventListener("submit", event => {
      event.preventDefault();

      safely(async () => {
        const ids = checks
          .filter(item => item.control.checked)
          .map(item => item.instanceId);

        const current = new Map(store.getSceneSnapshot().instances.map(u => [u.instanceId, u]));
        const members = ids.map(id => current.get(id));

        if (members.some(member => !member)) {
          throw new Error("ユニット一覧を更新して選択し直してください。");
        }

        const assessment = assessCluster(
          members,
          store.getSceneSnapshot().terrain
        );

        if (!assessment.valid) {
          throw new Error(assessment.reason);
        }

        for (const member of members) {
          const spatial = spatialState(member);

          if (!spatial.valid) {
            throw new Error(`${member.name}：${spatial.reason}`);
          }
        }

        await store.createCluster(ids, mergeName.value);

        message("集群を作成しました。地図上のアイコンを統合しました。");
      })();
    });

    clusterHost.append(mergeForm);

    // ----- 已有集群和拆分 -----

    const existing = node("section", "", "editor-section");
    existing.append(node("h3", "集群一覧"));

    const groups = store.getSceneSnapshot().groups.filter(
      group => group.kind === "cluster"
    );

    for (const group of groups) {
      const members = byGroup.get(group.id) ?? [];

      const assessment = assessCluster(
        members,
        store.getSceneSnapshot().terrain,
        { allowUnplaced: true }
      );

      const invalidMember = !assessment.unplaced &&
        members.find(member => !spatialState(member).valid);

      const reason = !assessment.valid
        ? assessment.reason
        : invalidMember
          ? spatialState(invalidMember).reason
          : assessment.unplaced
            ? "未配置"
            : "アイコン統合中";

      const card = node("div", "", "cluster-card");

      const summary = node("p", "", "editor-note");
      summary.append(itemTitle(group.name), ` *${members.length}\n${reason}`);
      card.append(summary);

      const details = node("details");
      details.append(node("summary", "メンバーを表示"));

      const memberNames = node("ul", "", "group-tree");

      for (const member of members) {
          memberNames.append(node("li", getFlagshipDisplayName(member)));
      }

      details.append(memberNames);
      card.append(details);

      card.append(button("集群を解除", safely(async () => {
        if (!confirm(
          `「${group.name}」を解除しますか？個体は削除されません。`
        )) return;

        await store.removeGroup(group.id);
        message("集群を解除しました。個体はそのまま保持されています。");
      })));

      existing.append(card);
    }

    if (!groups.length) {
      existing.append(node(
        "p",
        "集群はありません。",
        "editor-note"
      ));
    }

    clusterHost.append(existing);
  }

  // ===== 单位列表与属性 =====

  const listSection = section("参戦ユニット");
  const unitList = node("div", "", "unit-list");
  listSection.append(unitList);

  const unitSection = section("ユニット設定");
  const unitFormHost = node("div");
  unitSection.append(unitFormHost);

  function placement(unit) {
    if (unit.x === null || unit.y === null) {
      return { valid: false, reason: "未配置" };
    }

    return spatialState(unit);
  }

  function groupOptions() {
    return [
      ["", "所属なし"],
      ...store.getSceneSnapshot().groups.map(group => [group.id, group.name])
    ];
  }

  function renderUnitForm(instances) {
    unitFormHost.replaceChildren();

    const unit = instances.find(
      item => item.instanceId === selectedId
    );

    if (!unit) {
      unitFormHost.append(
        node("p", "一覧または地図からユニットを選択してください。", "editor-note")
      );
      return;
    }

    const form = node("form");
    const base = unit.snapshot;
    const clusterGroup = store.getSceneSnapshot().groups.find(
      group =>
        group.id === unit.groupId &&
        group.kind === "cluster"
    );

    if (clusterGroup) {
      form.append(node(
        "p",
        `所属集群：${clusterGroup.name}\n` +
        "このフォームは選択した個体だけを編集します。" +
        "集群全体の位置と方位は、地図上のドラッグとホイールで変更してください。" +
        "条件を外れた場合、アイコンは個別表示になります。",
        "editor-note"
      ));
    }


    form.classList.add("unit-edit");
    form.append(identityPanel(unit, base, getBranchName(unit.branch)));
    if (unit.branch === "building") form.append(node("p", buildingDetailLines(unit).join("\n"), "editor-note"));

    const name = field(form, "表示名", input(unit.name));
    const side = field(form, "作戦関係", select([
      ["ally", "味方"],
      ["enemy", "敵"],
      ["neutral", "中立"]
    ], unit.side));

    const faction = field(
      form,
      "色陣営",
      select(FACTION_OPTIONS, unit.faction ?? "")
    );


    const group = field(
      form,
      "所属編隊",
      select(groupOptions(), unit.groupId ?? "")
    );
    for (const control of [name, side, faction, group]) {
      control.parentNode.classList.add("ue-half");
    }
    name.parentNode.classList.add("ue-name");
    const grid = node("div", "", "editor-grid");
    form.append(grid);
    let overallFlagship;
    let formationFlagship;
    let formationEmblem;

    if (unit.branch === "navy") {
      overallFlagship = field(
        form,
        "♚ 総旗艦（表示のみ）",
        input(unit.isOverallFlagship, "checkbox")
      );

      formationFlagship = field(
        form,
        "分旗艦（各編隊に1隻）",
        input(unit.isFormationFlagship, "checkbox")
      );

      formationEmblem = field(form,"分艦隊徽章",select(FORMATION_EMBLEMS,unit.formationEmblem ?? "knight"));
      const flagshipNote = node("p", "", "editor-note");
      form.append(flagshipNote);

      function syncFlagshipControls() {
        const hasGroup = group.value !== "";

        formationFlagship.disabled = !hasGroup;

        if (!hasGroup) {
          formationFlagship.checked = false;
        }

        flagshipNote.textContent = hasGroup
          ? "分旗艦を指定すると、同じ編隊の旧分旗艦は解除されます。" +
            "総旗艦と分旗艦は兼任できます。" +
            "移動追随は編隊の相対位置を維持します。"
          : "分旗艦を指定するには、所属編隊を選択してください。" +
            "総旗艦は所属なしでも指定できます。";
      }

      group.addEventListener("change", () => {
        // 所属変更後は、必要なら新編队で明示的に再指定する。
        formationFlagship.checked = false;
        syncFlagshipControls();
      });

      syncFlagshipControls();
      const flag = node("details");
      flag.append(node("summary", "旗艦と徽章"), overallFlagship.parentNode,
        formationFlagship.parentNode, formationEmblem.parentNode, flagshipNote);
      form.append(flag);
    }

    const x = field(grid, "X 座標", input(unit.x, "number"));
    const y = field(grid, "Y 座標", input(unit.y, "number"));

    const heading = field(
      grid,
      "方位（度）",
      input(unit.heading, "number")
    );

    const level = field(grid, "サイズレベル", select(
      (unit.branch === "building" ? [1] : [1, 2, 3, 4, 5]).map(value => [String(value), String(value)]),
      String(unit.sizeLevel)
    ));

    const hp = field(
      grid,
      "現在耐性",
      input(unit.currentHp, "number")
    );
    hp.min = "0";
    hp.max = String(base.maxHp);

    const labelHeight = field(
      grid,
      "名称表示の高さ",
      input(unit.labelHeight, "number")
    );
    labelHeight.min = "0";
    labelHeight.max = "500";

    const filled = field(
      form,
      "アイコンを塗りつぶす",
      input(unit.filled, "checkbox")
    );

    let underwater;
    let depth;
    let altitude;

    if (unit.branch === "navy" && navalKind(unit)==="submarine") {
      depth = field(form,"深度（0＝水面、1以上＝潜航）",input(unit.depth ?? 1,"number"));
      depth.min="0";
    }
    if (unit.branch === "navy" && navalKind(unit)==="air") {
      altitude = field(form,`空中艦の高度（1～${airshipCeiling(unit)}）`,input(unit.altitude ?? 1,"number"));
      altitude.min="1";altitude.max=String(airshipCeiling(unit));
    }

    if (unit.snapshot?.special) {
      altitude=field(form,specialRange(unit.snapshot.special),input(specialZ(unit),'number'));
    }else if (unit.branch === "air" || unit.branch === "special") {
      altitude = field(
        form,
        "海抜高度（地図高度単位）",
        input(unit.altitude, "number")
      );
    }

    const description = node("textarea");
    description.value = unit.description;
    field(form, "説明・備考", description);

    const state = placement(unit);
    form.append(node(
      "p",
      state.valid ? state.note : state.reason,
      "editor-note"
    ));

    form.append(node(
      "p",
      "座標を空欄にすると未配置になります。方位は 0°＝−Y、90°＝＋X です。配置編集では移動ルールを判定しません。",
      "editor-note"
    ));

    const readAviation=['navy','building','special'].includes(unit.branch)?mountAviationComplementEditor(form,catalog,unit.snapshot.aviationComplement??[]):null;
    const refreshAviation=readAviation?input('','checkbox'):null;
    if(refreshAviation)field(form,'図鑑の最新航空支援設備を反映して保存',refreshAviation);
    if(readAviation)form.append(node('p','図鑑で機位・整備区・滑走路などを追加した場合は、上の項目を選択すると配置済み個体にも反映できます。武器・最大耐性は変更しません。','editor-note'));
    const actions = node("div", "", "editor-actions");
    actions.classList.add("ue-actions");
    const save = node("button", "設定を保存");
    save.type = "submit";

    actions.append(
      save,
      button("配置を解除", safely(async () => {
        await store.updateUnit(unit.instanceId, { x: null, y: null });
        message("配置を解除しました。");
      })),
      button("参戦から除外", safely(async () => {
        if (!confirm(`${unit.name}を参戦から除外しますか？`)) return;

        selectedId = "";
        await store.removeUnit(unit.instanceId);
        message("参戦ユニットを除外しました。");
      }))
    );

    form.append(actions);

    form.addEventListener("submit", event => {
      event.preventDefault();

      safely(async () => {
        const patch = {
          name: name.value,
          side: side.value,
          faction: faction.value,
          groupId: group.value || null,
          x: numberValue(x, "X 座標", true),
          y: numberValue(y, "Y 座標", true),
          heading: numberValue(heading, "方位"),
          sizeLevel: Number(level.value),
          currentHp: numberValue(hp, "現在耐性"),
          labelHeight: numberValue(labelHeight, "名称表示の高さ"),
          filled: filled.checked,
          description: description.value
        };

        if (overallFlagship) {
          patch.isOverallFlagship = overallFlagship.checked;
          patch.isFormationFlagship = formationFlagship.checked;
          patch.formationEmblem = formationEmblem.value;
        }

        if ((patch.x === null) !== (patch.y === null)) {
          throw new Error("X と Y は両方入力するか、両方空欄にしてください。");
        }

        if (depth) {
          patch.depth = numberValue(depth,"水中深度");
          patch.underwater = patch.depth > 0;
        }

        if (altitude) {
          patch.altitude = numberValue(altitude, "海抜高度", unit.branch !== "navy");
        }

        if(unit.snapshot?.special){
          const pos=setSpecialZ(structuredClone(unit),Number(altitude.value));
          Object.assign(patch,{altitude:pos.altitude,depth:pos.depth,underwater:pos.underwater});
        }
        // 已部署单位保存前检查海陆和高度条件。
        if (patch.x !== null) {
          const spatial = spatialState({ ...unit, ...patch });

          if (!spatial.valid) {
            throw new Error(spatial.reason);
          }
        }

        if(readAviation){patch.aviationComplement=readAviation();patch.refreshAviationEquipment=refreshAviation.checked;}
        await store.updateUnit(unit.instanceId, patch);
        message("ユニット設定を保存しました。");
      })();
    });

    unitFormHost.append(form);
  }

  // ===== 编队编辑 =====

  const groupSection = section("編隊");
  const groupHost = node("div");
  groupSection.append(groupHost);

  function isDescendant(candidateId, ancestorId, map) {
    let cursor = candidateId;

    while (cursor) {
      if (cursor === ancestorId) return true;
      cursor = map.get(cursor)?.parentId ?? null;
    }

    return false;
  }

  function renderGroups(instances, byGroup = indexBy(instances, "groupId")) {
    groupHost.replaceChildren();

    const scene = store.getSceneSnapshot();
    const groups = scene.groups;
    const byId = new Map(groups.map(group => [group.id, group]));
    const byParent = indexBy(groups, "parentId");
    const chosen = byId.get(selectedGroupId);

    if (!chosen) selectedGroupId = "";

    const groupSelect = field(
      groupHost,
      "編集する編隊",
      select([])
    );

    const sections = appendFleetOptions(groupSelect,scene,groups,[["","新しい編隊"]]);
    groupSelect.value = selectedGroupId;
    groupSelect.addEventListener("change", () => {
      selectedGroupId = groupSelect.value;
      renderGroups(store.getSceneSnapshot().instances);
    });

    const form = node("form");
    const name = field(form, "編隊名", input(chosen?.name ?? ""));

    const parents = groups.filter(group =>
      !selectedGroupId ||
      !isDescendant(group.id, selectedGroupId, byId)
    );

    const parent = field(form, "上位編隊", select([
      ["", "上位編隊なし"],
      ...parents.map(group => [group.id, group.name])
    ], chosen?.parentId ?? ""));

    const actions = node("div", "", "editor-actions");
    const save = node("button", chosen ? "編隊を保存" : "編隊を作成");
    save.type = "submit";
    actions.append(save);

    if (chosen) {
      actions.append(button("編隊を解除", safely(async () => {
        if (!confirm(
          "この編隊を解除しますか？直属の下位編隊とユニットは上位編隊に移されます。ユニット自体は削除されません。"
        )) return;

        selectedGroupId = "";
        await store.removeGroup(chosen.id);
        message("編隊を解除しました。");
      })));
    }

    form.append(actions);

    form.addEventListener("submit", event => {
      event.preventDefault();

      safely(async () => {
        if (chosen) {
          await store.updateGroup(chosen.id, {
            name: name.value,
            parentId: parent.value || null
          });
        } else {
          const created = await store.addGroup(
            name.value,
            parent.value || null
          );

          selectedGroupId = created.id;
          renderGroups(store.getSceneSnapshot().instances);
        }

        message("編隊設定を保存しました。");
      })();
    });

    groupHost.append(form);

    // 以迭代方式构造树，避免深层嵌套导致 JS 递归溢出。
    const root = node("ul", "", "group-tree");
    const tasks = [];
    for (const section of sections) {
      const heading = node("li"), bucket = node("ul","","group-tree");
      heading.append(itemTitle(section.label), bucket);root.append(heading);
      const sideIds = new Set(section.groups.map(group=>group.id));
      for (const group of section.groups.filter(group=>!sideIds.has(group.parentId))) {
        const li=node("li"), children=node("ul","","group-tree");
        for (const unit of byGroup.get(group.id) ?? []) children.append(node("li",getFlagshipDisplayName(unit)));
        li.append(itemTitle(group.name), children);bucket.append(li);
        tasks.push({parentId:group.id,host:children,sideIds});
      }
    }

    while (tasks.length) {
      const { parentId, host, sideIds } = tasks.pop();

      for (const group of byParent.get(parentId) ?? []) {
        if (!sideIds.has(group.id)) continue;
        const li = node("li");
        const children = node("ul", "", "group-tree");

        for (const unit of byGroup.get(group.id) ?? []) {
          children.append(node("li", getFlagshipDisplayName(unit)));
        }

        li.append(itemTitle(group.name), children);
        host.append(li);
        tasks.push({ parentId: group.id, host: children, sideIds });
      }
    }

    groupHost.append(node("p", "編隊構成", "editor-note"), root);
  }
    // ===== 推演入口 =====
  // 先保存独立快照，再进入新页面。
  // 不把推演状态写回自定义场景。

  const simulationSection = section("推演モード");
  let launching=false;

  simulationSection.append(
    node(
      "p",
      "地図とユニット配置から独立した推演を作成します。" +
      "推演中は自由な追加・削除・地形編集ができません。" +
      "艦船の移動・編隊行動・攻撃・救助は、推演内の専用操作で処理します。",
      "editor-note"
    ),

    button("現在の配置で推演を開始", safely(async () => {
      if (store.isRecoveryBlocked()) {
        throw new Error(
          "作戦データの復元が完了していません。先に復元してください。"
        );
      }

      if (launching) return;
      if (!await (window.amaConfirm ?? window.confirm.bind(window))(
        "現在の配置から新しい推演を作成しますか？" +
        "自定義モードの作戦データは変更されません。"
      )) return;

      launching=true;
      try {
        await waitForTerrain();
        const source=store.getScene();
        source.view=getView();
        // Keep catalog validation feedback on the editor screen.
        const prepared=prepareSimulationAmmoSource(source,catalog);
        await beginDeployment(prepared);
        const id=await createSimulation(prepared,spatialState);
        enterSimulation(id,"orbit");
      } catch(error) {
        abortDeployment();
        if (error.code === "MISSING_DEPLOYMENT_AMMO") {
          message(error.message, true);
          document.dispatchEvent(new CustomEvent("ama-review-deployment"));
          return;
        }
        throw error;
      } finally {
        launching=false;
      }
    }))
  );


  const disposeSimulationSaves=mountSimulationSaveUI({parent:simulationSection,entry:"orbit"});

  // ===== 状态与地图同步 =====

  // Keep list rows stable during placement, selection and view changes.
  // Capture only the ID so a reused row never retains an old unit snapshot.
  let unitRows = new Map(), activeRow;
  function createUnitRow(id) {
    const item = button("", () => {
      selectedId = id;
      refreshSelection();
      openSection(unitSection);
      message("ユニットを選択しました。");
    });
    item.dataset.selectInstanceId = id;
    const title = itemTitle("");
    const handle = node("span", "↗ ドラッグ配置", "unit-deploy-handle");
    handle.dataset.deployInstanceId = id;
    handle.title = "地図へドラッグして配置します。ドラッグ中のホイールで方位を変更できます。";
    const status = node("small");
    item.append(title, handle, status);
    return { item, title, handle, status };
  }

  function highlightSelection() {
    activeRow?.classList.remove("active");
    activeRow = unitRows.get(selectedId)?.item;
    activeRow?.classList.add("active");
  }

  function refreshSelection() {
    const scene = store.getSceneSnapshot();
    highlightSelection();
    renderUnitForm(scene.instances);
    renderMap(scene.instances, selectedId);
  }

  function refresh() {
    const scene = store.getSceneSnapshot();
    const instances = scene.instances;

    if (!instances.some(item => item.instanceId === selectedId)) {
      selectedId = "";
    }

    const viewText = JSON.stringify(scene.view);

    // 普通单位更新不重置用户尚未保存的平移、缩放。
    if (viewText !== lastSavedView) {
      setView(scene.view);
      lastSavedView = viewText;
    }

    sceneName.value = scene.name;
    syncCampaignIntro();
    const nextRows = new Map();
    let cursor = unitList.firstElementChild;
    for (const unit of instances) {
      const id = unit.instanceId;
      const row = unitRows.get(id) ?? createUnitRow(id);
      const state = placement(unit);
      const title = getFlagshipDisplayName(unit);
      const status = `${getBranchName(unit.branch)} · ${getFactionName(unit.faction)}` +
        ` · 体型 ${unit.sizeLevel} · 耐性 ${unit.currentHp}` +
        ` · ${state.valid ? "配置済み" : state.reason}`;
      // The locale observer may already have translated the visible text.
      // Compare source strings to keep unchanged rows and their text nodes.
      if (row.lastTitle !== title) row.title.textContent = row.lastTitle = title;
      if (row.lastStatus !== status) row.status.textContent = row.lastStatus = status;
      if (cursor !== row.item) unitList.insertBefore(row.item, cursor);
      cursor = row.item.nextElementSibling;
      nextRows.set(id, row);
    }
    while (cursor) {
      const obsolete = cursor;
      cursor = cursor.nextElementSibling;
      obsolete.remove();
    }
    unitRows = nextRows;
    highlightSelection();

    if (!instances.length) {
      unitList.append(node(
        "p",
        "参戦ユニットはありません。",
        "editor-note"
      ));
    }

    renderUnitForm(instances);
    const byGroup = indexBy(instances, "groupId");
    renderGroups(instances, byGroup);
    renderClusters(instances, byGroup);
    renderMap(instances, selectedId);
  }

  const unsubscribe = store.subscribe(() => {
    refresh();
    message(
      "作戦状態が更新されました。編集中の未保存入力は再表示されています。"
    );
  });

  refresh();
  message(
    "図鑑から追加し、座標を入力して配置してください。変更はこのブラウザー内に自動保存されます。"
  );

  return {
    exportScene,
    pendingSlot: libraryController.pending,
    editAmmo: catalogController.editAmmo,
    select(instanceId) {
      selectedId = instanceId;
      refreshSelection();
      openSection(unitSection);
      message("地図からユニットを選択しました。");
    },

  destroy() {
      disposeSimulationSaves();
      catalogController.destroy();
      libraryController.destroy();
      unsubscribe();
      container.replaceChildren();
    }

  };
}
