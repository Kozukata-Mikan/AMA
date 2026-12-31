import {mountCommands} from './command-motion.js?v=5930r413';
import {mountSky} from './firmament.js?v=5930r413';
import {mountContact} from './contact.js?v=5930r413';
import {mountStationGlass} from './station-glass.js?v=5930r413';
import {confirmOrder} from './confirm-order.js?v=5930r413';
import {mountTides} from './tides.js?v=5930r413';
import {chartInput,chartOutput,mountChartSurface} from './chart-surface.js?v=5930r46';
import {mountAidSight} from './aid-sight.js';
import {mountSight} from './sight.js';
import {preparePlates} from './prepare-plates.js?v=5930r49';
import '../js/locale-dom.js';
import {t as interfaceText} from '../js/locale.js';
import {counterAppearance,sameFields,commitCounters,unchangedRows,groupRosterRows} from './chart-refresh.js?v=5930r44';
import {cameraLayout,focusGutter,pendingPan,wheelCamera,zoomView} from './chart-gesture.js?v=5930r3';
import {syncStationQuality} from './station-quality.js?v=5930r3s';
syncStationQuality();
import {mountGlassDeck} from './glass-deck.js';
import {mountLensRim} from './lens-rim.js?v=5930r48';
import {mountLensPanels} from './lens-panels.js?v=5930r43';
import {mountGlass} from './glass-map.js?v=5930r49';
import {consumeArrival,showArrival} from './arrival.js?v=5930r49';
import {receiveDeployment,describeDeployment} from './orbit-transition.js?v=5926c';
import {qualityTier,tiers,limitSignals,intensity} from './visual-settings.js?v=5930r49';
import {transitions,contactMark,signalMark} from './focus-signals.js';
import {showResult} from './campaign-result.js?v=5926c';
import {mountGoals} from './campaign-goals-ui.js?v=5910';
import {withPhaseThoughts} from "./phase-thoughts.js";
import {mountForecast} from './weather-map.js?v=5930r410';
import {mountTacticalView} from './tactical-view.js?v=5930r49';
import {tacticalCamera} from './relief-display.js';
import {mountLens} from "./map-lens.js?v=5930r413";
import {mountCards} from './unit-cards.js?v=5930r413';
let unitCards;
import {mountCommandDeck} from './command-deck.js?v=5930r413';
import {armyDetails} from './army-runtime.js';
import {district} from './focus-scenery.js';
import {drawLastContacts} from './contact-markers.js';
import {rangeLabel} from './recon-range.js';
import {cameraSample} from './camera-sampling.js';
import {mountEngagementCamera} from './engagement-camera.js?v=5930r413';
import {createChartPreview} from "./chart-camera-preview.js?v=5930r49";
import {mountFormationBoard} from "./formation-board.js?v=5930r44";
import {mountTransportUI} from './transport-ui.js';
import {mountSupportBoard} from './support-board.js?v=5930r49';
import {mountVisualSupportUI,drawVisualSupport} from './visual-support-ui.js?v=visual-support-bridge-1';
import {mountElectronicWarfareUI,drawBallisticOverlay} from './electronic-warfare-ui.js?v=visual-support-bridge-1';
import {mountSimulationSaveUI} from './simulation-save-ui.js?v=5926c';
import {mountFleetStatusUI} from './fleet-status-ui.js?v=5930r44';
import {environmentTimeLabel} from './environment-data.js?v=5918';
import {AIR_TRAITS,hasAirTrait} from '../js/aircraft-training.js?v=self-sealing-1';
import {drawFlightMissions} from './flight-mission-display.js';
import {mountAirCombatUI} from './air-combat-ui.js?v=visual-support-bridge-1';
import {drawWeaponCoverage} from './weapon-coverage-display.js?v=visual-support-bridge-1';
import {mountAviationUI} from './aviation-ui.js?v=5930r49';
import {hasAircraftTemplate,aircraftTimerDisplay,aircraftDetailLines} from './aircraft-runtime.js?v=electronic-ballistic-1';
import { buildingDetailLines } from "./building-runtime.js?v=facility-rules-1";
import { navalHeight, navalKind } from "./naval-kind.js?v=catalog-layout-2";
import { createFleetUnitSelector } from "./fleet-unit-selector.js?v=5920";
import {mountToolNavigation,mountViewSettings} from "./tool-navigation.js?v=5930r410";
import {mountFormationEditor} from "./formation-editor.js?v=5919";
import {mountFormationAttackUI} from "./formation-attack-ui.js?v=5930r44";
import {drawFormationViews,compactFormationIcon,formationMembers} from "./formation-layout.js?v=fleet-cohesion-6";
import {mountReliefControls} from './relief-controls.js';
import {getVerticalExaggeration} from './relief-display.js';
import { terrainRenderWindow, makeTerrainRenderGrid } from "./terrain-render-grid.js?v=5930r44";
import { terrainMaximumHeight } from "./terrain-data.js";
import { applySceneLighting, drawDistanceGrid } from "./simulation-scene-display.js?v=5930r49";
import { mountSaveIndicator } from "./save-indicator.js?v=visual-support-bridge-1";
import { drawSimulationCartography } from "./simulation-cartography.js?v=5930r49";
import {
  projectMap,
  drawMapAxes,
  renderEnvironmentBadge
} from "./map-display.js?v=5918";

import {
  showCampaignIntro
} from "./campaign-intro.js";

import { drawUnitIcon } from "./unit-icon-renderer.js?v=5930r32";

import { getDisplayUnits } from "./cluster-engine.js?v=5930r44";
import {mountSimulationRulebook, getPhaseLabel} from "./simulation-rulebook.js?v=5930r41";
import {
  getShipDetailLines,
  getReconConditions
} from "./ship-runtime.js?v=5918";

import { mountSimulationFeatures } from "./simulation-feature-ui.js?v=5930r413";
import { mountFieldSupportUI } from './field-support-ui.js?v=field-support-1';
import { mountSupportUI } from "./simulation-support-ui.js?v=5928";
import { drawSupportOverlay } from "./support-map-display.js?v=5927";
import {
  getTrainingTraitLabel,
  getEquipmentLabel
} from "../js/catalog-seed.js?v=visual-support-bridge-1";
import { mountAttackUI } from "./simulation-attack-ui.js?v=5930r413";
import {
  mountSimulationWorkflow
} from "./simulation-workflow-ui.js?v=field-support-1";

import { mountBattleReportUI } from "./simulation-battle-report.js?v=5910";


import {
  normalizeEnvironment,
  getTimePeriod,
  getWeatherInfo
} from "./environment-data.js?v=5918";


import {
  openBenchmarkSimulation,
  openSimulation
} from "./simulation-store.js?v=5930r48";

import {
  gridPosition,
  sampleTerrain
} from "./terrain-data.js";

import { getFactionName } from "../js/faction-data.js";

import { getFlagshipDisplayName } from "./flagship-display.js?v=343";


// ===== 推演页面 =====
// 不挂载 mountEditor、mountTerrainEditor 或 mountUnitDeployment。

const $ = id => document.getElementById(id);
const NS = "http://www.w3.org/2000/svg";

const pageDisposers = [];

function registerPageDisposer(disposer) {
  if (typeof disposer === "function") {
    pageDisposers.push(disposer);
  }
}

window.addEventListener("pagehide", event => {
  // 浏览器后退缓存保留页面时，不拆掉仍将恢复的界面。
  if (event.persisted) return;

  if (terrainRenderFrame !== null) cancelAnimationFrame(terrainRenderFrame);
  clearTimeout(cameraSettleTimer);
  clearSelectedUnitPanels();

  for (const dispose of pageDisposers.splice(0).reverse()) {
    dispose();
  }
});


let store = null;
// 只供界面读取，不修改缓存中的数据。
// 所有写入仍然通过simulation-store的方法完成。
let renderSceneCache = null;

function getRenderScene() {
  if (!renderSceneCache) {
    const observed=store.getSceneSnapshot();
    renderSceneCache = {...observed,instances:observed.instances.filter(unit=>!unit.aviationStored)};
  }

  return renderSceneCache;
}

