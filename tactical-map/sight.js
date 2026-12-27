import {word} from './focus-words.js';
import { formationMembers } from './formation-layout.js?v=fleet-cohesion-6';
import { assertBroadsideQuotas } from './weapon-firing-arc.js?v=blast-area-1';
import { readWeaponTargetScope } from './weapon-profile-runtime.js?v=visual-support-bridge-1';
import { getAttackExecutionPhase, isAttackPhase } from './simulation-attack-runtime.js?v=visual-support-bridge-1';
import { createAttackCommandPreviewer } from './simulation-attack-batch.js?v=5919';
import { validateDeferredAttackPlans, filterUnreachableAttackCommands } from './simulation-settlement.js?v=visual-support-bridge-1';
import { airborneUnit, airAttackModes } from './air-ground-rules.js?v=car-return-1';

import { formations } from './map-levels.js?v=5920';

// Read-only projection. Feed the same preflight as settlement, sharing the
// equipment/visibility caches for this designation only. Never roll targets,
// issue commands or return hidden data to the map.
export function sightCandidates(state, api, ref) {
  const scene = api.getSceneSnapshot();
  const fleet = ref.kind === 'group';
  const group = scene.groups.find(g => g.id === ref.id);
  const targets = (fleet ? formationMembers(scene, ref.id) :
      scene.instances.filter(u => u.instanceId === ref.id))
    .filter(u => !u.observationOwn && u.observationLevel === 'identified' &&
      u.side !== scene.controls.observationSide && u.shipState?.status !== 'sunk' &&
      !u.aviationStored && (!fleet || u.branch === 'navy'));
  if (!targets.length || (fleet && !group)) return null;
  const result = { name: fleet ? group.name : targets[0].name, units: [], groups: [] };
  if (!isAttackPhase(scene.turn.phaseId) || api.getSimulationStatus().ended) {
    result.notice = word('请在攻击次序内指定目标');
    return result;
  }
  const runtime = { ...state };
  const preview = createAttackCommandPreviewer(runtime, { includeVisualSupport: true });
  const validate = commands => validateDeferredAttackPlans(runtime, commands,
    { includeCurrent: true }, (_, cmd) => preview(cmd));
  const own = scene.instances.filter(u => u.observationOwn && !u.aviationStored &&
    u.observationLevel === 'identified' && !u.projectileState);
  const ownIds = new Set(own.map(u => u.instanceId));
  const saved = runtime.attackRuntime.commands.filter(cmd => ownIds.has(cmd.unitId));
  const reserved = saved.length ? validate(filterUnreachableAttackCommands(runtime, saved).accepted)
    .filter(entry => entry.scope.kind === 'single') : [];
  const batch = new Set();
  let serial = 0;
  for (const u of own) {
    let report;
    try { report = api.getAttackGroupReport(u.instanceId); }
    catch { continue; } // not under manual control
    const unitId = u.instanceId;
    const row = { id: unitId, name: u.name, groupIds: [], method: '' };
    let assigned = reserved.filter(entry => entry.unitId === unitId);
    for (const { groupId, issues, profile } of report.groups) {
      if (issues.length || profile?.kind !== 'weapon' || profile.large ||
          (readWeaponTargetScope(profile.targetScope).kind !== 'single' &&
            profile.targetScope.trim() !== '集群')) continue;
      if (fleet && (profile.pasOnly || u.branch !== 'navy')) continue;
      const phaseId = getAttackExecutionPhase(runtime, unitId, groupId);
      const keep = assigned.filter(entry => entry.groupId !== groupId);
      tryTargets: for (const target of targets) {
        const methods = airborneUnit(u) && !airborneUnit(target)
          ? (row.method ? [row.method] : airAttackModes(u)) : [null];
        for (const method of methods) {
          const targetId = target.instanceId;
          const command = {
            id: 'sight-' + ++serial, unitId, groupId, targetId, phaseId,
            targetRef: { kind: 'unit', id: targetId }, specifiedTargetIds: [],
            status: 'planned', turnNumber: scene.turn.number, createdAt: scene.updatedAt,
            boundaries: [], attackMethod: method,
          };
          try {
            const [entry] = validate([command]);
            if (entry.profile.guidance === 'ray' && keep.some(item =>
              item.profile.guidance === 'ray' && item.targetId !== targetId)) continue;
            const next = [...keep, entry];
            assertBroadsideQuotas(runtime, next, next.map(item => ({
              commandId: item.commandId, targetIds: [item.targetId],
            })), runtime.settlementRuntime?.attackRecords ?? []);
            assigned = next;
            row.groupIds.push(groupId);
            if (method) row.method = method;
            if (!profile.pasOnly && u.branch === 'navy' && target.branch === 'navy' &&
                scene.turn.phaseId !== 'pas') batch.add(unitId);
            break tryTargets;
          } catch {
            // Invalid range, arc, target category, altitude or a spent broadside.
            // Deliberately do not expose internal failure details to the observer.
          }
        }
      }
    }
    if (row.groupIds.length) result.units.push(row);
  }
  if (batch.size) for (const g of scene.groups) {
    if (g.observationForeign) continue;
    const members = formationMembers(scene, g.id);
    if (members.some(u => u.branch !== 'navy' || !u.observationOwn)) continue;
    const ids = members.map(u => u.instanceId).filter(id => batch.has(id));
    if (ids.length) result.groups.push({ id: g.id, name: g.name, ids, total: members.length });
  }
  return result;
}

