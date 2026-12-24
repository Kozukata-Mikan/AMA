import test from 'node:test';
import assert from 'node:assert/strict';
import {createBattleStore} from '../js/battle-state.js';
import {terrainFacilities} from '../tactical-map/terrain-facilities.js';
import {buildingPlacement} from '../tactical-map/building-runtime.js';
import {sampleTerrain, applyBrush, resizeTerrain} from '../tactical-map/terrain-data.js';
import {beginTerrainEdit, applyTerrainFrame} from '../tactical-map/terrain-edit-history.js';
import {createSimulation, openSimulation} from '../tactical-map/simulation-store.js';
import {blastUnitPoint} from '../tactical-map/blast-area.js';
import {settleTerrainEvents} from '../tactical-map/terrain-events.js';
import {pickProjectedTerrainPoint} from '../tactical-map/terrain-picking.js';
import {projectDisplayPoint, setTacticalCamera, setVerticalExaggeration} from '../tactical-map/relief-display.js';
import {normalizeAircraft} from '../js/aircraft-template.js';
import {operateTransport} from '../tactical-map/transport-hold.js';
import {ensureBuildingState} from '../tactical-map/building-state.js';
import {ensureUnitCombatRuntime} from '../tactical-map/equipment-runtime.js';
import {supportEquipmentSeed} from '../tactical-map/support-equipment.js';
import {
  advanceAviationStart, aviationRunways, initializeAviationRuntime, launchAircraft, prepareAircraft
} from '../tactical-map/aviation-operations.js';
import {flatTerrain, ship, source} from './fixtures.mjs';
import {resetDatabase} from './save-test-environment.mjs';

function facility(kind, x = 0) {
  const site = ship(kind, 'ally', x);
  site.faction = 'blue';
  site.branch = site.snapshot.branch = 'building';
  site.snapshot.building = {kind, permanence:'permanent'};
  return site;
}
const placement = scene => site => buildingPlacement(sampleTerrain(scene.terrain, site.x, site.y));
const paint = (terrain, x, mode) => applyBrush(terrain, {x, y:0}, {mode, strength:35, radius:8, target:15});

test('coastal facilities pick back to their true surface on both sides of a mixed triangle', () => {
  const terrain = flatTerrain();
  terrain.heights = terrain.heights.map((_, i) => (40 - i % terrain.cols) * 2 + .9);
  try {
    setTacticalCamera(40, 40);
    for (const factor of [1, 5, 20]) {
      setVerticalExaggeration(factor);
      for (const x of [0.5, 3.5, 6]) {
        const y = 2.2;
        const {height} = buildingPlacement(sampleTerrain(terrain, x, y));
        const pick = pickProjectedTerrainPoint(terrain, projectDisplayPoint(x, y, height));
        assert.ok(pick && Math.hypot(pick.x - x, pick.y - y) < 1e-6, JSON.stringify({x, y, factor, pick}));
      }
    }
  } finally {
    setTacticalCamera(null);
    setVerticalExaggeration(1);
  }
});

test('all four surface types are legal and only assigned aircraft can trigger the altitude warning', () => {
  const terrain = flatTerrain();
  const field = facility('airport');
  const scene = {terrain, instances:[ship('ship')]};
  assert.equal(terrainFacilities(scene), '');
  scene.instances.push(field, facility('port', 30), facility('city', 60), facility('airport', 90));
  paint(terrain, 0, 'land');
  paint(terrain, 30, 'shallow');
  paint(terrain, 60, 'land');
  paint(terrain, 60, 'river');
  paint(terrain, 60, 'road');
  const info = terrainFacilities(scene);
  for (const kind of ['陸地','河川','海域','浅海']) assert.ok(info.includes(kind + ' 1'));
  field.snapshot.aircraftSnapshots = [
    {id:'a', aircraft:{ceiling:16}}, {id:'b', aircraft:{ceiling:10}}
  ];
  field.snapshot.aviationComplement = [{unitId:'a', count:1}];
  assert.equal(terrainFacilities(scene), info, 'a takeoff exactly at the ceiling is valid');
  field.snapshot.aviationComplement.push({unitId:'b', count:1});
  assert.match(terrainFacilities(scene), /上昇限度.*airport/);
  paint(terrain, 0, 'sea');
  assert.doesNotMatch(terrainFacilities(scene), /上昇限度/);
});