let tactical,forecast;
let pulses=new Map();
let wakes=new Map();
function trackMovement(before,after){
  wakes.clear();
  if(before?.turn.phaseId!=='movement'||after.turn.phaseId==='movement'||
     before.controls.observationSide!==after.controls.observationSide)return;
  const maxWakes=tiers[qualityTier()].traces;
  const routes=store.getOwnWakeRoutes(before.turn.number,maxWakes);
  const time=performance.now();
  const old=new Map(before.instances.filter(u=>u.observationOwn&&u.observationLevel==='identified').map(u=>[u.instanceId,u]));
  for(const u of after.instances){
    if(wakes.size>=maxWakes)break;
    const a=old.get(u.instanceId);
    if(!a||!u.observationOwn||u.branch==='building'||u.observationLevel!=='identified'||
       [a.x,a.y,u.x,u.y].some(v=>!Number.isFinite(v)))continue;
    const route=routes.get(u.instanceId);
    if(Math.hypot(a.x-u.x,a.y-u.y)>.1||route?.length>2)
      wakes.set(u.instanceId,{route,old:{x:a.x,y:a.y},time});
  }
}
let roster = null;
const deck={};
let selectedId = "";
let coverageSelection=null;
let selectedPanelKey = "";
let selectedRangePanel = null;
let selectedRepairPanel = null;

function clearSelectedUnitPanels() {
  selectedRangePanel?.dispose();
  selectedRepairPanel?.destroy();

  selectedRangePanel = null;
  selectedRepairPanel = null;
  selectedPanelKey = "";

  $("rangeAttackPanelSlot")?.replaceChildren();
  $("equipmentRepairPanelSlot")?.replaceChildren();
  $("selectedUnitPanels")?.replaceChildren();
}

function syncSelectedUnitPanels(scene, unit) {
  const allowed =
    unit?.observationOwn === true &&
    unit.observationLevel === "identified" &&
    unit.branch === "navy";

  if (!allowed) {
    clearSelectedUnitPanels();
    return;
  }

  // 同一舰船的普通保存通知不重建面板。
  // 面板自己的订阅负责刷新，避免丢失消息和重复订阅。
  const key = JSON.stringify([
    scene.controls.observationSide,
    unit.instanceId
  ]);

  if (key === selectedPanelKey) return;

  clearSelectedUnitPanels();

  try {
  

   $("equipmentRepairPanelSlot").textContent = "外部損管・救助・補給は進行タブの支援パネルから指定します。";
    selectedPanelKey = key;
  } catch (error) {
    clearSelectedUnitPanels();
    throw error;
  }
}
let draftPreview = null;
let axesVisible = false;
let gridVisible = false;
let terrainColorVisible = true;

const BRANCH_LABELS = {
  navy: "海軍",
  air: "航空機",
  army: "陸軍",
  special: "特殊",
  building: "建築"
};

const SIDE_LABELS = {
  ally: "味方",
  enemy: "敵",
  neutral: "中立"
};



const svg = $("map");
const viewport = $("viewport");
const view = { x: 0, y: 0, scale: 1 };
const plane = $("cameraPlane");
const panRest=pendingPan(()=>{
  const started=performance.now();
  plane.style.removeProperty('transform');
  settleCamera();
  cameraSample('panFlush',performance.now()-started);
});
registerPageDisposer(panRest.take);
const layout = cameraLayout(svg,plane,panRest.finish);
registerPageDisposer(layout.dispose);
const zoomCamera = wheelCamera({svg,plane,view,min:.01,max:8,layout,sample:cameraSample,
  begin(){cameraPreview.moving();return panRest.take()},
  compact:canCoast,commit:settleCamera,rebase:paintCamera});
registerPageDisposer(zoomCamera.dispose);

function node(tag, text = "") {
  const result = document.createElement(tag);
  result.textContent = text;
  return result;
}

function svgNode(tag, attrs, parent) {
  const result = document.createElementNS(NS, tag);

  for (const [key, value] of Object.entries(attrs)) {
    result.setAttribute(key, value);
  }

  parent.append(result);

  return result;
}

function show(text, error = false) {
  $("status").textContent = text;
  $("status").classList.toggle("error", error);
}

function safely(action) {
  return async () => {
    try {
      if (!store) {
        throw new Error("推演データを読み込めていません。");
      }

      await action();
    } catch (error) {
      console.error(error);
      show(error.message, true);
    }
  };
}

function button(text, action) {
  const result = node("button", text);
  result.type = "button";
  result.addEventListener("click", safely(action));
  return result;
}

function project(x, y, z = 0) {
  return projectMap(x,y,z);
}

function pointsText(points) {
  return points.map(point => `${point.x},${point.y}`).join(" ");
}

function unitHeight(unit, terrain) {
  return heightAt(unit,sampleTerrain(terrain,unit.x,unit.y));
}
function heightAt(unit,sample) {

  if (unit.branch === "air") {
    return unit.altitude ?? 80;
  }

  if (unit.shipState?.status==="sunk"&&navalKind(unit)==="air")return sample.surface;
  if (unit.branch === "navy") return navalHeight(unit,sample);

  if (unit.branch === "special") {
    return unit.snapshot?.special?navalHeight(unit,sample):unit.altitude ?? sample.surface;
  }

  return sample.surface;
}

function relationColor(side) {
  return {
    ally: "#75cfff",
    enemy: "#ff9b65",
    neutral: "#ffe354"
  }[side] ?? "#c1c8d0";
}

let renderedTerrain = null;
let renderedTerrainColored = null, renderedRelief = null;

let terrainRenderFrame = null;
let renderedWindowKey = "";
let overviewTerrain = null, overviewStyle = "";
let cameraSettleTimer;
const cameraPreview = createChartPreview($("terrainCameraDetail"), $("terrainLayer"), svg, view);
const overviewPreview = createChartPreview($("terrainCameraBase"), $("terrainOverviewLayer"), svg, view);
registerPageDisposer(cameraPreview.dispose);
registerPageDisposer(overviewPreview.dispose);

function renderSimulationTerrain(terrain, colored) {
  if(tacticalCamera())return;
  const detailStyle = getVerticalExaggeration();
  const style = colored + ":" + detailStyle;
  // If the source already fits the native grid budget, moving the view
  // never changes its sampling. Retain its full extent even when panning
  // across the edge. Larger charts retain their windowed detail.
  const complete = terrain.cols <= 129 && terrain.rows <= 129;
  const sameSource = renderedTerrain === terrain && renderedTerrainColored === colored && renderedRelief === detailStyle;
  if (complete && sameSource) return cameraPreview.refine();
  if (complete && overviewTerrain) {
    overviewPreview.clear();
    $("terrainOverviewLayer").replaceChildren();
    overviewTerrain = null;
  }
  if (!complete && (overviewTerrain !== terrain || overviewStyle !== style)) {
    const overview = terrainRenderWindow(terrain, null, null, 48);
    const baseScale = Math.min(1, 1200 / Math.max(terrain.width,terrain.height));
    overviewPreview.render({terrain,window:overview,scale:baseScale,colored,relief:detailStyle,immediate:true,
      draw:()=>drawSimulationCartography($("terrainOverviewLayer"),terrain,makeTerrainRenderGrid(terrain,overview),{colored})});
    overviewTerrain = terrain;
    overviewStyle = style;
  }
  const window = complete ? terrainRenderWindow(terrain) :
    terrainRenderWindow(terrain, view, svg.viewBox.baseVal, 128, 8);
  const displayKey = (complete ? 'full:' : window.key + ':') + detailStyle;
  if (sameSource && renderedWindowKey === displayKey) return cameraPreview.refine();
  const layer = $("terrainLayer");
  // The initial draw may precede fit-to-view. On small charts cover the
  // first few zoom steps in the atlas, still within the same memory cap.
  const scale=complete ? Math.max(4/3,view.scale) : view.scale;
  cameraPreview.render({terrain,window,scale,colored,relief:detailStyle,immediate:!sameSource,
    draw:()=>drawSimulationCartography(layer, terrain, makeTerrainRenderGrid(terrain, window), {colored})});
  renderedRelief = detailStyle;
  renderedTerrain = terrain;
  renderedTerrainColored = colored;
  renderedWindowKey = displayKey;
}

