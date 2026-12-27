import {starPath} from '../js/special.js';
import {armyPath} from '../js/army.js';
import {ROTORCRAFT_PATH} from './catalog-symbols.js?v=visual-support-bridge-1';
import { drawBuildingIcon, buildingSymbolParts } from "./building-runtime.js?v=facility-rules-1";
import { NAVAL_ICON_SCALE, navalSymbolFor, navalSymbolPath } from "../js/naval-symbols.js?v=naval-formation-2";
import { projectMap as project } from "./map-display.js?v=day-catalog-pas-1";

const NS = "http://www.w3.org/2000/svg";

function createSVG(tag, attributes = {}, parent = null) {
  const element = document.createElementNS(NS, tag);

  for (const [key, value] of Object.entries(attributes)) {
    element.setAttribute(key, value);
  }

  if (parent) parent.appendChild(element);

  return element;
}

function pointText(point) {
  return `${point.x.toFixed(2)},${point.y.toFixed(2)}`;
}

function pathFromPoints(points) {
  return points
    .map((point, index) =>
      `${index === 0 ? "M" : "L"}${pointText(point)}`
    )
    .join(" ");
}
// ===== 图标规则配置 =====
// 后续调整尺寸与航空机角度，优先修改这里。
const UNIT_ICON_RULES = {
 
  displayScale: NAVAL_ICON_SCALE,

  
  scales: [1, 1.5, 2, 2.5, 3],

  // A land counter is a projected square (engineer: 3:2 rectangle).
  // Keep the smallest token as the baseline. Only the tactical glyphs
  // change size; unit strength, ground footprint and meshes are unchanged.
  armyScales: [1, 1.22, 1.42, 1.60, 1.76],

  airAngles: [15, 30, 90, 120, 150],

  
  navyLengthRatios: [1, 1.5, 2, 2.5, 3],

  baseExtent: 24,
  centerDotRadius: 1.6
};


function getSizeLevel(value) {
  const number = Number(value);

  if (!Number.isFinite(number)) {
    return 1;
  }

  return Math.max(1, Math.min(5, Math.round(number)));
}

function getIconScale(sizeLevel) {
  const level = getSizeLevel(sizeLevel);

  return (
    UNIT_ICON_RULES.displayScale *
    UNIT_ICON_RULES.scales[level - 1]
  );
}

// 海军不使用等级整体放大。
// 它的长度变化由舰船形状函数单独处理。
function getUnitScale(unit) {
  if (unit.branch === "building") return 1;
  if (unit.branch === "army"&&!unit.snapshot?.special)
    return UNIT_ICON_RULES.displayScale*UNIT_ICON_RULES.armyScales[getSizeLevel(unit.sizeLevel)-1];
  if (unit.branch === "navy"&&!unit.snapshot?.special) {
    return NAVAL_ICON_SCALE;
  }

  return getIconScale(unit.sizeLevel);
}


// 图标的原始前方是屏幕上方。
// 将地图朝向转换为屏幕上的旋转角度。
//
// 地图朝向：
//   0度：地图 -y 方向
//  90度：地图 +x 方向
// 180度：地图 +y 方向
// 270度：地图 -x 方向
function getHeadingRotation(heading = 0) {
  const degrees = Number(heading);
  const radians =
    (Number.isFinite(degrees) ? degrees : 0) * Math.PI / 180;

  const dx = Math.sin(radians);
  const dy = -Math.cos(radians);

  const origin = project(0, 0, 0);
  const forward = project(dx, dy, 0);

  const screenAngle = Math.atan2(
    forward.y - origin.y,
    forward.x - origin.x
  );

  return screenAngle * 180 / Math.PI + 90;
}

// 空军：保持指定尖头角，并归一化基础外框。
// 后面的大小倍率负责统一放大。
function makeAirPath(sizeLevel) {
  const level = getSizeLevel(sizeLevel);
  const angle = UNIT_ICON_RULES.airAngles[level - 1];
  const halfAngle = angle * Math.PI / 360;

  const rawHeight = 1;
  const rawWidth = 2 * Math.tan(halfAngle);

  const factor =
    UNIT_ICON_RULES.baseExtent / Math.max(rawWidth, rawHeight);

  const height = rawHeight * factor;
  const width = rawWidth * factor;

  return [
    `M 0 ${-height / 2}`,
    `L ${width / 2} ${height / 2}`,
    `L ${-width / 2} ${height / 2}`,
    "Z"
  ].join(" ");
}

