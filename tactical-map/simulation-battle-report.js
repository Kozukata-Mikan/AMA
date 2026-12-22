// 战斗报告只读取真实结算历史。
// 不结算、不投币、不扣弹、不修改场景或旧记录。

const PHASE_LABELS = {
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
};

const SIDE_LABELS = {
  ally: "味方",
  enemy: "敵",
  neutral: "中立"
};

const STATUS_LABELS = {
  intact: "無傷",
  minor: "軽微な損傷",
  normal: "正常",
  light: "小破",
  moderate: "中破",
  heavy: "大破",
  sinking: "沈没寸前",
  sunk: "沈没"
};

function count(value, label) {
  if (!Number.isSafeInteger(value) || value < 0) {
    throw new Error(`${label}の記録が不正です。`);
  }

  return value;
}

function phaseLabel(id) {
  return PHASE_LABELS[id] ?? id ?? "未記録";
}

function unitName(unit, id) {
  return unit?.name || `名称未記録（${id}）`;
}

function weaponLabel(actor, groupId) {
  const group = actor?.equipmentState?.groups?.find(
    item => item.id === groupId
  );

  const equipment = actor?.snapshot?.equipmentSnapshots?.find(
    item => item.id === group?.equipmentId
  );

  return equipment?.name ||
    equipment?.label ||
    equipment?.id ||
    "兵装名未記録";
}

function add(map, key, create) {
  if (!map.has(key)) map.set(key, create());
  return map.get(key);
}