function getOwnCombatDetailLines(unit, turnNumber) {
  // 已识别外方也不能读取内部装备状态。
  if (unit.observationOwn !== true) return [];

  const lines = [];

  const training = unit.trainingState;

  if (hasAircraftTemplate(unit)) {
    const traits = AIR_TRAITS.filter(([id]) => hasAirTrait(unit, id));
    lines.push("【機隊特性】", traits.length ? traits.map(([, label]) => label).join(" / ") : "なし");
  } else if (training) {
    const traits = [
      ...new Set([
        ...training.baseTraits,
        ...training.acquiredTraits
      ])
    ];

    lines.push(
      "【練度・特殊能力】",
      traits.length
        ? traits.map(getTrainingTraitLabel).join(" / ")
        : "なし"
    );
  }

  const equipmentState = unit.equipmentState;

  if (!equipmentState) return lines;

  const profiles = new Map(
    (unit.snapshot.equipmentSnapshots ?? [])
      .map(item => [item.id, item])
  );

  lines.push("", "【装備組・残弾】");

  if (!equipmentState.groups.length) {
    lines.push("組数が登録された装備はありません。");
  }

  for (const group of equipmentState.groups) {
    const profile = profiles.get(group.equipmentId);
    const name = profile
      ? getEquipmentLabel(profile)
      : "性能未登録の装備";

    const ammo = group.remainingAmmo === null
      ? "未登録"
      : String(group.remainingAmmo);

    const use = group.lastUsedTurn === turnNumber
      ? "このラウンドは使用済み"
      : group.lastUsedTurn === null
        ? "未使用"
        : `最終使用：ラウンド${group.lastUsedTurn}`;

   const equipmentStatus = group.destroyed
  ? "完全破損・修復不可"
  : group.damaged
    ? "損傷"
    : "正常";

lines.push(
  `${group.position} / ${name} / 第${group.groupIndex + 1}組`,
  `残弾：${ammo} / ${equipmentStatus} / ${use}`
);

  }

  if (equipmentState.unresolvedMountIndexes.length) {
    lines.push(
      `組数未登録の配置：${equipmentState.unresolvedMountIndexes.length}件`,
      "未登録の組数や残弾を自動補充することはありません。"
    );
  }

  return lines;
}

function getWeaponProfileDetailLines(unit) {
  if (unit.observationOwn !== true) return [];

  const report = store.getAttackEquipmentProfiles(
    unit.instanceId
  );

  const lines = [
    "【武器資料・接続確認】",
    "資料確認のみです。攻撃実行の許可ではありません。"
  ];

  lines.push(...report.issues);

  for (const profile of report.profiles) {
    if (profile.kind !== "weapon") continue;

    const projection = profile.projection
      ? profile.projection.standalone
        ? "R"
        : `${profile.projection.groups}·` +
          `${profile.projection.coinsPerGroup}R`
      : "未登録／未対応";

    const order = profile.pasOnly
      ? "PAS専用"
      : profile.maxOrder === null
        ? "未登録／未対応"
        : `次序${profile.maxOrder}以下`;

    lines.push(
      "",
      profile.label,
      `投射率：${projection}`,
      `完全投射時の消費弾数：${profile.fullAmmoCost ?? "未登録"}`,
      `使用段階：${order}`,
      `射距：${profile.range ?? "未登録"}` +
        ` / 相対射高：${profile.ceilingU ?? "未登録"}`,
      `威力：${profile.powerRule || "未登録"}` +
        ` / 穿深：${profile.penetration || "未登録"}`,
      `攻撃範囲：${profile.targetScope || "未登録"}`
    );

    for (const issue of profile.issues) {
      lines.push(`確認事項：${issue}`);
    }
  }

  return lines;
}



// Index only the current observer's projected markers. Rebuild with the SVG.
let previousCounters = new Map();
const displayedMarkers = new Map();
const shadowIds = new Set();
const activeMarkers = new Set();

function selectUnit(id,coverage=null) {
  selectedId = id;
  unitCards?.select(id);
  const scene = getRenderScene();
  const unit = scene.instances.find(u => u.instanceId === id);
  const group = scene.groups.find(g => g.id === unit?.groupId);
  coverageSelection = coverage??(group?.kind === 'cluster' ? {kind:'group',id:group.id} : {kind:'unit',id});
  renderWeaponCoverage();

  for (const marker of activeMarkers) marker.classList.remove("selected");
  activeMarkers.clear();
  if (!unit) {
    selectedId = "";
    $("unitInfo").textContent = "";
    clearSelectedUnitPanels();
    return;
  }

  syncSelectedUnitPanels(scene, unit);
  function highlight(member) {
    const marker = displayedMarkers.get(member.instanceId);
    if (!marker || activeMarkers.has(marker)) return;
    marker.classList.add("selected");
    activeMarkers.add(marker);
  }
  highlight(unit);
  // A shadow or class-only contact must never reveal other members.
  if (unit.observationLevel === "identified" && group?.kind === "cluster") {
    for (const member of scene.instances) {
      if (member.groupId === group.id) highlight(member);
    }
  }

  if (unit.observationLevel !== "identified") {
    $("unitInfo").textContent =
      unit.observationLevel==="classified"?unit.name+" · 種別判明（再確認待ち）":"未識別の影です。名称・性能・損傷状態は確認できません。";
    return;
  }


  let info = [
    getFlagshipDisplayName(unit),
    `色陣営：${getFactionName(unit.faction)}`,
    `作戦関係：${SIDE_LABELS[unit.side] ?? "不明"}`,
    `体型：${unit.sizeLevel}`,
    `耐性：${unit.currentHp} / ${unit.snapshot.maxHp}`,
    `位置：X ${unit.x} / Y ${unit.y} / Z ${unitHeight(unit,getRenderScene().terrain)}`,
    `方位：${unit.heading}°`,
    "観察専用です。自由な位置・生命・性能編集はできません。"
  ].join("\n");


  
  if (unit.branch === "navy") {
    info +=
      "\n\n【艦船性能・推演状態】\n" +
      getShipDetailLines(unit, scene.environment).join("\n");
  }

  if(hasAircraftTemplate(unit))info +="\n\n【航空機性能・状態】\n"+aircraftDetailLines(unit, scene.turn.number).join("\n");
  if(unit.armyState)info +="\n\n"+armyDetails(unit).join("\n");
  if (unit.branch === "building") info += "\n\n" + buildingDetailLines(unit).join("\n");

  const combatLines = getOwnCombatDetailLines(
    unit,
    scene.turn?.number
  );

  if (combatLines.length) {
    info +=
      "\n\n" + combatLines.join("\n");
  }

   const weaponProfileLines = getWeaponProfileDetailLines(unit);

  if (weaponProfileLines.length) {
    info +=
      "\n\n" + weaponProfileLines.join("\n");
  }
  $("unitInfo").textContent = info;
}