const vector = (name, attrs) => {
  const element = document.createElementNS('http://www.w3.org/2000/svg', name);
  for (const [key, value] of Object.entries(attrs)) element.setAttribute(key, value);
  return element;
};

// Candidate glyphs live next to the lens overlay. They inherit the map pan,
// but retain a constant screen size. Reuse the lens's actual unit/pile
// transforms, including collision offsets, instead of a second map projection.
export function mountSightMarks({ svg, viewport, store, tone = 'attack', pick }) {
  const aid = tone === 'support';
  const layer = vector('g', { class: aid ? 'aid-marks' : 'sight-marks', 'pointer-events': 'none' });
  const nodes = new Map(), extents = new WeakMap();
  let rows = [], paths = new Map();
  function create(row, multiple) {
    const node = vector('g', {
      class: (aid ? 'aid-mark' : 'sight-mark') + (row.ids ? ' sight-formation' : ''),
      role: 'button', tabindex: 0, 'data-source': row.id, 'pointer-events': 'all',
    });
    const title = vector('title', {});
    const circle = vector('ellipse', { fill: 'transparent' });
    const halo = vector('path', { class: 'sight-glint' });
    const badge = vector('path', { class: 'sight-badge',
      d: aid ? 'M-2 -15v-3h-3v-4h3v-3h4v3h3v4H2v3Z' :
         row.ids || multiple ? 'M-6 -21L0 -18L6 -21V-18L0 -15L-6 -18Z M-6 -16L0 -13L6 -16V-13L0 -10L-6 -13Z' :
         'M-5 -17L0 -15L5 -17L0 -11Z' });
    node.append(title, circle, halo, badge);
    node.fit = (half, scale) => {
      const x = Math.max(18, Math.min(86, Math.round(half[0] * scale) + 8));
      const y = Math.max(16, Math.min(68, Math.round(half[1] * scale) + 9));
      if (node.rx === x && node.ry === y) return;
      node.rx = x;
      node.ry = y;
      circle.setAttribute('rx', x + 9);
      circle.setAttribute('ry', y + 8);
      const arc = side => 'M' + (.72 * side * x) + ' ' + (-.7 * y) + 'A' + x + ' ' + y +
        ' 0 0 ' + (side > 0 ? 1 : 0) + ' ' + (.72 * side * x) + ' ' + (.7 * y);
      halo.setAttribute('d', arc(-1) + ' ' + arc(1));
      // The flag occupies the north notch. Keep the cue on the south edge.
      badge.setAttribute('transform', 'translate(0 ' + (y - (aid ? 3 : 0) - 16) + ') rotate(180)');
    };
    node.onpointerdown = node.onpointerup = node.ondblclick = e => e.stopPropagation();
    node.onclick = e => {
      e.stopPropagation();
      e.preventDefault();
      pick(node.items[0], node.items);
    };
    node.onkeydown = e => {
      if (e.key === 'Enter' || e.key === ' ') node.onclick(e);
    };
    layer.append(node);
    return node;
  }
  function place() {
    if (!rows.length) return;
    const scale = viewport.getScreenCTM()?.a;
    if (!(scale > 0)) return;
    const icons = new Map(), piles = new Map(), ready = new Map();
    for (const n of svg.querySelectorAll('#unitLayer .unit[data-instance-id]')) {
      if (n.style.display === 'none' || n.classList.contains('ml-locked') || !n.transform.baseVal.length) continue;
      for (const id of n.rosterMembers ?? [n.dataset.instanceId]) icons.set(id, n);
    }
    for (const n of svg.querySelectorAll('.ml-pile[data-group]')) {
      if (n.getAttribute('tabindex') !== '-1') piles.set(n.dataset.group, n);
    }
    for (const row of rows) {
      let icon = row.ids && piles.get(row.id);
      if (!icon) for (const id of row.ids ?? [row.id]) {
        icon = icons.get(id);
        if (!icon && piles.size) for (const parent of paths.get(id) ?? []) {
          icon = piles.get(parent.id);
          if (icon) break;
        }
        if (icon) break;
      }
      if (!icon || !icon.transform.baseVal.length) continue;
      const items = ready.get(icon) ?? [];
      items.push(row);
      ready.set(icon, items);
    }
    // A stylised ship's pivot can be close to its stern. Measure the actual
    // symbol once (including its CSS scale) before any overlay writes.
    for (const icon of ready.keys()) {
      if (extents.has(icon)) continue;
      const box = icon.querySelector('.unit-symbol')?.getBoundingClientRect();
      const origin = icon.getScreenCTM();
      extents.set(icon, box && origin ?
        [box.width / scale / 2, box.height / scale / 2,
         (box.x + box.width / 2 - origin.e) / scale, (box.y + box.height / 2 - origin.f) / scale] :
        [0, 0, 0, 0]);
    }
    const active = new Set();
    for (const [icon, items] of ready) {
      const { e: x, f: y } = icon.transform.baseVal.getItem(0).matrix;
      const key = JSON.stringify(items.map(row => row.id));
      active.add(key);
      let node = nodes.get(key);
      if (!node) {
        node = create(items[0], items.length > 1);
        node.items = items;
        const title = items.map(item => item.title || item.name).join(' · ');
        node.firstChild.textContent = title;
        node.setAttribute('aria-label', title);
        nodes.set(key, node);
      }
      const half = extents.get(icon);
      node.fit(half, scale);
      const transform = 'translate(' + (x + half[2]) + ' ' + (y + half[3]) + ') scale(' + 1 / scale + ')';
      if (node.getAttribute('transform') !== transform) node.setAttribute('transform', transform);
    }
    for (const [key, node] of nodes) if (!active.has(key)) {
      node.remove();
      nodes.delete(key);
    }
  }
  function clear() {
    svg.removeEventListener('layerspainted', place);
    rows = [];
    layer.remove();
    layer.replaceChildren();
    paths.clear();
    nodes.clear();
  }
  return {
    set(next) {
      clear();
      if (!next?.length) return;
      rows = next;
      layer.classList.toggle('dense-signals',rows.length>16);
      layer.classList.toggle('still-signals',document.querySelector('#effectStrength')?.value==='0');
      const scene = store.getSceneSnapshot(), chain = formations(scene);
      for (const unit of scene.instances) if (unit.observationOwn) paths.set(unit.instanceId, chain(unit));
      viewport.append(layer);
      svg.addEventListener('layerspainted', place);
      place();
    },
    destroy: clear,
  };
}