export function buildBattleReport(scene) {
  const ending = scene.simulationEndRuntime;

  if (!ending || ending.endedAt === null) {
    throw new Error(
      "全陣営の戦闘記録は、推演終了後に確認できます。"
    );
  }

  const records = scene.settlementRuntime?.attackRecords;

  if (!Array.isArray(records)) {
    throw new Error("正式結算の履歴を確認できません。");
  }

  const unitsById = new Map(
    scene.instances.map(unit => [unit.instanceId, unit])
  );

  const summaries = new Map();

  for (const unit of scene.instances) {
    summaries.set(unit.instanceId, {
      id: unit.instanceId,
      name: unitName(unit, unit.instanceId),
      side: SIDE_LABELS[unit.side] ?? "不明",
      attackCommandKeys: new Set(),
      receivedProjections: 0,
      receivedHits: 0,
      receivedWeapons: new Map(),
      calculatedDamage: 0,
      collisionCount: 0,
      collisionRequestedDamage: 0,
      collisionActualHpLoss: 0,
      currentHp: unit.currentHp,
      status: STATUS_LABELS[unit.shipState?.status] ??
        unit.shipState?.status ??
        "状態未記録"
    });
  }

  function summaryFor(id) {
    return add(summaries, id, () => ({
      id,
      name: unitName(unitsById.get(id), id),
      side: "不明",
      attackCommandKeys: new Set(),
      receivedProjections: 0,
      receivedHits: 0,
      receivedWeapons: new Map(),
      calculatedDamage: 0,
      collisionCount: 0,
      collisionRequestedDamage: 0,
      collisionActualHpLoss: 0,
      currentHp: null,
      status: "状態未記録"
    }));
  }

  const rounds = new Map();
  const commands = new Set();
  const hitKeys = new Set();

  let projectionCount = 0;
  let totalHits = 0;

  for (const record of records) {
    const round = add(rounds, record.turnNumber, () => ({
      number: record.turnNumber,
      phases: new Set(),
      attacks: new Map(),
      damage: new Map(),
      collisions: [],
      collisionDamage: []
    }));


    round.phases.add(record.phaseId);

    for (const hit of record.hitReports) {
      if (
        !hit ||
        typeof hit.commandId !== "string" ||
        typeof hit.unitId !== "string" ||
        typeof hit.groupId !== "string" ||
        typeof hit.targetId !== "string"
      ) {
        throw new Error("攻撃者・兵装・目標の履歴が不正です。");
      }

      const occurrenceIndex = count(
        hit.occurrenceIndex ?? 0,
        "対象別投射番号"
      );

      const hitCount = count(hit.hit?.hitCount, "命中数");

      const commandKey = JSON.stringify([
        record.turnNumber,
        record.phaseId,
        hit.commandId
      ]);

      const hitKey = JSON.stringify([
        commandKey,
        occurrenceIndex
      ]);

      if (hitKeys.has(hitKey)) {
        throw new Error("対象別投射の履歴が重複しています。");
      }

      hitKeys.add(hitKey);
      commands.add(commandKey);

      const actor = unitsById.get(hit.unitId);
      const target = unitsById.get(hit.targetId);
      const weapon = weaponLabel(actor, hit.groupId);

      const source = hit.commandId.startsWith("autonomy:")
        ? "自律"
        : "手動";

      // 同一回合、攻击者、实际目标、兵装和来源合并展示。
      const rowKey = JSON.stringify([
        hit.unitId,
        hit.targetId,
        weapon,
        source
      ]);

      const row = add(round.attacks, rowKey, () => ({
        actor: unitName(actor, hit.unitId),
        target: unitName(target, hit.targetId),
        weapon,
        source,
        projections: 0,
        hits: 0,
        phases: new Set()
      }));

      row.projections += 1;
      row.hits += hitCount;
      row.phases.add(record.phaseId);

      projectionCount += 1;
      totalHits += hitCount;

      summaryFor(hit.unitId).attackCommandKeys.add(commandKey);

      const victim = summaryFor(hit.targetId);
      victim.receivedProjections += 1;
      victim.receivedHits += hitCount;

      const received = add(victim.receivedWeapons, weapon, () => ({
        weapon,
        projections: 0,
        hits: 0
      }));

      received.projections += 1;
      received.hits += hitCount;
    }

    // 伤害是按目标合算的，不擅自归因给某一次攻击。
    for (const targetReport of record.targetReports) {
      const damage = count(
        targetReport.hpDamage,
        "算定耐性被害"
      );

      const id = targetReport.targetId;
      const row = add(round.damage, id, () => ({
        target: unitName(unitsById.get(id), id),
        calculatedDamage: 0
      }));

      row.calculatedDamage += damage;
      summaryFor(id).calculatedDamage += damage;
    }
  }

    // 撞击来自正式移动历史，不混入武器攻击次数和命中数。
  // 旧推演没有移动历史时，不补造过去的撞击。
  const movementRecords = scene.movementRuntime === undefined
    ? []
    : scene.movementRuntime?.records;

  if (!Array.isArray(movementRecords)) {
    throw new Error("移動履歴を確認できません。");
  }

  let collisionCount = 0;
  const movementTurns = new Set();

  for (const record of movementRecords) {
    if (
      !record ||
      record.version !== 1 ||
      record.phaseId !== "movement" ||
      !Number.isSafeInteger(record.turnNumber) ||
      record.turnNumber < 1 ||
      record.turnNumber > scene.turn.number ||
      movementTurns.has(record.turnNumber) ||
      !Number.isSafeInteger(record.elapsedMinutes) ||
      record.elapsedMinutes < 0 ||
      !Array.isArray(record.collisions) ||
      !Array.isArray(record.damageReports)
    ) {
      throw new Error("撞撃を含む移動履歴が不正です。");
    }

    movementTurns.add(record.turnNumber);

    // 没有撞击的移动记录不额外创建报告回合。
    if (record.collisions.length === 0) continue;

    const round = add(rounds, record.turnNumber, () => ({
      number: record.turnNumber,
      phases: new Set(),
      attacks: new Map(),
      damage: new Map(),
      collisions: [],
      collisionDamage: []
    }));

    round.phases.add("movement");

    const events = record.collisions.map((collision, index) => {
      if (
        !collision ||
        !Number.isFinite(collision.time) ||
        collision.time < 0 ||
        collision.time > 1 ||
        !Array.isArray(collision.unitIds) ||
        collision.unitIds.length !== 2 ||
        collision.unitIds[0] === collision.unitIds[1] ||
        collision.unitIds.some(id =>
          typeof id !== "string" ||
          !unitsById.has(id)
        )
      ) {
        throw new Error("撞撃の参加ユニットまたは発生順序が不正です。");
      }

      return {
        eventIndex: index,
        time: collision.time,
        elapsedMinutes: record.elapsedMinutes,
        participants: collision.unitIds.map(id => {
          const unit = unitsById.get(id);

          return {
            id,
            name: unitName(unit, id),
            side: SIDE_LABELS[unit.side] ?? "不明"
          };
        })
      };
    });

    // 同时发生的事件保留原保存顺序。
    events.sort((a, b) =>
      a.time - b.time ||
      a.eventIndex - b.eventIndex
    );

        // 每次撞击计一次参与次数；
    // 阶段合算伤害只按 damageReports 累计一次。
    const participants = new Set();

    for (const event of events) {
      for (const participant of event.participants) {
        participants.add(participant.id);
        summaryFor(participant.id).collisionCount += 1;
      }
    }

    const reportedIds = new Set();

    for (const damage of record.damageReports) {
      if (
        !damage ||
        damage.version !== 1 ||
        damage.turnNumber !== record.turnNumber ||
        damage.phaseId !== "movement" ||
        typeof damage.targetId !== "string" ||
        !participants.has(damage.targetId) ||
        reportedIds.has(damage.targetId)
      ) {
        throw new Error(
          "撞撃被害の対象・段階が不正、または重複しています。"
        );
      }

      const requestedHpDamage = count(
        damage.requestedHpDamage,
        "撞撃による算定耐性被害"
      );

      // 耐性允许有限数值，不能擅自要求历史耐性必须为整数。
      for (const key of [
        "actualHpLoss",
        "beforeHp",
        "afterHp"
      ]) {
        if (
          !Number.isFinite(damage[key]) ||
          damage[key] < 0
        ) {
          throw new Error("撞撃による耐性変化の履歴が不正です。");
        }
      }

      if (
        damage.actualHpLoss !==
          damage.beforeHp - damage.afterHp ||
        damage.actualHpLoss > requestedHpDamage + 1e-7 ||
        !Object.hasOwn(STATUS_LABELS, damage.beforeStatus) ||
        !Object.hasOwn(STATUS_LABELS, damage.afterStatus)
      ) {
        throw new Error("撞撃被害と耐性・状態の履歴が一致しません。");
      }

      reportedIds.add(damage.targetId);

      const unit = unitsById.get(damage.targetId);
      const summary = summaryFor(damage.targetId);

      summary.collisionRequestedDamage += requestedHpDamage;
      summary.collisionActualHpLoss += damage.actualHpLoss;

      round.collisionDamage.push({
        id: damage.targetId,
        name: unitName(unit, damage.targetId),
        requestedHpDamage,
        actualHpLoss: damage.actualHpLoss,
        beforeHp: damage.beforeHp,
        afterHp: damage.afterHp,
        beforeStatus: STATUS_LABELS[damage.beforeStatus],
        afterStatus: STATUS_LABELS[damage.afterStatus]
      });
    }

    // 当前移动结算对每名撞击参与舰生成一份合算报告。
    // 报告缺失时明确报错，不根据最大耐性倒推旧伤害。
    if (reportedIds.size !== participants.size) {
      throw new Error("撞撃参加ユニットの被害履歴が不足しています。");
    }

    round.collisions.push(...events);
    collisionCount += events.length;
  }

  
  const pending = scene.attackRuntime?.commands ?? [];

  return {
    name: scene.name,
    endedAt: ending.endedAt,
    endedTurnNumber: ending.turnNumber,
    endedPhase: phaseLabel(ending.phaseId),
    elapsedMinutes: scene.turn.elapsedMinutes,
    recordCount: records.length,
    commandCount: commands.size,
    projectionCount,
    totalHits,
    collisionCount,


    rounds: [...rounds.values()]
      .sort((a, b) => a.number - b.number)
      .map(round => ({
        number: round.number,
                phases: [...round.phases]
          .sort((a, b) =>
            Object.keys(PHASE_LABELS).indexOf(a) -
            Object.keys(PHASE_LABELS).indexOf(b)
          )
          .map(phaseLabel),
        attacks: [...round.attacks.values()].map(row => ({
          ...row,
          phases: [...row.phases].map(phaseLabel)
        })),
        damage: [...round.damage.values()],
        collisions: round.collisions,
        collisionDamage: round.collisionDamage
      })),

    units: [...summaries.values()].map(unit => ({
      id: unit.id,
      name: unit.name,
      side: unit.side,
      attackCommands: unit.attackCommandKeys.size,
      receivedProjections: unit.receivedProjections,
      receivedHits: unit.receivedHits,
      receivedWeapons: [...unit.receivedWeapons.values()],
      calculatedDamage: unit.calculatedDamage,
      collisionCount: unit.collisionCount,
      collisionRequestedDamage: unit.collisionRequestedDamage,
      collisionActualHpLoss: unit.collisionActualHpLoss,
      currentHp: unit.currentHp,
      status: unit.status
    })),

    // 只读保存的计划，不执行、不取消、不重新判断目标。
    pending: pending.map(command => {
      const actor = unitsById.get(command.unitId);

      const targetRef = command.targetRef ??
        (
          command.targetId
            ? { kind: "unit", id: command.targetId }
            : null
        );

      let target = "目標未記録";

      if (targetRef?.kind === "unit") {
        target = unitName(
          unitsById.get(targetRef.id),
          targetRef.id
        );
      } else if (targetRef?.kind === "point") {
        target=`座標（${targetRef.x}, ${targetRef.y}, ${targetRef.z}）`;
      } else if (targetRef?.kind === "group") {
        target = scene.groups.find(
          group => group.id === targetRef.id
        )?.name || `編隊名未記録（${targetRef.id}）`;
      }

      return {
        actor: unitName(actor, command.unitId),
        target,
        weapon: weaponLabel(actor, command.groupId),
        phase: phaseLabel(command.phaseId)
      };
    })
  };
}