const coverageLegend=document.createElement('details');coverageLegend.open=true;coverageLegend.className='weapon-coverage-legend';coverageLegend.dataset.toolCategory='units';const coverageTitle=document.createElement('summary');coverageTitle.textContent='選択ユニットの武器射界';const coverageList=document.createElement('p');coverageLegend.append(coverageTitle,coverageList);document.querySelector('aside').append(coverageLegend);
function renderWeaponCoverage(){
 if(!store)return;const {records,issues}=drawWeaponCoverage($('unitLayer'),getRenderScene(),project,coverageSelection);coverageLegend.hidden=!records.length&&!issues.length;coverageList.replaceChildren();
 // Fade the origin of the rays, never the actual limits of a sector.
 // Large formations keep the batched overlay; no filter is applied per unit.
 if(coverageSelection?.kind==='unit'&&records.some(r=>r.half<180&&r.range>0)){
  const layer=$('unitLayer').querySelector('.weapon-coverage-overlay');
  const defs=svgNode('defs',{},layer);
  // Read the cached root matrix before touching newly added geometry.
  // During a composited gesture the real screen matrix also includes zoom.
  const scale=layout.valid&&!plane.style.transform&&!tacticalCamera()
    ? layout.read().matrix.a*view.scale : layer.getScreenCTM()?.a||1;
  const gradients=new Map();
  const polygons=layer.querySelectorAll('polygon');
  records.forEach((r,i)=>{
   if(r.half>=180||!polygons[i]||r.range<=0)return;
   const center=project(r.x,r.y,r.z);
   const radius=Math.min(133/scale,r.range*.28);
   const key=r.color+'/'+radius;
   if(!gradients.has(key)){
    const id='coverage-ink-'+i;
    const paint=svgNode('radialGradient',{id,gradientUnits:'userSpaceOnUse',cx:center.x,cy:center.y,r:radius},defs);
    for(const [offset,alpha] of [[0,0],[.51,0],[1,1]])
      svgNode('stop',{offset,'stop-color':r.color,'stop-opacity':alpha},paint);
    gradients.set(key,id);
   }
   polygons[i].setAttribute('stroke','url(#'+gradients.get(key)+')');
  });
 }
 for(const r of records){const row=document.createElement('div');row.style.color=r.color;row.textContent=`● ${r.name} / ${r.position} / 射距${r.range}${r.pas?'（PAS自動）':''}${r.available?'':'（使用不可）'}`;coverageList.append(row);}
 for(const issue of issues){const row=document.createElement('div');row.textContent='△ '+issue;coverageList.append(row);}
 const note=document.createElement('small');note.textContent='同高度での射程・水平射界です。実射では高度差・地形・識別・弾薬を再判定します。';coverageList.append(note);
}
function selectCoverage(ref){
  if(!ref?.id)return;
  const unit=getRenderScene().instances.find(u=>ref.kind==='unit'?u.instanceId===ref.id:u.groupId===ref.id);
  if(unit)return selectUnit(unit.instanceId,ref);
  coverageSelection=ref;
  renderWeaponCoverage();
}
document.addEventListener('tactical-unit-selection',event=>selectCoverage(event.detail));
document.addEventListener('formation-select',event=>selectCoverage({kind:'group',id:event.detail}));
let supportHighlightId = "", selectSupportProvider;
document.addEventListener("support-provider-select",({detail})=>{
  if(detail===supportHighlightId)return;
  supportHighlightId=detail;
  selectSupportProvider?.(detail);
});
function drawMap(refreshSelection=false) {
  zoomCamera.finish();
  panRest.finish();
  if(drag?.cached)finishCachedPan();
  const scene = getRenderScene();
  const terrain = scene.terrain;

  const unitLayer = $("unitLayer");
  tactical?.queue(true);
  forecast?.render();

  renderSimulationTerrain(
    terrain,
    terrainColorVisible
  );



  drawMapAxes(
    $("axesLayer"),
    terrain,
    axesVisible
  );
  renderDistanceGrid();

  displayedMarkers.clear();
  shadowIds.clear();
  activeMarkers.clear();
  const nextCounters = new Map();
  const backdrop = document.createDocumentFragment();
  const pending = document.createDocumentFragment();
  drawLastContacts(backdrop,scene.lastContacts,project);
  selectSupportProvider=drawSupportOverlay(backdrop,scene,project,supportHighlightId);
  drawFlightMissions(backdrop,scene,project);
  drawBallisticOverlay(backdrop,scene,project);
  drawVisualSupport(backdrop,scene,project);
  const compactIds=drawFormationViews(backdrop,scene,project,id=>{
    document.dispatchEvent(new CustomEvent('formation-select',{detail:id}));
  });

  // Range sectors, mission paths and contacts precede the actual counters.
  while(unitLayer.firstChild&&!unitLayer.firstChild.chartUnit)unitLayer.firstChild.remove();
  unitLayer.insertBefore(backdrop,unitLayer.firstChild);
  if(!refreshSelection)renderWeaponCoverage();

  function spatialState(unit) {
    if (unit.x == null || unit.y == null) {
      return {
        valid: false,
        reason: "未配置です。"
      };
    }

    const sample = sampleTerrain(
      terrain,
      unit.x,
      unit.y
    );

    const height = heightAt(unit, sample);

    return {
      valid: sample.inside && Number.isFinite(height),
      height
    };
  }

  // 恢复集群合并显示。
  // 集群仍保留独立成员，代理图标不改变成员数据。
   // 沉船单独显示，不参与集群合并。
  // 场景已经经过观察权限过滤，未发现的沉船不会在这里出现。
  const wrecks = scene.instances.filter(
    unit => unit.shipState?.status === "sunk"
  );

  const otherUnits = scene.instances.filter(
    unit => unit.shipState?.status !== "sunk"
  );

  // 若集群含有已显示的沉船，存活成员也暂时按单体显示。
  // 不修改实际编队归属或保存数据。
  const groupsWithWrecks = new Set(
    wrecks.map(unit => unit.groupId).filter(Boolean)
  );

  const displayGroups = scene.groups.filter(group =>
    !group.formation?.overview && (group.kind !== "cluster" || (!groupsWithWrecks.has(group.id) && (!compactIds.size || !formationMembers(scene,group.id).some(unit=>compactIds.has(unit.instanceId)))))
  );

  const displayUnits = [
    ...getDisplayUnits(
      otherUnits,
      displayGroups,
      terrain,
      spatialState
    ),
    ...wrecks
  ];


  const ringCache=new Map();
  for (const unit of displayUnits) {
    const spatial = spatialState(unit);

    if (!spatial.valid) continue;

    const height = spatial.height;
    const position = project(unit.x, unit.y, height);
    const labelHeight = unit.labelHeight ?? 65;

    const selected =
      unit.instanceId === selectedId ||
      unit.clusterMembers?.some(
        member => member.instanceId === selectedId
      );

    const name=getFlagshipDisplayName(unit);
    const members=unit.clusterMembers??[unit];
    const rosterSelected=members.some(m=>roster?.selected.has(m.instanceId));
    const own=members.filter(m=>m.observationOwn===true&&m.observationLevel==='identified');
    const flags=[];
    if(own.some(m=>m.equipmentState?.groups?.some(g=>g.damaged||g.destroyed)))flags.push('設備損傷');
    if(own.some(m=>m.supportLocked||m.shipState?.rescueTaskId!=null))flags.push('任務中');
    const statusText=flags.join(' / ');
    const aircraftTimer=aircraftTimerDisplay(unit);
    const transient=compactIds.has(unit.instanceId)||pulses.has(unit.instanceId)||
      tacticalCamera();
    const appearance=counterAppearance(unit,height,name,statusText,aircraftTimer,transient,getVerticalExaggeration());
    if(unit.branch==='navy'&&unit.snapshot?.naval?.kind==='air'&&unit.observationLevel==='identified'&&unit.shipState?.status!=='sunk'){
      shadowIds.add(unit.instanceId);
    }
    const old=previousCounters.get(unit.instanceId);
    if(old&&sameFields(old.appearance,appearance)){
      old.chartUnit=unit;
      old.classList.toggle('selected',!!selected);
      old.classList.toggle('roster-selected',rosterSelected);
      if(selected)activeMarkers.add(old);
      displayedMarkers.set(unit.instanceId,old);
      nextCounters.set(unit.instanceId,old);
      continue;
    }
    const group = svgNode("g", {
      class: `unit ${unit.observationLevel==="identified"?unit.side:"unknown"}${selected?" selected":""}${rosterSelected?" roster-selected":""}`,
      transform: `translate(${position.x} ${position.y})`,
      tabindex: 0,
      role: "button",
      "aria-label": name,
      "data-instance-id": unit.instanceId
    }, pending);
    group.appearance=appearance;
    nextCounters.set(unit.instanceId,group);
    signalMark(group,pulses.get(unit.instanceId),position,project,performance.now());
    group.chartUnit=unit;group.chartHeight=height;
    displayedMarkers.set(unit.instanceId, group);
    for (const member of unit.clusterMembers ?? []) displayedMarkers.set(member.instanceId, group);
    if (selected) activeMarkers.add(group);
    group.rosterMembers = members.map(member => member.instanceId);
    // 航空机到海平面的高度参考线。
    if (unit.branch === "air" || (tacticalCamera() && height!==0 && ['navy','special'].includes(unit.branch))) {
      const seaPosition = project(unit.x, unit.y, 0);
      const seaOffset = seaPosition.y - position.y;

      svgNode("line", {
        x1: 0,
        y1: 0,
        x2: 0,
        y2: seaOffset,
        class: "altitude-reference"
      }, group);

      svgNode("circle", {
        cx: 0,
        cy: seaOffset,
        r: 3,
        class: "altitude-foot"
      }, group);

      const altitudeLabel = svgNode("text", {
        x: 8,
        y: seaOffset / 2,
        class: "altitude-label"
      }, group);

      altitudeLabel.textContent = (height<0?"深度 ":"高度 ")+Math.abs(height)+" u";
    }

    // 名称定位线，与航空高度参考线分开。
    svgNode("line", {
      x1: 0,
      y1: 0,
      x2: 0,
      y2: -labelHeight,
      class: "unit-stem"
    }, group);

    // 使用自定义模式原版图标，不再另写简化多边形。
        let scale;

    if (unit.observationLevel !== "identified") {
      contactMark(group,unit);
      scale = 1;
    } else {
      district(group,unit,height,project,view.scale);
      const ring=ringCache.get(unit.sizeLevel)??Array.from({length:40},(_,i)=>{
        const a=i*Math.PI/20,r=6+2*(unit.sizeLevel||1);
        const v=project(unit.x+r*Math.cos(a),unit.y+r*Math.sin(a),height);
        return (v.x-position.x)+','+(v.y-position.y);
      });
      ringCache.set(unit.sizeLevel,ring);
      svgNode('polygon',{points:ring.join(' '),class:'focus-ring'},group);
      scale = drawUnitIcon(unit, group);
      // Fire, flooding and smoke are screen-space indicators in map-lens.
      if (unit.shipState?.status === "sunk") {
        for (const [x1, y1, x2, y2] of [
          [-8, -8, 8, 8],
          [-8, 8, 8, -8]
        ]) {
          svgNode("line", {
            x1, y1, x2, y2,
            stroke: "currentColor",
            "stroke-width": 1.5,
            "vector-effect": "non-scaling-stroke"
          }, group);
        }

        group.setAttribute("opacity", "0.65");
      }
    }


    svgNode("circle", {
      cx: 0,
      cy: -labelHeight,
      r: 2,
      class: "unit-dot"
    }, group);

    const label = svgNode("text", {
      x: 7,
      y: -labelHeight + 4
    }, group);

  label.setAttribute("class","ship-name");
    label.textContent = name;
    const ace=(unit.clusterMembers??[unit]).find(p=>p.aircraftState?.acePilot&&p.aircraftState.status!=='destroyed'||p.acePilotMarker);if(ace){const mark=svgNode('tspan',{fill:'#ffd674','font-weight':'900',dx:8},label);mark.textContent='ACE';const title=svgNode('title',{},mark);title.textContent=ace.aircraftState?.acePilotName??ace.acePilotMarker;}
    if(aircraftTimer){const timer=svgNode('tspan',{fill:aircraftTimer.color,'font-weight':'800',dx:8},label);timer.textContent=aircraftTimer.text;}
    if(statusText){
      const statusLabel=svgNode('text',{x:7,y:-labelHeight+18,class:'unit-status-label'},group);
      statusLabel.textContent=statusText;
    }

    svgNode("circle", {
      cx: 0,
      cy: 0,
      r: 17 * scale,
      class: "hit-area"
    }, group);

    if (compactIds.has(unit.instanceId)) {
      compactFormationIcon(group, unit);
    }

    group.addEventListener('click',pickCounter);
    group.addEventListener('keydown',pickCounter);
  }
  commitCounters(unitLayer,previousCounters,nextCounters);
  previousCounters=nextCounters;
  svg.dispatchEvent(new Event('chartunitsupdated'));
}

