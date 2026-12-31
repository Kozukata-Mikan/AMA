import {confirmOrder} from './confirm-order.js?v=5930r413';
import {groundDelta,tacticalCamera} from './relief-display.js';
import {specialZ,specialRange} from '../js/special.js';
import {groundPassage} from './army-route.js';
import {hasAircraftTemplate,aircraftCanAct} from './aircraft-runtime.js?v=electronic-ballistic-1';
import { navalKind, airshipCeiling } from "./naval-kind.js?v=catalog-layout-2";
import { createFleetUnitSelector } from "./fleet-unit-selector.js?v=5920";
export function mountSimulationFeatures(store, context) {
  const {
    svg, viewport, view, project, screenPoint, roster
  } = context;

  const NS = "http://www.w3.org/2000/svg";
  const aside = document.querySelector("aside");

  function element(tag, text = "") {
    const result = document.createElement(tag);
    result.textContent = text;
    return result;
  }

  function svgElement(tag, attributes, parent) {
    const result = document.createElementNS(NS, tag);

    for (const [key, value] of Object.entries(attributes)) {
      result.setAttribute(key, value);
    }

    parent.append(result);
    return result;
  }

  const panel = element("details");
  panel.open = true;
  panel.dataset.workflowPanel="movement";
  panel.append(element("summary", "ユニット移動・編隊行動"));

  const side = element("select");
  side.append(
    new Option("味方", "ally"),
    new Option("敵", "enemy"),
    new Option("中立", "neutral")
  );

  const sideLabel = element("label");
  sideLabel.append(element("span", "観察陣営"), side);
  sideLabel.className = "observation-control";
  document.querySelector(".toolbar").prepend(sideLabel);

  const actor = element("select");
  const actorLabel = element("label");
  actorLabel.append(element("span", "移動する単体"), actor);
  const fleetPicker = createFleetUnitSelector(actor, {label:"移動する編隊", wholeGroups:true,
    encodeUnit:id => JSON.stringify({kind:"unit",id})});

    const follow = element("input");
  follow.type = "checkbox";
  follow.style.width = "auto";

  const followLabel = element("label");
  followLabel.append(
    follow,
    element("span", "分旗艦に陣形を保って追随する")
  );

  let followActorValue = "";

  function syncFollow(scene) {
    let unit = null;

    if (actor.value) {
      const selected = JSON.parse(actor.value);

      if (selected.kind === "unit") {
        unit = scene.instances.find(
          item => item.instanceId === selected.id
        );
      }
    }

    const allowed =
      scene.turn.phaseId === "movement" &&
      unit?.observationOwn === true &&
      unit.branch === "navy" &&
      unit.isFormationFlagship === true &&
      scene.groups.some(group => group.id === unit.groupId);

    if (followActorValue !== actor.value || !allowed) {
      follow.checked = false;
    }

    followActorValue = actor.value;
    follow.disabled = !allowed;
    if (typeof editFormation !== "undefined") {
      const selected = actor.value ? JSON.parse(actor.value) : null;
      const groupId = selected?.kind === "group" ? selected.id : unit?.groupId;
      editFormation.disabled = scene.turn.phaseId !== "movement" || !scene.groups.some(group=>group.id===groupId && group.formation?.overview && !group.observationForeign);
    }
  }


  const vertical = element("input");vertical.type="number";vertical.step="any";
  const verticalTitle = element("span","高度／深度");
  const verticalLabel = element("label");verticalLabel.append(verticalTitle,vertical);verticalLabel.hidden=true;
  function syncVertical(scene) {
    const selected=actor.value ? JSON.parse(actor.value) : null;
    const unit=selected?.kind==="unit" ? scene.instances.find(item=>item.instanceId===selected.id) : null;
    const kind=unit ? hasAircraftTemplate(unit)?"air":navalKind(unit) : null;
    verticalLabel.hidden = !unit || !["air","submarine"].includes(kind);
    vertical.disabled = scene.turn.phaseId!=="movement" || verticalLabel.hidden;
    vertical.max='';
    if(unit?.snapshot?.special){
      const s=unit.snapshot.special,pending=scene.movementPlans?.find(plan=>plan.vertical?.id===unit.instanceId)?.vertical;
      verticalLabel.hidden=!s.flight&&!s.dive;
      vertical.disabled=verticalLabel.hidden||scene.turn.phaseId!=='movement';
      verticalTitle.textContent=specialRange(s);
      vertical.min=s.dive?'':s.regular?'0':'1';vertical.max=s.flight?String(s.ceiling):'0';
      vertical.value=pending?.depth!==undefined?-pending.depth:pending?.altitude??specialZ(unit);
      return;
    }
    if (!verticalLabel.hidden) {
      verticalTitle.textContent = hasAircraftTemplate(unit) ? `航空機の高度（1～${unit.snapshot.aircraft.ceiling}）` : kind==="air" ? `空中艦の高度（1～${airshipCeiling(unit)}）` : "潜深（0＝水面、1以上＝潜航）";
      const pending=scene.movementPlans?.find(plan=>plan.vertical?.id===unit.instanceId)?.vertical;
      vertical.value=kind==="air" ? pending?.altitude ?? unit.altitude : pending?.depth ?? unit.depth;
      vertical.max=kind==="air"?String(hasAircraftTemplate(unit)?unit.snapshot.aircraft.ceiling:airshipCeiling(unit)):"";
      vertical.min=kind==="air" ? "1" : "0";
    }
  }
  function verticalOptions() {
    if (verticalLabel.hidden) return {};
    if (!vertical.value.trim()) throw new Error("高度／深度を入力してください。");
    const selected=ref(), unit=store.getSceneSnapshot().instances.find(item=>item.instanceId===selected.id);
    const key=hasAircraftTemplate(unit)||navalKind(unit)==="air" ? "altitude" : "depth";
    const value=Number(vertical.value);
    if(unit.snapshot?.special)return value===specialZ(unit)?{}:value<0?{depth:-value}:{altitude:value};
    return value===unit[key] ? {} : {[key]:value};
  }
  const x = element("input");
  const y = element("input");
  x.type = y.type = "number";
  x.step = y.step = "any";

  const xLabel = element("label");
  xLabel.append(element("span", "移動先 X"), x);

  const yLabel = element("label");
  yLabel.append(element("span", "移動先 Y"), y);

  const status = element("p");
  status.className = "note";
  status.setAttribute("aria-live", "polite");

  const buttons = element("div");
  buttons.className = "buttons";

  async function run(action) {
    try {
      await action();
    } catch (error) {
      console.error(error);
      status.textContent = error.message;
    }
  }

  async function planWithSupportConfirmation(actor,x,y,options) {
    try { await store.planMovement(actor,x,y,options); return true; }
    catch(error) {
      if(error.code!=="SUPPORT_INTERRUPTION_REQUIRED")throw error;
      if(!await confirmOrder('interrupt','支援中の艦船を移動しますか？この艦船に関係する支援を中止します。完了済みの救助・損管・補給の効果は取り消しません。'))return false;
      await store.planMovement(actor,x,y,{...options,confirmSupportInterruption:true});return true;
    }
  }
  function addButton(text, action) {
    const result = element("button", text);
    result.type = "button";
    result.addEventListener("click", async () => await run(action));
    buttons.append(result);
    return result;
  }

  function ref() {
    if (!actor.value) {
      throw new Error("移動する艦船または編隊を選択してください。");
    }
    return JSON.parse(actor.value);
  }

  const begin = addButton("移動段階へ", async () => {
    await store.beginMovement();
    status.textContent = "移動段階を開始しました。時刻は変更していません。";
  });

  const save = addButton("移動計画を保存", async () => {
    if (x.value.trim() === "" || y.value.trim() === "") {
      throw new Error("移動先のXとYを入力してください。");
    }

    if (roster?.selected.size) {
      const info=store.getMovementInfo(ref());
      status.textContent=await roster.command({x:Number(x.value)-info.x,y:Number(y.value)-info.y});return;
    }
    if (!await planWithSupportConfirmation(
      ref(),
      Number(x.value),
      Number(y.value),
      { followFormationMovement: follow.checked,
        ...verticalOptions() }
    )) return;
    status.textContent = "移動計画を保存しました。位置と航続距離はまだ変更していません。";
  });

  const cancel = addButton("計画を取消", async () => {
    if(roster?.selected.size){status.textContent=await roster.command(null);return;}
    await store.cancelMovement(ref());
    status.textContent = "選択した移動計画を取り消しました。";
  });

  const resolve = addButton("全陣営の移動を処理", async () => {
 const autonomy = store.getSceneSnapshot().controls.enemyAutonomy;

if (!await confirmOrder('move',
  "全陣営の移動をまとめて処理しますか？" +
  (
    autonomy
      ? "敵・中立の艦船は自主行動規則に従って移動し、" +
        "移動しない艦船は待機します。"
      : "計画のない艦船は待機します。"
  )
)) return;

    await store.resolveMovement();

    status.textContent =
       "移動を保存し、次序5へ進みました。" +
       "攻撃段階は専用の一括結算操作で処理します。時刻は進めていません。";
  });

  const editFormation = addButton("編隊陣形を編集", () => {
    const selected = ref(), current = store.getSceneSnapshot();
    const id = selected.kind === "group" ? selected.id : current.instances.find(unit=>unit.instanceId===selected.id)?.groupId;
    document.dispatchEvent(new CustomEvent("formation-editor-open",{detail:id}));
  });
  panel.append(
    fleetPicker.field,
    actorLabel,
    editFormation,
    followLabel,
    xLabel,
    yLabel,
    verticalLabel,
    buttons,
    element(
      "p",
      "移動段階では自陣営の艦船をドラッグできます。" +
      "分旗艦を選択して追随を指定すると、編隊円内の所属艦が相対位置を保って同時に移動します。" +
      "他艦の保存済み移動計画は追随登録で変更しません。" +
      "水面艦は陸地の手前で停止し、河川・浅海は通行可能です。" +
      "艦船接触は移動処理時に撞撃として結算します。" +
      "各艦は自身の最大耐性の半分を失います。" +
      "円と予定航跡は、途中停止がないことを保証しません。"
    ),
    status
  );

  aside.prepend(panel);

  const layer = svgElement("g", {
    id: "movementFeatureLayer",
    "pointer-events": "none",
    "aria-hidden": "true"
  }, viewport);

  viewport.insertBefore(layer, document.getElementById("unitLayer"));

  svg.addEventListener("projectionchange",drawRange);
  function drawRange() {
    layer.replaceChildren();

    if (
     store.getSceneSnapshot().turn.phaseId !== "movement"
    ) return;


    if(actor.value)try {
      const info = store.getMovementInfo(ref(),verticalOptions());
      const points = [];

      for (let index = 0; index <= 96; index++) {
        const angle = index * Math.PI * 2 / 96;
        const point = project(
          info.x + Math.cos(angle) * info.limit,
          info.y + Math.sin(angle) * info.limit,
          0
        );
        points.push(`${point.x},${point.y}`);
      }

      svgElement("polygon", {
        points: points.join(" "),
        fill: "#70b7ff",
        "fill-opacity": 0.08,
        stroke: "#70b7ff",
        "stroke-width": 1.5,
        "vector-effect": "non-scaling-stroke"
      }, layer);

    } catch {
      // 非移动阶段或没有行动资格时不绘制范围。
    }

      const scene = store.getSceneSnapshot();

      const spatial=new Map(scene.instances.map(u=>[u.instanceId,u]));
      for (const plan of scene.movementPlans) {
        for (const destination of plan.destinations) {
            const route = destination.route ?? [
            { x: destination.fromX, y: destination.fromY },
            { x: destination.x, y: destination.y }
          ];

          const owner=spatial?.get(destination.instanceId);
          const projected=route.map((point,i)=>{
            let z=owner?context.unitHeight({...owner,x:point.x,y:point.y},scene.terrain):0;
            if(owner && plan.vertical?.id===owner.instanceId){
              const v=plan.vertical;
              const end=v.altitude??-(v.depth??0);
              z+=(end-z)*i/Math.max(1,route.length-1);
            }
            return project(point.x,point.y,z);
          });

          const to = projected[projected.length - 1];

          svgElement("polyline", {
            "data-owner":destination.instanceId,
            points: projected
              .map(point => `${point.x},${point.y}`)
              .join(" "),
            fill: "none",
            stroke: plan.mode === "follow" ? "#9ce6b3" : "#89deeb",
            "stroke-dasharray": plan.mode==="follow"?"5 4":"none",
            "stroke-width": 1.5,
            "vector-effect": "non-scaling-stroke"
          }, layer);


          if(projected.length>1){
            const from=projected.at(-2);
            const a=Math.atan2(to.y-from.y,to.x-from.x);
            svgElement("path",{"data-owner":destination.instanceId,
              d:"M-6 -3L0 0L-6 3",transform:"translate("+to.x+" "+to.y+") rotate("+a*180/Math.PI+")",
              fill:"none",stroke:"#93ecf4","vector-effect":"non-scaling-stroke","pointer-events":"none"},layer);
          }
          svgElement("circle", {
            cx: to.x,
            "data-owner":destination.instanceId,
            cy: to.y,
            r: 4,
            fill: "none",
            stroke: "#89deeb",
            "vector-effect": "non-scaling-stroke"
          }, layer);
        }
      }

  }

  function sync() {
    const scene = store.getSceneSnapshot();
    const currentSide = scene.controls.observationSide;

    side.value = currentSide;
    side.disabled = scene.controls.enemyAutonomy;


    const ships = scene.instances.filter(unit =>
      unit.side === currentSide &&
      (hasAircraftTemplate(unit)?aircraftCanAct(unit,"move"):unit.branch==="army"?unit.armyState&&!unit.armyState.disorder&&unit.currentHp>0:unit.branch === "navy" &&
      !["sinking", "sunk"].includes(unit.shipState?.status) &&
      unit.shipState?.rescueTaskId === null)
    );

    fleetPicker.sync(scene, ships);

    const movement = scene.turn.phaseId === "movement";

    begin.disabled = scene.turn.phaseId !== "start";

fleetPicker.setDisabled(!movement);
x.disabled = !movement;
y.disabled = !movement;

save.disabled = cancel.disabled =
  !movement || !actor.value;

// 自主行动不禁止全阵营移动结算。
resolve.disabled = !movement;

if (!movement) {
  x.value = "";
  y.value = "";
  status.textContent =
    "艦船移動は移動段階でのみ指定できます。";
}

    syncFollow(scene);
    syncVertical(scene);
    drawRange();
  }

  side.addEventListener("change", async () => await run(async () => {
    await store.setObservationSide(side.value);
    status.textContent = "観察陣営を変更しました。表示情報を再判定しました。";
  }));

  vertical.addEventListener("change", async () => await run(() => {
    const info=store.getMovementInfo(ref(),verticalOptions());
    status.textContent=`指定した高度／深度での最大移動距離：${info.limit}`;
    drawRange();
  }));

  actor.addEventListener("change", async () => {
  syncVertical(store.getSceneSnapshot());
  syncFollow(store.getSceneSnapshot());
  const movement =
    store.getSceneSnapshot().turn.phaseId === "movement";

  save.disabled = cancel.disabled =
    !movement || !actor.value;

  if (!movement || !actor.value) {
    x.value = "";
    y.value = "";
    layer.replaceChildren();

    status.textContent = movement
      ? "移動する艦船または編隊を選択してください。"
      : "艦船移動は移動段階でのみ指定できます。";

    return;
  }

  await run(() => {
    const info = store.getMovementInfo(ref());
    x.value = info.x;
    y.value = info.y;
    status.textContent = `最大移動距離：${info.limit}`;
  });

  drawRange();
});


  let drag = null;
  const route=svgElement("g",{"pointer-events":"none",visibility:"hidden"},svg);
  const guide=svgElement("line",{class:"sea-guide",stroke:"#74d6eb","stroke-width":2,"stroke-dasharray":"6 3"},route);
  const cost=svgElement("text",{fill:"#fff",stroke:"#132533","stroke-width":3,"paint-order":"stroke","font-size":13},route);
  let suppressClickUntil = 0;

  svg.addEventListener("pointerdown", event => {
    if (event.button !== 0) return;

    const icon = event.target.closest(".unit[data-instance-id]");
    if (!icon) return;

    const scene = store.getSceneSnapshot();
    const unit = scene.instances.find(
      item => item.instanceId === icon.dataset.instanceId
    );

    if (
      scene.turn.phaseId !== "movement" ||
      (!unit?.armyState&&unit?.branch !== "navy" && !hasAircraftTemplate(unit)) ||
      unit.side !== scene.controls.observationSide
    ) return;

    try {
      const movementRef = hasAircraftTemplate(unit)&&scene.groups.find(g=>g.id===unit.groupId)?.aviationCluster ? {kind:'group',id:unit.groupId} : { kind: "unit", id: unit.instanceId };
      const info = store.getMovementInfo(movementRef);
      const point = screenPoint(event);

      fleetPicker.select(JSON.stringify(movementRef));
      syncVertical(scene);
      syncFollow(scene);
      x.value = info.x;
      y.value = info.y;
      drawRange();

      drag = {
        pointerId: event.pointerId,
        sourceId:unit.instanceId,
        batch: roster?.selected.has(unit.instanceId) || movementRef.kind==="group" && info.memberIds.some(id=>roster?.selected.has(id)),
        ref: movementRef,
        followFormationMovement: follow.checked,
        army:unit.armyState?unit:null,
        limit:info.limit,
        unitX: info.x,
        unitY: info.y,
        startX: point.x,
        startY: point.y,
        moved: false
      };

      event.preventDefault();
      event.stopImmediatePropagation();
      svg.setPointerCapture(event.pointerId);
    } catch (error) {
      status.textContent = error.message;
    }
  }, true);

  svg.addEventListener("pointermove", event => {
    if (!drag || drag.pointerId !== event.pointerId) return;

    const point = screenPoint(event);
    const screenDX = point.x - drag.startX;
    const screenDY = point.y - drag.startY;

    if (Math.hypot(screenDX, screenDY) > 3) drag.moved = true;

    // 用拖动位移的逆投影，避免舰船高度产生点击位置跳变。
    const projectedDX = screenDX / view.scale;
    const projectedDY = screenDY / view.scale;

    const {x:mapDX,y:mapDY}=groundDelta(projectedDX,projectedDY);

    x.value = (drag.unitX + mapDX).toFixed(6);
    y.value = (drag.unitY + mapDY).toFixed(6);
    let distance=Math.hypot(mapDX,mapDY),warning='';
    if(drag.army){
      const s=store.getSceneSnapshot();
      try{
        const end={x:drag.army.x+mapDX,y:drag.army.y+mapDY};
        const passage=groundPassage(s.terrain,drag.army,[drag.army,end],s.turn.number);
        distance=passage.cost;
        if(passage.crossings)warning='強渡 −'+passage.crossings+' 耐性 · '+distance.toFixed(1)+' マス';
      }catch(e){warning=e.message}
    }
    route.setAttribute("visibility","visible");
    for(const [key,value] of Object.entries({x1:drag.startX,y1:drag.startY,x2:point.x,y2:point.y,stroke:warning||distance>drag.limit?"#ff9977":"#74d6eb"}))guide.setAttribute(key,value);
    cost.setAttribute("x",point.x+9);cost.setAttribute("y",point.y-9);
    cost.textContent=warning||"移動力 "+distance.toFixed(1)+" / "+drag.limit+" 格　"+(distance*.4/1.852).toFixed(1)+" kt";

    event.preventDefault();
    event.stopImmediatePropagation();
  }, true);

  async function endDrag(event, cancelled) {
    if (!drag || drag.pointerId !== event.pointerId) return;

    const current = drag;
    drag = null;
    route.setAttribute("visibility","hidden");

    event.stopImmediatePropagation();

    if (svg.hasPointerCapture(event.pointerId)) {
      svg.releasePointerCapture(event.pointerId);
    }

    if(cancelled)return;
    if(!current.moved){context.selectUnit?.(current.sourceId);return;}

    suppressClickUntil = performance.now() + 400;

    await run(async () => {
      if(current.batch){
        status.textContent=await roster.command({x:Number(x.value)-current.unitX,y:Number(y.value)-current.unitY});return;
      }
        if (!await planWithSupportConfirmation(
        current.ref,
        Number(x.value),
        Number(y.value),
        {
          followFormationMovement: current.followFormationMovement,
          ...verticalOptions()
        }
      )) return;

      status.textContent = "ドラッグした移動計画を保存しました。";
    });
  }

  svg.addEventListener("pointerup", async event => await endDrag(event, false), true);
  svg.addEventListener("pointercancel", async event => await endDrag(event, true), true);

  svg.addEventListener("lostpointercapture", () => {
    drag = null;
    route.setAttribute("visibility","hidden");
  });

  svg.addEventListener("click", event => {
    if (performance.now() < suppressClickUntil) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }, true);

  // 正常点击选中舰船时也同步绘制移动范围。
  svg.addEventListener("click", event => {
    const icon = event.target.closest(".unit[data-instance-id]");
    if (!icon) return;

    const value = JSON.stringify({
      kind: "unit",
      id: icon.dataset.instanceId
    });

    if (fleetPicker.select(value)) {
      syncVertical(store.getSceneSnapshot());
      syncFollow(store.getSceneSnapshot());
      drawRange();
    }
  });

  document.addEventListener('formation-select',event=>{
    const value=JSON.stringify({kind:'group',id:event.detail});
    if(fleetPicker.select(value)){syncVertical(store.getSceneSnapshot());syncFollow(store.getSceneSnapshot());drawRange();
    }
  });
  if(context.deck)Object.assign(context.deck,{
    begin,resolve,movementStatus:status,
    async move(unit,point,batch){
      const scene=store.getSceneSnapshot();
      const cluster=hasAircraftTemplate(unit)&&scene.groups.find(g=>g.id===unit.groupId)?.aviationCluster;
      const member=cluster?{kind:'group',id:unit.groupId}:{kind:'unit',id:unit.instanceId};
      if(batch){
        const origin=store.getMovementInfo(member);
        return roster.command(point?{x:point.x-origin.x,y:point.y-origin.y}:null);
      }
      if(!point){await store.cancelMovement(member);return '移動計画を取り消しました。';}
      if(!fleetPicker.select(JSON.stringify(member)))throw Error('このユニットは移動できません。');
      syncVertical(scene);syncFollow(scene);
      x.value=point.x;y.value=point.y;
      if(await planWithSupportConfirmation(member,point.x,point.y,{followFormationMovement:follow.checked,...verticalOptions()})){
        drawRange();
        return unit.name+' · 移動計画を保存しました。';
      }
    }
  });
  store.subscribe(sync);
  sync();
}