// ===== 界面 =====

function element(tag, text = "") {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}

function paragraph(text) {
  const node = element("p", text);
  node.className = "note";
  return node;
}

function table(headers, rows) {
  const wrap = element("div");
  wrap.className = "battle-report-table-wrap";

  const result = element("table");
  result.className = "battle-report-table";

  const head = element("thead");
  const heading = element("tr");

  for (const label of headers) {
    const cell = element("th", label);
    cell.scope = "col";
    heading.append(cell);
  }

  head.append(heading);

  const body = element("tbody");

  for (const values of rows) {
    const row = element("tr");

    for (const value of values) {
      row.append(element("td", String(value)));
    }

    body.append(row);
  }

  result.append(head, body);
  wrap.append(result);

  return wrap;
}

function renderBattleReport(report, nodes) {
  nodes.battleReportStatus.textContent =
    "推演終了後の全陣営復盤記録です。\n" +
    "保存された正式結算履歴だけを集計しています。" +
    "履歴のない過去の行動は推定しません。\n" +
    "実行命令数＝装備組の攻撃命令数。" +
    "対象別投射数＝実際の対象に対する投射回数。" +
    "範囲攻撃では両者が異なります。";

  nodes.battleReportOverview.replaceChildren(paragraph([
    `シナリオ：${report.name}`,
    `終了：ラウンド${report.endedTurnNumber} / ${report.endedPhase}`,
    `終了日時：${new Date(report.endedAt).toLocaleString("ja-JP")}`,
    `経過時間：${report.elapsedMinutes}分`,
    `結算済み攻撃段階：${report.recordCount}`,
    `実行命令：${report.commandCount}件`,
    `対象別投射：${report.projectionCount}回 / 命中：${report.totalHits}枚`,
    `撞撃：${report.collisionCount}件`,
    "終了ラウンドは、途中までの記録を含む場合があります。"
  ].join("\n")));

  nodes.battleReportRounds.replaceChildren();

  if (!report.rounds.length) {
    nodes.battleReportRounds.append(
      paragraph("保存された正式攻撃・撞撃履歴はありません。")
    );
  }

  for (const round of report.rounds) {
    const section = element("details");
    section.open = true;

    section.append(element(
      "summary",
      `ラウンド${round.number} / ${round.phases.join("・")}`
    ));

        if (round.collisions.length) {
      section.append(paragraph("【移動段階の撞撃】"));

      section.append(table(
        ["発生順", "撞撃した双方", "段階", "保存時の経過時間"],
        round.collisions.map((collision, index) => [
          String(index + 1),
          collision.participants.map(unit =>
            `${unit.name} / ${unit.side}\nID：${unit.id}`
          ).join("\n↔\n"),
          "移動段階",
          `${collision.elapsedMinutes}分`
        ])
      ));

      section.append(paragraph(
        "同時発生の撞撃は保存順に表示します。" +
        "経過時間は移動結算時に保存された値です。" +
        "移動途中の発生時刻を分単位で推定していません。"
      ));
    }

       if (round.collisionDamage.length) {
      section.append(paragraph(
        "【移動段階の撞撃被害・ユニット別合算】"
      ));

      section.append(table(
        ["ユニット", "算定被害", "実際の耐性減少", "耐性変化", "状態変化"],
        round.collisionDamage.map(row => [
          `${row.name}\nID：${row.id}`,
          row.requestedHpDamage,
          row.actualHpLoss,
          `${row.beforeHp} → ${row.afterHp}`,
          `${row.beforeStatus} → ${row.afterStatus}`
        ])
      ));

      section.append(paragraph(
        "同じ移動段階で複数回撞撃した場合、" +
        "被害はユニットごとの合算値です。" +
        "各撞撃への割当ては推定していません。\n" +
        "算定被害と実際の耐性減少は別の値です。"
      ));
    }

    
    if (round.attacks.length) {
      section.append(table(
        ["攻撃側 → 目標", "兵装", "投射 / 命中", "段階", "操作"],
        round.attacks.map(row => [
          `${row.actor} → ${row.target}`,
          row.weapon,
          `${row.projections}回 / ${row.hits}枚`,
          row.phases.join("・"),
          row.source
        ])
      ));
    } else {
      section.append(paragraph("このラウンドの実行攻撃はありません。"));
    }

    if (round.damage.length) {
      section.append(paragraph(
        "【目標別の算定耐性被害】\n" +
        round.damage.map(row =>
          `${row.target}：${row.calculatedDamage}`
        ).join("\n") +
        "\n耐性被害は目標ごとの合算値です。" +
        "個々の攻撃への割当てや、終了時耐性との差とは区別します。"
      ));
    }

    nodes.battleReportRounds.append(section);
  }

  nodes.battleReportUnits.replaceChildren();

  if (report.units.length) {
        nodes.battleReportUnits.append(table(
      [
        "ユニット",
        "実行攻撃・受けた投射",
        "攻撃による算定耐性被害",
        "撞撃の参加・被害",
        "終了時状態"
      ],
      report.units.map(unit => [
        `${unit.name} / ${unit.side}`,

        [
          unit.attackCommands
            ? `実行攻撃：${unit.attackCommands}件`
            : "実行された攻撃なし",

          unit.receivedWeapons.length
            ? unit.receivedWeapons.map(item =>
                `${item.weapon}：投射${item.projections}回 / 命中${item.hits}枚`
              ).join("\n")
            : "受けた武器投射：記録なし"
        ].join("\n"),

        String(unit.calculatedDamage),

        unit.collisionCount
          ? [
              `撞撃参加：${unit.collisionCount}回`,
              `算定被害：${unit.collisionRequestedDamage}`,
              `実際の耐性減少：${unit.collisionActualHpLoss}`
            ].join("\n")
          : "撞撃記録なし",

        `耐性：${unit.currentHp ?? "未記録"} / ${unit.status}`
      ])
    ));
  }

  nodes.battleReportUnits.append(paragraph(
    "「実行された攻撃なし」は、保存履歴内に実行攻撃がないことを示します。" +
    "撞撃は武器攻撃の命令数・投射数・命中数に含みません。" +
    "待機理由や行動不能の原因を推定する表示ではありません。"
  ));

  nodes.battleReportPending.replaceChildren();

  if (report.pending.length) {
    nodes.battleReportPending.append(table(
      ["行動側 → 主目標", "兵装", "予定段階"],
      report.pending.map(plan => [
        `${plan.actor} → ${plan.target}`,
        plan.weapon,
        plan.phase
      ])
    ));
  } else {
    nodes.battleReportPending.append(
      paragraph("未実行の攻撃計画はありません。")
    );
  }
}