function pickCounter(event){
  if(event.type==='keydown'){
    if(event.key!=='Enter'&&event.key!==' ')return;
    event.preventDefault();
  }
  selectUnit(event.currentTarget.chartUnit.instanceId);
}

// Pan the composited SVG between view-window boundaries. Clipped nodes have
// a 180px margin in map-lens. Always rebase before that margin runs out.
function finishCachedPan(){
  if(!drag?.cached)return;
  drag.cached=false;
  if(drag.frame!=null)cancelAnimationFrame(drag.frame);
  plane.classList.remove('in-flight');
  plane.style.removeProperty('transform');
  paintCamera();
}
// No clipping, grid, or window update may be postponed. In particular a
// freshly exposed part of a large map must start sampling right away.
function canCoast(){
  return layout.valid && !gridVisible && !svg.chartClipped && !tacticalCamera() &&
    renderedTerrain?.cols<=129 && renderedTerrain.rows<=129 &&
    displayedMarkers.size<128;
}
function paintCamera() {
  const started=performance.now();
  tactical?.queue();
  const transform = `translate(${view.x} ${view.y}) scale(${view.scale})`;
  if (viewport.getAttribute("transform") !== transform) {
    viewport.setAttribute("transform", transform);
    cameraSample('viewport',performance.now()-started);
  }
}
function settleCamera() {
  const started = performance.now();
  if(panRest.take())plane.style.removeProperty('transform');
  zoomCamera.cancel();
  finishCachedPan();
  clearTimeout(cameraSettleTimer);
  if (terrainRenderFrame !== null) cancelAnimationFrame(terrainRenderFrame);
  terrainRenderFrame = null;
  paintCamera();
  cameraPreview.still();
  if (store) {
    renderSimulationTerrain(getRenderScene().terrain, terrainColorVisible);
    if(gridVisible)renderDistanceGrid();
  }
  svg.classList.remove("camera-moving");
  cameraSample("settle",performance.now()-started);
}
function updateView(interacting = false) {
  if (!interacting) return settleCamera();
  svg.classList.add("camera-moving");
  if (terrainRenderFrame === null) terrainRenderFrame = requestAnimationFrame(() => {
    terrainRenderFrame = null;
    paintCamera();
  });
  clearTimeout(cameraSettleTimer);
  if (!drag) cameraSettleTimer = setTimeout(settleCamera, 160);
}

function fitMap() {
  const terrain = getRenderScene().terrain;
  const highest = terrainMaximumHeight(terrain);

  const points = [];

  for (const x of [-terrain.width / 2, terrain.width / 2]) {
    for (const y of [-terrain.height / 2, terrain.height / 2]) {
      points.push(project(x, y, 0));
      points.push(project(x, y, highest));
    }
  }

  // 同时考虑空中和水下单位，避免初始视角将其裁掉。
  for (const unit of getRenderScene().instances) {
    const p = project(unit.x, unit.y, unitHeight(unit, terrain));
    points.push(p, { x: p.x, y: p.y - (unit.labelHeight ?? 65) });
  }

  const minX = Math.min(...points.map(p => p.x));
  const maxX = Math.max(...points.map(p => p.x));
  const minY = Math.min(...points.map(p => p.y));
  const maxY = Math.max(...points.map(p => p.y));

  view.scale = Math.max(0.01, Math.min(
    8,
    900 / Math.max(1, maxX - minX),
    550 / Math.max(1, maxY - minY)
  ));

  view.x = 500 - (minX + maxX) / 2 * view.scale;
  view.y = 325 - (minY + maxY) / 2 * view.scale;
  view.fullExtent={x:view.x,y:view.y,scale:view.scale};

  updateView();
}

const draftActorPicker = createFleetUnitSelector($("attacker"), {
  label:"行動側の編隊", wholeGroups:true, encodeUnit:id=>JSON.stringify({kind:"unit",id})});
$("attacker").parentElement.querySelector("span").textContent = "行動側の単艦";
$("attacker").parentElement.before(draftActorPicker.field);
const draftTargetPicker = createFleetUnitSelector($("target"), {
  label:"目標側の編隊", wholeGroups:true, encodeUnit:id=>JSON.stringify({kind:"unit",id})});
$("target").parentElement.querySelector("span").textContent = "目標側の単艦";
$("target").parentElement.before(draftTargetPicker.field);

function refillEntities(scene) {
  $("unitInfo").textContent = "";
  if (!scene.instances.some(unit => unit.instanceId === selectedId)) {
    selectedId = "";unitCards?.select("");
    clearSelectedUnitPanels();
  }
  const identified = scene.instances.filter(u=>u.observationLevel==="identified");
  draftActorPicker.sync(scene,identified.filter(u=>u.side===scene.controls.observationSide));
  draftTargetPicker.sync(scene,identified);
}


function requestFromForm() {
  if (!$("attacker").value || !$("target").value) {
    throw new Error("行動側と目標側を選択してください。");
  }

  return {
    attacker: JSON.parse($("attacker").value),
    target: JSON.parse($("target").value),
    actionType: $("actionType").value,
    note: $("note").value
  };
}

function actorText(actor) {
  return [
    `${actor.name}（${actor.members.length} 個体）`,
    ...actor.members.map(unit =>
      `・${unit.name} / 耐性 ${unit.currentHp}` +
      ` / X ${unit.x}, Y ${unit.y} / Z ${unitHeight(unit,getRenderScene().terrain)}`
    )
  ].join("\n");
}

function invalidatePreview() {
  draftPreview = null;
  $("preview").textContent = "";
}

function renderHistory(scene) {
  $("history").replaceChildren();

  $("history").append(node(
    "p",
    `草案記録：${scene.actions.length} 件`
  ));

  for (const record of scene.actions.slice(-30).reverse()) {
    const details = node("details");

    details.append(node(
      "summary",
      `${record.actionType}：` +
      `${record.attacker.name} → ${record.target.name}`
    ));

    const text = node("p", [
      `日時：${new Date(record.createdAt).toLocaleString()}`,
      "状態：草案 / 未実行",
      "",
      "【行動側】",
      actorText(record.attacker),
      "",
      "【目標側】",
      actorText(record.target),
      "",
      `メモ：${record.note}`,
      `裁定：${record.ruling.reason}`
    ].join("\n"));

    text.className = "note";

    details.append(text);
    $("history").append(details);
  }
}

let groupRows;
function renderGroups(scene) {
  const rows=groupRosterRows(scene,getFlagshipDisplayName);
  if(unchangedRows(groupRows,rows))return;
  const fragment=document.createDocumentFragment();
  appendRoster(fragment,rows,([id,groupName,kind,count,text])=>{
    const card = node("details");
    card.append(node('summary',
      `${groupName} / ${kind==='cluster'?'集群':'編隊'} / ${count} 個体`));
    if(count){
      const names=node('p',text);
      names.className='note';
      card.append(names);
    }else card.append(node('p','メンバーなし'));

    card.append(
      button("名称変更", async () => {
        const name = prompt("編隊名", groupName);

        if (name === null) return;

        await store.renameGroup(id, name);
        show("編隊名を変更しました。");
      }),

      button("編隊を解除", async () => {
        if (!await confirmOrder('disband',
          `「${groupName}」を解除しますか？個体は削除されません。`
        )) return;

        await store.dissolveGroup(id);
        show("編隊を解除しました。個体は保持されています。");
      })
    );

    return card;
  },43);
  $("groups").replaceChildren(fragment);
  groupRows=rows;
}