// 陆军：矩形基座，上方有3、4或5个凸块。
// 凸块所朝的一侧就是前方。
// 方框的前方与左右两侧。
// 尾部不在这里闭合，另用虚线绘制。
function makeArmyPath() {
  return "M -12 12 L -12 -12 L 12 -12 L 12 12";
}

function makeArmyLevelPath(sizeLevel = 1) {
  const level = getSizeLevel(sizeLevel);

  switch (level) {
    case 1:
      return "";

    case 2:
      return "M 0 -5 L 0 3";

    case 3:
      return "M -3 -5 L -3 3 M 3 -5 L 3 3";

    case 4:
      return (
        "M -5 -5 L -5 3 " +
        "M 0 -5 L 0 3 " +
        "M 5 -5 L 5 3"
      );

    case 5:
      return "M -5 -5 L 0 3 L 5 -5";

    default:
      return "";
  }
}


function makeSpecialPath() {
  return "M 0 -12 L 10 0 L 0 12 L -10 0 Z";
}

function getUnitIconPath(unit) {
  if(unit.snapshot?.special||unit.branch==="special"&&unit.observationLevel!=="shadow")return starPath(unit);
  if(unit.projectileState)return "M 0 -22 Q 6 -16 6 -8 L 6 8 L 12 17 L 4 15 L 0 22 L -4 15 L -12 17 L -6 8 L -6 -8 Q -6 -16 0 -22 Z M -5 -6 L 5 -6";
  switch (unit.branch) {
    case "navy":
      return navalSymbolPath(navalSymbolFor(unit), unit.sizeLevel);

    case "air":
      if(unit.snapshot?.aircraft?.type==='rotorcraft')return ROTORCRAFT_PATH;
      return makeAirPath(unit.sizeLevel);

    case "army":
      return armyPath(unit);

    case "special":
    default:
      return makeSpecialPath();
  }
}


// 将图标的局部坐标转换到地图平面，再经过投影。
// 当前让整个图标位于同一个高度平面。
function projectIconPoint(unit, localX, localY) {
  const scale = getUnitScale(unit);
  const heading = Number(unit.heading) || 0;
  const angle = heading * Math.PI / 180;

  const x = localX * scale;
  const y = localY * scale;

  // 在地图平面旋转，而不是在屏幕上旋转。
  const mapX = x * Math.cos(angle) - y * Math.sin(angle);
  const mapY = x * Math.sin(angle) + y * Math.cos(angle);

  // 这里只需要投影后的相对偏移。
  const origin = project(0, 0, 0);
  const point = project(mapX, mapY, 0);

  return {
    x: point.x - origin.x,
    y: point.y - origin.y
  };
}

// 弹头的二次曲线要同时投影控制点和终点。
function projectIconPath(unit, pathData) {
  const tokens = pathData.match(
    /[MLQZ]|[-+]?(?:\d*\.?\d+)(?:e[-+]?\d+)?/gi
  );

  if (!tokens) return "";

  const result = [];
  let index = 0;

  while (index < tokens.length) {
    const command = tokens[index++].toUpperCase();

    if (command === "Z") {
      result.push("Z");
      continue;
    }

    if (command !== "M" && command !== "L" && command !== "Q") {
      throw new Error("アイコンの経路はM・L・Q・Z命令に限り対応しています。");
    }
    result.push(command);
    const pairs = command === "Q" ? 2 : 1;
    for (let pair = 0; pair < pairs; pair++) {
      const x = Number(tokens[index++]);
      const y = Number(tokens[index++]);
      if (!Number.isFinite(x) || !Number.isFinite(y)) {
        throw new Error("アイコンの頂点データが不正です。");
      }
      const point = projectIconPoint(unit, x, y);
      result.push(point.x.toFixed(3), point.y.toFixed(3));
    }
  }

  return result.join(" ");
}

// 圆点也经过相同投影，会呈现为倾斜平面上的椭圆。
function makeProjectedCenterDot(unit) {
  const centerY = unit.branch === "army" ? 6 : 0;
  const radius = UNIT_ICON_RULES.centerDotRadius;
  const points = [];

  for (let index = 0; index < 24; index++) {
    const angle = index * Math.PI * 2 / 24;

    points.push(
      projectIconPoint(
        unit,
        Math.cos(angle) * radius,
        centerY + Math.sin(angle) * radius
      )
    );
  }

  return pathFromPoints(points) + " Z";
}

