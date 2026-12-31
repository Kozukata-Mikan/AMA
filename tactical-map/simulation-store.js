import { sightCandidates } from './sight.js';
import {normalizeGoals,startGoals,evaluateGoals,goalSummary,validateGoals} from './campaign-goals.js';
import {resultLosses} from './result-losses.js';
import {initializeSpecialShip} from '../js/special.js';
import {ensureArmy,isArmy,armyAvailable,sectionAlive} from './army-runtime.js';
import {sealRecords,recordWindow,stringifySimulation,createPhaseSerializer} from './record-window.js?v=5921';
import {archiveRounds,restoreRounds} from './round-archive.js';
import {encodeFleet,decodeFleet,templateText,sealDeployment} from './fleet-codec.js?v=5919';
import {buildPhaseReplay} from "./battle-replay-data.js?v=5930r412";
import { settleTerrainEvents } from "./terrain-events.js";
import {operateTransport,validateTransport} from './transport-hold.js';
import {initializeVisualSupport,reconcileVisualSupport,setSmoke,setSearchlight} from './visual-support.js?v=visual-support-bridge-1';
import {initializeProjectiles} from './ballistic-projectiles.js?v=visual-support-bridge-1';
import {initializeElectronicRuntime,refreshElectronicEffects,setElectronicMode,setFlareAuto} from './electronic-warfare.js?v=visual-support-bridge-1';
import {blastCenter,blastRadius,blastUnitPoint,readBlastPoint} from './blast-area.js?v=visual-support-bridge-1';
import {MAX_SCENE_FILE_BYTES} from '../js/save-limits.js';
import {dispatchAviation} from './aviation-dispatch.js?v=visual-support-bridge-1';
import {initializeFieldSupport,operateFieldSupport,fieldSupportOptions} from './field-support-runtime.js?v=visual-support-bridge-1';
import {buildFleetStatus} from './fleet-status.js?v=visual-support-bridge-1';
import {manualPasEnabled,validateManualPasSides} from './pas-control.js?v=day-catalog-pas-1';
import {advanceEnvironment} from './environment-data.js?v=5918';
import {assignFlightMission} from './flight-missions.js?v=visual-support-bridge-1';
import {aircraftMayFly} from './aviation-time.js?v=visual-support-bridge-1';
import {airborneUnit,checkAirAttackMode} from './air-ground-rules.js?v=car-return-1';
import {initializeAirCombat,saveAirCombat} from './air-combat.js?v=visual-support-bridge-1';
import {enforceRemoteControl} from './aviation-services.js?v=visual-support-bridge-1';
import {buildingAlive,buildingMountAvailable} from './building-state.js?v=visual-support-bridge-1';
import {ensureBuildingCombatRuntime} from './combat-target-runtime.js?v=visual-support-bridge-1';
import {initializeAviationRuntime,prepareAircraft,launchAircraft,landAircraft,reconcileAviation,operateAirshipBase} from './aviation-operations.js?v=visual-support-bridge-1';
import {hasAircraftTemplate,aircraftCanAct,ensureAircraftRuntime} from './aircraft-runtime.js?v=electronic-ballistic-1';
import { initializeSupportRuntime, startSupport, endSupport, reconcileSupports } from "./simulation-support.js?v=visual-support-bridge-1";
import { navalHeight, isSubmerged, migrateAirshipCeiling } from "./naval-kind.js?v=catalog-layout-2";
import { normalizeFormationEmblem } from "./flagship-display.js?v=343";
import {readObservedRoundReport, visibleRoundNumbers} from "./simulation-round-report.js?v=visual-support-bridge-1";
import {copySceneWithSpecialHistory,freezeSpecialHistory} from './special-history-snapshot.js';
import {encodeSpecialHistory,decodeSpecialHistory} from './special-history-codec.js';
import { readSave, writeSave, listSaveMetadata } from "../js/save-database.js";
import { runBackgroundTask } from "./background-client.js?v=visual-support-bridge-1";
import { freezeSnapshot, ownedTemplate, ownShipTemplates, ownAircraftTemplates } from "./read-only-snapshot.js?v=5919";
import { assessCluster } from "./cluster-engine.js?v=aviation-operations-1";
import { RULESET, TURN_PHASES, evaluateAction } from "./rules-engine.js";
import { normalizeEnvironment } from "./environment-data.js?v=5918";
import { ensureShipRuntime } from "./ship-runtime.js?v=5918";
import {updateReconMemory,initializeSimulationFeatures,getObservedScene,getObservationSide,assertManualControl,assertIdentifiedTargets,createSimulationFeatures} from "./simulation-features.js?v=5920";

import {initializeRescueState,createRescueFeatures,reconcileActiveRescues} from "./simulation-rescue.js?v=visual-support-bridge-1";
import { ensureUnitCombatRuntime } from "./equipment-runtime.js?v=5919";
import { readWeaponProfile, readWeaponTargetScope } from "./weapon-profile-runtime.js?v=visual-support-bridge-1";
import { getObserverVisibility , getVisibility} from "./simulation-features.js?v=5920";

import {traceAttackTerrainLine,entersTerrainInterior} from "./attack-terrain-runtime.js";

import { sampleTerrain, validateTerrain, freezeTerrainSnapshot } from "./terrain-data.js";
import { getArmorPreview } from "./armor-runtime.js?v=car-return-1";
import { getCannonDamagePreview } from "./cannon-damage-runtime.js?v=car-return-1";

import { getNumericDamagePreview, readNumericPower } from "./numeric-damage-runtime.js?v=car-return-1";

import { initializeRescueRuntime } from "./simulation-rescue-runtime.js?v=visual-support-bridge-1";

import { initializeSpecialRuntime } from "./simulation-special-runtime.js?v=visual-support-bridge-1";
import { initializeRayTargetRuntime, checkRayTarget } from "./ray-target-runtime.js";

import { initializeAttackRuntime, isAttackPhase, replaceAttackCommands,getAttackExecutionPhase,readAttackCommandTarget } from "./simulation-attack-runtime.js?v=visual-support-bridge-1";

import {initializeAttackBatchRuntime, captureAttackPhaseStart, prepareAttackBatchResources } from "./simulation-attack-batch.js?v=5919";

import { initializeUnifiedDamageRuntime } from "./simulation-unified-damage.js?v=visual-support-bridge-1";
import { initializeSettlementRuntime, settleAttackPhase, validateDeferredAttackPlans , filterUnreachableAttackCommands} from "./simulation-settlement.js?v=visual-support-bridge-1";

import { initializePhaseFinishRuntime, finishSpecialPhase,  finishTurn} from "./simulation-phase-finish.js?v=visual-support-bridge-1";

import { readRangeCommandTarget } from "./simulation-range-command.js?v=visual-support-bridge-1";
import { createRangeAttackPanel } from "./simulation-range-target-ui.js?v=visual-support-bridge-1";

import { ensureEquipmentItemRuntime, getEquipmentControlCandidates} from "./equipment-item-runtime.js?v=visual-support-bridge-1";

import { EQUIPMENT_HIT_ITEMS, tryReadEquipmentPower} from "./equipment-damage-runtime.js?v=visual-support-bridge-1";

import { createEquipmentRepairPanel} from "./simulation-equipment-repair-ui.js";

import { readFiringArc } from "./weapon-firing-arc.js?v=blast-area-1";
import { normalizeCampaignIntro } from "./campaign-intro-data.js";

import { buildBattleReport } from "./simulation-battle-report.js?v=blast-area-1";

import { initializeRoundTraitRuntime } from "./simulation-round-trait-runtime.js";

import { appendFormationAttackFollowers } from "./simulation-attack-follow.js?v=visual-support-bridge-1";







// ===== 独立推演状态 =====
// 不调用 createBattleStore，避免读取或覆盖自定义模式存档。

const PREFIX = "junqi-simulation-v1:";
const VERSION = 1;
// 只属于推演运行状态，不写入initialScene。
function initializeSimulationEndRuntime(scene) {
  if (scene.simulationEndRuntime === undefined) {
    scene.simulationEndRuntime = {
      version: 1,
      endedAt: null,
      turnNumber: null,
      phaseId: null
    };
  }

  const runtime = scene.simulationEndRuntime;

  if (
    !runtime ||
    typeof runtime !== "object" ||
    Array.isArray(runtime) ||
    runtime.version !== 1
  ) {
    throw new Error("推演終了状態の保存形式が不正です。");
  }

  if (runtime.endedAt === null) {
    if (
      runtime.turnNumber !== null ||
      runtime.phaseId !== null
    ) {
      throw new Error("未終了の推演に終了段階が記録されています。");
    }

    return;
  }

  if (
    typeof runtime.endedAt !== "string" ||
    !Number.isFinite(Date.parse(runtime.endedAt)) ||
    !Number.isSafeInteger(runtime.turnNumber) ||
    runtime.turnNumber < 1 ||
    runtime.turnNumber !== scene.turn.number ||
    runtime.phaseId !== scene.turn.phaseId
  ) {
    throw new Error("推演終了日時または終了段階が不正です。");
  }
}

function copy(value) {
  return JSON.parse(JSON.stringify(value));
}

// A final map needs positions, symbol geometry and casualty markers only.
// Keep orders, manifests, equipment, history and the live recon cache separate.
function resultMarkers(units) {
  const markers = [];
  for (const u of units) {
    if (u.projectileState || u.transportHostId || !Number.isFinite(u.x) || !Number.isFinite(u.y)) continue;
    if (hasAircraftTemplate(u) && !['airborne', 'landing'].includes(u.aircraftState?.mission)) continue;
    const {instanceId, name, branch, side, x, y, heading, sizeLevel, altitude, underwater, depth} = u;
    const {naval, aircraft, army, special, building} = u.snapshot;
    const snapshot = {};
    if (special) snapshot.special = {star: special.star};
    if (naval) snapshot.naval = {kind: naval.kind, iconType: naval.iconType};
    if (aircraft) snapshot.aircraft = {type: aircraft.type};
    if (army) snapshot.army = {type: army.type};
    if (building) snapshot.building = copy(building);
    const marker = {instanceId, name, branch, side, x, y, heading, sizeLevel, altitude, underwater, depth,
      snapshot, observationLevel: 'identified'};
    for (const key of ['shipState', 'aircraftState', 'armyState', 'buildingState']) {
      if (u[key]) marker[key] = {status: u[key].status};
    }
    if (branch === 'army' && u.currentHp === 0) marker.armyState = {status: 'destroyed'};
    markers.push(marker);
  }
  return markers;
}
// ===== 旗舰身份校验 =====
// 旧推演没有字段时视为未设置。
// 只校验当前场景，不修改初始快照，也不产生任何战斗效果。
function validateFlagshipState(scene) {
  if (
    !Array.isArray(scene.instances) ||
    !Array.isArray(scene.groups)
  ) {
    throw new Error("旗艦設定の場面形式が不正です。");
  }

  const groupIds = new Set(
    scene.groups.map(group => group.id)
  );

  const flagshipGroups = new Set();

  for (const unit of scene.instances) {
    normalizeFormationEmblem(unit.formationEmblem);
    for (const key of [
      "isOverallFlagship",
      "isFormationFlagship"
    ]) {
      if (
        unit[key] !== undefined &&
        typeof unit[key] !== "boolean"
      ) {
        throw new Error(
          key === "isOverallFlagship"
            ? "総旗艦設定の値が不正です。"
            : "分旗艦設定の値が不正です。"
        );
      }
    }

    const overall = unit.isOverallFlagship === true;
    const formation = unit.isFormationFlagship === true;

    if ((overall || formation) && unit.branch !== "navy") {
      throw new Error(
        "旗艦に指定できるのは海軍ユニットのみです。"
      );
    }

    if (!formation) continue;

    if (
      typeof unit.groupId !== "string" ||
      !groupIds.has(unit.groupId)
    ) {
      throw new Error(
        "分旗艦には有効な所属編隊が必要です。"
      );
    }

    if (flagshipGroups.has(unit.groupId)) {
      throw new Error(
        "同じ編隊に複数の分旗艦は指定できません。"
      );
    }

    flagshipGroups.add(unit.groupId);
  }
}