let listRows,memberRows;
const unitEntries=new Map();
// Let the browser defer layout of off-screen rows. Keep the original inputs
// and buttons live for search, selection, keyboard access and form submission.
function appendRoster(parent,rows,render,lineHeight){
  const blockSize=24;
  for(let i=0;i<rows.length;i+=blockSize){
    const block=rows.length<=blockSize?parent:node('div');
    const end=Math.min(i+blockSize,rows.length);
    if(block!==parent){
      block.style.contentVisibility='auto';
      block.style.containIntrinsicBlockSize='auto '+(end-i)*lineHeight+'px';
      parent.append(block);
    }
    for(let j=i;j<end;j++)block.append(render(rows[j]));
  }
}
function renderUnitList() {
  const scene=getRenderScene();
  const branchFilter=$('branchFilter').value,sideFilter=$('sideFilter').value;
  const rows=[];
  for(const unit of scene.instances){
    const branch=unit.snapshot?.special?'special':unit.branch;
    if((branchFilter&&branch!==branchFilter)||(sideFilter&&unit.side!==sideFilter))continue;
    const title=unit.observationLevel!=='identified'?unit.name:
      `${getFlagshipDisplayName(unit)} / 体型 ${unit.sizeLevel} / 耐性 ${unit.currentHp}`;
    rows.push([unit.instanceId,branch,unit.side,title]);
  }
  const count=`表示 ${rows.length} / 全 ${scene.instances.length} 個体`;
  if($('unitCount').textContent!==count)$('unitCount').textContent=count;
  if(listRows&&listRows.length===rows.length&&rows.every(([id,b,s],i)=>
    id===listRows[i][0]&&b===listRows[i][1]&&s===listRows[i][2])){
    rows.forEach(([id,,,title],i)=>{
      if(title!==listRows[i][3]&&unitEntries.has(id))unitEntries.get(id).textContent=title;
    });
    listRows=rows;
    return;
  }
  listRows=rows;
  unitEntries.clear();
  const fragment=document.createDocumentFragment();
  for(const [branch,branchLabel] of Object.entries(BRANCH_LABELS)){
    const members=rows.filter(r=>r[1]===branch);
    if(!members.length)continue;
    const section=node('details');
    section.open=true;
    section.append(node('summary',`${branchLabel}（${members.length}）`));
    for(const [side,sideLabel] of Object.entries(SIDE_LABELS)){
      const subset=members.filter(r=>r[2]===side);
      if(!subset.length)continue;
      const group=node('details');
      group.open=true;
      group.append(node('summary',`${sideLabel}（${subset.length}）`));
      appendRoster(group,subset,([id,,,title])=>{
        const entry=button(title,()=>selectUnit(id));
        entry.className='unit-entry';
        unitEntries.set(id,entry);
        return entry;
      },53);
      section.append(group);
    }
    fragment.append(section);
  }
  $('units').replaceChildren(fragment);
}

function renderMembers(scene){
  const panel=$('members');
  const rows=scene.instances.filter(u=>u.side===scene.controls.observationSide)
    .map(u=>[u.instanceId,getFlagshipDisplayName(u)]);
  if(unchangedRows(memberRows,rows)){
    // A new state clears draft membership choices, just as rebuilding did.
    for(const input of panel.querySelectorAll('input:checked'))input.checked=false;
    return;
  }
  const fragment=document.createDocumentFragment();
  appendRoster(fragment,rows,([id,name])=>{
    const label=node('label'),check=node('input');
    label.className='member-entry';check.type='checkbox';check.value=id;
    label.append(check,node('span',name));
    return label;
  },30);
  panel.replaceChildren(fragment);
  memberRows=rows;
}

function renderEnvironment(scene) {
  const environment = normalizeEnvironment(scene.environment);
  const lighting = applySceneLighting(plane.closest(".simulation-map-panel"), $("sceneAtmosphereLayer"), scene.terrain, environment.time, environment.weather, forecast?.enabled() ?? true);
  $("scenePeriodHint").textContent = lighting.label + (lighting.direction === "east" ? " · 東の空" : lighting.direction === "west" ? " · 西の空" : "");
  const recon = getReconConditions(environment);

  renderEnvironmentBadge(
    $("environmentBadge"),
    environment
  );

  forecast?.badge($("environmentBadge"),environment);
  $("environmentInfo").textContent = [
    `シナリオ時刻：${environmentTimeLabel(environment)} / ${recon.period.label}`,
    `基本天候：${recon.weather.label} / ${recon.weather.levelLabel}`,
    "時刻と天候は自定義シナリオから継承しています。",
    "",
    `偵察距離の時刻補正：−${recon.timePenalty}`,
    `偵察距離の天候補正：−${recon.weatherPenalty}`,
    ...['F','E～C','B','A','S','U'].map(g=>g+'級偵察：'+rangeLabel(g[0],recon)),
    "破線の？は最終確認位置です。移動した目標は確認の翌ラウンドまで、静止中は継続表示します。",
    `近距離識別：${recon.identificationRange}以下`,
    "発見には等級条件と地形遮蔽の判定も必要です。",
    "現在の観察陣営に応じて、地図と情報一覧を制限しています。"
  ].join("\n");

  $("turnInfo").textContent = [
    `ラウンド：${scene.turn?.number ?? 1}`,
        `段階：${({
      start: "ラウンド開始",
      movement: "移動段階",
      "order-5": "次序5",
      "order-4": "次序4",
      "order-3": "次序3",
      "order-2": "次序2",
      "order-1": "次序1",
      pas: "PAS",
      special: "特殊効果判定",
      end: "ラウンド終了"
    })[scene.turn?.phaseId] ?? "不明な段階"}`,

    "1ラウンド：30分"
  ].join("\n");
}


$("branchFilter").addEventListener("change", safely(renderUnitList));
$("sideFilter").addEventListener("change", safely(renderUnitList));

function renderDistanceGrid() {
  if (!store) return;
  const settings = drawDistanceGrid($("distanceGridLayer"), getRenderScene().terrain, {
    visible: gridVisible, view, box: svg.viewBox.baseVal,
    requested: $("gridSpacing").value, planes: $("gridPlanes").value
  });
  $("gridControls").hidden = !gridVisible;
  if (settings) $("gridReadout").textContent =
    `XY：${settings.step}格＝${settings.step / 5}km` +
    ($("gridPlanes").value === "xyz" ? ` / Z：${settings.zStep * 100}m` : "");
}
$("gridToggle").addEventListener("click", safely(() => {
  gridVisible = !gridVisible;
  $("gridToggle").setAttribute("aria-pressed", String(gridVisible));
  $("gridToggle").textContent = gridVisible ? "距離グリッドを非表示" : "距離グリッドを表示";
  renderDistanceGrid();
}));
for (const id of ["gridSpacing", "gridPlanes"]) $(id).addEventListener("change", safely(renderDistanceGrid));

$("axesToggle").addEventListener("click", safely(() => {
  axesVisible = !axesVisible;

  $("axesToggle").textContent = axesVisible
    ? "XYZ 軸を非表示"
    : "XYZ 軸を表示";

  $("axesToggle").setAttribute(
    "aria-pressed",
    String(axesVisible)
  );

  drawMap();
  if (selectedId) selectUnit(selectedId);

}));

$("colorToggle").addEventListener("click", safely(() => {
  terrainColorVisible = !terrainColorVisible;

  $("colorToggle").textContent = terrainColorVisible
    ? "輪郭表示に切替"
    : "地形着色に切替";
  $("mapStyleLabel").textContent = terrainColorVisible ? "標高カラー" : "輪郭表示";

  $("colorToggle").setAttribute(
    "aria-pressed",
    String(terrainColorVisible)
  );

  drawMap();
}));


function refresh() {
  const scene = getRenderScene();

  const label=$('title');
  if(label.dataset.forScene!==scene.name){
    const parts=scene.name.split(/\s+[／/]\s+/u);
    const place=document.createElement('span'), extra=document.createElement('small');
    place.textContent=parts.shift();place.className='station-place';
    extra.textContent=parts.concat('推演モード').join('　/　');
    label.replaceChildren(place,extra);label.title=scene.name;label.dataset.forScene=scene.name;
  }

  renderUnitList();
  renderEnvironment(scene);

  renderMembers(scene);

  refillEntities(scene);

  invalidatePreview();
  renderGroups(scene);
  renderHistory(scene);
  drawMap(!!selectedId);
  if(selectedId)selectUnit(selectedId,coverageSelection?.kind==='group'?coverageSelection:null);

}

