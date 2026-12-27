// The editor reads the catalogue's static projections. It never mounts a 3D
// camera while editing a unit, nor writes a generated image into the scenario.
import {nameFont} from './names.js';
import {getCatalogViews, preparePlates} from './prepare-plates.js';

function element(tag, className, text = '') {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text;
  return node;
}

const viewName = {side:'側面図', top:'上面図', angle:'斜視図'};

function plateButton(views, branch) {
  const order = branch === 'army' ? ['angle','side','top'] :
    branch === 'air' ? ['top','side'] : ['side','top'];
  const available = order.filter(id => views[id]?.src);
  if (!available.length) return null;
  const plate = element('button', 'ue-print');
  const image = document.createElement('img');
  plate.type = 'button';
  plate.title = '図鑑の視点を切り替える';
  let index = 0;
  function paint() {
    const id = available[index];
    image.src = views[id].src;
    image.alt = viewName[id];
  }
  plate.append(image);
  plate.addEventListener('click', () => {
    index = (index + 1) % available.length;
    paint();
  });
  paint();
  return plate;
}

export function identityPanel(unit, base, branchName) {
  const {branch, name, instanceId} = unit;
  const size = base.sizeLevel ?? unit.sizeLevel;
  const hero = element('div', 'ue-hero');
  hero.dataset.side = unit.side;
  const title = element('div', 'ue-title');
  const call = element('div', 'ue-call', name);
  call.style.fontFamily = nameFont(name);
  call.title = name;
  const desc = element('small', 'ue-sub');
  const parts = [base.naval?.type, branchName, base.name !== name ? base.name : ''].filter(Boolean);
  parts.forEach((text, index) => {
    if (index) desc.append('　');
    desc.append(element('span', '', text));
  });
  desc.title = parts.join('　');
  title.append(call, desc);
  const info = element('div', 'ue-info');
  const ident = element('span', 'ue-id', '識別番号：' + instanceId);
  ident.title = ident.textContent;
  if (instanceId === name) {
    ident.replaceChildren(element('span', '', '方位'), '　' +
      String(Math.round(unit.heading || 0) % 360).padStart(3, '0') + '°');
  }
  const max = element('span', 'ue-max');
  max.append(element('span', '', '基礎最大耐性'), '　', element('b', '', base.maxHp));
  info.append(ident, max);
  hero.append(title, info);

  function showPlate() {
    const views = getCatalogViews(base, branch, size);
    const button = views && plateButton(views, branch);
    if (button) hero.insertBefore(button, info);
    return !!button;
  }
  // Imported scenarios may contain snapshots from a different catalogue.
  // Replace only the illustration so a late lookup cannot discard edits.
  if (!showPlate() && !base.special && ['army','navy','air'].includes(branch)) {
    queueMicrotask(async () => {
      if (!hero.isConnected) return;
      try {
        await preparePlates([{...base, branch, sizeLevel:size}], true, () => hero.isConnected);
        if (hero.isConnected) showPlate();
      } catch (error) {
        console.warn('図鑑の画像を読み込めませんでした。', error);
      }
    });
  }
  return hero;
}

export function mountEditorDisplay({store, svg, view, exportScene}) {
  const find = selector => document.querySelector(selector);
  const title = find('.scene-title');
  const dims = find('.ue-dims span');
  const counts = ['ally', 'enemy', 'neutral'].map(side => [side, find('.ue-' + side + ' b')]);
  const length = find('.ue-scale span');
  const bar = find('.ue-scale i');
  const save = element('button', 'ue-persist', '作戦を書き出す ↗');
  save.type = 'button';
  save.title = '現在の作戦を JSON ファイルに保存';
  save.addEventListener('click', exportScene);
  find('.topbar .controls').append(save);

  let lastName, lastDims;
  function update() {
    const {name, terrain, instances} = store.getSceneSnapshot();
    if (name !== lastName) {
      title.textContent = title.title = lastName = name;
      title.style.fontFamily = nameFont(name);
    }
    const size = terrain.width + ' × ' + terrain.height;
    if (size !== lastDims) dims.textContent = lastDims = size;
    const n = {ally:0, enemy:0, neutral:0};
    for (const unit of instances) n[unit.side]++;
    for (const [side, target] of counts) {
      const count = String(n[side]).padStart(2, '0');
      if (target.textContent !== count) target.textContent = count;
    }
  }
  update();
  const unsubscribe = store.subscribe(update);

  // The ruler follows the horizontal diagonal of the ground projection
  // (5 grid cells/km). Reuse the last fitted SVG size during camera moves.
  let fit = 0, lastScale = 0;
  function syncScale() {
    const ratio = fit * view.scale;
    if (!ratio || ratio === lastScale) return;
    lastScale = ratio;
    const px = 5 * Math.SQRT2 * .95 * ratio;
    const power = 10 ** Math.floor(Math.log10(64 / px));
    const km = Number((power * [1,2,5,10].find(n => power * n * px >= 64)).toPrecision(6));
    length.textContent = km + ' km';
    bar.style.width = km * px + 'px';
    svg.style.setProperty('--e-alt', 12.5 / ratio + 'px');
  }
  function resize({width, height}) {
    fit = Math.min(width / svg.viewBox.baseVal.width, height / svg.viewBox.baseVal.height);
    syncScale();
  }
  const watcher = new ResizeObserver(([entry]) => resize(entry.contentRect));
  watcher.observe(svg);
  resize({width:svg.clientWidth, height:svg.clientHeight});

  const controller = new AbortController();
  const editor = find('#editor');
  editor.addEventListener('toggle', event => {
    if (event.target.open && event.target.matches('details.editor-disclosure')) editor.scrollTop = 0;
  }, {capture:true, signal:controller.signal});
  window.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.altKey || event.shiftKey ||
        !(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== 's') return;
    if (document.querySelector('dialog[open]')) return;
    event.preventDefault();
    if (!event.repeat) save.click();
  }, {signal:controller.signal});
  return {
    syncScale,
    destroy() {
      controller.abort();
      watcher.disconnect();
      unsubscribe();
      save.remove();
    }
  };
}