export function mountSight({ store, svg, viewport, selectUnit, deck }) {
  const abort = new AbortController();
  const on = (el, type, handler, capture = false) =>
    el.addEventListener(type, handler, { signal: abort.signal, capture });
  const ui = (name, tag = 'button') => {
    const element = document.createElement(tag);
    element.className = 'sight-' + name;
    if (tag === 'button') element.type = 'button';
    return element;
  };
  const dock = ui('dock', 'section'), target = ui('target'), unit = ui('mode'), fleet = ui('mode');
  const count = ui('count'), cancel = ui('close'), tip = ui('tip', 'small'), list = ui('list', 'div');
  dock.setAttribute('aria-label', word('指定目标'));
  dock.hidden = list.hidden = true;
  unit.textContent = word('单位');
  fleet.textContent = word('编队');
  cancel.textContent = '×';
  cancel.title = word('取消指定 · Esc');
  count.title = word('可攻击单位列表');
  cancel.setAttribute('aria-label', cancel.title);
  tip.setAttribute('role', 'status');
  dock.append(target, unit, fleet, count, cancel, tip, list);
  document.body.append(dock);
  const marks = mountSightMarks({ svg, viewport, store, pick });
  let ref, result, origin, enemyFleet, mode, rows;
  const rail = document.querySelector('.cd-rail [data-command="attack"]');
  const release = () => {
    drawer.disconnect();
    document.body.classList.remove('sight-draft');
  };
  const drawer = new MutationObserver(() => {
    if (rail?.getAttribute('aria-pressed') !== 'true') release();
  });
  const label = row => row.ids ? row.ids.length + ' / ' + row.total + word(' 艘') :
    row.groupIds.length + word(' 组武器');
  function closeList() {
    list.hidden = true;
    count.setAttribute('aria-expanded', 'false');
  }
  function stop() {
    if (!ref) return;
    ref = result = origin = enemyFleet = rows = null;
    marks.set([]);
    dock.hidden = true;
    closeList();
    list.replaceChildren();
    document.body.classList.remove('sight-active');
  }
  function openList(candidates = rows) {
    list.replaceChildren();
    for (const row of candidates) {
      const choose = ui('pick'), number = ui('number', 'small');
      number.textContent = label(row);
      choose.append(row.name, number);
      choose.dataset.source = row.id;
      choose.onclick = () => pick(row);
      list.append(choose);
    }
    list.hidden = false;
    count.setAttribute('aria-expanded', 'true');
    list.scrollTop = 0;
  }
  function chooseMode(value) {
    mode = value;
    closeList();
    const asFleet = value === 'group';
    unit.setAttribute('aria-pressed', String(!asFleet));
    fleet.setAttribute('aria-pressed', String(asFleet));
    rows = asFleet ? result.groups : result.units;
    for (const row of rows) row.title = row.name + ' · ' + label(row);
    count.textContent = word('可攻击 ') + String(rows.length).padStart(2, '0') + (rows.length ? '  ▾' : '');
    count.title = asFleet ? word('可攻击编队列表') : word('可攻击单位列表');
    count.disabled = !rows.length;
    tip.textContent = result.notice || (rows.length ?
      (asFleet ? word('点选金色标记，预填编队攻击') : word('点选金色标记，预填攻击命令')) :
      (asFleet ? word('暂无编队可用单体武器攻击该目标') : word('暂无单位可用单体武器攻击该目标')));
    marks.set(rows);
  }
  function designate(next) {
    ref = next;
    result = store.getSightCandidates(next);
    if (!result) return stop();
    const isFleet = ref.kind === 'group';
    const alternate = isFleet ? origin : enemyFleet;
    target.disabled = !alternate;
    target.title = alternate ? word('切换目标至') + (isFleet ? word('单位 ') : word('编队 ')) + alternate.name : '';
    target.textContent = (isFleet ? word('目标编队  ') : word('目标  ')) + result.name + (alternate ? '  ⇄' : '');
    unit.disabled = isFleet && !origin;
    dock.hidden = false;
    document.body.classList.add('sight-active');
    chooseMode(isFleet ? 'group' : mode || 'unit');
  }
  function begin({ detail }) {
    stop();
    document.dispatchEvent(new Event('ama-sight-start'));
    const scene = store.getSceneSnapshot();
    const group = detail.kind === 'group';
    const u = group ? null : scene.instances.find(item => item.instanceId === detail.id);
    if (!group && (!u || u.observationOwn || u.observationLevel !== 'identified')) return;
    origin = u ? { id: u.instanceId, kind: 'unit', name: u.name } : null;
    const g = u?.branch === 'navy' && scene.groups.find(item => item.id === u.groupId);
    enemyFleet = g ? { id: g.id, name: g.name, kind: 'group' } : null;
    mode = group ? 'group' : 'unit';
    if (u) selectUnit(u.instanceId);
    designate(group ? { id: detail.id, kind: 'group' } : origin);
  }
  function pick(row, pile) {
    if (!ref) return;
    if (pile?.length > 1) return openList(pile);
    const scene = store.getSceneSnapshot();
    let field;
    try {
      if (row.ids) {
        field = document.querySelector('[data-formation-target]')?.closest('details');
        if (!field?.prefillSight) throw Error(word('当前无法选择编队'));
        field.prefillSight(row, ref);
      } else {
        const actor = scene.instances.find(u => u.instanceId === row.id);
        const victim = scene.instances.find(u => u.instanceId === ref.id);
        if (!victim || !actor) return stop();
        if (deck.aim(actor, victim, null, row) === undefined) return;
        selectUnit(row.id);
        field = deck.actor;
      }
      stop();
      if (rail?.getAttribute('aria-pressed') !== 'true') rail?.click();
      if (rail) {
        document.body.classList.add('sight-draft');
        drawer.observe(rail, { attributes: true, attributeFilter: ['aria-pressed'] });
      }
      for (let node = field; node && node.tagName !== 'ASIDE'; node = node.parentElement) {
        if (node.tagName === 'DETAILS') node.open = true;
      }
      field.scrollIntoView({ block: 'center', behavior: 'instant' });
    } catch (error) {
      tip.textContent = error.message;
      closeList();
    }
  }
  target.onclick = () => designate(ref.kind === 'group' ? origin : enemyFleet);
  unit.onclick = () => {
    mode = 'unit';
    if (ref.kind === 'group' && origin) designate(origin);
    else chooseMode(mode);
  };
  fleet.onclick = () => chooseMode('group');
  count.onclick = () => list.hidden ? openList() : closeList();
  cancel.onclick = stop;
  on(document, 'ama-designate', begin);
  on(document, 'ama-support-designate', stop);
  on(document, 'pointerdown', e => {
    if (e.target.closest('.unit[data-instance-id], .ml-pile, .ml-tag')) {
      release();
      stop();
      return;
    }
    if (!ref || dock.contains(e.target)) return;
    closeList();
    if (e.target.closest('.cd-rail,.cd-footer,.cd-focus,body > header,main.workspace > aside')) stop();
  }, true);
  on(window, 'keydown', e => {
    if (!ref || e.key !== 'Escape' || e.isComposing || document.querySelector('dialog[open]')) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (list.hidden) stop();
    else closeList();
  }, true);
  const unsubscribe = store.subscribe(stop);
  return () => {
    stop();
    unsubscribe();
    release();
    abort.abort();
    marks.destroy();
    dock.remove();
  };
}
