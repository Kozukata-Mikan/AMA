// Run in a real browser or packaged renderer with an isolated test profile.
import {movingFleet} from './fixture.js';
import assert from 'node:assert/strict';

export async function checkLoad(page, rounds = 9) {
  const result = await page.evaluate(async ({scene, rounds}) => {
    const {createSimulation, openSimulation} = await import('./simulation-store.js?v=visual-support-bridge-1');
    const {drawAttackPlanLines} = await import('./attack-plan-lines.js');
    const id = await createSimulation(scene, () => ({valid:true}));
    let sim = await openSimulation(id);
    const times = [];
    for(let turn=1; turn<=rounds; turn++){
      const start = performance.now();
      await sim.beginMovement();
      const before = new Map(sim.getSceneSnapshot().instances.map(u=>[u.instanceId,u.x]));
      await sim.planMovement({kind:'group',id:'fleet'},6000+turn,6000);
      await sim.resolveMovement();
      const moved = sim.getSceneSnapshot().instances.filter(u=>before.get(u.instanceId)!==u.x).length;
      if(moved !== 200) throw Error('Incomplete movement: '+moved);
      for(let i=0;i<6;i++) await sim.settleAttackPhase(sim.getSceneSnapshot().revision);
      await sim.finishSpecialPhase(sim.getSceneSnapshot().revision);
      await sim.finishTurn(sim.getSceneSnapshot().revision);
      times.push(Math.round(performance.now()-start));
      sim = await openSimulation(id);
      if(sim.getSceneSnapshot().turn.number !== turn+1) throw Error('Wrong restored turn');
    }
    const layer = document.createElementNS('http://www.w3.org/2000/svg','svg');
    const plans = Array.from({length:1000},(_,i)=>({
      from:{x:i,y:i%37,z:0},to:{x:i%10,y:50,z:0},radius:4,curved:i%2===0
    }));
    const start=performance.now();
    drawAttackPlanLines(layer,plans,(x,y)=>({x,y}));
    return {turnMs:times,overlayBuildMs:performance.now()-start,paths:layer.querySelectorAll('path').length};
  },{scene:movingFleet(),rounds});
  assert.equal(result.paths,12);
  console.log('PASS 14401 square map, 200 moving units, full rounds + reopen, 1000 overlay plans',result);
}