function renderObservedRound(report, nodes) {
  nodes.battleReportStatus.textContent =
    `ラウンド${report.roundNumber} / ${SIDE_LABELS[report.side]}視点 / 終了時刻 DAY${report.day??1} ${report.time}\n` +
    '自陣営が関わった結算と、回合終了時に確認できた艦船を表示します。';
  const content = nodes.roundBattleReportContent;
  content.replaceChildren();

  function section(title, columns, rows, empty) {
    const block = element('section');
    block.className = 'battle-report-section';
    block.append(element('h3', title), rows.length ? table(columns, rows) : paragraph(empty));
    content.append(block);
    return block;
  }
  section('攻撃・被弾', ['段階', '攻撃側', '目標', '自陣営の兵装', '命中'],
    report.attacks.map(row => [phaseLabel(row.phase), row.actor, row.target, row.weapon ?? '—', row.hits]),
    '実行した攻撃や確認した被弾はありません。');
  if(report.occupations?.length)section('施設占領',['施設','結果','自陣営の航空機喪失'],
    report.occupations.map(row=>[row.name,row.taken?'占領':'喪失',row.lost+'機']),'');
  section('航空機の迷航・不時着', ['機体', '判定', '硬貨', '結果'],
    (report.aircraftLosses ?? []).map(r => [r.aircraftName, r.kind==='navigation-loss'?'迷航':'不時着',r.rolls.map(h=>h?'表':'裏').join('・'),(r.kind==='navigation-loss'?r.crashed:!r.success)?'墜落':'生還']),
    'このラウンドの航空機損失判定はありません。');
  section('自陣営の対空妨害', ['段階', '機隊', '機数', '総投射', '追加不利'],
    (report.disruption ?? []).map(row => [phaseLabel(row.phase), row.aircraft.join('・'), row.aircraftCount, row.projection, row.addedPenalties]),
    '記録された対空妨害はありません。');
  section('気泡幕・傍受・機雷・観測気球', ['段階','行動','ユニット','結果'],
    (report.fieldEvents??[]).map(r=>[phaseLabel(r.phase),({'mine-laid':'機雷敷設','mine-cleared':'掃海','mine-triggered':'機雷爆発',bubble:'気泡幕弾',balloon:'観測気球'})[r.kind],r.unit,r.kind==='balloon'?(r.raised?'上昇':'降下'):r.damage??'—']),
    '野外支援の記録はありません。');
  section('撞撃', ['接触した艦船', '回数'],
    report.collisions.map(row => [`${row.first} ↔ ${row.second}`, row.count]),
    '自陣営の撞撃はありません。');
  section('自陣営の算定耐性被害', ['段階', '艦船', '被害'],
    report.damage.map(row => [phaseLabel(row.phase), row.target, row.damage]),
    '記録された算定耐性被害はありません。');
  const status = value => STATUS_LABELS[value] ?? '—';
  section('自陣営の終了時状態', ['艦船', '耐性', '状態'],
    report.ownUnits.map(unit => [unit.name, unit.hp ?? '—', status(unit.status)]),
    '自陣営の艦船はありません。');
  const contacts = section('終了時に確認した他陣営', ['艦船', '状態'],
    report.contacts.map(unit => [unit.name, status(unit.status)]), '識別できた艦船はありません。');
  contacts.append(paragraph(`未識別の影：${report.shadows}`));
}