$("createGroup").addEventListener("click", safely(async () => {
  const memberIds = [...$("members").querySelectorAll(
    "input:checked"
  )].map(control => control.value);

  if (!memberIds.length) {
    throw new Error("メンバーを選択してください。");
  }

  if (!await confirmOrder('create',
    "選択した個体を新しい編隊へ移しますか？" +
    "現在の所属から外れるため、元の集群表示が解除される場合があります。"
  )) return;

  await store.createGroup({
    name: $("groupName").value,
    kind: $("groupKind").value,
    memberIds
  });

  show("編隊を作成しました。生命と位置は変更していません。");
}));

$("previewAction").addEventListener("click", safely(() => {
  const request = requestFromForm();
  const preview = store.previewDraft(request);

  draftPreview = {
    requestKey: JSON.stringify(request),
    revision: preview.revision
  };

  $("preview").textContent = [
    "【行動側】",
    actorText(preview.attacker),
    "",
    "【目標側】",
    actorText(preview.target),
    "",
    preview.ruling.reason,
    "草案として保存できますが、参戦状態は変化しません。"
  ].join("\n");

  show("草案をプレビューしました。実行可否の裁定ではありません。");
}));

$("saveDraft").addEventListener("click", safely(async () => {
  const request = requestFromForm();

  if (
    !draftPreview ||
    draftPreview.requestKey !== JSON.stringify(request)
  ) {
    throw new Error("現在の内容を先にプレビューしてください。");
  }

  await store.saveDraft(request, draftPreview.revision);

  $("note").value = "";
  show("草案を保存しました。生命・位置・行動回数は変更していません。");
}));

for (const id of ["attacker", "target", "actionType", "note"]) {
  $(id).addEventListener("input", invalidatePreview);
  $(id).addEventListener("change", invalidatePreview);
}

$("back").addEventListener("click", () => {
  // 回到独立的自定义页面，不把推演状态写回编辑器。
  location.href = new URL("./index.html", import.meta.url).href;
});

$("fit").addEventListener("click", safely(fitMap));

$("export").addEventListener("click", safely(() => {
  const blob = new Blob(
    [store.exportJSON()],
    { type: "application/json;charset=utf-8" }
  );

  const url = URL.createObjectURL(blob);
  const link = node("a");

  link.href = url;
  link.download = "推演観察データ.json";

  document.body.append(link);
  link.click();
  link.remove();

  setTimeout(() => URL.revokeObjectURL(url), 1000);
  show(
  "現在の観察権限で公開されたJSONを書き出しました。" +
  "完全な保存データではなく、復元用には使用できません。"
);

}));

function screenPoint(event, matrix=panRest.active?layout.read().matrix:svg.getScreenCTM()) {
  const point = svg.createSVGPoint();
  const flat=chartInput(svg,event);
  point.x = flat.x;
  point.y = flat.y;

  return point.matrixTransform(matrix.inverse());
}

// 只有观察视角移动，没有单位拖放。
svg.addEventListener("wheel", event => {
  event.preventDefault();
  if(!event.deltaY)return;
  if(!drag){
    const {x,y}=chartInput(svg,event);
    if(zoomCamera.wheel({clientX:x,clientY:y,deltaY:event.deltaY}))return;
  }
  // Keep pointer capture and the original, untransformed screen matrix
  // while interleaving wheel ticks with a drag. The next pan frame folds
  // both deltas into the SVG once, then resumes compositor translation.
  const combined=drag?.cached && canCoast();
  if(drag?.cached && !combined)finishCachedPan();
  const point=combined?screenPoint(event,layout.read().matrix):screenPoint(event);
  const next=zoomView(view,point,event.deltaY<0?1.1:1/1.1,.01,8);
  if(next.scale===view.scale && combined)return;
  Object.assign(view,next);

  if (drag) {
    // A wheel event can arrive between two captured pointer moves.
    // The next delta must start at this zoomed position, not the pre-zoom view.
    drag.viewX = view.x; drag.viewY = view.y;
    drag.x = point.x; drag.y = point.y;
    if(combined){
      drag.clientX=event.clientX;drag.clientY=event.clientY;
      drag.flat=chartInput(svg,event);
      drag.dx=drag.dy=drag.offsetX=drag.offsetY=0;
      drag.zoomed=true;
      if(drag.frame==null)drag.frame=requestAnimationFrame(panFrame);
      return;
    }
  }
  updateView(true);
}, { passive: false });

let drag = null;

// Restore the SVG's own coordinates before picking, giving a command,
// measuring a changed viewport or entering another mode.
const panEvents=new AbortController();
const panCapture={capture:true,signal:panEvents.signal};
registerPageDisposer(()=>panEvents.abort());
for(const name of ['keydown','contextmenu','blur','pagehide'])
  window.addEventListener(name,panRest.finish,panCapture);
window.addEventListener('pointerdown',e=>{
  if(e.button!==0||!svg.contains(e.target)||e.target.closest('[role="button"],.unit,.ml-pile,.ml-tag'))
    panRest.finish();
},panCapture);

svg.addEventListener("pointerdown", event => {
  if (event.button !== 0 || event.target.closest('[role="button"]')) {
    return;
  }

  if(drag)return;
  if(terrainRenderFrame!==null||svg.classList.contains("camera-moving"))settleCamera();
  const started=performance.now(),{matrix,rect}=layout.read();
  const point=screenPoint(event,matrix),factor=matrix.a;
  const carry=panRest.take();
  cameraSample("panMatrix",performance.now()-started);
  drag = {
    factor,cached:factor>0&&!matrix.b&&!matrix.c&&factor===matrix.d,reach:focusGutter(rect),
    flat:chartInput(svg,event),
    clientX:event.clientX,clientY:event.clientY,offsetX:-(carry?.x??0),offsetY:-(carry?.y??0),
    dx:0,dy:0,
    id: event.pointerId,
    x: point.x,
    y: point.y,
    viewX: view.x,
    viewY: view.y
  };

  if (!trialFrame || event.isTrusted) svg.setPointerCapture(event.pointerId);
});

function panFrame() {
  drag.frame=null;
  const started=performance.now();
  const dx=drag.dx-drag.offsetX,dy=drag.dy-drag.offsetY;
  if(!plane.classList.contains('in-flight')){
    cameraPreview.moving();
    plane.classList.add('in-flight');
  }
  const reach=svg.chartClipped?Math.min(132,drag.reach):drag.reach;
  if(drag.zoomed||Math.max(Math.abs(dx),Math.abs(dy))>reach){
    drag.zoomed=false;
    drag.offsetX=drag.dx;drag.offsetY=drag.dy;
    plane.style.removeProperty('transform');
    paintCamera();
  }else {
    plane.style.transform='translate3d('+dx+'px,'+dy+'px,0)';
  }
  cameraSample('panFrame',performance.now()-started);
}

svg.addEventListener("pointermove", event => {
  if (!drag || drag.id !== event.pointerId) return;

  if(drag.cached){
    const pos=chartInput(svg,event),x=pos.x-drag.flat.x,y=pos.y-drag.flat.y;
    view.x=drag.viewX+x/drag.factor;view.y=drag.viewY+y/drag.factor;
    drag.dx=x;drag.dy=y;
    // Coalesce input, never coordinates. A release before this frame still
    // settles the exact last position from view.
    if(drag.frame==null)drag.frame=requestAnimationFrame(panFrame);
    return;
  }
  const point = screenPoint(event);

  view.x = drag.viewX + point.x - drag.x;
  view.y = drag.viewY + point.y - drag.y;

  updateView(true);
});

function endDrag(event) {
  if (!drag || drag.id !== event.pointerId) return;

  if(drag.cached && event.type==='pointerup' && canCoast()){
    // Deliver the last point even if pointerup precedes the scheduled frame.
    if(drag.frame!=null){cancelAnimationFrame(drag.frame);panFrame()}
    const dx=drag.dx-drag.offsetX,dy=drag.dy-drag.offsetY;
    drag=null;
    plane.classList.remove('in-flight');
    if(dx||dy){
      panRest.park(dx,dy);
      cameraSample('panPark',0);
    }else{
      plane.style.removeProperty('transform');
      settleCamera();
    }
  }else{
    finishCachedPan();
    drag = null;
    settleCamera();
  }

  if (svg.hasPointerCapture(event.pointerId)) {
    svg.releasePointerCapture(event.pointerId);
  }
}

svg.addEventListener("pointerup", endDrag);
svg.addEventListener("pointercancel", endDrag);
svg.addEventListener("lostpointercapture", () => {
  finishCachedPan();
  if(drag)settleCamera();
  drag = null;
});

registerPageDisposer(mountReliefControls($('axesToggle').parentElement, {
  canChange:()=>!drag,
  onChange(){if(store)drawMap();}
}));

