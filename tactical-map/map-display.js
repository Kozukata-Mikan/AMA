import {projectDisplayPoint} from './relief-display.js';
import { makeTerrainRenderGrid } from "./terrain-render-grid.js";
import {
  gridPosition,
  sampleTerrain,
  terrainMaximumHeight
} from "./terrain-data.js";

import {
  normalizeEnvironment,
  getTimePeriod,
  getWeatherInfo
} from "./environment-data.js?v=5918";

const NS = "http://www.w3.org/2000/svg";

function svgNode(tag, attributes, parent) {
  const element = document.createElementNS(NS, tag);

  for (const [key, value] of Object.entries(attributes)) {
    element.setAttribute(key, value);
  }

  parent.append(element);
  return element;
}

export function projectMap(x, y, height = 0) {
  return projectDisplayPoint(x,y,height);
}

// 自定义页：着色关闭时不绘制面。
// 推演页：可设置 wireframe，关闭着色后仍保留网格线。
export function drawTerrainFaces({
  layer,
  terrain,
  colored,
  wireframe = false,
  grid
}) {
  if (!colored && !wireframe) return;
  grid ??= makeTerrainRenderGrid(terrain);

  const colors = {
    land: "#193a30",
    sea: "#0a263e",
    river: "#267fa1",
    shallow: "#286a71"
  };

  // 连续同类面合并成path；保留原来的前后绘制顺序。
  let kind = null, data = [], count = 0;
  const fragment = document.createDocumentFragment();
  function flush() {
    if (!data.length) return;
    svgNode("path", {
      d: data.join(" "), fill: colored ? colors[kind] : "none",
      stroke: wireframe ? "#35556a" : "none",
      "stroke-width": 0.4, "stroke-opacity": 0.55
    }, fragment);
    data = []; count = 0;
  }
  for (let row = 0; row < grid.length - 1; row++) {
    for (let col = 0; col < grid[row].length - 1; col++) {
      const vertices = [grid[row][col], grid[row][col+1], grid[row+1][col+1], grid[row+1][col]];
      for (const ids of [[0,1,2], [0,2,3]]) {
        const triangle = ids.map(i => vertices[i]);
        const next = triangle.some(v => v.kind === "land") ? "land"
          : triangle.some(v => v.kind === "river") ? "river"
          : triangle.some(v => v.kind === "shallow") ? "shallow" : "sea";
        if (kind !== next || count >= 256) { flush(); kind = next; }
        const points = triangle.map(v => projectMap(v.x, v.y, Math.max(0, v.z)));
        const area = points.reduce((sum, p, i) => {
          const q = points[(i+1)%3]; return sum + p.x*q.y - q.x*p.y;
        }, 0);
        if (area < 0) points.reverse();
        data.push(`M${points.map(v => `${v.x},${v.y}`).join(" L")} Z`);
        count++;
      }
    }
  }
  flush();
  layer.append(fragment);
}

export function drawMapAxes(layer, terrain, visible) {
  layer.replaceChildren();
  layer.style.display = visible ? "" : "none";

  if (!visible) return;

  const highest = terrainMaximumHeight(terrain);

  const origin = projectMap(0, 0, 0);

  const axes = [
    {
      name: "X",
      color: "#ff8f8f",
      length: terrain.width / 2,
      negative: true,
      point: value => projectMap(value, 0, 0)
    },
    {
      name: "Y",
      color: "#96e6a0",
      length: terrain.height / 2,
      negative: true,
      point: value => projectMap(0, value, 0)
    },
    {
      name: "Z",
      color: "#a8bcff",
      length: Math.max(300, Math.ceil(highest / 50) * 50),
      negative: false,
      point: value => projectMap(0, 0, value)
    }
  ];

  for (const axis of axes) {
    const end = axis.point(axis.length);

    const line = (a, b, dashed = false) => {
      svgNode("line", {
        x1: a.x,
        y1: a.y,
        x2: b.x,
        y2: b.y,
        stroke: axis.color,
        "stroke-width": 1.6,
        "stroke-dasharray": dashed ? "5 5" : "",
        "vector-effect": "non-scaling-stroke"
      }, layer);
    };

    line(origin, end);

    if (axis.negative) {
      line(axis.point(-axis.length), origin, true);
    }

    const angle = Math.atan2(
      end.y - origin.y,
      end.x - origin.x
    );

    const arrow = [
      end,
      {
        x: end.x - 9 * Math.cos(angle - 0.45),
        y: end.y - 9 * Math.sin(angle - 0.45)
      },
      {
        x: end.x - 9 * Math.cos(angle + 0.45),
        y: end.y - 9 * Math.sin(angle + 0.45)
      }
    ];

    svgNode("polygon", {
      points: arrow.map(p => `${p.x},${p.y}`).join(" "),
      fill: axis.color
    }, layer);

    const spacing = Math.max(
      50,
      Math.ceil(axis.length / 6 / 50) * 50
    );

    const start = axis.negative ? -axis.length : 0;

    for (
      let value = Math.ceil(start / spacing) * spacing;
      value <= axis.length;
      value += spacing
    ) {
      if (value === 0) continue;

      const point = axis.point(value);

      svgNode("circle", {
        cx: point.x,
        cy: point.y,
        r: 2,
        fill: axis.color
      }, layer);

      const label = svgNode("text", {
        x: point.x + 5,
        y: point.y - 5,
        fill: axis.color
      }, layer);

      label.textContent = String(value);
    }

    const label = svgNode("text", {
      x: end.x + 9,
      y: end.y - 8,
      fill: axis.color
    }, layer);

    label.textContent = `+${axis.name}`;
  }

  const label = svgNode("text", {
    x: origin.x + 7,
    y: origin.y - 7,
    fill: "#e0eaf4"
  }, layer);

  label.textContent = "O (0, 0, 0)";
}