export function mountBattleReportUI(store) {
  const required = [
    "endSimulation",
    "showBattleReport",
    "showRoundBattleReport",
    "battleReportTitle",
    "battleReportRound",
    "roundBattleReport",
    "roundBattleReportContent",
    "fullBattleReport",
    "battleReportDialog",
    "battleReportStatus",
    "battleReportOverview",
    "battleReportRounds",
    "battleReportUnits",
    "battleReportPending"
  ];

  const nodes = {};

  for (const id of required) {
    nodes[id] = document.getElementById(id);

    if (!nodes[id]) {
      throw new Error(`戦闘記録の表示要素がありません：${id}`);
    }
  }

  const aside = document.querySelector(".workspace > aside");
  const controller = new AbortController();
  let disposed = false;
  let openRoundSide = null;

  function showError(error) {
    console.error(error);

    const status = document.getElementById("status");
    if (!status) return;

    const ended = store.getSimulationStatus().ended;

    status.textContent = ended
      ? "推演は終了しています。\n" +
        `戦闘記録の表示処理：${error.message}`
      : error.message;

    status.classList.add("error");
  }

  function freezeControls() {
    if (!aside || !store.getSimulationStatus().ended) return;

    // 保留单位浏览与筛选；禁止操作面板继续写入。
    for (const control of aside.querySelectorAll(
      "button, input, select, textarea"
    )) {
      const browseControl =
        control.closest(".tool-navigation") ||
        control.id === "branchFilter" ||
        control.id === "sideFilter" ||
        (
          control.tagName === "BUTTON" &&
          control.closest("#units")
        );

      if (!browseControl && !control.disabled) {
        control.disabled = true;
      }
    }
  }

  function sync() {
    if (disposed) return;

    const status = store.getSimulationStatus();

    nodes.endSimulation.disabled = status.ended;
    nodes.endSimulation.textContent = status.ended
      ? "推演終了済み"
      : "推演を終了";

    nodes.showBattleReport.disabled = !status.ended;
    const observed = store.getRoundBattleReportStatus();
    nodes.showRoundBattleReport.hidden = status.ended || store.getControlSettings().enemyAutonomy;
    nodes.showRoundBattleReport.disabled = observed.rounds.length === 0;
    if (openRoundSide && (observed.side !== openRoundSide || !observed.rounds.length)) {
      nodes.battleReportDialog.close();
      clearRoundReport();
    }

    freezeControls();
  }

  function openReport() {
    const report = store.getBattleReport();

    clearRoundReport();
    nodes.battleReportTitle.textContent = '戦闘記録';
    nodes.fullBattleReport.hidden = false;
    renderBattleReport(report, nodes);

    if (!nodes.battleReportDialog.open) {
      nodes.battleReportDialog.showModal();
    }
  }

  function clearRoundReport() {
    if (!openRoundSide) return;
    openRoundSide = null;
    nodes.roundBattleReport.hidden = true;
    nodes.roundBattleReportContent.replaceChildren();
    nodes.battleReportStatus.textContent = '';
  }

  function openRoundReport() {
    const {rounds} = store.getRoundBattleReportStatus();
    const newest = rounds.at(-1);
    const report = store.getRoundBattleReport(newest);
    nodes.battleReportRound.replaceChildren(...rounds.toReversed().map(round => {
      const option = element('option', `ラウンド${round}`);
      option.value = String(round);
      return option;
    }));
    nodes.battleReportRound.value = String(newest);
    openRoundSide = report.side;
    nodes.battleReportTitle.textContent = 'ラウンド戦闘記録';
    nodes.fullBattleReport.hidden = true;
    nodes.roundBattleReport.hidden = false;
    renderObservedRound(report, nodes);
    nodes.battleReportDialog.showModal();
  }

  nodes.showRoundBattleReport.addEventListener('click', () => {
    try {
      openRoundReport();
    } catch (error) {
      showError(error);
    }
  }, {signal:controller.signal});
  nodes.battleReportRound.addEventListener('change', () => {
    try {
      renderObservedRound(store.getRoundBattleReport(Number(nodes.battleReportRound.value)), nodes);
    } catch (error) {
      showError(error);
      nodes.battleReportDialog.close();
    }
  }, {signal:controller.signal});
  nodes.battleReportDialog.addEventListener('close', clearRoundReport, {signal:controller.signal});

  nodes.endSimulation.addEventListener("click", async () => {
    try {
      const status = store.getSimulationStatus();

      if (status.ended) {
        openReport();
        return;
      }

      if (!window.confirm(
        "推演を終了し、全陣営の戦闘記録を表示します。\n" +
        "未実行の攻撃計画は実行されません。\n" +
        "終了後は行動や設定を変更できません。"
      )) {
        return;
      }

      await store.endSimulation(status.revision);

      const message = document.getElementById("status");

      if (message) {
        message.textContent =
          store.getCampaignGoals?.().length?"推演を終了しました。戦役結果を表示します。":"推演を終了しました。保存済みの戦闘記録を表示します。";
        message.classList.remove("error");
      }

      if(!store.getCampaignGoals?.().length)openReport();
    } catch (error) {
      // 报告渲染失败不冒充结束保存失败。
      showError(error);
    }
  }, { signal: controller.signal });

  nodes.showBattleReport.addEventListener("click", () => {
    try {
      openReport();
    } catch (error) {
      showError(error);
    }
  }, { signal: controller.signal });

  // 动态面板重建后，也保持结束后的只读显示。
  const observer = aside
    ? new MutationObserver(freezeControls)
    : null;

  observer?.observe(aside, {
    childList: true,
    subtree: true
  });

  const unsubscribe = store.subscribe(sync);

  sync();

  // 刷新已结束的推演时，自动重新展示报告。
  if (store.getSimulationStatus().ended&&!store.getCampaignGoals?.().length) {
    try {
      openReport();
    } catch (error) {
      showError(error);
    }
  }

  return () => {
    disposed = true;
    controller.abort();
    observer?.disconnect();
    unsubscribe();

    if (nodes.battleReportDialog.open) {
      nodes.battleReportDialog.close();
    }
  };
}