// Only the settings dialog's own same-origin frame may start a temporary run.
const trialFrame = new URLSearchParams(location.search).get("benchmark")==="strait" &&
  window.frameElement?.id==="benchmarkFrame" ? window.frameElement : null;
const notifyTrial = detail => trialFrame?.dispatchEvent(new CustomEvent("ama-benchmark",{detail}));
const finishDeployment=trialFrame ? null : receiveDeployment();
try {
  if (window.amaMapStart?.error) throw new Error(window.amaMapStart.error);
  const id = new URL(location.href).searchParams.get("id");

  if (!id && !trialFrame) {
    throw new Error("自定義モードから推演を開始してください。");
  }

  const arrival=trialFrame ? null : consumeArrival();
  store = withPhaseThoughts(trialFrame ? await openBenchmarkSimulation() : await openSimulation(id));
  if (!trialFrame) {
    registerPageDisposer(mountSaveIndicator(store));
    registerPageDisposer(mountSimulationSaveUI({store,parent:document.querySelector('header')}));
  }

// 开场关闭前，不挂载战斗操作面板，也不绘制战场单位。
// 模块支持顶层await，当前HTML已使用type="module"。
if(finishDeployment)describeDeployment(store.getSceneSnapshot());
const introduction=showCampaignIntro(store.getSceneSnapshot().campaignIntro ?? {});
// A campaign introduction is interactive. Release the camera to this first
// screen instead of waiting for the click needed to finish mounting the map.
if(document.querySelector('.campaign-intro'))finishDeployment?.(true);
await introduction;

mountSimulationRulebook(store);
registerPageDisposer(mountFormationEditor(store,document.querySelector('aside')));
registerPageDisposer(mountFormationAttackUI(store,document.querySelector('aside'),()=>roster?.selected));

  roster = mountFormationBoard(store,{
    inspect(unit){if(!unit.aviationStored && unit.aircraftState?.status!=="destroyed")selectUnit(unit.instanceId);},
    highlight(ids){
      for(const node of $("unitLayer").querySelectorAll("[data-instance-id]")){
        const members=node.rosterMembers??[node.dataset.instanceId];
        node.classList.toggle("roster-selected",members.some(id=>ids.has(id)));
      }
      document.dispatchEvent(new Event("roster-selection-change"));
    }
  });
  registerPageDisposer(roster.dispose);
  mountSimulationFeatures(store, {unitHeight,deck,selectUnit,svg,viewport,view,project,screenPoint,roster});
registerPageDisposer(mountSupportBoard(store, [mountSupportUI, mountFieldSupportUI, mountElectronicWarfareUI, mountVisualSupportUI, mountTransportUI]));
registerPageDisposer(mountAviationUI(store));
registerPageDisposer(mountAttackUI(store,deck));
registerPageDisposer(mountAirCombatUI(store));
registerPageDisposer(mountSimulationWorkflow(store));
// Translate only the untouched initial label. Never rewrite a player-entered name.
$("groupName").defaultValue = interfaceText($("groupName").defaultValue);
registerPageDisposer(mountToolNavigation(store,document.querySelector("aside"),"simulation"));
registerPageDisposer(mountViewSettings(document.querySelector(".toolbar"),[$("renderSettings"),$("axesToggle"),$("gridToggle"),$("colorToggle"),document.querySelector(".relief-control")]));

registerPageDisposer(store.subscribe(() => {
  const before=renderSceneCache;
  renderSceneCache = null;
  trackMovement(before,getRenderScene());
  pulses=limitSignals(transitions(before,getRenderScene(),performance.now()),tiers[qualityTier()].signals);
  refresh();
}));



  forecast=mountForecast(svg,getRenderScene,()=>{
    const {terrain,environment} = getRenderScene();
    applySceneLighting(plane.closest(".simulation-map-panel"), $("sceneAtmosphereLayer"), terrain, environment.time, environment.weather, forecast.enabled());
    tactical?.queue();
  });
  registerPageDisposer(forecast.destroy);
  tactical=mountTacticalView({svg,view,observedScene:()=>store.getSceneSnapshot(),weatherEnabled:forecast.enabled,scene:getRenderScene,unitHeight,show});
  registerPageDisposer(tactical.dispose);
  registerPageDisposer(mountEngagementCamera({
    svg,plane,layout,view,project,
    available:()=>!drag&&!tacticalCamera()&&!$('gazeReceiver')?.open,
    animate:()=>intensity()>0,
    prepare(){zoomCamera.finish();panRest.finish()},
    moving:cameraPreview.moving,rebase:paintCamera,commit:settleCamera
  }));
  refresh();
  fitMap();
  registerPageDisposer(mountBattleReportUI(store));
  unitCards=mountCards(store,{svg,deck,select:selectUnit,height:u=>unitHeight(u,store.getSceneSnapshot().terrain),
    locate(u,height){const pt=project(u.x,u.y,height);view.x=425-pt.x*view.scale;view.y=325-pt.y*view.scale;updateView()}});
  registerPageDisposer(unitCards.destroy);
  registerPageDisposer(mountLens({store,svg,viewport,view,cards:unitCards,height:(u,s)=>unitHeight(u,s.terrain),project,updateView,roster,selectUnit,
    stationaryFrame:()=>canCoast()?layout.read():null}));
  registerPageDisposer(mountFleetStatusUI(store,{onSelect:id=>{selectUnit(id);unitCards.show(id)}}));
  registerPageDisposer(mountCommandDeck(store,{deck,svg,screenPoint,view,roster,selectUnit,selected:()=>selectedId}));
  registerPageDisposer(mountGoals(store,rows=>showResult(store,rows,unitHeight)));
  registerPageDisposer(mountGlassDeck());
  registerPageDisposer(mountGlass({store,svg,viewport,getDrag:()=>drag,selectUnit,unitCards,deck}));
  registerPageDisposer(mountChartSurface(svg,$("glassCurve")));
  registerPageDisposer(mountTides({svg,viewport,plane,store,project,unitHeight,
    scene:getRenderScene,markers:displayedMarkers,shadowIds,wakes,forecast,output:chartOutput}));
  registerPageDisposer(mountLensRim());
  registerPageDisposer(mountLensPanels());
  registerPageDisposer(mountCommands());
  registerPageDisposer(mountStationGlass());
  registerPageDisposer(mountContact());
  registerPageDisposer(mountSky({view,viewport,plane,project,scene:getRenderScene}));
  registerPageDisposer(mountAidSight({store,svg,viewport,selectUnit,unitCards}));
  registerPageDisposer(mountSight({store,svg,viewport,selectUnit,deck}));
  // Recover missing catalogue views in the background, including contacts
  // identified mid-battle. Never request geometry for an unidentified unit.
  const prepared=new Set();
  let disposed=false;
  function refreshPlates(){
    const batch=[], keys=[];
    for(const unit of store.getSceneSnapshot().instances){
      if(!unit.snapshot||unit.observationLevel!=='identified'||unit.projectileState)continue;
      if(prepared.has(unit.instanceId))continue;
      batch.push(unit);keys.push(unit.instanceId);prepared.add(unit.instanceId);
    }
    if(!batch.length)return;
    preparePlates(batch,false,()=>!disposed).then(()=>{
      if(!disposed)unitCards.refreshPlates();
    }).catch(error=>{
      for(const key of keys)prepared.delete(key);
      console.warn('Catalogue preview unavailable',error);
    });
  }
  const unsubscribePlates=store.subscribe(refreshPlates);
  registerPageDisposer(()=>{disposed=true;unsubscribePlates()});
  refreshPlates();
  if (window.amaMapStart) window.amaMapStart.ready();
  else document.documentElement.classList.remove('preparing-map');
  finishDeployment?.(true);
  if (arrival && !store.getSimulationStatus().ended && !document.querySelector('dialog[open]')) {
    showArrival(arrival);
  }


     if (store.getSimulationStatus().ended) {
    // 不覆盖报告模块可能显示的具体错误。
    if (!$("status").classList.contains("error")) {
      show(
        "この推演は終了しています。\n" +
        "戦闘記録・ユニット情報・地図を確認できます。" +
        "行動・計画・段階・設定は変更できません。"
      );
    }
  } else {
    show(
      "部隊を選択　／　▸ で部隊情報　／　Esc で選択解除"
    );
  }


  if (trialFrame) {
    const {runFrameTest} = await import('./frame-test.js?v=5930r413');
    await runFrameTest(svg,notifyTrial);
  }
} catch (error) {
  notifyTrial({type:"error"});
  finishDeployment?.(false);
  console.error(error);
  show(error.message, true);
  window.amaMapStart?.fail(error.message);
}