// 只校验推演运行状态，不修改initialScene或部署快照。
function initializeCombatRuntime(scene) {
  const turn = scene.turn;

  if (
    !turn ||
    typeof turn !== "object" ||
    Array.isArray(turn) ||
    !Number.isSafeInteger(turn.number) ||
    turn.number < 1 ||
    typeof turn.phaseId !== "string" ||
    !TURN_PHASES.some(phase => phase.id === turn.phaseId) ||
    !Number.isSafeInteger(turn.elapsedMinutes) ||
    turn.elapsedMinutes < 0
  ) {
    throw new Error("推演のラウンド・段階・経過時間が不正です。");
  }

  if (!Array.isArray(scene.instances)) {
    throw new Error("推演のユニット一覧が不正です。");
  }
  validateTransport(scene);
  validateFlagshipState(scene);
    initializeRoundTraitRuntime(scene);


  initializeAviationRuntime(scene);
  initializeFieldSupport(scene);
  initializeVisualSupport(scene);
  initializeAirCombat(scene);
  for (const unit of scene.instances) {
    ensureArmy(unit);
    ensureShipRuntime(unit);
    ensureBuildingCombatRuntime(unit);
    const aircraft=ensureAircraftRuntime(unit);
    if(aircraft?.lastElapsedTurn>turn.number)throw new Error("航空機の滞空履歴が未来になっています。");
    ensureUnitCombatRuntime(unit);

    if (unit.branch !== "navy") continue;

const itemRuntime = ensureEquipmentItemRuntime(unit);

for (const item of Object.values(itemRuntime.items)) {
  if (
    item.damagedTurn !== null &&
    item.damagedTurn > turn.number
  ) {
    throw new Error("設備損傷の記録が未来のラウンドになっています。");
  }
}

const effects = unit.shipState.effects;


    // 兼容尚未应用特殊状态初始化补丁的文件。
    // 正式特殊阶段接入时会要求该字段存在。
    if (effects === undefined) continue;

    if (effects.lastResolvedTurn > turn.number) {
      throw new Error(
        "特殊状態の処理記録が現在のラウンドより未来になっています。"
      );
    }

    for (const type of ["fire", "flooding"]) {
      const effect = effects[type];

      if (
        effect !== null &&
        effect.acquiredTurn > turn.number
      ) {
        throw new Error(
          "特殊状態の取得記録が現在のラウンドより未来になっています。"
        );
      }
    }
  }
}


function newId() {
  if (!globalThis.crypto?.randomUUID) {
    throw new Error(
      "識別番号を生成できません。HTTPS または localhost で開いてください。"
    );
  }

  return crypto.randomUUID();
}

function requireText(value, label) {
  if (typeof value !== "string" || !value.trim()) {
    throw new Error(`${label}は空欄にできません。`);
  }

  return value.trim();
}

// 仅对完全相同的初始资料去重。
// 发生过编队重组等变化的资料仍分别保存。
async function packSaved(value, serializePhase) {
  value = await archiveRounds(value);
  const packed = { ...value };

  delete packed.initialSceneReferences;

  if (
    value.initialScene &&
    typeof value.initialScene === "object"
  ) {
    packed.initialScene = { ...value.initialScene };

    const references = [];

    for (const key of [
      "terrain",
      "instances",
      "groups",
      "environment",
      "view"
    ]) {
      if (
        value[key] !== undefined &&
        value.initialScene[key] !== undefined &&
        (value[key] === value.initialScene[key] ||
          (key === "instances" && Array.isArray(value[key]) && Array.isArray(value.initialScene[key])
            ? value[key].length===value.initialScene[key].length && value[key].every((u,i)=>JSON.stringify(u)===JSON.stringify(value.initialScene[key][i]))
            : JSON.stringify(value[key]) === JSON.stringify(value.initialScene[key])))
      ) {
        delete packed.initialScene[key];
        references.push(key);
      }
    }

    if (references.length) {
      packed.initialSceneReferences = references;
    }
  }

  return serializePhase ? serializePhase(packed) : stringifySimulation(encodeFleet(encodeSpecialHistory(packed)));
}

async function unpackSaved(value) {
  // This decoder only receives private parsed simulation saves. Keep legacy
  // catalogs that still need per-instance migration independent and mutable.
  value = await restoreRounds(decodeSpecialHistory(decodeFleet(value,true)));
  const references = value.initialSceneReferences;

  // 兼容以前未经去重的存档。
  if (references === undefined) return value;

  const allowed = new Set([
    "terrain",
    "instances",
    "groups",
    "environment",
    "view"
  ]);

  if (
    !Array.isArray(references) ||
    !value.initialScene ||
    references.some(key =>
      !allowed.has(key) || value[key] === undefined
    )
  ) {
    throw new Error("推演スナップショットの書式が不正です。");
  }

  for (const key of references) {
    // 独立恢复初始快照，不让后续修改改变历史资料。
    value.initialScene[key] = copy(value[key]);
  }

  delete value.initialSceneReferences;

  return value;
}

// 压缩已经存在的推演存档。
// 不删除存档；单个写入失败时，原存档仍保留。
export async function compactSimulationSaves() {
  let compacted = 0, failed = 0;
  for (const entry of await listSaveMetadata(PREFIX)) {
    try {
      const raw = await readSave(entry.key);
      if (!raw) continue;
      const value = await unpackSaved(JSON.parse(raw));
      if (value.version !== VERSION || value.mode !== "simulation" || entry.key !== PREFIX + value.id) continue;
      const packed = await packSaved(value);
      if (packed.length < raw.length) {
        await writeSave(entry.key, packed, {expectedRaw: raw, name: value.name});
        compacted++;
      }
    } catch (error) { console.warn(error); failed++; }
  }
  return {compacted, failed};
}


async function readSaved(id, raw) {

  if (raw === null) {
    throw new Error("推演データが見つかりません。");
  }

 const value = await unpackSaved(typeof raw==='string'?JSON.parse(raw):raw);


  if (
    value.version !== VERSION ||
    value.id !== id ||
    value.mode !== "simulation" ||
    !Number.isSafeInteger(value.revision) ||
    value.revision < 0 ||
    !Array.isArray(value.instances) ||
    !Array.isArray(value.groups) ||
    !Array.isArray(value.actions) ||
    !value.terrain
  ) {
    throw new Error("推演データの書式が不正です。");
  }

    // 兼容之前创建的框架推演。
  const legacyDay=value.environment?.day===undefined;
  value.environment = normalizeEnvironment(value.environment);
  if(legacyDay&&value.turn?.elapsedMinutes!==undefined)value.environment.day=advanceEnvironment(value.initialScene?.environment??value.environment,value.turn.elapsedMinutes).day;
    value.controls = {
    ...value.controls,
    manualPasSides: validateManualPasSides(value.controls?.manualPasSides),
    enemyAutonomy: value.controls?.enemyAutonomy === true
  };

    if (value.turn === undefined) {
    value.turn = {
      number: 1,
      phaseId: "start",
      elapsedMinutes: 0
    };
  }

  value.instances.forEach(initializeSpecialShip);
  value.instances.forEach(migrateAirshipCeiling);
  initializeCombatRuntime(value);
  initializeProjectiles(value);initializeElectronicRuntime(value);refreshElectronicEffects(value);reconcileVisualSupport(value);


  initializeSimulationFeatures(value);

  // 救助属于整个场景，只初始化一次，空实例场景也不能漏掉。
  initializeRescueState(value);
  initializeRescueRuntime(value);
  initializeSpecialRuntime(value);
  initializeRayTargetRuntime(value);
  initializeAttackRuntime(value);
  initializeAttackBatchRuntime(value);
  initializeUnifiedDamageRuntime(value);
  initializeSettlementRuntime(value);
  initializePhaseFinishRuntime(value);
  initializeSimulationEndRuntime(value);
  validateGoals(value);




  return value;

}

async function writeSaved(value, expectedRaw = null, serializePhase) {
  const text = await packSaved(value, serializePhase);
  try {
    await writeSave(PREFIX + value.id, text, {expectedRaw, name: value.name});
    return text;
  } catch (error) {
    throw new Error("推演データを保存できません。今回の変更は確定していません。" + error.message, {cause: error});
  }
}


// 展开单体或编队，包括已有的嵌套编队。
// 使用 visited 防止异常数据造成死循环。
export function resolveEntity(scene, ref) {
  if (!ref || !["unit", "group"].includes(ref.kind)) {
    throw new Error("行動主体の指定が不正です。");
  }

  if (ref.kind === "unit") {
    const unit = scene.instances.find(
      item => item.instanceId === ref.id
    );

    if (!unit) {
      throw new Error("ユニットが見つかりません。");
    }

    return {
      ref: { kind: "unit", id: unit.instanceId },
      name: unit.name,
      members: [unit]
    };
  }

  const group = scene.groups.find(item => item.id === ref.id);

  if (!group) {
    throw new Error("編隊が見つかりません。");
  }

  const groupIds = new Set();
  const tasks = [group.id];

  while (tasks.length) {
    const id = tasks.pop();

    if (groupIds.has(id)) continue;

    groupIds.add(id);

    for (const child of scene.groups) {
      if (child.parentId === id) {
        tasks.push(child.id);
      }
    }
  }

  const members = scene.instances.filter(
    unit => groupIds.has(unit.groupId)
  );

  if (!members.length) {
    throw new Error("選択した編隊にメンバーがいません。");
  }

  return {
    ref: { kind: "group", id: group.id },
    name: group.name,
    members
  };
}

export function listEntities(scene) {
  const result = scene.instances.filter(u=>!u.projectileState).map(unit => ({
    ref: { kind: "unit", id: unit.instanceId },
    label: `個体：${unit.name}`
  }));

  for (const group of scene.groups) {
    try {
      const entity = resolveEntity(scene, {
        kind: "group",
        id: group.id
      });

      result.push({
        ref: entity.ref,
        label:
          `${group.kind === "cluster" ? "集群" : "編隊"}：` +
          `${group.name}（${entity.members.length}）`
      });
    } catch {
      // 空编队允许存在，但不能作为行动主体。
    }
  }

  return result;
}

function actorSnapshot(entity) {
  return {
    ref: copy(entity.ref),
    name: entity.name,

    members: entity.members.map(unit => ({
      instanceId: unit.instanceId,
      unitId: unit.unitId,
      name: unit.name,
      branch: unit.branch,
      side: unit.side,
      faction: unit.faction ?? "",
      currentHp: unit.currentHp,
      sizeLevel: unit.sizeLevel,
      x: unit.x,
      y: unit.y,
      heading: unit.heading,
      altitude: unit.altitude,
      underwater: unit.underwater,
      depth: unit.depth
    }))
  };
}

// 从已经部署好的自定义场景创建一次独立推演。
// spatialState 使用现有地图的部署条件，不增加战斗公式。
export async function createSimulation(scene, spatialState) {
  if (
    !scene ||
    !Array.isArray(scene.instances) ||
    !Array.isArray(scene.groups) ||
    typeof spatialState !== "function"
  ) {
    throw new Error("推演開始データが不正です。");
  }

  if (!scene.instances.length) {
    throw new Error("参戦ユニットを配置してから推演を開始してください。");
  }

  const problems = [];

  for (const unit of scene.instances) {
    const spatial = spatialState(unit);

    if (!spatial.valid) {
      problems.push(`${unit.name}：${spatial.reason}`);
    }

    if (!unit.snapshot) {
      problems.push(`${unit.name}：図鑑スナップショットがありません。`);
    }
  }

  if (problems.length) {
    throw new Error(
      "推演を開始できません。\n" +
      problems.slice(0, 15).join("\n") +
      (
        problems.length > 15
          ? `\nほか ${problems.length - 15} 件`
          : ""
      )
    );
  }

  const id = newId();
  const now = new Date().toISOString();

  const value = {
    version: VERSION,
    mode: "simulation",
    id,
    revision: 0,
    controls: {
      enemyAutonomy: false
    },
    name: scene.name,
    createdAt: now,
    updatedAt: now,

    ruleset: copy(RULESET),

    // 初始完整快照用于追溯，不随推演中的编队重组变化。
    initialScene: copy(scene),

    terrain: copy(scene.terrain),
    environment: normalizeEnvironment(scene.environment),
    
    // 从自定义战役复制，不修改initialScene。
    campaignIntro: normalizeCampaignIntro(scene.campaignIntro),



    turn: {
      number: 1,
      phaseId: "start",
      elapsedMinutes: 0
    },

    instances: copy(scene.instances),
    groups: copy(scene.groups),

    // 原编辑器的历史记录留在 initialScene.actions。
    // 新推演记录使用新的结构，不混入旧记录。
    actions: [],
    view: copy(scene.view)
  };

  value.instances.forEach(initializeSpecialShip);
  value.instances.forEach(migrateAirshipCeiling);
  initializeCombatRuntime(value);
  initializeProjectiles(value);initializeElectronicRuntime(value);refreshElectronicEffects(value);reconcileVisualSupport(value);
  enforceRemoteControl(value);
  initializeSimulationFeatures(value);
  initializeRescueState(value);
  initializeRescueRuntime(value);
  initializeSpecialRuntime(value);
  initializeRayTargetRuntime(value);
  initializeAttackRuntime(value);
  initializeAttackBatchRuntime(value);
  initializeUnifiedDamageRuntime(value);
  initializeSettlementRuntime(value);
  initializePhaseFinishRuntime(value);
  initializeSimulationEndRuntime(value);



  updateReconMemory(value);
  if(value.initialScene.campaignGoals?.length){
    value.initialScene.campaignGoals=normalizeGoals(value.initialScene.campaignGoals);
    startGoals(value);
    evaluateGoals(value);
  }
  await writeSaved(value);

  return id;

}

