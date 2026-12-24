import {mountBrushTools,mountBrushCursor} from './terrain-tools.js';
import {terrainFacilities} from './terrain-facilities.js';
import {strokePath} from './terrain-stroke-path.js';
import {forkTerrainForEditing, MAX_TERRAIN_SAMPLES} from "./terrain-data.js";
import {applyTerrainFrame} from "./terrain-edit-history.js";
import {createTerrainStrokeSession} from "./terrain-stroke-session.js?v=5929";
import {mountTerrainGenerator} from './terrain-generator-panel.js?v=visual-support-bridge-1';
import {runBackgroundTask} from "./background-client.js?v=visual-support-bridge-1";

import {
  mountEnvironmentEditor
} from "./environment-editor.js?v=5919";


function node(tag, text = "", className = "") {
  const result = document.createElement(tag);
  result.textContent = text;
  if (className) result.className = className;
  return result;
}
 
function field(parent, title, control) {
  const label = node("label");
  label.append(node("span", title), control);
  parent.append(label);
  return control;
}

function numberInput(value) {
  const result = node("input");
  result.type = "number";
  result.step = "any";
  result.value = value;
  return result;
}

export function mountTerrainEditor({
  container,
  svg,
  store,
  pickPoint,
  previewTerrain,
  getTerrain
}) {
  
  const host = container;
  const disclosure = node("details", "", "editor-disclosure");

  disclosure.setAttribute("name", "ama-editor-sections");

  const summary = node(
    "summary",
    "地図と地形",
    "editor-disclosure-title"
  );

  const body = node("div", "", "editor-disclosure-body");

  disclosure.append(summary, body);
  host.append(disclosure);

  // 后续原有控件全部添加到折叠面板内部。
  container = body;


  const status = node("p", "", "editor-note editor-status");
  status.setAttribute("role", "status");

  const editing = node("input");
  editing.type = "checkbox";
  field(container, "地形編集モード", editing);

  const tools = mountBrushTools(container);
  const cursor = mountBrushCursor(svg,tools);
  const facilities = node("p","","editor-note terrain-facilities");
  const help = node("p","Shift ＋ クリックで前の終点から直線　Esc で取消\n[ ] で半径変更　Ctrl ＋ Z / Y で元に戻す・やり直す","editor-note brush-help");
  const sizeSection = node("details", "", "editor-section terrain-size");
  sizeSection.append(node("summary", "地図サイズと等高線"));

  const width = field(sizeSection, "幅（120～14401）", numberInput(600));
  const height = field(sizeSection, "高さ（120～14401）", numberInput(600));
  for (const control of [width, height]) {
    control.min = "120";
    control.max = "14401";
  }
  const cols = field(sizeSection, "列数（9～14402）", numberInput(81));
  const rows = field(sizeSection, "行数（9～14402）", numberInput(81));
  for (const control of [cols, rows]) {
    control.min = "9"; control.max = String(MAX_TERRAIN_SAMPLES); control.step = "1";
  }
  sizeSection.append(node("p", "格子ごとの編集には、列数＝幅＋1・行数＝高さ＋1を指定します。拡大すると詳細が表示されます。", "editor-note"));
  const interval = field(sizeSection, "等高線間隔（5～100）", numberInput(6));

  const actions = node("div", "", "editor-actions");
  const historyActions = node("div", "", "editor-actions");

  container.append(historyActions, help, status, facilities, sizeSection);
  sizeSection.append(actions);

  let undo = [];
  let redo = [];
  let stroke = null;
  let frame = null;
  let known = getTerrain();
  let saving = false;
  let finishing = false;
  let anchor = null;
  let lastPointer = null;
  let hoverFrame = null;
  const writes = new Set();
  let tail = Promise.resolve();
  let failedWrite = null;
  const busy = () => !!stroke || !!writes.size || finishing;

  const environmentController = mountEnvironmentEditor({
    container,
    svg,
    store,

    canApply() {
      return !busy();
    }
  });


  function show(text, error = false) {
    status.textContent = [
      text,
      store.getStorageWarning()
    ].filter(Boolean).join("\n");

    status.classList.toggle("error", error);
  }

  function updateFields() {
    const terrain = getTerrain();
    if(lastPointer)hover(lastPointer);
    facilities.textContent = terrainFacilities(store.getSceneSnapshot());
    undoBtn.disabled=!undo.length;
    redoBtn.disabled=!redo.length;
    width.value = terrain.width;
    height.value = terrain.height;
    cols.value = terrain.cols;
    rows.value = terrain.rows;
    interval.value = terrain.contourInterval;
  }

  function addButton(parent, title, action) {
    const result = node("button", title);
    result.type = "button";

    result.addEventListener("click", async () => {
      try {
        if (busy()) throw new Error("描画・計算が完了してから操作してください。");
        await action();
      } catch (error) {
        show(error.message, true);
      }
    });

    parent.append(result);
    return result;
  }

  async function saveTerrain(next, before, historyFrame) {
    if (store.getSceneSnapshot().terrain !== before) throw new Error("描画中に地形が更新されました。今回の描画は保存していません。");
    known = next;
    try {
      saving = true;
      await store.setTerrain(next);
      known = store.getSceneSnapshot().terrain;
    } catch (error) {
      known = store.getSceneSnapshot().terrain;
      previewTerrain(known);
      throw error;
    } finally { saving = false; }
    if (historyFrame.kind === 'replace') anchor=null;
    undo.push(historyFrame.kind === 'replace' ? {...historyFrame, after:known} : historyFrame);
    if (undo.length > 20) undo.shift();
    redo = [];
    updateFields();
    show("地形を保存し、配置条件を再検証しました。");
  }

  addButton(actions, "1 格単位に設定", () => {
    cols.value = Math.ceil(Number(width.value)) + 1;
    rows.value = Math.ceil(Number(height.value)) + 1;
    show("列数と行数を設定しました。適用すると編集の間隔が約 1 格になります。");
  });
  addButton(actions, "サイズと等高線間隔を適用", async () => {
    if (!confirm("地図サイズとグリッドを変更しますか？ユニット座標は変更されません。範囲外の地形は切り取られ、新しい範囲は海域になります。")) return;
    const before = store.getSceneSnapshot().terrain;
    finishing = true;
    try {
      const resized = await runBackgroundTask('terrain-resize', {source:before, settings:{
        width:Number(width.value),height:Number(height.value),cols:Number(cols.value),rows:Number(rows.value),contourInterval:Number(interval.value)
      }});
      const next = forkTerrainForEditing(resized);
      await saveTerrain(next,before,{kind:'replace',before,after:next});
    } finally { finishing = false; }
  });

  async function restoreHistory(forward) {
    const source = forward ? redo : undo, destination = forward ? undo : redo;
    if (!source.length) {show(forward ? "やり直せる地形操作はありません。" : "元に戻せる地形操作はありません。");return;}
    const current=store.getSceneSnapshot().terrain, entry=source.at(-1);
    const next=applyTerrainFrame(current,entry,forward);
    finishing=true;saving=true;
    try {
      await store.setTerrain(next);
      known=store.getSceneSnapshot().terrain;
      source.pop();destination.push(entry);anchor=null;
      updateFields();show(forward?"地形操作をやり直しました。":"地形操作を元に戻しました。");
    } catch(error) {known=store.getSceneSnapshot().terrain;previewTerrain(known);throw error;}
    finally {saving=false;finishing=false;}
  }
  const undoBtn=addButton(historyActions,"地形を元に戻す",()=>restoreHistory(false));
  const redoBtn=addButton(historyActions,"地形をやり直す",()=>restoreHistory(true));

  const generatorController = mountTerrainGenerator({
    container, store,
    canAct:()=>!busy()&&!store.isSaving()&&!store.isRecoveryBlocked(),
    setBusy:value=>{finishing=value},
    async saveGenerated(next,before){
      await saveTerrain(next,before,{kind:'replace',before,after:next});
      previewTerrain(store.getSceneSnapshot().terrain);
    }
  });

  function leave(){
    lastPointer=null;
    if(hoverFrame!==null)cancelAnimationFrame(hoverFrame);
    hoverFrame=null;
    cursor.clear();
  }

  function hover(event){
    if(!editing.checked)return;
    lastPointer=event;
    if(hoverFrame!==null)return;
    hoverFrame=requestAnimationFrame(()=>{
      hoverFrame=null;
      if(!editing.checked||!lastPointer)return;
      const p=pickPoint(lastPointer,stroke?.base??getTerrain());
      cursor.draw(p,stroke?.session?.working??getTerrain(),!stroke&&lastPointer.shiftKey?anchor:null,stroke?.brush);
    });
  }

  function schedulePreview(active) {
    if (frame !== null || stroke!==active || active.cancelled) return;
    frame = requestAnimationFrame(() => {
      frame = null;
      if (stroke===active) {
        previewTerrain(active.session.working,active.markersOnly);
        if(lastPointer)hover(lastPointer);
      }
    });
  }

  function invalidateStrokes(){
    anchor=null;
    if(stroke)stroke.cancelled=true;
    for(const active of writes) active.cancelled=true;
  }

  // A new stroke can start while the preceding stroke is being saved. Its
  // screen samples are collected immediately, but each edit gets the last
  // committed terrain as its base, preserving one undo frame per stroke.
  function begin(active) {
    if(active.cancelled)return;
    active.before=store.getSceneSnapshot().terrain;
    // A buffered stroke belongs to this edit sequence, never to an import.
    if(active.before!==known)throw Error("地形が更新されました。描画をやり直してください。");
    active.session=createTerrainStrokeSession(active.before,active.brush);
    if(active.buffer.length)submit(active,active.buffer.splice(0));
  }

  function submit(active,points) {
    if(!points.length||active.cancelled)return;
    active.changed=true;
    if(!active.session){active.buffer.push(...points);return}
    return active.session.enqueue(points).then(()=>schedulePreview(active),error=>{
      active.error=error;
      if(stroke===active)return finish(active,true);
    });
  }

  function paint(event,final=false) {
    const active=stroke, points=[];
    // Keep the picking surface stable while the brush raises its own slope.
    for(const e of event.getCoalescedEvents?.()??[])active.path.add(pickPoint(e,active.base),points);
    active.path.add(pickPoint(event,active.base),points);
    if(final)active.path.flush(points);
    return submit(active,points);
  }

  function finish(event, cancel = false) {
    if (!stroke || stroke.pointerId !== event.pointerId) return;
    const active=stroke;
    stroke=null;
    if(frame!==null){cancelAnimationFrame(frame);frame=null}
    if(svg.hasPointerCapture(event.pointerId))svg.releasePointerCapture(event.pointerId);
    if(cancel)active.cancelled=true;
    if(!active.cancelled&&active.changed)anchor=active.path.end();
    writes.add(active);
    if(!active.cancelled)show(writes.size>1?"描画を順に保存中（"+writes.size+"）":"地形を保存中…");
    tail=active.ready.then(async()=>{
      if(active.error)throw active.error;
      if(active.cancelled||!active.changed){
        await active.session?.cancel();
        previewTerrain(store.getSceneSnapshot().terrain);
        if(!failedWrite)show("地形描画を取り消しました。");
        return;
      }
      const result=await active.session.finish();
      if(active.cancelled)return;
      if(result.frame.changes.length)await saveTerrain(result.terrain,active.before,result.frame);
      else {
        previewTerrain(store.getSceneSnapshot().terrain);
        show("地形を保存しました（変更なし）。浅海は海域、河川と道路は陸地が対象です。");
      }
    }).catch(async error=>{
      failedWrite=error;
      await active.session?.cancel().catch(()=>{});
      invalidateStrokes();
      previewTerrain(store.getSceneSnapshot().terrain);
      show(error.message,true);
    }).finally(()=>{
      writes.delete(active);
      if(lastPointer)hover(lastPointer);
    });
    return tail;
  }

  function down(event) {
    if(!editing.checked || event.button!==0 || stroke)return;
    event.preventDefault();event.stopImmediatePropagation();
    if(finishing || (store.isSaving()&&!saving)){show("計算・保存中です。完了してから描画してください。",true);return}
    if(store.isRecoveryBlocked()){show("保存データを復元してから編集してください。",true);return}
    try {
      const brush=tools.read();
      if(!writes.size)failedWrite=null;
      const active=stroke={pointerId:event.pointerId,base:getTerrain(),brush,
        markersOnly:['river','road','shallow','eraseRiver','eraseRoad','eraseShallow'].includes(brush.mode),
        path:strokePath(brush,event.shiftKey?anchor:null),buffer:[],ready:Promise.resolve()};
      svg.setPointerCapture(event.pointerId);
      if(writes.size){
        active.ready=tail.then(()=>begin(active));
        active.ready.catch(error=>{active.error=error});
      }else begin(active);
      hover(event);
      return paint(event);
    } catch(error) {
      if(stroke){stroke.error=error;return finish(event,true)}
      show(error.message,true);
    }
  }

  function move(event) {
    if(!stroke){hover(event);return}
    if(stroke.pointerId!==event.pointerId)return;
    event.preventDefault();event.stopImmediatePropagation();
    hover(event);
    return paint(event);
  }

  function up(event) {
    if (!stroke || stroke.pointerId !== event.pointerId) return;
    event.stopImmediatePropagation();
    // The pointer may have moved since the last dispatched move event.
    if(Number.isFinite(event.clientX)||Number.isFinite(event.x))paint(event,true);
    else {const points=[];stroke.path.flush(points);submit(stroke,points)}
    return finish(event);
  }

  function cancel(event) { return finish(event,true) }
  function lost(event) { return finish(event,true) }

  function key(event) {
    if(!editing.checked||event.defaultPrevented||event.isComposing||document.querySelector?.("dialog[open]")||
       event.target?.closest?.('input:not([type=checkbox]),select,textarea,[contenteditable=true],dialog'))return;
    if(event.key==='Escape'&&stroke){
      event.preventDefault();finish(stroke,true);
    }else if((event.ctrlKey||event.metaKey) && ['z','y'].includes(event.key.toLowerCase())){
      event.preventDefault();
      event.stopImmediatePropagation();
      if(busy())return;
      (event.key.toLowerCase()==='y'||event.shiftKey?redoBtn:undoBtn).click();
    }else if(!stroke && (event.key==='[' ||event.key===']')){
      event.preventDefault();
      tools.changeRadius(event.key==='['?-5:5);
      if(lastPointer)hover(lastPointer);
    }
  }

  function click(event) {
    if (!editing.checked) return;
    event.stopImmediatePropagation();
  }

  editing.addEventListener("change", async () => {
    if (stroke) await finish({ pointerId: stroke.pointerId }, true);
    svg.classList.toggle("terrain-editing", editing.checked);
    if(!editing.checked) leave();
    else show("ドラッグで描画。浅海は海域、河川と道路は陸地が対象です。");
  });
  
  async function handleDisclosureToggle() {
    if (disclosure.open) {
      // 兼容不支持 details.name 的浏览器。
      const panel = host.closest("#editor") ?? host;

      for (const other of panel.querySelectorAll(
        "details.editor-disclosure"
      )) {
        if (other !== disclosure) other.open = false;
      }

      return;
    }

    // 隐藏地形面板时，取消尚未提交的笔刷操作。
    if (stroke) {
      await finish({ pointerId: stroke.pointerId }, true);
    }

    leave();
    editing.checked = false;
    svg.classList.remove("terrain-editing");
  }

  disclosure.addEventListener("toggle", handleDisclosureToggle);
  // Tabs and the close button can hide an open <details> without toggling it.
  const sidebar=host.closest("#editor");
  const visibility=sidebar && new MutationObserver(()=>{
    if(editing.checked && host.closest("[hidden]"))editing.click();
  });
  visibility?.observe(sidebar,{subtree:true,attributes:true,attributeFilter:['hidden']});


  svg.addEventListener("pointerleave", leave);
  window.addEventListener("keydown", key, true);
  svg.addEventListener("pointerdown", down, true);
  svg.addEventListener("pointermove", move, true);
  svg.addEventListener("pointerup", up, true);
  svg.addEventListener("pointercancel", cancel, true);
  svg.addEventListener("lostpointercapture", lost, true);
  svg.addEventListener("click", click, true);

  const unsubscribe = store.subscribe(async () => {
    const incoming = store.getSceneSnapshot().terrain;

    // 另一页面修改地形或导入场景时，不能重做旧地图上的操作。
    if (!saving && incoming !== known) {
      invalidateStrokes();
      if (stroke) await finish({ pointerId: stroke.pointerId }, true);
      failedWrite=null;
      generatorController.invalidate();
      undo = [];
      redo = [];
      known = incoming;
      show("地形データが更新されました。地形操作履歴をリセットしました。");
    }

    updateFields();
  });

  updateFields();
  show("地形編集モードを有効にして描画してください。");

  return {
    canChangeDisplay:()=>!busy(),
    drawing:()=>!!stroke,
    async whenSaved(){
      if(stroke||finishing)throw Error("地形の編集を完了してください。");
      while(writes.size)await tail;
      if(failedWrite){const error=failedWrite;failedWrite=null;throw error}
    },
    async resetHistory() {
      invalidateStrokes();
      failedWrite=null;
      generatorController.invalidate();
      // 切换场景时清理上一张地图的撤销、重做记录。
      if (stroke) {
        await finish({ pointerId: stroke.pointerId }, true);
      }

      undo = [];
      redo = [];
      known = getTerrain();

      leave();
      editing.checked = false;
      svg.classList.remove("terrain-editing");

      updateFields();
      environmentController.refresh();
      show("作戦を切り替えました。地形操作履歴をリセットしました。");
    },

    async destroy() {

      invalidateStrokes();
      generatorController.destroy();
      environmentController.destroy();

      if (stroke) await finish({ pointerId: stroke.pointerId }, true);
      await tail;
      unsubscribe();

      visibility?.disconnect();
      disclosure.removeEventListener("toggle", handleDisclosureToggle);
      svg.classList.remove("terrain-editing");

      leave();
      cursor.destroy();
      window.removeEventListener("keydown", key, true);
      svg.removeEventListener("pointerleave", leave);
      svg.removeEventListener("pointerdown", down, true);
      svg.removeEventListener("pointermove", move, true);
      svg.removeEventListener("pointerup", up, true);
      svg.removeEventListener("pointercancel", cancel, true);
      svg.removeEventListener("lostpointercapture", lost, true);
      svg.removeEventListener("click", click, true);
      
    }
  };
}