// This is a display legend only. Use the same phase boundaries as the map.
function skySymbol(parent, weather, phase) {
  const icon=svgNode('svg',{viewBox:'0 0 24 24',width:24,height:24,fill:'none',stroke:'currentColor','stroke-width':1.55,'stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true'},parent);
  const path=d=>svgNode('path',{d},icon);
  const sun=()=>path('M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2');
  if(weather==='clear'){
    if(phase==='night'){
      svgNode('path',{d:'M12 3a9 9 0 1 1 0 18a9 9 0 1 1 0-18M14.5 3.45a5.95 5.95 0 1 0 0 11.9a5.95 5.95 0 1 0 0-11.9',fill:'currentColor','fill-rule':'evenodd',stroke:'none'},icon);
    } else if(phase==='day'){
      sun();svgNode('circle',{cx:12,cy:12,r:5.5,fill:'currentColor',stroke:'none'},icon);
    } else {
      path('M2 17h20M6 21h12M5 17a7 7 0 0 1 14 0M12 3v4M2 8l2.5 2m17-2-2.5 2');
    }
  } else if(weather==='aurora'){
    path('M2 16C9 3 14 20 22 5M3 19C11 7 16 22 22 10M6 11V6m4 5V4m4 8V7m4 3V5');
  } else if(weather==='meteor-shower'){
    path('M20 3 8 15M12 3 4 11M21 10l-7 7M6 15v6m-3-3h6');
    svgNode('circle',{cx:12,cy:19,r:1,fill:'currentColor',stroke:'none'},icon);
  } else if(weather==='full-moon'){
    svgNode('circle',{cx:12,cy:12,r:9,fill:'currentColor','fill-opacity':.8},icon);
    path('M6 12a6 6 0 0 0 6 6');
  } else if(weather==='fog'||weather==='dense-fog'){
    path('M5 6h15M2 10h13m3 0h4M6 14h15M3 18h12');
  } else if(weather==='sea-tide'){
    path('M2 9q2.5-4 5 0t5 0t5 0t5 0M2 15q2.5-4 5 0t5 0t5 0t5 0');
  } else if(weather==='typhoon'){
    path('M19 3C5 1 2 19 12 19S19 2 10 6M5 21c14 2 17-16 7-16');
    svgNode('circle',{cx:12,cy:12,r:2.1},icon);
  } else if(weather==='high-temperature'){
    sun();path('M7 11a5 5 0 1 1 10 0M8 16l2-3 2 3 2-3 2 3');
  } else if(weather==='icing'||weather==='blizzard'){
    for(const angle of [0,60,120])path('M12 1v22M9 4l3 3 3-3M9 20l3-3 3 3').setAttribute('transform','rotate('+angle+' 12 12)');
  } else {
    path('M6 14a4 4 0 0 1 0-8a6 6 0 0 1 11 1a3.5 3.5 0 1 1 1 7Z').setAttribute('transform',weather==='cloudy'?'translate(0 3)':'translate(0 0)');
    if(weather==='thunderstorm')path('M13 14l-4 5h5l-3 4');
    if(weather.endsWith('-rain'))path(weather==='light-rain'?'M9 17l-1 3m8-3-1 3':'M7 17l-2 5m8-5-2 5m8-5-2 5');
    if(weather.endsWith('-snow'))path('M8 17v4m-2-2h4m6-2v4m-2-2h4');
  }
}
export function renderEnvironmentBadge(element, value) {
  const environment = normalizeEnvironment(value);
  const period = getTimePeriod(environment.time);
  const weather = getWeatherInfo(environment.weather,environment.time);
  const span=(cls,text='')=>{
    const el=document.createElement('span');
    el.className=cls;el.textContent=text;return el;
  };
  element.replaceChildren();
  element.style.setProperty('--weather-color', weather.id==='clear'?'var(--deck-gold,#f1cea0)':weather.color);
  const time=span('environment-time');
  const day='DAY '+String(environment.day).padStart(2,'0');
  const phase=period.id==='night'?'夜間':period.label;
  element.dataset.readout=day+' '+environment.time+' · '+weather.label+' / '+phase;
  time.append(span('wx-day',day),span('wx-clock',environment.time));
  const row=span('environment-weather');
  skySymbol(row,weather.id,period.id);
  const slash=span('wx-slash','/');
  slash.setAttribute('aria-hidden','true');
  row.append(span('wx-condition',weather.label),slash,span('wx-period',phase));
  element.append(time,row);
}