export const SIMULATION_SAVE_FORMAT = 'ama-simulation-save';
function assertSaveText(text){if(typeof text!=='string'||new TextEncoder().encode(text).byteLength>MAX_SCENE_FILE_BYTES)throw Error('推演セーブは128MB以内のJSONファイルを指定してください。');}
export async function listSimulationSaves(){return(await listSaveMetadata(PREFIX)).map(entry=>({id:entry.key.slice(PREFIX.length),name:entry.name,updatedAt:entry.updatedAt})).sort((a,b)=>b.updatedAt.localeCompare(a.updatedAt));}

// Resume only an in-progress operation. Do not open the editor, import a
// duplicate slot, recalculate a turn or write the validated snapshot back.
export async function latestResumableSimulationId() {
  let unreadable = false;
  for (const {id} of await listSimulationSaves()) {
    try {
      const packed = JSON.parse(await readSave(PREFIX + id));
      // Never unpack a completed campaign's full replay and historical rounds.
      if (packed?.simulationEndRuntime?.endedAt != null) continue;
      const scene = await readSaved(id, packed);
      validateTerrain(scene.terrain);
      return id;
    } catch (error) {
      // A bad individual slot must not block access to earlier saves. Let
      // database failures surface instead of mistaking them for empty slots.
      if (error instanceof DOMException) throw error;
      unreadable = true;
    }
  }
  if (unreadable) throw Error('再開できる作戦が見つかりません。「記録を開く」で保存データを確認してください。');
  return null;
}

async function decodeSimulationSave(text){
 assertSaveText(text);let file;try{file=JSON.parse(text);}catch(error){throw Error('推演セーブのJSONを読み取れません。ファイルを確認してください。',{cause:error});}
 if(!file||typeof file!=='object'||Array.isArray(file))throw Error('推演セーブの書式が不正です。');
 if(file.exportType==='observation'||file.restorable===false)throw Error('観察JSONは再開用セーブではありません。「完全セーブを書き出す」で保存したファイルを使用してください。');
 let source=file;
 if(file.format!==undefined){if(file.format!==SIMULATION_SAVE_FORMAT||file.version!==1||file.restorable!==true)throw Error('この推演セーブの形式・バージョンには対応していません。');source=file.simulation;}
 if(!source||source.mode!=='simulation'||typeof source.id!=='string'||!source.initialScene||source.exportType==='observation'||source.restorable===false)throw Error('再開用の完全な推演セーブを指定してください。自定義作戦・図鑑・観察JSONからは再開できません。');
 // Use the same lossless unpacking and runtime validation as a normal reopen.
 let value;try{value=await readSaved(source.id,source);validateTerrain(value.terrain);validateTerrain(value.initialScene.terrain);if(value.instances.length>10000||new Set(value.instances.map(u=>u.instanceId)).size!==value.instances.length||new Set(value.groups.map(g=>g.id)).size!==value.groups.length)throw Error('ユニット数・識別番号を確認してください。');}catch(error){throw Error('推演セーブの復元検証に失敗しました。既存データは変更していません。'+error.message,{cause:error});}
 return value;
}

export async function importSimulationSave(text){
 const value = await decodeSimulationSave(text);
 const originalId=value.id,id=newId(),now=new Date().toISOString();value.id=id;value.updatedAt=now;value.restoredFrom={id:originalId,importedAt:now};
 await writeSaved(value);return id;
}

export async function openSimulation(id) {
  requireText(id, "推演番号");
  const savedRaw = await readSave(PREFIX + id);
  return simulationStore(await readSaved(id, savedRaw), savedRaw);
}

// Load the bundled battle independently of the user's slots, even if a save
// happens to share its ID. Each run gets a fresh, validated in-memory scene.
export async function openBenchmarkSimulation() {
  const response = await fetch(new URL("../data/strait-exercise.json", import.meta.url));
  if (!response.ok) throw new Error("海峡演習を読み込めませんでした。");
  return simulationStore(await decodeSimulationSave(await response.text()));
}