test('edited facilities follow the same ground through undo, redo, reload, simulation and terrain damage', async () => {
  await resetDatabase();
  globalThis.localStorage = {getItem:()=>null, setItem(){}};
  const catalog = ['airport','city','port'].map(kind => facility(kind).snapshot);
  const store = await createBattleStore(catalog);
  try {
    const sites = await store.addUnits(catalog.map(({id}) => ({unitId:id, faction:'blue'})));
    assert.match(terrainFacilities(store.getSceneSnapshot()), /未配置 3件/);
    for (const [i, unit] of sites.entries()) {
      await store.updateUnit(unit.instanceId, {x:i * 90, y:0, heading:35, altitude:81});
    }
    const grid = resizeTerrain(flatTerrain(), {width:600,height:600,cols:601,rows:601,contourInterval:6});
    await store.setTerrain(grid);
    const edit = beginTerrainEdit(store.getSceneSnapshot().terrain);
    for (const x of [0, 90]) paint(edit.working, x, 'land');
    paint(edit.working, 90, 'river');
    paint(edit.working, 180, 'shallow');
    await store.setTerrain(edit.working);
    const frame = edit.frame();
    const check = (scene, heights) => {
      for (const [i, {instanceId}] of sites.entries()) {
        const unit = scene.instances.find(item => item.instanceId === instanceId);
        assert.equal(unit.heading, 35);
        assert.equal(unit.altitude, null);
        assert.equal(placement(scene)(unit).height, heights[i]);
        assert.deepEqual(blastUnitPoint(scene, unit), {x:i * 90, y:0, z:heights[i]});
      }
    };
    const current = () => store.getSceneSnapshot();
    check(current(), [15,15,0]);
    await store.setTerrain(applyTerrainFrame(current().terrain, frame, false));
    check(current(), [0,0,0]);
    await store.setTerrain(applyTerrainFrame(current().terrain, frame, true));
    check(current(), [15,15,0]);
    const saved = store.exportScene();
    await store.setTerrain(resizeTerrain(current().terrain, {width:180,height:180,cols:181,rows:181,contourInterval:6}));
    assert.match(terrainFacilities(current()), /範囲外 1件（port）/);
    await assert.rejects(createSimulation(current(), placement(current())), /port.*地図/);
    await store.importScene(saved);
    check(current(), [15,15,0]);
    const reopened = await createBattleStore(catalog);
    try { check(reopened.getSceneSnapshot(), [15,15,0]); }
    finally { await reopened.destroy(); }
    const id = await createSimulation(current(), placement(current()));
    const simulation = await openSimulation(id);
    const scene = simulation.getSceneSnapshot();
    check(scene, [15,15,0]);
    const terrain = settleTerrainEvents(scene.terrain, [{blast:{center:{x:0,y:0,z:15},radius:1}}]);
    check({...scene, terrain}, [14,15,0]);
    check(current(), [15,15,0]);
  } finally {
    await store.destroy();
  }
});

test('a port keeps cargo on board when an edit removes the shore, and uses restored land on unload', () => {
  const port = facility('port');
  const cargo = ship('cargo');
  cargo.branch = cargo.snapshot.branch = 'army';
  Object.assign(cargo, {transportHostId:port.instanceId, x:null, y:null});
  const scene = {...source(), instances:[port, cargo], turn:{number:1,phaseId:'special'}, controls:{observationSide:'ally'}};
  paint(scene.terrain, 15, 'land');
  const edit = beginTerrainEdit(scene.terrain);
  paint(edit.working, 15, 'sea');
  scene.terrain = edit.working;
  const unload = () => operateTransport(scene, {operation:'unload', hostId:port.instanceId, unitIds:[cargo.instanceId]});
  assert.throws(unload, /陸地/);
  assert.equal(cargo.transportHostId, port.instanceId);
  scene.terrain = applyTerrainFrame(scene.terrain, edit.frame(), false);
  unload();
  assert.equal(sampleTerrain(scene.terrain, cargo.x, cargo.y).kind, 'land');
  assert.equal(cargo.transportHostId, undefined);
  assert.ok(Math.hypot(cargo.x, cargo.y) <= 25);
});

test('airport terrain warnings match real launch checks and the aircraft departs above the current field', () => {
  const field = facility('airport');
  field.snapshot.building.airportType = 'runway';
  const template = {
    ...ship('plane').snapshot, branch:'air', maxHp:2,
    aircraft:normalizeAircraft({type:'land', engines:2, ceiling:16}),
    naval:{armor:'F', speedKnots:200, endurance:'1k', detection:'F', seaRecon:'F', airRecon:'F'}
  };
  field.snapshot.aviationComplement = [{unitId:template.id, count:1}];
  field.snapshot.aircraftSnapshots = [template];
  const equipment = supportEquipmentSeed();
  for (const role of ['parking-stand','preparation-area','runway']) {
    const part = equipment.find(e => e.supportEffect === role);
    field.snapshot.equipmentSnapshots.push(part);
    field.snapshot.mounts.push({position:'露天',equipmentId:part.id,count:role === 'parking-stand' ? 2 : 1});
  }
  ensureBuildingState(field);
  ensureUnitCombatRuntime(field);
  const scene = {...source(), instances:[field], turn:{number:1,phaseId:'start',elapsedMinutes:0}, controls:{observationSide:'ally'}};
  paint(scene.terrain, 0, 'land');
  const edit = beginTerrainEdit(scene.terrain);
  paint(edit.working, 0, 'raise');
  scene.terrain = edit.working;
  initializeAviationRuntime(scene);
  const plane = scene.instances[1];
  const order = {hostId:field.instanceId, runwayId:aviationRunways(field)[0].id, aircraftIds:[plane.instanceId]};
  prepareAircraft(scene, order);
  assert.match(terrainFacilities(scene), /上昇限度/);
  assert.throws(() => launchAircraft(scene, order), /上昇限度/);
  scene.terrain = applyTerrainFrame(scene.terrain, edit.frame(), false);
  assert.doesNotMatch(terrainFacilities(scene), /上昇限度/);
  launchAircraft(scene, order);
  scene.turn.number++;
  advanceAviationStart(scene);
  assert.equal(plane.aircraftState.mission, 'airborne');
  assert.equal(plane.altitude, sampleTerrain(scene.terrain, field.x, field.y).surface + 1);
});