function drawUnitIcon(unit, parent) {
  if (unit.branch === "building") return drawBuildingIcon(unit,parent,path=>projectIconPath(unit,path));
  const filled = unit.branch!=='army'&&unit.filled === true;
  const underwater =
    unit.branch === "navy" && unit.underwater === true;

  const icon = createSVG("g", {
    class: [
      "unit-icon",
      filled ? "is-filled" : "is-hollow",
      underwater ? "is-underwater" : "",
      unit.branch === "army" ? "is-army" : ""
    ].filter(Boolean).join(" ")
  }, parent);

  createSVG("path", {
    d: projectIconPath(unit, getUnitIconPath(unit)),
    class: "unit-symbol"
  }, icon);

  if (!filled&&unit.branch!=='army') {
    createSVG("path", {
      d: makeProjectedCenterDot(unit),
      class: "unit-center-dot"
    }, icon);
  }

  return getUnitScale(unit);
}

export { drawUnitIcon, getUnitScale };

// Send the actual local map paths to the 3D viewer, before projection.
export function spatialSymbol(unit) {
  if(['shadow','classified'].includes(unit.observationLevel))return {shadow:true};
  if(unit.branch==='building') return {parts:buildingSymbolParts(unit.snapshot.building)};
  const parts=[{d:getUnitIconPath(unit),fill:'currentColor'}];
  if(unit.branch==='army'){
    parts[0].fill='none';

  }
  // Naval paths already encode the hull length. Use a common conversion
  // for every ship so increasing its size never makes its beam narrower.
  const mapScale=unit.branch==="navy"&&!unit.snapshot?.special&&!unit.projectileState ? 2.8/24 :
    (unit.snapshot?.special||["army","special","air"].includes(unit.branch)) ? getUnitScale(unit)/6 : undefined;
  return {parts,mapScale};
}

// Observations without full identification must never request a real mesh.
import {layoutOf} from './gaze-layout.js?v=5930r32';
export function gazeForm(u,deck=0){
 // Only a positive identification is needed. Both the receiver and the
 // replay's redacted {visible:true} marker use this single generic body.
 if(u.projectileState)return u.observationLevel==='identified'
  ?{kind:'ballistic',length:1,layout:{plan:{branch:'ballistic'}}}:null;
 const f=baseForm(u);
 if(f)f.layout=u.gazeLayout??layoutOf(u,deck);
 // Old combat recordings kept the building subtype in the observed snapshot
 // only. Preserve their original fitting and parked aircraft counts.
 if(f&&u.branch==='building'&&u.observationLevel==='identified'&&u.gazeLayout&&!u.gazeLayout.permanence)
  f.layout={...layoutOf(u),...u.gazeLayout};
 return f;
}
function baseForm(u){
 if(['shadow','classified'].includes(u.observationLevel))return null;
 const s=u.snapshot??{},level=Math.max(1,Math.min(5,Number(u.sizeLevel)||1));
 const length=1+(level-1)*.5;
 if(u.branch==='special'||s.special)return {kind:'star'+(['5','6','7'].includes(String(s.special?.star))?s.special.star:5),length};
 if(u.branch==='navy'){
  const type=navalSymbolFor(u),domain=s.naval?.kind??(u.underwater?'submarine':'surface');
  const hull=s.naval?.iconType?type:/^(BB|BC|BBV)$/i.test(s.naval?.type)?'armored':/^CV/i.test(s.naval?.type)?'carrier':type;
  const kind=domain==='air'?'skyship':domain==='land'?'crawler':domain==='submarine'?(hull==='carrier'?'subdeck':'sub'):hull;
  return {kind,length,ship:true};
 }
 if(u.branch==='air')return {kind:s.aircraft?.type==='rotorcraft'?'rotor':'wing',length};
 if(u.branch==='army'){
  const type=s.army?.type;
  return {kind:['tank','heavy','cruiser','motor','transport'].includes(type)?'armor':['spg','artillery','sam','ssm','at'].includes(type)?'battery':'column',length};
 }
 if(u.branch==='building')return {kind:s.building?.kind??'airport',length:1.5};
 return null;
}