function simulationStore(initialState, savedRaw = null) {
  const id = initialState.id;
  function requirePersistentSave() {
    if (savedRaw === null) throw new Error("フレームレートテスト中は保存操作を行えません。");
  }

  const serializePhase = createPhaseSerializer();
  let saving = false;
  const savingListeners = new Set();
  function setSaving(value) {
    saving = value;
    for (const listener of savingListeners) {
      try { listener(value); } catch (error) { console.error(error); }
    }
  }
  function subscribeSaving(listener) {
    savingListeners.add(listener); listener(saving);
    return () => savingListeners.delete(listener);
  }
  let state = freezeSpecialHistory(initialState);
  if(!state.reconMemory)updateReconMemory(state);
  ownAircraftTemplates(state.instances);
  ownShipTemplates(state.instances);
  state.terrain = freezeTerrainSnapshot(state.terrain);
  if (state.initialScene?.terrain &&
      JSON.stringify(state.initialScene.terrain) === JSON.stringify(state.terrain)) {
    state.initialScene.terrain = state.terrain;
  }
  sealRecords(state);
  sealDeployment(state.initialScene);
  const initialDeployment = state.initialScene;
  const deployment = state.instances.filter(u=>!u.projectileState).map(u=>({
    id:u.instanceId, template:ownedTemplate(u.snapshot)?u.snapshot:null, text:templateText(u.snapshot)
  }));
  let blocked=null;
  let attackLineScene = null;
  let attackLineRecords = [];
  let observedSource = null;
  let observedSnapshot = null;
  function observedScene() {
    if (observedSource !== state) {
      // 缓存的是经过迷雾/阵营过滤后的快照，不向界面暴露完整战场。
      const observed = getObservedScene(state, {shareTerrain: true});
      // 地形没有事务内修改接口，可跨推演revision共享同一不可变地形。
      observed.terrain = state.terrain;
      observedSnapshot = freezeSnapshot(observed);
      observedSource = state;
    }
    return observedSnapshot;
  }
  const listeners = new Set(), chartHits = new Set();

  function notify() {
    for (const listener of listeners) {
      try {
        Promise.resolve(listener()).catch(console.error);
      } catch (error) {
        console.error(error);
      }
    }
  }

  async function commit(change, backgroundOperation = null, attackPreflight = false, backgroundRequest = null) {
    requirePersistentSave();
    if (saving) throw new Error("保存中です。完了してから次の操作を行ってください。");
    setSaving(true);
    try {
    if (typeof change !== "function") {
      throw new Error("保存処理の指定が不正です。");
    }

    const expectedRaw = savedRaw;

    // 保存内容逐字节一致时，无需重复解析和全量初始化两次。
    // 任意外部修改都拒绝覆盖，包括同revision的内容变更。
    if (await readSave(PREFIX + id) !== expectedRaw) {
      throw new Error("別の画面で推演が更新されています。ページを再読み込みしてください。");
    }

    // 已结束的推演保留数据，但拒绝后续状态写入。
// 查看、报告、地图操作和导出不经过commit，不受影响。
    if (state.simulationEndRuntime.endedAt !== null) {
     throw new Error(
    "この推演は終了しています。" +
    "行動・計画・段階・設定は変更できません。" +
    "戦闘記録と地図は引き続き確認できます。"
  );
}

    // 所有修改只发生在独立候选副本。
    const {observedRoundReports, ...transactionState} = state;
    // A real Worker isolates input via postMessage. No local mutations before
    // its reply on ordinary phase changes. Retries edit command arrays, so still copy.
    const isolatedWorker = backgroundOperation && typeof Worker==='function'
      && !backgroundRequest && state.instances.length>=128;
    const local = isolatedWorker ? null : recordWindow(transactionState, false);
    const candidate = {
      ...(isolatedWorker ? transactionState : local.restore(copySceneWithSpecialHistory(
        {...local.current, terrain: null, initialScene: null}
      ))),
      terrain: state.terrain, initialScene: state.initialScene
    };

    if(backgroundRequest?.cancelBlocked){
      const ids=new Set(backgroundRequest.cancelBlocked);
      candidate.attackRuntime.commands=candidate.attackRuntime.commands.filter(c=>!ids.has("attack:"+c.id));
      if(candidate.airCombatRuntime)candidate.airCombatRuntime.commands=candidate.airCombatRuntime.commands.filter(c=>!ids.has("air:"+c.id));
      candidate.movementPlans=candidate.movementPlans.filter((_,i)=>!ids.has("move:"+i));
    }
    const previousTurn = state.turn.number;
    const previousPhase = state.turn.phaseId;
    const previousRevision = state.revision;

    // 初始场景包含原始部署资料与图鉴快照，禁止事务修改。


    // Completed special-phase reports are immutable. The worker only checks
    // the most recent turn and appends one record during the special phase.
    // Keep the archive here, in original order, for full pre-save validation.
    const history = candidate.specialRuntime.records;
    const latest = candidate.specialRuntime.lastFireFloodingTurn;
    const compactHistory = history.length > 1 && history.at(-1).turnNumber === latest;
    let windowed;
    function workerScene() {
      windowed = recordWindow(candidate, true);
      const scene = {...windowed.current, initialScene:null, observedRoundReports:undefined};
      if (compactHistory) scene.specialRuntime = {...candidate.specialRuntime, records:[history.at(-1)]};
      const wire = encodeSpecialHistory(scene);
      return typeof Worker === "function" ? encodeFleet(wire) : wire;
    }

    let backgroundReceipt;
    let roundObservation;
    if (backgroundOperation) {
      // The worker gets an isolated current scene, never the immutable deployment history.
      const calculation = await runBackgroundTask('simulation', {
        operation: backgroundOperation, request:backgroundRequest, scene: workerScene()
      });
      if (!calculation?.fields || 'terrain' in calculation.fields || 'initialScene' in calculation.fields) {
        throw new Error('計算結果の保存形式が不正です。');
      }
      const fields = decodeSpecialHistory(decodeFleet(calculation.fields,true),history.at(-1));
      if (compactHistory || history.length===1 && history[0].turnNumber===latest) {
        const returned = fields.specialRuntime?.records;
        if (!Array.isArray(returned) || returned[0]?.turnNumber !== latest ||
            returned.length !== (backgroundOperation === 'special' ? 2 : 1)) {
          throw new Error("特殊処理の履歴を復元できません。");
        }
        fields.specialRuntime.records = history.concat(returned.slice(1));
      }
      windowed.restore(fields, backgroundOperation);
      if(isolatedWorker){
        // Never fall back to live mutable fields for a partial worker response.
        for(const key of Object.keys(transactionState)){
          if(key!=='terrain'&&key!=='initialScene'&&transactionState[key]!=null&&
             typeof transactionState[key]==='object'&&!Object.hasOwn(fields,key))
            throw Error('計算の応答が不完全です。');
        }
      }
      Object.assign(candidate, fields);
      if (backgroundOperation === 'attack') {
        const record = candidate.settlementRuntime.attackRecords.at(-1);
        if(record?.turnNumber === previousTurn && record.phaseId === previousPhase)
          candidate.terrain = settleTerrainEvents(state.terrain, record.rangeSelections);
      }
      backgroundReceipt = calculation.receipt;
      roundObservation = calculation.roundObservation;
    }
    if (observedRoundReports) candidate.observedRoundReports = observedRoundReports;
    if (roundObservation) {
      if (backgroundOperation !== 'turn-end' || candidate.controls.enemyAutonomy ||
          roundObservation.roundNumber !== previousTurn || candidate.turn.number !== previousTurn + 1) {
        throw new Error('ラウンドの観察戦闘記録が不正です。');
      }
      candidate.observedRoundReports = [...(observedRoundReports ?? []), freezeSnapshot(roundObservation)];
    }
    const result = change(candidate);

    // 规则计算回调必须同步完成，数据库写入在计算与校验后等待确认。
    // 不允许异步回调先返回，再修改候选状态。
    if (
      result !== null &&
      result !== undefined &&
      typeof result.then === "function"
    ) {
      throw new Error(
        "非同期の処理は、この保存トランザクションでは実行できません。"
      );
    }

    if (attackPreflight) {
      // Keep expensive all-side planning off the UI thread. Candidate state stays
      // private and all usual identity/CAS/database checks still run before saving.
      const validation = await runBackgroundTask('simulation-attack-preflight', {
        scene: workerScene()
      });
      if (validation?.validated !== true) throw new Error('攻撃計画の事前検証を完了できませんでした。');
    }

    // 事务不能变更存档身份或自行递增更新号。
    if (
      candidate.id !== state.id ||
      candidate.mode !== state.mode ||
      candidate.version !== state.version ||
      candidate.createdAt !== state.createdAt ||
      candidate.revision !== previousRevision
    ) {
      throw new Error(
        "保存データの識別情報または更新番号を変更できません。"
      );
    }

    if (
      candidate.initialScene !== state.initialScene &&
      JSON.stringify(candidate.initialScene) !== JSON.stringify(initialDeployment)
    ) {
      throw new Error(
        "初期場面のスナップショットは変更できません。"
      );
    }

    // 正式战斗通过运行状态记录损伤，不改部署图鉴快照。
    const deployed=candidate.instances?.filter(u=>!u.projectileState);
    const unchanged=deployed?.length===deployment.length && deployed.every((u,i)=>{
      const old=deployment[i];
      if (u.instanceId!==old.id) return false;
      if (old.template && old.template===u.snapshot) return true;
      if (old.text!==templateText(u.snapshot)) return false;
      // Reattach only after the full catalog integrity comparison.
      if(old.template)u.snapshot=old.template;
      return true;
    });

    // Only formal launches can add independent projectiles. Existing payload snapshots stay immutable.
    const oldProjectiles=new Map(state.instances.filter(u=>u.projectileState).map(u=>[u.instanceId,u]));
    for(const [id,old]of oldProjectiles){const next=candidate.instances.find(u=>u.instanceId===id);if(!next||JSON.stringify(next.snapshot)!==JSON.stringify(old.snapshot))throw Error('既存弾道弾の性能スナップショットは変更できません。');}
    for(const u of candidate.instances.filter(u=>u.projectileState&&!oldProjectiles.has(u.instanceId))){const launch=candidate.settlementRuntime?.attackRecords?.find(r=>r.turnNumber===previousTurn&&r.phaseId===previousPhase)?.ballisticLaunches?.find(r=>r.projectileId===u.instanceId);if(!backgroundOperation||!launch||u.projectileState.launchTurn!==previousTurn||u.projectileState.duePhase!==previousPhase)throw Error('正式発射記録のない弾道弾は追加できません。');}
    if (!unchanged) {
      throw new Error(
        "配置ユニットの一覧または図鑑スナップショットを変更できません。"
      );
    }

    // 规则未完整实现时，不能通过保存事务宣称已就绪。
    if (
      RULESET.ready !== false ||
      candidate.ruleset?.ready !== false
    ) {
      throw new Error(
        "規則の実装が完了していないため、準備完了には変更できません。"
      );
    }

    initializeCombatRuntime(candidate);
    initializeProjectiles(candidate);initializeElectronicRuntime(candidate);refreshElectronicEffects(candidate);
    reconcileSupports(candidate);
    reconcileAviation(candidate);
    enforceRemoteControl(candidate);
    initializeSimulationFeatures(candidate);
    reconcileVisualSupport(candidate);


    // 正式伤害事务必须先协调救助中断。
    // 保存层只校验，不擅自抽签、补算或修复战斗结果。
    initializeRescueState(candidate);
    initializeRescueRuntime(candidate);
    initializeSpecialRuntime(candidate);
    initializeRayTargetRuntime(candidate);
    initializeAttackRuntime(candidate);
    initializeSettlementRuntime(candidate);
    initializePhaseFinishRuntime(candidate);
    initializeSimulationEndRuntime(candidate);


    const enteredNewPhase =
      candidate.turn.number !== previousTurn ||
      candidate.turn.phaseId !== previousPhase;

    if (enteredNewPhase) {
      // 允许合法未来计划和刚到执行次序的计划。
     // 已错过次序、非攻击阶段残留、跨回合计划均拒绝。
     initializeAttackRuntime(candidate);


      // 只重建运行快照，不修改initialScene。
      candidate.attackBatchRuntime = {
        version: 1,
        snapshot: null
      };

      // 移动结束及后续攻击次序入口在此统一捕获快照。
      if (isAttackPhase(candidate.turn.phaseId)) {
        captureAttackPhaseStart(candidate);
      }
    }

    initializeAttackBatchRuntime(candidate);

    // 这里只校验既有记录，不执行旧统一伤害模块。
    initializeUnifiedDamageRuntime(candidate);
    updateReconMemory(candidate,state);
    if(candidate.goalRuntime===state.goalRuntime&&state.goalRuntime)candidate.goalRuntime=copy(state.goalRuntime);
    evaluateGoals(candidate,state);



    if (
      !Number.isSafeInteger(previousRevision) ||
      previousRevision < 0 ||
      previousRevision >= Number.MAX_SAFE_INTEGER
    ) {
      throw new Error("推演の保存更新番号が範囲外です。");
    }

    candidate.revision = previousRevision + 1;
    candidate.updatedAt = new Date().toISOString();

    // 回调可能触发其他同步保存，写入前再次检查。
    if (await readSave(PREFIX + id) !== expectedRaw) {
      throw new Error("保存処理中に推演が更新されました。今回の変更は保存していません。");
    }

    // 保留原有压缩格式与存档键；IndexedDB原子比较后提交。
    // 写入失败会抛出错误，不更新内存、不通知界面。
    ownShipTemplates(candidate.instances);
    freezeSpecialHistory(candidate);
    sealRecords(candidate);
    savedRaw = await writeSaved(candidate, expectedRaw, serializePhase);

    state = candidate;
    notify();
    return backgroundReceipt;
    } finally { setSaving(false); }
  }

  async function commitBackground(operation, request = null) {
    try {return await commit(() => {}, operation, false, request);}
    catch(error){
      let cause=error;while(cause&&!cause.blockedCommand)cause=cause.cause;
      let key=cause?.blockedCommand;
      const prior=request?.cancelBlocked??[];
      if(key?.startsWith("move:")){
        const remaining=state.movementPlans.map((_,i)=>"move:"+i).filter(id=>!prior.includes(id));
        key=remaining[Number(key.slice(5))];
      }
      const current=c=>c.turnNumber===state.turn.number&&c.phaseId===state.turn.phaseId;
      if(key&&(operation==="movement"&&key.startsWith("move:")||operation==="attack"&&
         (state.attackRuntime.commands.some(c=>current(c)&&key==="attack:"+c.id)||state.airCombatRuntime?.commands.some(c=>current(c)&&key==="air:"+c.id)))){
        blocked={revision:state.revision,operation,ids:[...new Set([...prior,key])]};
        notify();
      }
      throw error;
    }
  }


  function previewDraft({
    attacker,
    target,
    actionType,
    note = ""
  }) {
    requireText(actionType, "行動種別");

    if (
      !["攻撃", "防空", "その他の行動"].includes(actionType)
    ) {
      throw new Error("対応していない行動種別です。");
    }

    if (typeof note !== "string" || note.length > 2000) {
      throw new Error("メモは 2000 文字以内にしてください。");
    }

        // 外方编队结构没有公开，不能用已知ID绕过观察过滤。
    if (
      target?.kind === "group" &&
      !observedScene().groups.some(
        group => group.id === target.id
      )
    ) {
      throw new Error(
        "未公開の編隊を目標として指定できません。"
      );
    }

    const actingEntity = resolveEntity(state, attacker);
    const targetEntity = resolveEntity(state, target);
    assertManualControl(state, actingEntity.members);
    assertIdentifiedTargets(state, targetEntity.members);

    if (actingEntity.members.some(unit =>
      unit.branch === "navy" &&
      (
        ["sinking", "sunk"].includes(unit.shipState.status) ||
        unit.shipState.rescueTaskId !== null
      )
    )) {
      throw new Error(
        "行動不能または救助中の艦船は、行動を指定できません。"
      );
    }

        if (
      state.controls?.enemyAutonomy === true &&
      actingEntity.members.some(unit =>
        unit.side === "enemy" || unit.side === "neutral"
      )
    ) {
      throw new Error(
        "自律行動が有効な場合、敵と中立の行動は手動指定できません。" +
        "自律行動の計画処理はまだ実装されていません。"
      );

    }


    const actingIds = new Set(
      actingEntity.members.map(unit => unit.instanceId)
    );

    // 不只排除同一个选择项，也排除父子编队和单体/编队成员重叠。
    if (targetEntity.members.some(unit =>
      actingIds.has(unit.instanceId)
    )) {
      throw new Error(
        "行動側と目標側のメンバーが重複しています。" +
        "別の個体または編隊を指定してください。"
      );
    }

    return {
      revision: state.revision,
      actionType,
      note,
      attacker: actorSnapshot(actingEntity),
      target: actorSnapshot(targetEntity),
      ruling: evaluateAction()
    };
  }

       const api = {
    getFleetStatus(){return buildFleetStatus(state,observedScene());},
    getFieldSupportOptions(){return fieldSupportOptions(state,getObservationSide(state));},
    canRecoverBlockedCommand(){return blocked?.revision===state.revision;},
    async recoverBlockedCommand(){
      if(blocked?.revision!==state.revision)throw Error("取消できる中断命令がありません。");
      return commitBackground(blocked.operation,{cancelBlocked:blocked.ids});
    },
    async operateTransport(request){await commit(scene=>operateTransport(scene,request));},
    async operateFieldSupport(request){await commit(scene=>{const unit=scene.instances.find(u=>u.instanceId===request.unitId);if(!unit)throw Error('ユニットを選択してください。');assertManualControl(scene,[unit]);operateFieldSupport(scene,request);reconcileActiveRescues(scene);reconcileSupports(scene);reconcileAviation(scene);});},
    async assignFlightMission(request){await commit(scene=>assignFlightMission(scene,request));},
    async setSmoke(request){await commit(scene=>{const u=scene.instances.find(u=>u.instanceId===request.unitId);assertManualControl(scene,u?[u]:[]);setSmoke(scene,request);});},
    async setSearchlight(request){await commit(scene=>{const u=scene.instances.find(u=>u.instanceId===request.unitId);assertManualControl(scene,u?[u]:[]);setSearchlight(scene,request,new Set([...getVisibility(scene)].filter(([,level])=>level==='identified').map(([id])=>id)));});},
    async setElectronicMode(request){await commit(scene=>setElectronicMode(scene,request));},
    async setFlareAuto(request){await commit(scene=>setFlareAuto(scene,request));},
    async saveAirCombat(request){await commit(scene=>saveAirCombat(scene,request));},
    async cancelAirCombat(id){await commit(scene=>{const c=scene.airCombatRuntime.commands.find(c=>c.id===id);if(!c)throw Error('空戦計画がありません。');assertManualControl(scene,scene.instances.filter(u=>c.actorIds.includes(u.instanceId)));scene.airCombatRuntime.commands=scene.airCombatRuntime.commands.filter(c=>c.id!==id);});},
    async operateAirshipBase(request){await commit(scene=>operateAirshipBase(scene,request));},
    async dispatchAviation(request){return await commit(scene=>dispatchAviation(scene,request));},
    async prepareAircraft(request){await commit(scene=>prepareAircraft(scene,request));},
    async launchAircraft(request){await commit(scene=>launchAircraft(scene,request));},
    async landAircraft(request){await commit(scene=>landAircraft(scene,request));},
    isSaving: () => saving,
    subscribeSaving,
  ...createSimulationFeatures(() => state, commit, commitBackground),
  ...createRescueFeatures(() => state, commit),
  async startSupport(request) { await commit(scene=>{startSupport(scene,request);}); },
  async cancelSupport(taskId) { await commit(scene=>{
    if(!['movement','special'].includes(scene.turn.phaseId))throw new Error('支援の中止は移動・特殊段階で行ってください。');
    const task=scene.supportRuntime.tasks.find(t=>t.id===taskId);
    const unit=scene.instances.find(u=>u.instanceId===task?.providerId);if(!unit)throw new Error('支援任務がありません。');assertManualControl(scene,[unit]);endSupport(scene,task,'手動で中止しました。');
  }); },

  getCampaignGoals(){return goalSummary(state,getObservationSide(state))},
  getResultLosses(side = getObservationSide(state)) {
    return resultLosses(state, side);
  },
  getResultSceneSnapshot() {
    if (!state.simulationEndRuntime.endedAt) {
      throw new Error('全陣営の終局図は、推演終了後に確認できます。');
    }
    return freezeSnapshot({
      name: state.name,
      terrain: state.terrain,
      turn: {number: state.turn.number},
      environment: copy(state.environment),
      controls: {observationSide: getObservationSide(state)},
      instances: resultMarkers(state.instances)
    });
  },
  getSimulationStatus() {
  const runtime = state.simulationEndRuntime;

  return copy({
    revision: state.revision,
    ended: runtime.endedAt !== null,
    endedAt: runtime.endedAt,
    endedTurnNumber: runtime.turnNumber,
    endedPhaseId: runtime.phaseId,
    turnNumber: state.turn.number,
    phaseId: state.turn.phaseId
  });
},

async endSimulation(expectedRevision) {
  if (expectedRevision !== state.revision) {
    throw new Error(
      "状態が変更されています。もう一度確認してください。"
    );
  }

  // 重复调用不增加更新号，也不重复保存。
  if (state.simulationEndRuntime.endedAt !== null) {
    return api.getSimulationStatus();
  }

  await commit(candidate => {
    candidate.simulationEndRuntime = {
      version: 1,
      endedAt: new Date().toISOString(),
      turnNumber: candidate.turn.number,
      phaseId: candidate.turn.phaseId
    };

    // 不推进阶段、不结算、不扣弹、不清空等待计划。
  });

  // 只有保存成功才返回已结束状态。
  return api.getSimulationStatus();
},

getRoundBattleReportStatus() {
  return {side:getObservationSide(state), rounds:visibleRoundNumbers(state)};
},

getRoundBattleReport(roundNumber) {
  return readObservedRoundReport(state, roundNumber);
},

getBattleReport() {
  if (state.simulationEndRuntime.endedAt === null) {
    throw new Error(
      "全陣営の戦闘記録は、推演終了後に確認できます。"
    );
  }

  // 结束后的专用复盘入口。
  // 只返回报告摘要，不返回完整场景、部署快照或内部命令对象。
  return copy(buildBattleReport(state));
},



    getEquipmentRepairOptions(rescuerId) {
  const rescuer = state.instances.find(
    unit => unit.instanceId === rescuerId
  );

  if (!rescuer || rescuer.branch !== "navy") {
    throw new Error("修復艦を確認できません。");
  }

  assertManualControl(state, [rescuer]);

  const observed = observedScene();
  const labels = new Map(
    EQUIPMENT_HIT_ITEMS.map(item => [item.id, item.label])
  );

  // 面板不枚举外方内部损伤。
  const targets = observed.instances.filter(unit =>
    unit.observationOwn === true &&
    unit.branch === "navy" &&
    unit.instanceId !== rescuerId &&
    unit.shipState?.status !== "sunk" &&
    unit.shipState?.rescueTaskId === null
  ).map(unit => ({
    id: unit.instanceId,
    label: unit.name,
    items: getEquipmentControlCandidates(unit).map(id => ({
      id,
      label: labels.get(id)
    }))
  })).filter(target => target.items.length > 0);

  return copy({
    revision: state.revision,
    phaseId: state.turn.phaseId,
    targets
  });
},

mountEquipmentRepairPanel(container, rescuerId) {
  if (!(container instanceof Element)) {
    throw new Error("修復画面の表示先が不正です。");
  }

  const panel = createEquipmentRepairPanel({
    store: api,
    rescuerId
  });

  container.append(panel.element);
  return panel;
},

           


    async setManualPas(enabled) {
      if(typeof enabled!=='boolean')throw Error('手動PASは真偽値で指定してください。');
      await commit(scene=>{
        if(!['start','movement','order-5','order-4','order-3','order-2','order-1','pas'].includes(scene.turn.phaseId))throw Error('手動PASの切替はPAS段階までに行ってください。');
        const side=scene.controls.enemyAutonomy?'ally':scene.controls.observationSide;
        const sides=new Set(validateManualPasSides(scene.controls.manualPasSides));
        if(enabled)sides.add(side);else sides.delete(side);
        scene.controls.manualPasSides=[...sides];
        if(!enabled){const units=new Map(scene.instances.map(u=>[u.instanceId,u]));scene.attackRuntime.commands=scene.attackRuntime.commands.filter(c=>{const u=units.get(c.unitId);if(u?.side!==side)return true;const g=u.equipmentState.groups.find(g=>g.id===c.groupId),e=u.snapshot.equipmentSnapshots.find(e=>e.id===g?.equipmentId);return !e||!readWeaponProfile(e,g).pasOnly;});}
      });
    },

    getControlSettings() {

      return {
        enemyAutonomy: state.controls?.enemyAutonomy === true
      };
    },

    async setEnemyAutonomy(enabled) {
      if (typeof enabled !== "boolean") {
        throw new Error("自律行動の設定には真偽値を指定してください。");
      }

      if (enabled === (state.controls?.enemyAutonomy === true)) {
        return;
      }

      await commit(candidate => {
  if (!["start", "movement"].includes(candidate.turn.phaseId)) {
    throw new Error(
      "自律行動の切替はラウンド開始または移動段階で行ってください。"
    );
  }

  if (enabled) {
    const unitSide = id =>
      candidate.instances.find(
        unit => unit.instanceId === id
      )?.side;

    const foreignMovement = candidate.movementPlans.some(
      plan => plan.memberIds.some(id => unitSide(id) !== "ally")
    );

    const foreignRescue = candidate.rescuePlans.some(
      plan => unitSide(plan.rescuerId) !== "ally"
    );

    const foreignAttack = candidate.attackRuntime.commands.some(
      command => unitSide(command.unitId) !== "ally"
    );

    if (foreignMovement || foreignRescue || foreignAttack) {
      throw new Error(
        "敵・中立の手動計画が残っています。" +
        "その計画を取り消してから自律行動を有効にしてください。"
      );
    }
  }

  candidate.controls = {
    ...candidate.controls,
    enemyAutonomy: enabled,
    observationSide: enabled
      ? "ally"
      : candidate.controls.observationSide
  };
});

    },

    getOwnPhaseOrders(phaseId=state.turn.phaseId) {
      const scene=observedScene();
      if(phaseId==='movement')return scene.movementPlans?.length??0;
      const own=new Set(scene.instances.filter(u=>u.observationOwn).map(u=>u.instanceId));
      const current=c=>c.turnNumber===state.turn.number&&c.phaseId===phaseId;
      return state.attackRuntime.commands.filter(c=>current(c)&&own.has(c.unitId)).length+
        (state.airCombatRuntime?.commands??[]).filter(c=>current(c)&&own.has(c.actorIds[0])).length;
    },

    getAttackPlanLines() {
      const scene = observedScene();
      if (attackLineScene === scene) return attackLineRecords;
      if (!state.attackRuntime.commands.length) {
        attackLineScene = scene;
        return attackLineRecords = Object.freeze([]);
      }
      const units = new Map(scene.instances.filter(unit => unit.observationLevel === "identified")
        .map(unit => [unit.instanceId, unit]));
      const visibleGroups = new Set(scene.groups.map(group => group.id));
      const lines = new Map();
      for (const command of state.attackRuntime.commands) {
        const actor = units.get(command.unitId);
        if (!actor?.observationOwn) continue;
        const {targetRef, specifiedTargetIds} = readAttackCommandTarget(command);
        if (!specifiedTargetIds.every(id => units.has(id))) continue;
        try {
          if (targetRef.kind === "unit" && !units.has(targetRef.id)) continue;
          if (targetRef.kind === "group" && (!visibleGroups.has(targetRef.id) ||
              !resolveEntity(state, targetRef).members.every(unit => units.has(unit.instanceId)))) continue;
          const key = JSON.stringify([actor.instanceId, targetRef]);
          const group = actor.equipmentState.groups.find(item => item.id === command.groupId);
          const equipment = actor.snapshot.equipmentSnapshots.find(item => item.id === group?.equipmentId);
          if (!equipment) continue;
          const from = blastUnitPoint(scene, actor);
          const to = blastCenter(scene, targetRef);
          const radius = targetRef.kind === "point" ? blastRadius(equipment.penetration) : 0;
          const previous = lines.get(key);
          if (previous) {
            previous.radius = Math.max(previous.radius, radius);
            continue;
          }
          const curved = entersTerrainInterior(traceAttackTerrainLine(scene.terrain, from, to));
          lines.set(key, {actorId:actor.instanceId,from, to, curved, radius});
        } catch {
          // Stale plans may remain queued until the next command or settlement validates them.
        }
      }
      attackLineRecords = freezeSnapshot([...lines.values()]);
      attackLineScene = scene;
      return attackLineRecords;
    },

    getScene() {
      return copy(observedScene());
    },
    // A short, detached trail for the observing side. Do not expose the
    // internal movement log, contact routes, mine reports or collisions.
    getOwnWakeRoutes(turn,limit) {
      const entry=state.movementRuntime?.records.at(-1);
      const routes=new Map();
      if(entry?.turnNumber!==turn||turn!==state.turn.number)return routes;
      const own=new Set(observedScene().instances.filter(u=>u.observationOwn&&
        u.observationLevel==='identified'&&!u.aviationStored).map(u=>u.instanceId));
      for(const d of entry.destinations){
        if(routes.size>=limit)break;
        if(own.has(d.instanceId)&&d.route?.length>1)
          routes.set(d.instanceId,d.route.slice(-64).map(({x,y})=>({x,y})));
      }
      return routes;
    },
    subscribeChartHits(listener){
      chartHits.add(listener);
      return ()=>chartHits.delete(listener);
    },
    getSceneSnapshot() {
      return observedScene();
    },



    getEntities() {
      return listEntities(observedScene());
    },

            getAttackEquipmentProfiles(instanceId) {
      const unit = state.instances.find(
        item => item.instanceId === instanceId
      );

      if (!unit) {
        throw new Error("ユニットが見つかりません。");
      }

      assertManualControl(state, [unit]);

      const equipment = unit.snapshot?.equipmentSnapshots;

      if (equipment === undefined) {
        return {
          profiles: [],
          issues: [
            "配置スナップショットに装備資料がありません。" +
            "現在の図鑑から自動補完しません。"
          ]
        };
      }

      if (!Array.isArray(equipment)) {
        throw new Error(
          "装備スナップショットの一覧形式が不正です。"
        );
      }

      return {
        profiles: equipment.map(item => readWeaponProfile(item)),
        issues: []
      };
    },

    getSightCandidates(ref) { return sightCandidates(state, api, ref); },

    getAttackGroupReport(instanceId) {
      const unit = state.instances.find(
        item => item.instanceId === instanceId
      );

      if (!unit) {
        throw new Error("ユニットが見つかりません。");
      }

      // 必须在完整状态入口检查权限，不能只靠界面过滤。
      assertManualControl(state, [unit]);

      const equipment = new Map(
        (unit.snapshot.equipmentSnapshots ?? [])
          .map(item => [item.id, item])
      );

      const phaseId = state.turn.phaseId;
      const turnNumber = state.turn.number;
      const orderMatch = /^order-([1-5])$/.exec(phaseId);
      const currentOrder = orderMatch
        ? Number(orderMatch[1])
        : null;

      const unitIssues = [];

      if (unit.branch === "navy") {
        if (["sinking", "sunk"].includes(unit.shipState.status)) {
          unitIssues.push("沈没寸前・沈没の艦船は行動できません。");
        }

        if (unit.rescueSupportLocked || unit.shipState.rescueTaskId !== null) {
          unitIssues.push("救助中の艦船は他の行動を実行できません。");
        }
      } else if(hasAircraftTemplate(unit)){
        if(!(aircraftCanAct(unit,'attack')||manualPasEnabled(state,unit.side)&&aircraftCanAct(unit,'defend'))||!aircraftMayFly(state,unit))unitIssues.push('この航空機は現在攻撃できません。');
      } else if(isArmy(unit)){
        if(!armyAvailable(unit))unitIssues.push('行動不能の陸軍です。');
      } else if(unit.branch==='building'){
        if(!buildingAlive(unit))unitIssues.push('中心が停止している建築は攻撃できません。');
      } else {
        // 当前缺少其他军种的正式行动限制适配。
        unitIssues.push(
          "この軍種の正式な攻撃資格判定は未接続です。"
        );
      }

     const groups = unit.equipmentState.groups.map(group => {
     const source = equipment.get(group.equipmentId);
     const profile = source
    ? readWeaponProfile(source, group)
    : null;

        const issues = [...unitIssues];
        if(isArmy(unit)&&!sectionAlive(unit,group.position))issues.push('区画耐性が0です。');
        if(!buildingMountAvailable(unit,group.mountIndex))issues.push("この装備配置の耐性が0です。");

        if (!profile) {
          issues.push("配置スナップショットに装備性能がありません。");
        } else if (profile.kind !== "weapon") {
          issues.push("この装備は武器ではありません。");
        } else {
          issues.push(...profile.issues);
          if(hasAircraftTemplate(unit)&&!aircraftCanAct(unit,profile.pasOnly&&group.position==='自衛武器'?'defend':'attack'))issues.push('この航空機はこの武器で攻撃できません。');

        if (profile.pasOnly) {
          if(!manualPasEnabled(state,unit.side))issues.push('PAS装備は自動射撃専用です。手動で指定するには手動PASを有効にしてください。');
        if (!isAttackPhase(phaseId)) {
        issues.push(
        "PAS装備の計画は次序1～5またはPASで登録してください。"
         );
       }
           } else if (profile.maxOrder !== null) {

            if (currentOrder === null) {
              issues.push("通常武器は次序1～5で使用します。");
            } 
          }
        }

        if (group.destroyed) {
        issues.push("この装備組は完全破損しています。修復できません。");
        } else if (group.damaged) {
        issues.push("この装備組は損傷しています。");
        }

        if (group.lastUsedTurn === turnNumber) {
          issues.push("この装備組はこのラウンドで使用済みです。");
        } else if (
          group.lastUsedTurn !== null &&
          group.lastUsedTurn > turnNumber
        ) {
          issues.push("使用記録が現在のラウンドより後になっています。");
        }

        if (group.remainingAmmo === null) {
          issues.push("残弾が未登録です。無限弾薬として扱いません。");
        } else if (group.remainingAmmo === 0) {
          issues.push("残弾がありません。");
        } else if (
          profile?.fullAmmoCost !== null &&
          profile?.fullAmmoCost !== undefined &&
          group.remainingAmmo < profile.fullAmmoCost
        ) {
          // 登记实现边界；不猜测减量攻击的叠分配。
          issues.push(
            "完全投射には残弾が不足しています。" +
            "減量投射の処理は未接続のため、結算できません。"
          );
        }

        return {
          // groupId只在本单位内唯一，不能单独用于全场查找。
          unitId: unit.instanceId,
          groupId: group.id,
          equipmentId: group.equipmentId,
          position: group.position,
          groupIndex: group.groupIndex,
          label: profile?.label ?? "性能未登録の装備",
          remainingAmmo: group.remainingAmmo,
          lastUsedTurn: group.lastUsedTurn,
          damaged: group.damaged,
          destroyed: group.destroyed,
          profile,
          issues: [...new Set(issues)]
        };
      });

      // 返回独立数据，调用方不能修改状态缓存。
      return copy({
        revision: state.revision,
        turnNumber,
        phaseId,
        unitId: unit.instanceId,
        unitName: unit.name,
        unresolvedMountIndexes:
          unit.equipmentState.unresolvedMountIndexes,
        groups,
        settlementConnected: true
      });
    },

        getAttackTargetReport({
      unitId,
      groupId,
      targetId
    }) {
      const actor = state.instances.find(
        unit => unit.instanceId === unitId
      );

      if (!actor) {
        throw new Error("行動側のユニットが見つかりません。");
      }

      assertManualControl(state, [actor]);

      const target = state.instances.find(
        unit => unit.instanceId === targetId
      );

      // 不用错误提示区分隐藏目标是否存在。
      if (!target) {
        throw new Error("目標を確認できません。");
      }

      assertIdentifiedTargets(state, [target]);

      const group = actor.equipmentState.groups.find(
        item => item.id === groupId
      );

      if (!group) {
        throw new Error("指定した装備組が見つかりません。");
      }

      const source = (
        actor.snapshot.equipmentSnapshots ?? []
      ).find(item => item.id === group.equipmentId);

      if (!source) {
        throw new Error("装備性能のスナップショットがありません。");
      }

      const profile = readWeaponProfile(source, group);


      if (profile.kind !== "weapon") {
        throw new Error("この装備は武器ではありません。");
      }

      const issues = [];
      const boundaries = [
        "これは現在状態の確認です。正式結算では段階開始状態と全批次の条件を再確認します。"
      ];

      if (actor.instanceId === target.instanceId) {
        issues.push("自分自身を攻撃目標には指定できません。");
      }

      if (actor.side === target.side) {
        // 友军攻击规则没有依据，不把它当成默认允许。
        boundaries.push("同一陣営への攻撃ルールは未接続です。");
      }

      if ((!["army","navy","building"].includes(actor.branch)&&!hasAircraftTemplate(actor)) || (!["army","navy","building"].includes(target.branch)&&!hasAircraftTemplate(target))) {
        return {
          revision: state.revision,
          distance3D: null,
          relativeHeight: null,
          terrainInterior: null,
          issues,
          boundaries: [
            ...boundaries,
            "この軍種の攻撃確認は未対応です。"
          ],
          settlementConnected: true
        };
      }

      if (target.shipState?.status === "sunk") {
        boundaries.push("沈没艦への攻撃ルールは未接続です。");
      }

      function navalPoint(unit) {
        if (
          !Number.isFinite(unit.x) ||
          !Number.isFinite(unit.y)
        ) {
          throw new Error("艦船の位置が不正です。");
        }

        const sample = sampleTerrain(
          state.terrain,
          unit.x,
          unit.y
        );

        if (!sample.inside) {
          throw new Error("艦船が地図の範囲外にあります。");
        }

        // 与现有地图显示的舰船高度规则保持一致。
        const z = unit.branch==='building'?sample.surface:hasAircraftTemplate(unit)?unit.altitude:navalHeight(unit,sample);

        if (!Number.isFinite(z)) {
          throw new Error("艦船の深度が不正です。");
        }

        return { x: unit.x, y: unit.y, z };
      }

      try {
  const arc = readFiringArc(actor, group, target);

  boundaries.push(
    `射界内：艦首基準 ${arc.relativeDegrees.toFixed(1)}°`
  );

  if (arc.positionKind === "sides") {
    boundaries.push(
      "両舷装備の左右別使用数は、" +
      "このラウンドの既存射撃と全攻撃計画を合わせて確認します。"
    );
  }
} catch (error) {
  if (error.code !== "TARGET_INELIGIBLE") throw error;
  issues.push(error.message);
}

      const from = navalPoint(actor);
      const to = navalPoint(target);

      const trace = traceAttackTerrainLine(
        state.terrain,
        from,
        to
      );

      const relativeHeight = to.z - from.z;
      const terrainInterior = entersTerrainInterior(trace);
      const tolerance = 1e-7;

                  // “数字（水下）”威力或“平射（水中）”引导，
      // 任一条件成立即属于水中武器。
      // 同时兼容标准化后的profile和部署快照原始引导文本。
      const underwaterPower =
        typeof profile.powerRule === "string" &&
        /^\s*\d+(?:\.\d+)?\s*[（(]\s*水下\s*[）)]\s*$/
          .test(profile.powerRule);

      const underwaterDirect = [
        profile.guidance,
        source.guidance
      ].some(value =>
        typeof value === "string" &&
        /^\s*平射\s*[（(]\s*水下\s*[）)]\s*$/.test(value)
      );

      const underwaterWeapon =
        profile.underwater === true ||
        underwaterPower ||
        underwaterDirect;

      // 水下平射仍按平射检查真实地形。
      // 只有“平射（水中）”需要在这里归一为direct；
      // 不把其他引导方式的水下数字武器强行改为平射。
      const attackGuidance = underwaterDirect
        ? "direct"
        : profile.guidance;

      if (isSubmerged(actor) && !underwaterWeapon) issues.push("潜航中の水中艦は水中武器のみ使用できます。");
      if (underwaterWeapon) {
        // 海平面是高度0，而不是发射舰自身的高度。
        // 水中武器可以攻击水面和水下，不能攻击海平面以上。
        if (to.z > tolerance) {
          issues.push(
            "水中武器は海面より上の目標を攻撃できません。"
          );
        }
      } else {
        // 普通舰船武器保持现有向下攻击限制。
        if (relativeHeight < -tolerance && !airborneUnit(actor) && actor.branch!=="army" && !actor.snapshot?.special && !(actor.branch==="navy" && actor.snapshot.naval.kind==="land")) {
          issues.push(
            "通常の艦船武器は下方の目標を攻撃できません。"
          );
        }

        // 明确禁止普通武器攻击水下单位。
        // 即使发射者也在水下，不能因相对高度不为负而绕过。
        if (target.underwater === true) {
          issues.push(
            "通常の艦船武器は水中の目標を攻撃できません。"
          );
        }
      }



      if (
        profile.ceilingU !== null &&
        relativeHeight > profile.ceilingU + tolerance
      ) {
        issues.push("目標との相対高度が射高を超えています。");
      }

      if (
        profile.range !== null &&
        trace.distance3D > profile.range + tolerance
      ) {
        issues.push("三次元距離が射距を超えています。");
      }

      switch (attackGuidance) {
        case "direct":
          if (terrainInterior) {
            issues.push("三次元の射撃直線が地形内部を通過します。");
          }
          break;

        case "lobbed":
          // 高度30以下は越えられる。侦察の「30以上」と別条件。
          if (trace.maxGroundHeight > 30 + tolerance) {
            issues.push("高度30を超える地形を越えられません。");
          }
          break;

        case "inertial":
          // 地形では拒否しない。
          break;

        case "radar":
          if (
            getObserverVisibility(state, actor, target) === null
          ) {
            issues.push(
              "レーダー誘導には発射艦自身による目標発見が必要です。"
            );
          }

          boundaries.push(
            "正式結算では発射艦自身の発見状態を段階開始記録で再確認します。"
          );
          break;

        case "computer":
          // 上のassertIdentifiedTargetsにより、
          // 現在の陣営が識別した対象であることは確認済み。
          boundaries.push(
            "正式結算では攻撃陣営の目標識別を段階開始記録で再確認します。"
          );
          break;

                        case "ray": {
          if (terrainInterior) {
            issues.push(
              "三次元の射撃直線が地形内部を通過します。"
            );
          }

          const rayCheck = checkRayTarget({
            scene: state,
            unitId: actor.instanceId,
            targetId: target.instanceId,
            turnNumber: state.turn.number
          });

          if (!rayCheck.allowed) {
            issues.push(rayCheck.reason);
          }

          boundaries.push(
            "正式発射時に、このラウンドの射線目標を固定します。命中の有無には依存しません。"
          );

          break;
        }



        default:
          issues.push("引導方式を確認できません。");
      }

      if (profile.large) {
        boundaries.push(
          "大型慣性は発射後に独立弾体となり、次ラウンドの同一次序に指定座標へ着弾します。迎撃で耐性0になると不発で消滅します。"
        );
      }

            let armorPreview;

const equipmentPower = tryReadEquipmentPower(
  profile.powerRule
);

if (equipmentPower) {
  armorPreview = [
    "【設備威力】",
    `武器1枚の命中につき${equipmentPower.power}回、設備項目を抽選します。`,
    "六つの装備位置と艦橋の7項目から等確率で抽選します。艦橋は対海・対空・対潜偵察と艦橋内の支援設備をまとめて損傷します。",
    "空位置・損傷済み・完全破損済みの項目も抽選対象です。",
    "同じ項目への重複命中は損傷を重ねません。",
    "耐性を減らさず、貫通・装甲・慣性防御を適用しません。"
  ];
} else {
  try {

        const naval = target.snapshot.naval;

        const effectiveArmor = profile.guidance === "inertial"
          ? ["F", "E", "D", "C", "B", "A", "S", "U"][
              naval.strength
            ]
          : naval.armor;

        armorPreview = getArmorPreview({
          penetration: profile.penetration,
          armor: effectiveArmor,
          powerRule: profile.powerRule
        });

          if (/舰炮规则|艦砲規則|艦砲ルール/.test(profile.powerRule)) {
          if (profile.penetration.trim() === "-") {
            armorPreview.push(
              "貫通値0の艦砲結算は未接続です。" +
              "資料欠落とは扱わず、正式結算を停止します。"
            );
          } else {
            armorPreview.push(
              "",
              "【艦砲命中後の処理】",
              ...getCannonDamagePreview({
                penetration: profile.penetration,
                armor: effectiveArmor
              })
            );
          }
        }

                // 先判断是否为本模块支持的威力。
        // 舰炮和设备威力仍由各自模块处理。
        let isNumericPower = false;

        try {
          readNumericPower(profile.powerRule);
          isNumericPower = true;
        } catch {
          // 不在这里把其他威力类型误判为数字威力。
        }

        if (isNumericPower) {
          armorPreview.push(
            "",
            "【数字威力の被害規則】",
            ...getNumericDamagePreview({
              powerRule: profile.powerRule,
              penetration: profile.penetration,
              armor: naval.armor,
              inertial: profile.guidance === "inertial",
              strength: naval.strength
            })
          );
        }

        
        if (profile.guidance === "inertial") {
          armorPreview.unshift(
            "慣性攻撃：本来の装甲ではなく、強度対応等級を使用します。"
          );
        }
        } catch (error) {
    armorPreview = [
      `装甲比較を確認できません：${error.message}`
      ];
      }
     }

     return {

        revision: state.revision,
        distance3D: trace.distance3D,
        relativeHeight,
        terrainInterior,
        armorPreview,
        issues: [...new Set(issues)],
        boundaries: [...new Set(boundaries)],
        settlementConnected: true
      };
    },


          
       previewDraft,

        getAttackResourceReport(instanceId) {
      const unit = state.instances.find(
        item => item.instanceId === instanceId
      );

      if (!unit) {
        throw new Error("ユニットが見つかりません。");
      }

      assertManualControl(state, [unit]);

      // 检查的是全场批次。
      // 不向页面返回外方命令、装备、目标或具体失败原因。
      let prepared;

      try {
        prepared = prepareAttackBatchResources(copy(state));
      } catch {
        return {
          revision: state.revision,
          resourcePreparationPassed: false,
          settlementConnected: true,
          entries: [],
          reason:
            "全批次の準備条件を満たしていません。" +
            "段階開始記録、目標識別、計画、装備、残弾、" +
            "または未接続処理を確認してください。"

        };
      }

      const ownEntries = prepared.entries.filter(
        entry => entry.unitId === instanceId
      );

      return copy({
        revision: state.revision,
        resourcePreparationPassed: true,
        settlementConnected: true,
        entries: ownEntries.map(entry => ({
          groupId: entry.groupId,
          ammoBefore: entry.ammoBefore,
          ammoCost: entry.ammoCost,
          ammoAfter: entry.ammoAfter,
          groups: entry.projection.groups,
          coinsPerGroup: entry.projection.coinsPerGroup,
          standalone: entry.projection.standalone
        })),
        reason:
          "段階開始時の目標識別と装備・資源の準備を確認しました。" +
          "射距・射高・地形・特殊能力を含む正式照合、" +
          "命中、被害および段階終了は未実行です。"

      });
    },

   
        getAttackCommands(instanceId) {
      const unit = state.instances.find(
        item => item.instanceId === instanceId
      );

      if (!unit) {
        throw new Error("ユニットが見つかりません。");
      }

      assertManualControl(state, [unit]);

      const visibility = getVisibility(state);
      const observed = observedScene();
      const visibleGroups = new Set(
        observed.groups.map(group => group.id)
      );

      return copy({
        revision: state.revision,
        turnNumber: state.turn.number,
        phaseId: state.turn.phaseId,
        commands: state.attackRuntime.commands
          .filter(command => command.unitId === instanceId)
          .map(command => {
            const target = readAttackCommandTarget(command);

            let visible =
              target.targetRef.kind === 'point'?true:target.targetRef.kind === "unit"
                ? visibility.get(target.targetRef.id) === "identified"
                : visibleGroups.has(target.targetRef.id);

            if (visible && target.targetRef.kind === "group") {
              try {
                const entity = resolveEntity(state, target.targetRef);

                visible = entity.members.every(member =>
                  visibility.get(member.instanceId) === "identified"
                );
              } catch {
                visible = false;
              }
            }

            visible &&= target.specifiedTargetIds.every(id =>
              visibility.get(id) === "identified"
            );

            return {
              id: command.id,
              groupId: command.groupId,
              turnNumber: command.turnNumber,
              phaseId: command.phaseId,
              status: command.status,
              targetId:
                visible && target.targetRef.kind === "unit"
                  ? target.targetRef.id
                  : null,
              targetRef: visible ? target.targetRef : null,
              specifiedTargetIds:
                visible ? target.specifiedTargetIds : [],
              requiresReselection: !visible
            };
          })
      });
    },


        async settleAttackPhase(expectedRevision) {
      if (expectedRevision !== state.revision) {
        throw new Error(
          "状態が変更されています。もう一度確認してください。"
        );
      }

      if (!isAttackPhase(state.turn.phaseId)) {
        throw new Error(
          "正式攻撃は次序1～5またはPASで実行してください。"
        );
      }

      const replayBefore = observedScene();
      const pointOrders=new Set(state.attackRuntime.commands
        .filter(c=>c.targetRef?.kind==="point").map(c=>c.id));
      const receipt = await commitBackground('attack');
      let replay = null;
      try {
        replay = buildPhaseReplay(state, replayBefore, observedScene(),pointOrders);
        if(chartHits.size&&replay){
          const hits=new Set();
          collect: for(const battle of replay.battles)for(const event of battle.events){
            if(event.hits>0&&event.targetId)hits.add(event.targetId);
            if(hits.size===64)break collect;
          }
          if(hits.size)for(const listener of chartHits){
            try{listener(hits)}catch(error){console.warn('Chart effect unavailable',error)}
          }
        }
      } catch (error) {
        console.error("保存済み戦闘のリプレイを作成できませんでした。", error);
      }

      // 不返回内部命中、目标耐性或外方计划。
      // 完整报告保留在存档根字段，不进入观察白名单。
      return {
        ...receipt,
        replay,
        revision: state.revision,
        message:
          "この段階の全陣営の攻撃計画を結算しました。" +
          "次の段階へ移りました。時刻は進めていません。"
      };
    },

        async finishSpecialPhase(expectedRevision) {
      if (expectedRevision !== state.revision) {
        throw new Error(
          "状態が変更されています。もう一度確認してください。"
        );
      }

      const receipt = await commitBackground('special');

      return {
        ...receipt,
        revision: state.revision
      };
    },

    async finishTurn(expectedRevision) {
      if (expectedRevision !== state.revision) {
        throw new Error(
          "状態が変更されています。もう一度確認してください。"
        );
      }

      const receipt = await commitBackground('turn-end');

      return {
        ...receipt,
        revision: state.revision
      };
    },

    getRangeAttackTargetOptions(instanceId) {
      const actor = state.instances.find(
        unit => unit.instanceId === instanceId
      );

      if (!actor) {
        throw new Error("行動艦を確認できません。");
      }

      assertManualControl(state, [actor]);

      const observed = observedScene();
      const visibility = getVisibility(state);
      const options = [];

      for (const group of observed.groups) {
        let entity;

        try {
          entity = resolveEntity(state, {
            kind: "group",
            id: group.id
          });
        } catch {
          continue;
        }

        if (!entity.members.every(member =>
          visibility.get(member.instanceId) === "identified"
        )) {
          continue;
        }

        // 不显示包含己方成员的攻击主编队。
        if (entity.members.some(member =>
          member.side === actor.side
        )) {
          continue;
        }

        options.push({
          targetRef: { kind: "group", id: group.id },
          label: group.name,
          center: blastCenter(state,{kind:'group',id:group.id}),
          members: entity.members.map(member => ({
            id: member.instanceId,
            label: member.name,
            point: blastUnitPoint(state,member)
          }))
        });
      }

      return copy({
        revision: state.revision,
        options,
        coordinateMembers: observed.instances.filter(u=>u.observationLevel==='identified'&&!u.aviationStored&&u.shipState?.status!=='sunk'&&u.aircraftState?.status!=='destroyed').map(u=>({id:u.instanceId,label:u.name,point:blastUnitPoint(state,state.instances.find(p=>p.instanceId===u.instanceId))}))
      });
    },

    mountRangeAttackPanel(container, instanceId) {
      if (!(container instanceof Element)) {
        throw new Error("攻撃画面の表示先が不正です。");
      }

      const panel = createRangeAttackPanel({
        store: api,
        unitId: instanceId
      });

      container.append(panel.element);
      return panel;
    },

           
           async saveAttackCommands(request, expectedRevision) {
      if (expectedRevision !== state.revision) {
        throw new Error(
          "状態が変更されています。もう一度確認してください。"
        );
      }

      if (
        !request ||
        typeof request.unitId !== "string" ||
        !Array.isArray(request.assignments) ||
        request.assignments.length === 0
      ) {
        throw new Error("攻撃計画の指定が不正です。");
      }

      if (
        request.followFormationAttack !== undefined &&
        typeof request.followFormationAttack !== "boolean"
      ) {
        throw new Error("攻撃追随の指定には真偽値を使用してください。");
      }

      const input = copy(request);
      let savedOrders = [];
      let skippedCommands = [];
      let followReceipt = { commands: [], skipped: [] };



      await commit(candidate => {
        if (!isAttackPhase(candidate.turn.phaseId)) {
          throw new Error(
            "攻撃計画は次序1～5またはPASで登録してください。"
          );
        }

        const groupReport =
          api.getAttackGroupReport(input.unitId);
        const observed = getObservedScene(candidate);
        const usedGroups = new Set();
        const checked = [];

        for (const assignment of input.assignments) {
          if (
            !assignment ||
            typeof assignment.groupId !== "string" ||
            usedGroups.has(assignment.groupId)
          ) {
            throw new Error(
              "装備組の指定が不正、または重複しています。"
            );
          }

          usedGroups.add(assignment.groupId);

          const group = groupReport.groups.find(
            item => item.groupId === assignment.groupId
          );

          if (!group || group.profile?.kind !== "weapon") {
            throw new Error("指定した武器組を確認できません。");
          }

          if (group.issues.length) {
            throw new Error(
              "攻撃計画を登録できません。\n" +
              group.issues.join("\n")
            );
          }

          const scope = group.profile.large?{kind:"range",mode:"all",maximumTargets:null}:readWeaponTargetScope(group.profile.targetScope);
          if(group.profile.large&&assignment.targetRef?.kind!=="point")throw Error("大型慣性は爆心座標のみ指定できます。");

          const target =
            readAttackCommandTarget(assignment);

          const clusterWeapon =
            group.profile.targetScope.trim() === "集群";

          if (scope.kind === "single") {
            if (
              target.targetRef.kind !== "unit" ||
              target.specifiedTargetIds.length !== 0
            ) {
              throw new Error(
                "単体武器には一つのユニットを指定してください。"
              );
            }
          } else if (
            clusterWeapon &&
            target.targetRef.kind === "unit"
          ) {
            if (target.specifiedTargetIds.length !== 0) {
              throw new Error(
                "単体を主目標にする場合、編隊メンバーは指定できません。"
              );
            }
          } else {
            if (!["group","point"].includes(target.targetRef.kind)) {
              throw new Error(
                clusterWeapon
                  ? "集群武器には一つのユニットまたは一つの編隊を指定してください。"
                  : "範囲武器には一つの編隊を指定してください。"
              );
            }

            readRangeCommandTarget(assignment, scope);

            if (target.targetRef.kind==='group'&&!observed.groups.some(
              item => item.id === target.targetRef.id
            )) {
              throw new Error("主目標を確認できません。");
            }
          }

          if(target.targetRef.kind==='point'){
            readBlastPoint(target.targetRef);
            blastCenter(candidate,target.targetRef);
            const seen=getVisibility(candidate);
            if(target.specifiedTargetIds.some(id=>seen.get(id)!=='identified'))throw Error('指定対象は識別済みのユニットから選択してください。');
          }else if (target.targetRef.kind === "unit") {
            const unit = candidate.instances.find(
              item =>
                item.instanceId === target.targetRef.id
            );

            if (!unit) {
              throw new Error("主目標を確認できません。");
            }

            assertIdentifiedTargets(candidate, [unit]);
          } else {
            const entity = resolveEntity(
              candidate,
              target.targetRef
            );

            assertIdentifiedTargets(
              candidate,
              entity.members
            );
          }

          checked.push({
            groupId: assignment.groupId,
            targetRef: target.targetRef,
            specifiedTargetIds: target.specifiedTargetIds,
            attackMethod: assignment.attackMethod ?? input.attackMethod ?? null,
            boundaries: []
          });
        }

                let followTargetId = null;

        if (input.followFormationAttack === true) {
          const leader = candidate.instances.find(
            unit => unit.instanceId === input.unitId
          );

          if (
            !leader ||
            leader.branch !== "navy" ||
            leader.isFormationFlagship !== true ||
            !candidate.groups.some(group => group.id === leader.groupId)
          ) {
            throw new Error(
              "攻撃追随を指示できるのは所属編隊の分旗艦のみです。"
            );
          }

          assertManualControl(candidate, [leader]);

          const targetIds = new Set();

          for (const item of checked) {
            const group = groupReport.groups.find(
              group => group.groupId === item.groupId
            );

            const scope = readWeaponTargetScope(
              group.profile.targetScope
            );

            if (
              scope.kind !== "single" ||
              item.targetRef.kind !== "unit" ||
              item.specifiedTargetIds.length !== 0
            ) {
              throw new Error(
                "追随を指示する場合、分旗艦の選択武器は単体武器に限ります。"
              );
            }

            targetIds.add(item.targetRef.id);
          }

          if (targetIds.size !== 1) {
            throw new Error(
              "追随を指示する場合、選択した全組に同じ単体目標を割り当ててください。"
            );
          }

          followTargetId = [...targetIds][0];

          const target = candidate.instances.find(
            unit => unit.instanceId === followTargetId
          );

          if (
            !target ||
            target.branch !== "navy" ||
            target.side === leader.side ||
            target.shipState?.status === "sunk"
          ) {
            throw new Error(
              "追随攻撃には別陣営の未沈没艦を指定してください。"
            );
          }
        }

        replaceAttackCommands(
          candidate,
          input.unitId,
          checked,
          newId
        );

        savedOrders = checked.map(item => ({
          groupId: item.groupId,
          phaseId: getAttackExecutionPhase(
            candidate,
            input.unitId,
            item.groupId
          )
        }));

        // 当前计划正式预检；
        // 未来计划只检查登记时状态，到执行次序再正式复核。
        try {
                    const selectedIds = new Set(
            checked.map(item => item.groupId)
          );

          const submittedCommands =
            candidate.attackRuntime.commands.filter(command =>
              command.unitId === input.unitId &&
              selectedIds.has(command.groupId)
            );

          const submittedIds = new Set(
            submittedCommands.map(command => command.id)
          );

          // 本次没有替换的旧任务先占用额度。
          const retainedIds =
            candidate.attackRuntime.commands
              .filter(command => !submittedIds.has(command.id))
              .map(command => command.id);

          const filtered = filterUnreachableAttackCommands(
            candidate,
            candidate.attackRuntime.commands,
            {
              priorityCommandIds: retainedIds
            }
          );

          // 全场参与检查，但只删除本次提交的不合格命令。
          skippedCommands = filtered.skipped.filter(
            item => submittedIds.has(item.commandId)
          );

          const skippedIds = new Set(
            skippedCommands.map(item => item.commandId)
          );

          candidate.attackRuntime.commands =
            candidate.attackRuntime.commands.filter(
              command => !skippedIds.has(command.id)
            );

          const acceptedGroups = new Set(
            filtered.accepted
              .filter(command => submittedIds.has(command.id))
              .map(command => command.groupId)
          );

          savedOrders = savedOrders.filter(
            item => acceptedGroups.has(item.groupId)
          );

          if (!savedOrders.length) {
            const reasons = skippedCommands.map(
              (item, index) =>
                `${index + 1}. ${item.reason}`
            );

            const rejected = new Error([
              "今回選択した攻撃はすべて登録条件を満たしていません。",
              ...reasons
            ].join("\n"));
            rejected.code = "ATTACK_SELECTION_INELIGIBLE";
            throw rejected;
          }


          // 分旗舰仍有合法计划时才生成追随请求。
          // 追随全都跳过，不取消分旗舰合法计划。
          if (input.followFormationAttack === true) {
            followReceipt = appendFormationAttackFollowers(
              candidate,
              {
                leaderId: input.unitId,
                targetId: followTargetId
              },
              newId
            );
          }

          // 保留正式的全批资源、阶段快照与未实现规则保护。
          // 此函数不扣弹、不掷正式随机数。
          // The full batch preflight runs in the worker before this commit saves.


      } catch (error) {
        const reason =
       typeof error?.message === "string" && error.message
       ? error.message
       : "詳細な原因を取得できませんでした。";

       const wrapped = new Error(
       "攻撃計画の事前検証に失敗しました。\n" +
       "原因：" + reason + "\n" +
        "今回の計画は保存していません。",
       { cause: error }
      );

      if (typeof error?.code === "string") {
      wrapped.code = error.code;
     }

     throw wrapped;
    }

      }, null, true);

      // 只有事务保存成功，才返回给界面。
      return copy({
        revision: state.revision,
        commands: savedOrders,
        skippedCommands,
        follow: {
          enabled: input.followFormationAttack === true,
          commands: followReceipt.commands,
          skipped: followReceipt.skipped
        },
        message: skippedCommands.length
          ? `攻撃計画を${savedOrders.length}件保存しました。` +
            `射距・射高・射界または側別使用枠の条件により、` +
            `${skippedCommands.length}件の今回提出した計画を除外しました。`
          : `攻撃計画を${savedOrders.length}件保存しました。`

      });

    },

    async cancelAttackCommands(
      { unitId, groupIds },
      expectedRevision
    ) {
      if (expectedRevision !== state.revision) {
        throw new Error(
          "状態が変更されています。もう一度確認してください。"
        );
      }

      if (
        typeof unitId !== "string" ||
        !Array.isArray(groupIds) ||
        !groupIds.length ||
        groupIds.some(id => typeof id !== "string") ||
        new Set(groupIds).size !== groupIds.length
      ) {
        throw new Error("攻撃計画の取消指定が不正です。");
      }

      const selected = new Set(groupIds);

      await commit(candidate => {
        if (!isAttackPhase(candidate.turn.phaseId)) {
          throw new Error("攻撃計画を取り消せる段階ではありません。");
        }

        const unit = candidate.instances.find(
          item => item.instanceId === unitId
        );

        if (!unit) {
          throw new Error("ユニットが見つかりません。");
        }

        assertManualControl(candidate, [unit]);

        candidate.attackRuntime.commands =
          candidate.attackRuntime.commands.filter(
            command =>
              command.unitId !== unitId ||
              !selected.has(command.groupId)
          );
      });
    },

    async saveDraft(request, expectedRevision) {
      if (expectedRevision !== state.revision) {
        throw new Error(
          "状態が変更されています。もう一度プレビューしてください。"
        );
      }

      const preview = previewDraft(request);

      await commit(candidate => {
        if (candidate.actions.length >= 1000) {
          throw new Error("草案記録は 1000 件以内にしてください。");
        }

        candidate.actions.push({
          id: newId(),
          createdAt: new Date().toISOString(),
          status: "draft",
          ruleset: copy(candidate.ruleset),
          actionType: preview.actionType,
          note: preview.note,
          attacker: preview.attacker,
          target: preview.target,
          ruling: preview.ruling
        });
      });
    },

    async saveFormationAttack(request, expectedRevision) {
      if (expectedRevision !== state.revision) throw new Error("状態が変更されています。もう一度確認してください。");
      const receipt = await commitBackground('formation-attack',copy(request));
      return {...receipt,revision:state.revision};
    },

    async createGroup({ name, kind, memberIds }) {
      const groupName = requireText(name, "編隊名");

      if (!["formation", "cluster"].includes(kind)) {
        throw new Error("編隊種別が不正です。");
      }

      if (
        !Array.isArray(memberIds) ||
        !memberIds.length ||
        new Set(memberIds).size !== memberIds.length
      ) {
        throw new Error("メンバーを選択してください。");
      }

      await commit(candidate => {
        const members = memberIds.map(instanceId => {
          const unit = candidate.instances.find(
            item => item.instanceId === instanceId
          );

          if (!unit) {
            throw new Error("メンバーが見つかりません。");
          }

          return unit;
        });

        assertManualControl(candidate, members);

        const plannedIds = new Set(
          candidate.movementPlans.flatMap(plan => plan.memberIds)
        );

        if (members.some(unit => plannedIds.has(unit.instanceId))) {
          throw new Error(
            "移動計画があるメンバーの編隊変更はできません。" +
            "先に移動計画を取り消してください。"
          );
        }

        
        if (kind === "cluster") {
          // 仅沿用已有的集群结构/显示条件。
          // 未来若推演规则另有要求，在这里接入。
          const assessment = assessCluster(
            members,
            candidate.terrain
          );

          if (!assessment.valid) {
            throw new Error(assessment.reason);
          }
        }

        const group = {
          id: newId(),
          name: groupName,
          kind,
          parentId: null
        };

        candidate.groups.push(group);

        // 明确的重组操作：移动归属，不新增或删除个体。
        // 原编队的分旗舰身份不自动带入新编队。
        for (const unit of members) {
          unit.groupId = group.id;
          unit.isFormationFlagship = false;
        }

      });
    },

    getRosterLosses() {
      return state.instances.filter(unit => unit.side === getObservationSide(state) &&
        (unit.aircraftState?.status === "destroyed"||unit.armyState?.status==="destroyed")).map(unit => ({...copy(unit),observationOwn:true}));
    },

    async transferRosterUnit(id, destination) {
      await commit(scene => {
        const unit = scene.instances.find(u => u.instanceId === id);
        const squadron = destination && typeof destination === "object" ? destination.formationId : null;
        if (squadron) destination = null;
        const target = scene.groups.find(g => g.id === destination);
        if (!unit || destination && !target) throw Error("移動先またはユニットが見つかりません。");
        assertManualControl(scene,[unit]);
        if (squadron && (!unit.aircraftState || !scene.instances.some(other => other.side === unit.side && other.aircraftState?.formationId === squadron)))
          throw Error("航空中隊には同陣営の航空機を指定してください。");
        if (unit.groupId === destination && (!unit.aircraftState || unit.aircraftState.formationId === (squadron ?? destination))) return;
        const groups = new Map(scene.groups.map(g => [g.id,g]));
        const ancestors = groupId => {
          const result = new Set();
          while (groups.has(groupId) && !result.has(groupId)) {
            result.add(groupId);
            groupId = groups.get(groupId).parentId;
          }
          return result;
        };
        const affected = new Set([...ancestors(unit.groupId), ...ancestors(destination)]);
        const members = scene.instances.filter(u => [...ancestors(u.groupId)].some(g => affected.has(g)));
        assertManualControl(scene,[unit,...members]);
        const memberIds = new Set([id,...members.map(u => u.instanceId)]);
        if (scene.movementPlans.some(p => p.memberIds.some(member => memberIds.has(member))))
          throw Error("先に関係する移動計画を取り消してください。");
        if (target?.aviationCluster) throw Error("自動航空集群の上位編隊を選んでください。");
        if (target?.kind === "cluster") {
          const result = assessCluster([...scene.instances.filter(u => u.groupId === destination),unit],scene.terrain);
          if (!result.valid) throw Error(result.reason);
        }
        unit.groupId = destination;
        unit.isFormationFlagship = false;
        if (unit.aircraftState) {
          unit.aircraftState.clusterId = null;
          unit.aircraftState.formationId = squadron ?? destination;
        }
        for (const groupId of affected) {
          const group = groups.get(groupId);
          if (!group.formation) continue;
          const remaining = group.formation.positions.filter(p => p.id !== id || ancestors(destination).has(groupId));
          if (!remaining.length) delete group.formation;
          else group.formation = {...group.formation,positions:remaining,membersOnly:true};
        }
      });
    },

    async renameGroup(groupId, name) {
      const nextName = requireText(name, "編隊名");

      await commit(candidate => {
        const group = candidate.groups.find(
          item => item.id === groupId
        );

        if (!group) {
          throw new Error("編隊が見つかりません。");
        }

          const entity = resolveEntity(candidate, {
          kind: "group",
          id: groupId
        });

        assertManualControl(candidate, entity.members);

        const plannedIds = new Set(
          candidate.movementPlans.flatMap(plan => plan.memberIds)
        );

        if (entity.members.some(unit => plannedIds.has(unit.instanceId))) {
          throw new Error(
            "移動計画がある編隊は変更できません。" +
            "先に移動計画を取り消してください。"
          );
        }

        group.name = nextName;
      });
    },

    async dissolveGroup(groupId) {
      await commit(candidate => {
        const group = candidate.groups.find(
          item => item.id === groupId
        );

        if (!group) {
          throw new Error("編隊が見つかりません。");
        }

        const entity = resolveEntity(candidate, {
          kind: "group",
          id: groupId
        });

        assertManualControl(candidate, entity.members);

        const plannedIds = new Set(
          candidate.movementPlans.flatMap(plan => plan.memberIds)
        );

        if (entity.members.some(unit => plannedIds.has(unit.instanceId))) {
          throw new Error(
            "移動計画がある編隊は変更できません。" +
            "先に移動計画を取り消してください。"
          );
        }

        
        for (const child of candidate.groups) {
          if (child.parentId === groupId) {
            child.parentId = group.parentId ?? null;
          }
        }

      for (const unit of candidate.instances) {
          if (unit.groupId === groupId) {
            unit.groupId = group.parentId ?? null;

            // 原编队解除后，取消其直属舰船的分旗舰身份。
            // 总旗舰身份保持不变。
            unit.isFormationFlagship = false;
          }
        }


        candidate.groups = candidate.groups.filter(
          item => item.id !== groupId
        );
      });
    },

    executeAction() {
      // 未配置规则时，状态层也拒绝执行，不只禁用按钮。
      throw new Error(evaluateAction().reason);
    },

    async exportSaveJSON(){
      requirePersistentSave();
      if(saving)throw Error('保存・計算中です。処理の完了後に完全セーブを書き出してください。');
      const exportedState=state,expectedRaw=savedRaw;
      if(await readSave(PREFIX+id)!==expectedRaw||saving||state!==exportedState)throw Error('推演が更新されました。保存完了を確認し、再読み込みしてから書き出してください。');
      const header=JSON.stringify({format:SIMULATION_SAVE_FORMAT,version:1,restorable:true,exportedAt:new Date().toISOString(),summary:{name:state.name,day:state.environment.day,time:state.environment.time,turnNumber:state.turn.number,phaseId:state.turn.phaseId}});const text=header.slice(0,-1)+',"simulation":'+await packSaved(exportedState)+'}';assertSaveText(text);return text;
    },
    exportJSON() {
      return JSON.stringify({
        ...observedScene(),
        exportType: "observation",
        restorable: false
      }, null, 2);
    },


    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    }
  };

  return api;
}

