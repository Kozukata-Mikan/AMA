// 本模块不修改地图，不执行伤害，不自动推进回合。

import { t, locale } from "../js/locale.js";
import { TURN_PHASES } from "./rules-engine.js";

// 规则书使用实际存档阶段ID，不另造select／resolve阶段。
export const SIMULATION_PHASES = TURN_PHASES;


export function getPhaseLabel(id) {
  return SIMULATION_PHASES.find(phase => phase.id === id)?.label
    ?? "不明な段階";
}

/**
 * 从同一次序开始时的战场快照筛选可发动的行动。
 *
 * isEligible(action, scene) 必须由正式规则引擎提供，
 * 负责检查存活、无法行动、武器条件等。
 *
 * 本函数不计算伤害，也不修改传入的场景。
 */
export function prepareOrderBatch(
  scene,
  order,
  submittedActions,
  isEligible
) {
  if (!Number.isInteger(order) || order < 1 || order > 5) {
    throw new Error("次序は1から5までの整数で指定してください。");
  }

  if (
    !Array.isArray(submittedActions) ||
    typeof isEligible !== "function"
  ) {
    throw new Error("行動一覧または実行資格の判定ルールがありません。");
  }

  const copy = value => JSON.parse(JSON.stringify(value));
  const startScene = copy(scene);

  const accepted = [];
  const cancelled = [];

  for (const source of submittedActions) {
    if (source.order !== order) continue;

    const action = copy(source);

    // 每个行动都依据同一份阶段开始状态判定。
    // 给判定器独立副本，避免意外修改影响后续行动。
    const result = isEligible(
      copy(action),
      copy(startScene)
    );

    if (!result || typeof result.allowed !== "boolean") {
      throw new Error("実行資格の判定結果には、allowedの真偽値が必要です。");
    }

    if (result.allowed) {
      accepted.push(action);
    } else {
      cancelled.push({
        action,
        reason: result.reason ?? "この次序の開始時点で実行資格を満たしていません。"
      });
    }
  }

  return {
    order,
    startScene,
    accepted,
    cancelled
  };
}

// 仅判断拦截的次序门槛。
// 通过本检查不代表具有拦截能力，也不代表拦截成功。
export function passesInterceptionOrder(
  weaponOrder,
  entityOrder
) {
  for (const order of [weaponOrder, entityOrder]) {
    if (!Number.isInteger(order) || order < 1 || order > 5) {
      throw new Error("迎撃側と実体攻撃の次序は、1から5までの整数で指定してください。");
    }
  }

  return weaponOrder >= entityOrder;
}

// Rulebook copy. Each row contains Japanese, Simplified Chinese and English.
// Chapter titles and paragraphs stay together so inline glossary links and
// searches use the same translation without altering any simulation data.
const chapters = [
  [
    ["1. 操作と自律行動",
     "1. 操作与自主行动",
     "1. Controls and autonomy"],
    ["指揮、部隊選択、命令、ターン進行は「集中 2D」で行います。「遥望 3D」は観察専用です。左ドラッグで移動、右ドラッグで回転、ホイールで拡大・縮小、スペースで視点を戻します。右上の「集中に戻る」または Esc で元の指揮画面へ戻ります。戦闘再生は遥望のみで、再生位置と速度は自由に調整できます。",
     "在“专注 2D”中指挥部队、选择单位、下达命令和推进回合。“遥望 3D”仅供观察。按住左键拖动平移，右键拖动旋转，滚轮缩放，空格键重置视角。点击右上角“返回专注模式”或按 Esc 回到指挥画面。战斗回放只使用遥望视角，可自由调整进度和速度。",
     "Use Focus 2D to select units, issue commands and advance turns. In 3D View you can only observe. Drag with the left button to pan or the right to rotate. Scroll to zoom and press Space to reset the camera. Select Back to Focus at the top right or press Esc to resume command. Combat replays use the 3D view. You can seek and adjust the playback rate."],
    ["次序の処理後、観察できる交戦があれば金色の「hit」、なければ「None」が点灯します。「hit」は命中の判定ではありません。地図と再生画面の上部にある数字を押すと、その次序の交戦を一覧から選べます。8 件以上なら番号や部隊名で検索できます。Esc で一覧を閉じ、再生中に Esc を押すと地図に戻ります。次の次序に進むと前の映像は消去されます。PAS では切替ボタンは表示されません。",
     "次序结算后，金色 hit 表示本次序有可见交战，即使全部未命中也会显示。没有可见交战时显示 None。点击地图或遥望窗口顶部的数字，展开本次序的交战列表。达到 8 场时可按编号或单位名搜索。按 Esc 收起列表，再按 Esc 返回地图。进入下一次序后清除旧回放，PAS 不显示切换控件。",
     "After each numbered order, gold “hit” means you observed an engagement, even if every shot missed. “None” means no engagement was visible. Select the counter above the map or replay to pick an engagement from that order. For eight or more, search by number or unit name. Esc closes the list, then returns to the map. Moving on clears the recording. Controls are hidden during PAS."],
    ["「レイヤー」→「画質・演出」で画質を選びます。多数の部隊を表示する場合は性能優先をお試しください。立体模型、受像効果、画面切替演出、計算が2秒を超えた際の字幕を個別に切り替えられます。演出の強さを0%にすると字幕は簡易表示になります。",
     "在“图层 → 画质与演出”中选择画质。单位较多时可试用性能优先。立体模型、电视滤镜、转场动画和计算超过 2 秒时的字幕可以分别开关。演出效果调至 0% 时，字幕采用简洁样式。",
     "Choose a graphics preset under Layers → Graphics and Effects. Try Performance for large forces. You can toggle 3D models, TV effects, transitions and captions for calculations that take over 2 seconds. At 0% effect intensity, captions use a simpler style."],
    ["自律行動が無効の場合、観察陣営を味方・敵・中立から選び、その陣営のユニットを手動操作します。有効の場合は味方を操作し、敵・中立の艦船、陸軍、特殊ユニットが自律行動します。観察陣営は味方に固定されます。",
     "关闭自主行动后，选择我方、敌方或中立为观察阵营，即可手动操作该阵营的单位。开启后，观察视角固定在我方，你只指挥我方，敌方和中立的舰船、陆军、特殊单位自主行动。",
     "With autonomy off, switch the observing side to Friendly, Enemy or Neutral to control that side manually. With autonomy on, you command and observe only friendly forces. Enemy and neutral ships, ground forces and special units act on their own."],
    ["設定はラウンド開始または移動段階で切り替えられます。敵・中立の手動計画が残っている場合は、取り消してから自律行動を有効にしてください。",
     "可在回合开始或移动阶段切换。开启自主行动前，请先取消敌方和中立尚未执行的手动计划。",
     "Change this setting at the start of a round or during movement. Cancel pending manual plans for enemy and neutral forces before enabling autonomy."],
    ["観察陣営による制限は地図・詳細・目標選択・観察JSONに適用されます。敵・中立の行動方針は第17章を参照してください。",
     "观察阵营决定地图、详情、目标选择和观察记录 JSON 中可以查看的信息。敌方和中立的行动原则见第17章。",
     "The observing side determines what you can see on the map, in unit details, when selecting targets and in observation JSON. See Chapter 17 for enemy and neutral behavior."],
  ],
  [
    ["2. 共通のラウンド進行",
     "2. 各阵营共用的回合流程",
     "2. Shared round sequence"],
    ["すべての陣営が同じ時間軸で行動します。ラウンド開始 → 移動 → 次序5・4・3・2・1 → PAS → 特殊効果判定 → ラウンド終了の順に進みます。",
     "所有阵营共用同一条时间轴。回合开始 → 移动 → 次序 5、4、3、2、1 → PAS → 特殊效果判定 → 回合结束。",
     "All sides share a timeline. Round start → Movement → Orders 5, 4, 3, 2, 1 → PAS → Special effects → Round end."],
    ["「移動段階へ」で移動計画を受け付けます。計画を保存した後、「全陣営の移動を処理」で次序5に進みます。攻撃段階では「現在の攻撃段階を一括結算」で一段階ずつ進めます。今の段階で実行する計画が0件でも結算できます。",
     "进入移动阶段后制定并保存移动计划。结算所有阵营的移动后，进入次序 5。攻击阶段可逐个次序统一结算，即使当前阶段没有计划也可以继续。",
     "Enter movement to plot and save routes. Resolve movement for all sides to enter Order 5. Resolve one attack phase at a time. You can advance even if there are no orders for that phase."],
    ["「特殊段階を処理」で火災・浸水・設備損管・救助などを判定します。「ラウンド終了を処理（30分進行）」の保存が成功したときに、次ラウンドへ進み、時刻が30分進みます。",
     "特殊阶段处理火灾、进水、设备损管和救助等事项。回合结束处理成功保存后，才会进入下一回合，时间推进 30 分钟。",
     "The special phase resolves fire, flooding, equipment damage control and rescue. Only a successful save at round end starts the next round and advances time by 30 minutes."],
  ],
  [
    ["3. 次序と同時処理",
     "3. 次序与同时结算",
     "3. Attack order and simultaneous resolution"],
    ["攻撃は次序5・4・3・2・1の順に発生します。高い次序が先に処理されます。",
     "攻击按次序 5、4、3、2、1 依次发生，数值越高越先结算。",
     "Attacks resolve from Order 5 down to Order 1. Higher numbers act first."],
    ["同じ次序の攻撃は、その次序の開始時点の状態に基づいて実行資格を判定します。この時点で実行資格を満たして発動した攻撃は、攻撃側が同じ次序中に撃沈されても取り消されません。",
     "同一次序的所有攻击，均按该次序开始时的状态判定能否发动。符合条件并已发动的攻击，即便攻击者在这一次序内被击沉也不会取消。",
     "All attacks in an order use the state at its start to determine eligibility. An eligible attack that has begun still resolves if the attacker sinks during that order."],
    ["例：2隻が次序4の攻撃を発動した場合、一方が次序4で撃沈されても、その艦の次序4攻撃は有効です。次序5ですでに撃沈された艦は次序4に参加できません。",
     "例如，两艘舰船都在次序 4 发动攻击。一艘在次序 4 被击沉，其攻击仍然有效。在次序 5 已沉没的舰船则无法参与次序 4。",
     "If two ships fire at Order 4 and one sinks during that order, its attack still counts. A ship sunk at Order 5 cannot act at Order 4."],
    ["現在が次序5、武器の最高次序が3なら、計画は次序3まで待機します。現在が次序2なら、その武器を次序2で使用できます。",
     "如果当前为次序 5，武器最高次序为 3，计划会等到次序 3 执行。如果当前已是次序 2，该武器可以在次序 2 使用。",
     "A weapon with a maximum order of 3 must wait until Order 3 if planned at Order 5. If it is already Order 2, the weapon can fire at Order 2."],
  ],
  [
    ["4. 大型慣性・弾道弾と迎撃",
     "4. 大型惯性武器、弹道弹与拦截",
     "4. Heavy inertial weapons and interception"],
    ["大型慣性は爆心のX・Y・Zを手入力します。1回の発射につき完全投射量を持つ弾道弾1体を生成し、発射時に母艦の弾薬を消費します。次ラウンドの発射と同じ次序に着弾します。発射艦を失っても弾体は残ります。",
     "大型惯性武器须手动输入爆心的 X、Y、Z 坐标。每次发射生成一枚携带全部投射量的弹道弹，发射时扣除母舰弹药。弹体在下一回合的相同次序落下，发射舰损失后仍会继续飞行。",
     "Enter the blast center's X, Y and Z coordinates for a heavy inertial weapon. Each launch consumes the ship's ammunition and creates one ballistic missile carrying the entire salvo. It lands at the same order next round and stays in flight if the launching ship is lost."],
    ["弾体の装甲は0、探測難度はE、耐性は爆発半径と同じです（U6/S5/A4/B3/C2/D1/E・F0.5/0は0）。高度200～300の高い弾道と落点を表示します。通常の対空射撃で迎撃でき、耐性0で不発のまま消滅します。着弾する次序でも通常射撃の迎撃を先に処理し、生存した弾体だけが固定座標へ既存の慣性・球形範囲被害を与えます。目標が移動しても落点は変わりません。",
     "弹体装甲为 0，探测难度为 E，耐性等于爆炸半径（U 6、S 5、A 4、B 3、C 2、D 1、E/F 0.5、0 级为 0）。地图显示高度 200～300 的高弹道和落点。普通对空射击即可拦截，耐性归零后弹体消失，不会爆炸。落下的次序也优先结算普通射击拦截。只有存活的弹体才在固定坐标按惯性武器的球形范围规则造成伤害。目标移动不会改变落点。",
     "Missiles have armor 0 and detection difficulty E. Durability equals blast radius (U 6, S 5, A 4, B 3, C 2, D 1, E/F 0.5, grade 0 gives 0). The map shows the high arc at altitude 200–300 and the impact point. Normal anti-air fire can intercept the missile. At zero durability it disappears without exploding. Even in the impact order, interception resolves first. Surviving missiles inflict spherical inertial damage at the fixed coordinates, even if the target moves."],
  ],
  [
    ["5. PAS",
     "5. PAS",
     "5. PAS"],
    ["最高次序がPASの装備は、通常は一覧から隠して自動射撃します。「手動PAS」を有効にすると観察中の陣営だけ手動計画に切り替わり、武器一括にPAS装備を表示します。手動でも発射はPAS段階で、未指定の組は待機します。自動へ戻すとその陣営の未実行PAS計画を取り消して自動選択に戻ります。次序1の後のPAS段階の一括結算で、各陣営の使用可能なPAS装備が射界・射距・射高・誘導条件を満たす識別済み敵を自動選択して射撃します。通常武器はPASで使用できません。",
     "最高次序为 PAS 的装备默认隐藏并自动开火。开启“手动 PAS”后，只有当前观察阵营改用手动计划，武器批量操作列表将显示 PAS 装备。手动射击也只在 PAS 阶段执行，未指定的装备组待机。切回自动会取消该阵营尚未执行的 PAS 计划。次序 1 之后统一结算 PAS，处于自动模式的可用装备会选择满足射界、射程、射高和制导条件的已识别敌人开火。普通武器不能用于 PAS。",
     "Weapons with PAS as their highest order are normally hidden and fire automatically. Manual PAS shows them in the batch weapon list and lets you plan fire for the observing side only. They still fire during PAS, and unassigned groups hold fire. Switching back to automatic cancels that side's pending PAS plans. After Order 1, automatic PAS selects identified enemies within arc, range, altitude and guidance limits. Regular weapons cannot fire in PAS."],
    ["このPAS自動射撃は自律行動の設定とは独立して全陣営に適用します。味方と敵は互いを対象とし、中立は従来どおり自身への攻撃側に応戦します。残弾不足・損傷・射界外・未識別の場合は射撃しません。航空機のPAS装備も対象です。飛行中・着陸待ちの航空機に対しては通常の命中・装甲・威力・耐性規則を使い、大破後の再命中で撃墜します。対空妨害は以下の地対空規則で適用します。",
     "自动 PAS 独立于自主行动设置，适用于所有阵营和航空机。我方和敌方互相攻击，中立只反击攻击过自己的对手。残弹不足、装备损坏、超出射界或目标未识别时不开火。攻击飞行中或等待降落的飞机时，照常判定命中、装甲、威力与耐性。大破的飞机再次被命中即被击落。对空干扰按下述规则处理。",
     "Automatic PAS works independently of autonomy for all sides, including aircraft. Friendly and enemy forces target each other. Neutrals return fire against their attackers. Insufficient ammunition, damaged weapons, targets outside the firing arc or lack of identification prevent fire. Aircraft in flight or awaiting landing follow normal hit, armor, power and durability rules. A further hit downs a heavily damaged aircraft. Anti-air suppression works as described below."],
    ["地対空射撃は通常の次序でも使用できます。艦船・建築から同じ航空集群への、その次序の実行可能な総投射数を合算し、次序開始時の生存機数×10で割って小数を切り捨てます。命中0でもこの数の不利判定を与えます。同じ集群を範囲展開しても一つの射撃命令を人数倍で数えません。",
     "普通次序也能对空射击。同一次序内，合计舰船和建筑对同一航空集群的有效投射数，除以该次序开始时存活机数的 10 倍，向下取整。即使没有命中，也会施加这么多次不利判定。范围攻击展开到整个集群时，同一命令不按机数重复计入。",
     "Anti-aircraft fire also works in regular orders. Add all eligible shots from ships and buildings against one air group in that order. Divide by ten times the number of aircraft alive at its start and round down. Apply that many disadvantages even if every shot misses. Count an area order once, regardless of how many aircraft it covers."],
    ["妨害はその次序の航空攻撃（空対空・対地・対艦・自衛）にも適用し、以降の次序に持ち越して加算します。端数は次序をまたいで繰り越さず、次ラウンドには0になります。通常の命中の有利・不利相殺と単独Rの既存規則を維持します。",
     "干扰从该次序开始影响空对空、对地、对舰和自卫攻击，后续次序继续累加。小数余量不结转，下一回合清零。命中判定仍按原规则抵消有利与不利，单独 R 的规则也不变。",
     "Suppression affects air-to-air, ground attack, anti-ship and defensive fire in the same order and accumulates in later orders. Discard fractions at each order and reset suppression next round. Normal advantage cancellation and standalone R rules still apply."],
    ["PAS装備による攻撃結算は利用できます。残存実体への自動迎撃は第4章の構想に属します。",
     "PAS 装备已经可以结算攻击。对残留实体的自动拦截属于第4章所述的后续设想。",
     "PAS attacks are available. Automatic interception of remaining projectiles is a planned extension of Chapter 4."],
  ],
  [
    ["6. 現在の対応範囲",
     "6. 当前支持的功能",
     "6. Supported actions"],
    ["推演では、艦船の移動・撞撃・通常攻撃・PAS装備の攻撃・特殊段階・救助・自然沈没・時刻更新を処理できます。敵・中立には対応済みの艦船ルールを使う自律行動があります。",
     "推演支持舰船移动、撞击、普通攻击、PAS 攻击、特殊阶段、救助、自然沉没和时间推进。敌方和中立可按现有舰船规则自主行动。",
     "The simulation handles ship movement, collisions, regular attacks, PAS fire, special effects, rescue, sinking over time and clock updates. Enemy and neutral forces can use the supported ship rules autonomously."],
    ["戦闘用の計画は、移動欄・攻撃欄・救助欄の専用操作から登録します。補助欄の行動草案はメモ用の記録です。",
     "请在移动、攻击和救助的专用面板里登记战斗计划。辅助栏的行动草案只用来记笔记。",
     "Submit plans through the movement, attack and rescue controls. Action drafts in the auxiliary panel serve as notes only."],
    ["正式な規則や必要な図鑑データが不足している処理では、結算を止めて理由を表示します。画面に説明がある機能でも、構想・未接続と記した処理は現在の推演で実行できません。",
     "缺少正式规则或必要图鉴数据时，系统会暂停结算并说明原因。界面中标为“构想”或“未接入”的功能目前尚不能执行。",
     "Resolution pauses and explains why if a rule or required catalog data is missing. Features marked as planned or disconnected are unavailable even if they have on-screen descriptions."],
  ],
  [
    ["7. 艦船の耐性と損傷状態",
     "7. 舰船耐性与损伤状态",
     "7. Ship durability and damage"],
    ["耐性は艦船固有の生命値です。初めて被害を受けた際、耐性が減少しなければ「軽微な損傷」、減少すれば「小破」となります。中破・大破の条件を満たした場合は、そちらを優先します。",
     "耐性代表舰船的生命值。首次受损时，耐性没有下降记为“轻微损伤”，下降则为“小破”。达到中破或大破条件时，以更严重的状态为准。",
     "Durability measures a ship's health. Its first damage is superficial if it loses no durability and light if it does. Moderate or heavy damage takes precedence whenever the ship meets those conditions."],
    ["残り耐性が最大耐性の半分以下、かつ0より大きい場合は「中破」です。耐性が0になると「大破」ですが、ほかの行動条件を満たせば移動・攻撃できます。",
     "耐性大于 0 且不超过上限的一半时为中破。耐性降至 0 时为大破，若符合其他行动条件，仍可移动和攻击。",
     "A ship has moderate damage when its durability is above zero but no more than half its maximum. Zero means heavy damage. It can still move and attack if otherwise eligible."],
    ["大破した後、さらに耐性を減少させる効果のある攻撃を受けると「沈没寸前」となり、行動できません。沈没寸前でさらに被害を与える攻撃を受けるか、自然沈没の計時が120分に達すると「沈没」します。",
     "大破后再受到具有扣减耐性效果的攻击，就会濒临沉没并失去行动能力。此时再受一次有效伤害，或自然沉没计时达到 120 分钟，舰船就会沉没。",
     "A hit that would reduce durability leaves a heavily damaged ship sinking and unable to act. One more damaging attack or 120 minutes on the sinking timer will sink it."],
    ["大破時の耐性はすでに0です。次の攻撃が耐性を減少させる効果を持つかどうかは、表示上の耐性の差ではなく、攻撃の判定結果で確認します。",
     "大破时耐性已经为 0。判断后续攻击是否会扣减耐性，应查看攻击判定结果，不能只看耐性显示值的变化。",
     "Since heavy damage already means zero durability, check the attack result to see whether a further hit would reduce durability. The displayed value cannot fall further."],
  ],
  [
    ["8. 救助と自然沈没",
     "8. 救助与自然沉没",
     "8. Rescue and sinking"],
    ["進行タブの支援パネルで、特殊段階に支援側と沈没寸前の対象艦を指定します。艦船の支援半径は12.5マス、施設は25マスです。救助中は両艦が移動・攻撃などの他の行動を行えません。",
     "在特殊阶段打开“进程”中的支援面板，选择支援方和濒临沉没的目标舰。舰船的支援半径为 12.5 格，设施为 25 格。救助期间双方均不可移动、攻击或执行其他行动。",
     "In the special phase, open Support under Progress and select a rescuer and a sinking ship. Support radius is 12.5 cells for ships and 25 for facilities. Neither participant may move, attack or take other actions during rescue."],
    ["開始ラウンドを第1ラウンドと数え、第2ラウンドの特殊効果判定でコインを1枚投げます。表なら対象艦は大破に戻り、裏なら沈没します。支援側に正常な修理所がある場合は判定に必ず成功します。ARという艦種だけでは保証されません。大破に戻っても耐性値は回復しません。",
     "开始救助的回合算第 1 回合，第 2 回合的特殊阶段投 1 枚硬币。正面使目标回到大破，反面则沉没。支援方拥有正常工作的修理所时必定成功，仅有 AR 舰种标记不能保证成功。回到大破不会恢复耐性。",
     "Count the starting round as round 1. In the special phase of round 2, flip one coin. Heads returns the ship to heavy damage and tails sinks it. A working repair station guarantees success. The AR ship type alone does not. Rescue restores no durability."],
    ["ラウンド終了時、救助中の対象艦は自然沈没の計時を停止します。救助艦の行動不能や距離超過などで中断した場合は、停止していた分を加算します。救助中でない沈没寸前の艦は、ラウンド終了ごとに30分を加算し、120分に達すると自然沈没します。",
     "回合结束时，获救助舰暂停自然沉没计时。若救助舰失去行动能力、超出距离等导致中断，暂停的时间会补回。未获救助的濒沉舰每回合结束增加 30 分钟，累计 120 分钟后自然沉没。",
     "Rescue pauses the sinking timer at round end. If the rescuer becomes disabled, moves out of range or otherwise breaks off, add the paused time back. Without rescue, a sinking ship adds 30 minutes each round and sinks at 120 minutes."],
  ],
  [
    ["9. 強度",
     "9. 强度",
     "9. Strength"],
    ["水中の数字威力攻撃では、強度による防御が残っている間は、威力を1に抑えて防御回数を1回消費します。初期回数は艦船の強度値と同じです。ラウンド開始、再読み込み、編隊変更によって自動回復しません。",
     "水下数值威力攻击命中时，只要强度防御还有次数，就会将威力压至 1 并消耗 1 次。初始次数等于舰船强度，回合开始、重新加载或改变编队均不会自动补充。",
     "Against underwater attacks with numeric power, a remaining strength charge reduces power to 1 and is spent. Charges start equal to ship strength. Starting a round, reloading or changing formation does not replenish them."],
    ["通常の慣性攻撃は空中艦にも有効です。慣性攻撃では、艦船本来の装甲の代わりに強度に対応する装甲等級を使用します。対応は0＝F、1＝E、2＝D、3＝C、4＝B、5＝A、6＝S、7＝Uです。",
     "普通惯性攻击也能攻击空中舰。惯性攻击以强度对应的装甲等级代替舰船原有装甲。强度 0～7 依次对应 F、E、D、C、B、A、S、U。",
     "Regular inertial attacks can also hit airships. Against inertial weapons, strength replaces normal armor. Strength levels 0 through 7 give armor grades F, E, D, C, B, A, S and U respectively."],
    ["数字威力（水下）では水下威力の処理を先に適用します。誘爆判定に失敗した命中は、被害や浸水を発生させず、防御回数も消費しません。",
     "数值威力（水下）先按水下威力规则处理。引爆判定失败的命中不会造成伤害或进水，也不消耗强度防御次数。",
     "Resolve underwater numeric power first. A hit that fails its detonation check deals no damage, causes no flooding and consumes no strength charge."],
  ],
  [
    ["10. 探測強度と偵察",
     "10. 探测强度与侦察",
     "10. Detection difficulty and reconnaissance"],
    ["対海・対空・対潜偵察の基準距離はFが100、E～Cが400、Bが500、Aが600、Sが1000マスです。Uは距離無制限です。有限距離には、時刻と天候の減少を合算します。黒夜は100、黎明・夕焼は50を差し引きます。天候では青色が50、黄色が100（高温・結氷を除く）、橙色・赤色が200です。",
     "对海、对空、对潜侦察的基础距离相同。F 为 100 格，E～C 为 400 格，B 为 500 格，A 为 600 格，S 为 1000 格，U 不限距离。有限距离要叠加时段和天气的减值。黑夜减 100 格，黎明和夕烧减 50 格。蓝色天气减 50 格，黄色减 100 格（高温、结冰除外），橙色和红色减 200 格。",
     "Surface, air and anti-submarine reconnaissance share the same base range in cells. F gives 100, E through C 400, B 500, A 600, S 1,000 and U unlimited range. For finite ranges, add time and weather penalties. Subtract 100 at night or 50 at dawn or dusk. Subtract 50 in blue weather, 100 in yellow except heat or ice, and 200 in orange or red."],
    ["通常距離内で対象に対応する偵察等級が対象の探測強度以上なら、初回は種別のみ判明します。同ラウンドに異なる2部隊が確認するか、次ラウンドも観測を継続すれば詳細が判明します。失探すると再確認が必要です。記憶上の座標は確認に含みません。等級順はF・E・D・C・B・A・S・Uです。探測強度Cの艦を通常距離で発見するにはC以上が必要です。",
     "在常规侦察距离内，对应侦察等级达到目标的探测强度时，初次发现只显示类别。同一回合由两个不同单位确认，或持续观察至下一回合，才会显示详情。丢失接触后须重新确认，记忆中的位置不计。等级从低到高为 F、E、D、C、B、A、S、U。例如，常规侦察探测强度 C 的舰船，侦察等级至少须为 C。",
     "Within normal range, the matching reconnaissance grade must equal or exceed the target's detection difficulty. First contact reveals the type. Two separate observers in one round or continued observation next round reveal details. Identify a lost contact again. A remembered position does not count. Grades rise from F through E, D, C, B, A and S to U. A ship rated C requires at least C in normal range."],
    ["オーロラと流星群は夕焼・黒夜・黎明、満月は黒夜だけに現れます。いずれも白色天候で、天候による補正はありません。時間帯による補正は晴れと同じです。対象時間外は晴れとして扱い、設定は保持されます。",
     "极光和流星雨可在夕烧、黑夜和黎明出现，满月只在黑夜出现。三者均为白色天气，没有额外天气修正，时段修正与晴天相同。其余时段按晴天处理，保留原设置。",
     "Auroras and meteor showers appear at dusk, night and dawn. Full moons appear only at night. All three are white weather with no weather modifier. Normal clear-sky time penalties apply. Outside those hours the sky counts as clear without changing the saved setting."],
    ["気象圏は1Rごとに移動し、半径が変化します。偵察・射撃は両端を含む直線上で最も強い天候補正を1回だけ適用します。高温・結氷の偵察・命中補正は0です。予報と表示設定は判定に影響しません。",
     "气象区每回合移动并改变半径。侦察和射击只取两点连线及端点上最强的天气修正，应用一次。高温和结冰对侦察与命中的修正均为 0。预报和显示选项不影响判定。",
     "Weather zones move and change radius each round. Reconnaissance and fire apply the strongest weather modifier once along the straight line, including both ends. Heat and ice impose no reconnaissance or accuracy penalty. Forecasts and display settings do not affect checks."],
    ["離陸は出発地の天候で判定します。橙は海燕のみ、局地天候設定時の赤は離陸不可。水上艦の減速を有効にすると、移動開始地点が橙なら速力75％、赤なら50％。進水補正と乗算し端数切捨て。潜水艦・特殊部隊は対象外です。",
     "起飞看出发地天气。橙色天气下只有“海燕”能起飞，启用局部天气时红色天气禁止起飞。开启水上舰减速后，出发地为橙色时速度降至 75%，红色时降至 50%。与进水修正相乘后向下取整。潜艇和特殊单位不受此项减速影响。",
     "Takeoff depends on weather at the departure point. Only the Petrel trait permits takeoff in orange. With local weather enabled, red prevents takeoff. If surface ship slowdown is enabled, starting in orange gives 75% speed and red gives 50%. Multiply by the flooding modifier and round down. Submarines and special units are exempt."],
    ["XY距離100マス以下では等級・時刻・天候の条件を問わず識別できます。通常の発見と近距離識別のどちらにも地形遮蔽が適用されます。遮蔽は実際の地形の三角形で判定します。観測者と目標の実高度を結ぶ三次元直線が地形内部へ入る場合に遮蔽します。航空機・空中艦は実高度、水上艦は海面0、水中艦は負の潜深、建築・陸上艦は地表高度を使用します。海域は海面ではなく海底で遮蔽を調べます。表面への接触だけでは遮蔽せず、表示用の垂直誇張やアイコン高さは使いません。",
     "XY 水平距离不超过 100 格时，无论等级、时段和天气都能识别目标。常规侦察和近距离识别都受地形遮挡。连接观察者与目标实际高度的三维直线若穿入地形三角网内部，视线就会被挡住。飞机和空中舰取实际高度，水上舰取海面 0，水下舰取负潜深，建筑和陆上舰取地表高度。海域按海床判定。仅接触表面不算遮挡，显示用的垂直夸张和图标高度不参与计算。",
     "Within 100 horizontal XY cells, identification ignores grade, time and weather. Terrain still blocks both normal and close identification. The 3D line between the observer and target must not pass inside the terrain mesh. Aircraft and airships use actual altitude, surface ships sea level 0, submerged vessels negative depth, and buildings and land ships ground level. At sea the seabed blocks sight. Touching the surface alone does not. Display exaggeration and icon height have no effect."],
    ["艦橋が損傷した艦は対海・対空・対潜の新たな発見を行えません。損傷前の発見は、その艦の情報として損傷ラウンド中だけ残ります。ほかの艦による発見も陣営の観察結果に反映されます。海軍・建築・航空機が対海／対空／対潜の共通判定を使います。航空機は飛行中かつ行動可能な場合に偵察源となり、大破機は偵察できません。",
     "舰桥受损后，舰船无法新发现海、空或潜航目标。受损前的接触只保留至本回合结束。其他舰船的发现仍计入阵营视野。海军、建筑和飞机采用相同的三类侦察判定。飞机必须处于飞行中且能行动才可侦察，大破机不能侦察。",
     "A damaged bridge prevents new surface, air and submarine detections. Earlier contacts from that ship persist only through the current round. Other ships still contribute to shared sight. Naval units, buildings and aircraft use the same three reconnaissance checks. Aircraft must be airborne and able to act. Heavily damaged aircraft cannot scout."],
  ],
  [
    ["11. 艦船の速力と航続距離",
     "11. 航速与续航距离",
     "11. Ship speed and endurance"],
    ["1ラウンドの最大移動距離は、速力（ノット）×1.852÷0.4を計算し、小数部分を切り捨てた値です。例：27ノットなら基準は125マスです。浸水や残り航続距離によって、実際に移動できる距離は短くなります。",
     "每回合最大移动格数为航速（节）× 1.852 ÷ 0.4，向下取整。例如，27 节对应 125 格。进水或剩余续航距离不足会缩短实际移动距离。",
     "Maximum movement per round in cells is speed in knots × 1.852 ÷ 0.4, rounded down. At 27 knots a ship can move 125 cells. Flooding or low endurance can reduce actual movement."],
    ["移動後は、実際に通った航跡の最後の進行方向へ艦艏が向きます。編隊全体の移動では各艦が同じ航向へ向き、相互の配置は維持します。陸地や接触で全く動けなかった艦の方位は変わりません。",
     "移动后，舰艏转向实际航迹最后一段的方向。编队整体移动时，各舰转向一致并保持相对位置。因陆地或接触完全未移动的舰船保持原朝向。",
     "After movement, a ship faces the final leg of its actual track. A formation turns to a common heading and keeps relative positions. Ships stopped by land or contact before moving retain their heading."],
    ["行動側は、まず編隊を選び、次に所属する単艦を選びます。「編隊なし」には未所属艦のみ表示します。移動では単艦欄の「編隊全体を操作」から全艦へ指示できます。編隊円内でも指示線付きの♚総旗艦・分旗艦マークを表示します。分艦隊徽章は♛后・♞馬・♜車・♝主教・♟兵から選べます。",
     "先选编队，再选其中的单舰。“无编队”只列出未编入任何编队的舰船。移动时可在单舰栏选择“操作整个编队”。编队圈内也会用引线标出 ♚ 总旗舰和分旗舰。分舰队徽章可选 ♛ 后、♞ 马、♜ 车、♝ 象或 ♟ 兵。",
     "Choose a formation and then a ship. Unassigned lists only ships outside formations. In movement, choose the entire formation in the ship selector to command all members. Leader lines mark the ♚ fleet and squadron flagships even inside formation circles. Squadrons can use ♛ queen, ♞ knight, ♜ rook, ♝ bishop or ♟ pawn."],
    ["総移動可能距離も、航続距離×1.852÷0.4を切り捨てて求めます。実際に移動した距離を残り航続距離から差し引きます。ラウンド開始や再読み込みによる補充はありません。",
     "总航程格数也按续航距离 × 1.852 ÷ 0.4 向下取整。实际驶过的距离从剩余航程中扣除。回合开始和重新加载不会补充航程。",
     "Total travel in cells is also endurance × 1.852 ÷ 0.4, rounded down. Each trip deducts the distance actually traveled. Starting a round or reloading does not replenish endurance."],
    ["編隊をまとめて動かす場合、参加する全艦が移動距離の条件を満たす必要があります。分旗艦を選び追随を指定すると、編隊円内の所属艦が相対位置を維持して同時に動きます。既存の別計画と重なる場合は先に取消してください。",
     "集体移动要求所有参战舰船均能完成指定距离。选择分旗舰并指定跟随后，编队圈内的成员舰会保持相对位置同时移动。如与已有计划冲突，请先取消旧计划。",
     "All participating ships must meet movement requirements. Select a squadron flagship and order its members to follow. Ships inside its circle move together at fixed offsets. Cancel any conflicting plans first."],
    ["「編隊陣形」で艦船を直径50マスの円内に配置できます。自定義では配置を更新し、推演では移動段階のみ、現在の編隊円内にいる所属艦の配置を計画します。円外の艦や他編隊艦は変更しません。「編隊名・円で表示」を選ぶと、地図では編隊名と円を表示し、個艦名を省略します。艦船マークは単艦・編隊とも従来の55%で統一しています。新しい陣形は分旗艦（未指定時は先頭艦）の艦艏を前方として編集し、地図方位へ変換して適用します。旧形式の配置も読み込めます。",
     "在编队阵型中可把舰船布置在直径 50 格的圆内。自定义模式直接更新部署，推演模式只能在移动阶段为当前圈内的成员规划阵位。圈外舰船和其他编队不受影响。选择“显示编队名和圆圈”后，地图隐藏单舰名。单舰和编队的舰船标志均为原尺寸的 55%。编辑新阵型时，以分旗舰的舰艏方向为前方，未指定时取首舰。应用时转换为地图方位，也可读取旧版阵型。",
     "Edit the formation within a circle 50 cells across. The editor changes deployment directly. During a simulation, use the movement phase to plan positions only for members now inside the circle. Other formations and ships outside stay unchanged. Formation name and circle mode hides ship names. Individual and grouped icons use 55% of their original size. New layouts face the squadron flagship's bow, or the first ship's if unset, and rotate to map bearings when applied. Older layouts still load."],
    ["編隊を移動主体として選ぶと陣形を保って進みます。速力は参加艦に合わせ、陸地や撞撃で一艦が止まる場合は編隊も停止します。陣形変更の途中で止まった場合は、次の移動で陣形を組み直せます。",
     "以整个编队为移动主体时保持阵型，速度取决于参加移动的舰船。若一舰因陆地或撞击停止，整个编队都会停下。阵型调整中断后，可在下次移动时重新编排。",
     "An entire formation maintains its shape and matches the speed of participating ships. If land or collision stops one member, all stop. Resume an interrupted change of formation during the next movement."],
  ],
  [
    ["12. 装備組と弾薬",
     "12. 装备组与弹药",
     "12. Equipment groups and ammunition"],
    ["残弾・使用ラウンド・損傷は装備組ごとに保存します。同じ武器を複数組搭載していても、発射資格と弾薬は組ごとに確認します。使用済みの組を同じラウンドで再使用することはできません。",
     "每组装备单独记录残弹、使用回合和损伤。即使安装多组同种武器，也要逐组检查开火资格与弹药。同一组在同一回合不能重复使用。",
     "Each equipment group tracks its own ammunition, last round of use and damage. Identical weapon groups check firing eligibility and ammunition separately. Each group can fire only once per round."],
    ["正式発射には、一度の完全投射に必要な残弾が必要です。計画を保存した時点では弾を消費せず、結算に成功したときに消費します。再読み込みで弾薬が補充されたり、装備が修復されたりすることはありません。",
     "开火必须有足够弹药进行一次完整投射。保存计划时不扣弹，成功结算后才扣。重新加载不会补弹或修复装备。",
     "Firing requires ammunition for a full salvo. Saving a plan costs nothing. Successful resolution spends ammunition. Reloading neither resupplies nor repairs equipment."],
  ],
  [
    ["13. 攻撃計画・射距・射界",
     "13. 攻击计划、射程与射界",
     "13. Attack plans, range and arcs"],
    ["自艦と装備組を選び、識別済みの対象を割り当てて「攻撃計画を保存」を押します。武器の範囲定義に従って、単体目標、または編隊と対象メンバーを指定します。",
     "选择己方舰船和装备组，指定已识别目标，再保存攻击计划。根据武器的范围设置，选择单一目标，或指定编队和其中的成员。",
     "Choose a ship and equipment groups, assign identified targets and save the attack plan. Depending on the weapon's area settings, choose a single target or a formation and its members."],
    ["範囲攻撃は編隊・集群の中心、または入力したX・Y・Z座標を爆心とします。X・Yは地図座標、Zは海面0・上空正・水中負です。球形範囲は高さ・深さも含む三次元格距で判定します。範囲内の友軍、自艦、他編隊、未発見ユニットも被害候補になります。未発見ユニットの名前・候補数・被害確認は観察画面へ公開しません。",
     "范围攻击的爆心可以是编队或集群中心，也可以手动输入 X、Y、Z 坐标。X、Y 为地图坐标，Z 以海面为 0，上空为正，水下为负。球形范围计入高度和深度，按三维格距判定。友军、发射舰、其他编队和未发现的单位均可能受损。观察界面不会泄露未发现单位的名称、候选数量或受损信息。",
     "An area attack centers on a formation, a group or the X, Y and Z coordinates you enter. X and Y are map coordinates. Z is zero at sea level, positive above and negative below. The sphere uses 3D distance in cells, including height and depth. Friendlies, the firing ship, other formations and undetected units can all take damage. The observer sees no hidden names, counts or damage confirmations."],
    ["爆発半径は穿深の基礎等級でU=6、S=5、A=4、B=3、C=2、D=1、E/F=0.5マスです。S+とS--などの接尾辞は半径を変えません。穿深0は半径0とし、外へ拡散しません。全体・指定N・ランダムNの方式は保持し、各候補は爆発範囲内に限ります。指定方式では識別済みの対象だけを選択できます。",
     "基础穿深等级决定爆炸半径。U、S、A、B、C、D、E/F 依次为 6、5、4、3、2、1、0.5 格。S+、S-- 等后缀不改变半径。穿深 0 时半径为 0，不向外扩散。全体、指定 N 个、随机 N 个都只考虑范围内的候选目标，手动指定还要求已识别。",
     "Base penetration sets blast radius in cells. U gives 6, S 5, A 4, B 3, C 2, D 1 and E/F 0.5. Suffixes such as S+ and S-- do not change radius. Penetration 0 gives no spread. All, Select N and Random N include only targets inside the blast. Manual selection requires identification."],
    ["全体は各対象へ完全投射、指定は上限以下の指定対象へ完全投射、ランダムは上限と候補数の小さい方だけ独立抽選し、重複当選もそれぞれ完全投射します。弾薬と使用枠は射撃1回分です。射距・射高・射界・地形は爆心までを検査し、対象がない空間への射撃も弾薬を消費します。",
     "全体模式对每个候选目标完整投射。指定模式对不超过上限的指定目标完整投射。随机模式取上限与候选数的较小值作为独立抽取次数，同一目标重复抽中也会重复承受完整投射。弹药和使用次数只扣一次。射程、射高、射界和地形遮挡都检查到爆心。对空无一物的区域开火也会消耗弹药。",
     "All delivers a full salvo to every candidate. Select does so for chosen targets up to the cap. Random draws independently as many times as the smaller of the cap and the candidate count. Repeated draws on one target each deliver a full salvo. All modes spend one firing action and one salvo of ammunition. Range, altitude, arc and terrain checks use the blast center. Firing into empty space still consumes ammunition."],
    ["射距は三次元距離で判定します。たとえば三次元距離が228.378で射距125の武器は、対象が識別済みでも発射できません。相対射高、装備位置と艦首の向きによる射界、両舷の使用枠、誘導方式と地形の条件も確認します。",
     "射程按三维距离判定。例如，目标距离 228.378 格，武器射程只有 125 格，即使已识别也不能开火。还要检查相对射高、安装位置和舰艏朝向决定的射界、两舷使用名额、制导方式和地形。",
     "Range uses 3D distance. A weapon with range 125 cannot reach an identified target 228.378 cells away. Additional checks cover relative altitude, firing arc from mount position and bow heading, broadside slots, guidance and terrain."],
    ["射距や射界などの条件を満たさない組は、理由を表示します。今回の選択が全件不適格なら、その登録は保存されません。目標や装備組を選び直すか、追加登録をせずに段階を一括結算できます。",
     "不满足射程、射界等条件的装备组会显示原因。本次选择全部无效时不会保存。可重新选择目标或装备组，也可以不再添加计划，直接结算本阶段。",
     "Each ineligible group shows a reason. If none of your selections qualify, the plan is not saved. Choose other targets or groups, or resolve the phase without adding more plans."],
    ["一括結算は現在の段階に属する全陣営の計画を対象とします。発射前に再検証し、弾薬・命中・被害・履歴をまとめて保存します。将来の次序の計画は保存したまま待機します。",
     "统一结算处理各阵营当前阶段的所有计划。开火前重新核验，弹药、命中、伤害和记录一并保存。后续次序的计划保持待执行。",
     "Phase resolution includes all sides' plans for that phase. The game checks again before firing and saves ammunition, hits, damage and logs together. Plans for later orders remain queued."],
    ["「編隊一括攻撃」では、攻撃する編隊と、単艦または編隊の目標を指定できます。編隊目標では識別済みのメンバーから無作為に候補を選び、射距・射界などを満たす対象に攻撃を割り当てます。未識別の影や未発見艦は選びません。範囲武器は同じ装備一覧で選び、各組の下の目標欄で設定し、共通の保存ボタンで一括登録します。",
     "使用编队批量攻击时，先指定攻击编队，再选单舰或编队目标。选择编队目标时，从已识别成员中随机抽取候选，并按射程、射界等条件分配攻击。不会选中未识别的影子或未发现舰船。范围武器也在同一装备列表中选择，在各组下方设置目标后统一保存。",
     "For a formation attack, choose the attackers and target a ship or formation. Formation targets supply random candidates from identified members. Attacks go to those meeting range, arc and other conditions. Unidentified contacts and undetected vessels are excluded. Select area weapons in the same list, set targets below each group and save together."],
  ],
  [
    ["14. 命中・装甲・被害",
     "14. 命中、装甲与伤害",
     "14. Hits, armor and damage"],
    ["投射率から命中コインを判定し、武器・訓練・目標・環境などに応じた修正を適用します。命中数を確定した後に、武器ごとの威力規則で被害を処理します。",
     "按投射率判定命中硬币，并应用武器、训练、目标和环境等修正。确定命中数后，按武器各自的威力规则结算伤害。",
     "The projection rate determines hit coins. Apply weapon, training, target and environmental modifiers. After counting hits, resolve damage under that weapon's power rules."],
    ["艦砲は穿深と装甲を比較し、命中後のコインと命中部位で結果が変化します。大貫通は耐性3、貫通は1、通常命中は3枚分で耐性1、破砕は0です。通常命中の端数は対象艦に記録します。",
     "舰炮先比较穿深与装甲，再根据命中后的硬币和命中部位判定。大贯通扣 3 点耐性，贯通扣 1 点，普通命中每 3 枚扣 1 点，破碎不扣耐性。普通命中不足 3 枚的余数保存在目标舰上。",
     "Naval guns compare penetration against armor. Coins and hit location then determine the result. Major penetration costs 3 durability, penetration 1, three normal hits 1 and a shattered shell 0. The target ship retains any leftover normal hits."],
    ["通常の数字威力は、穿深が有効装甲を上回れば登録威力、上回らなければ命中1枚につき威力1です。水下威力と設備威力には個別の処理を適用します。",
     "普通数值威力在穿深高于有效装甲时使用登记威力，否则每枚命中按威力 1 处理。水下威力与设备威力另有规则。",
     "For normal numeric power, use the listed power only if penetration exceeds effective armor. Otherwise each hit has power 1. Underwater and equipment damage use separate rules."],
  ],
  [
    ["15. 火災・浸水・設備損管",
     "15. 火灾、进水与设备损管",
     "15. Fire, flooding and damage control"],
    ["特殊段階では火災と浸水を別々に判定します。表なら対応する状態を解除します。裏なら火災は耐性を1減らし、浸水は基準移動力に対する減少を25ポイント増やします。それぞれ悪化し、失控に達すると沈没寸前になります。",
     "特殊阶段分别判定火灾和进水。正面解除相应状态。反面时，火灾扣 1 点耐性，进水使基础移动力的损失额外增加 25 个百分点。灾情会分别恶化，任一失控就会濒临沉没。",
     "Check fire and flooding separately in the special phase. Heads clears that condition. On tails, fire costs 1 durability and flooding increases the penalty to base movement by 25 percentage points. Each condition worsens independently. If either goes out of control, the ship starts sinking."],
    ["艦全体の耐性とは別に、支援管制盤の色付きの四角で区画の状態を示します。青は健全、緑は軽損、黄は重損、赤は深刻な損傷、黒は損壊です。初めて重損以上になるとその区画の設備に損傷判定が発生します。損壊すると全設備が永久に停止します。艦と区画の耐性は回復しません。損壊した区画への命中も艦全体に通常どおり作用します。",
     "支援管制盘的色块单独表示各区段状态，与整舰耐性分开。蓝色为完好，绿色为轻损，黄色为重损，红色为严重损伤，黑色为损毁。首次达到重损及以上时，判定区内设备是否受损。损毁后所有设备永久停用。整舰和区段均不能恢复耐性。已损毁区段再次被命中，整舰仍照常受损。",
     "Colored squares in Support Control track sections separately from ship durability. Blue means intact, green light damage, yellow heavy damage, red critical and black destroyed. Reaching yellow or worse for the first time triggers equipment checks. Destruction permanently disables all equipment in that section. Ship and section durability cannot recover. Hits on destroyed sections still affect the ship."],
    ["損管に失敗すると、火災・浸水はそれぞれ隣接する一区画に広がります。火災では延焼前から燃えていた各区画も損傷します。損壊しても火は消えません。艦橋には浸水しません。消火・排水に成功すれば該当する災害は全区画で解消します。",
     "损管失败时，火灾和进水分别扩散到一个相邻区段。原本起火的所有区段也会受损，区段损毁不会自行灭火。舰桥不会进水。灭火或排水成功会解除所有区段的对应灾情。",
     "Failed damage control spreads each active condition to one adjacent section. Every section already on fire also takes damage. Destruction does not extinguish fire. The bridge cannot flood. Successful firefighting or pumping clears that condition in every section."],
    ["設備威力は艦や区画の耐性を減らしません。命中ごとに威力と同じ数の区画を重複なしで選び、七区画を一巡したら再び全区画から選びます。抽選対象は前部・中部①・中部②・両舷・後部・尾部・艦橋の七項目です。艦橋は必ず存在し、対海・対空・対潜偵察と艦橋内の支援装備をまとめて損傷します。通常の艦砲命中は従来の六部位を維持します。内部損管では、修復可能な損傷項目から一つを抽選して判定します。成功なら復旧し、失敗ならその項目は完全破損します。",
     "设备威力不扣整舰或区段耐性。每次命中随机选择与威力相同数量的区段，不重复抽取，七区全部选过后重新循环。七区为前部、中部①、中部②、两舷、后部、尾部和舰桥。舰桥必定存在，受损会同时影响对海、对空、对潜侦察和桥内支援装备。普通舰炮仍判定原来的六个部位。内部损管从可修复项目中随机选择一项，成功则修复，失败则永久损坏。",
     "Equipment power costs no ship or section durability. Each hit draws as many distinct sections as its power, starting a new pool once all seven have been drawn. These are fore, midships 1, midships 2, both sides, aft, stern and bridge. Every ship has a bridge. Damage there affects surface, air and submarine reconnaissance and bridge support gear together. Regular guns still hit the original six sections. Internal damage control picks one repairable item at random. Success restores it and failure destroys it permanently."],
    ["艦船救助は第8章の手順で実行できます。損管所による外部損管は支援パネルから指定でき、通常と同じ損管判定を追加で実施します。失敗時の影響も同じです。",
     "舰船救助流程见第8章。支援面板可以指定损管所提供外部损管，追加一次与普通损管完全相同的判定，失败的后果也相同。",
     "See Chapter 8 for ship rescue. Assign a damage control station in Support for an additional external check with the same rules and failure penalties as ordinary damage control."],
  ],
  [
    ["16. 航跡・地形・撞撃",
     "16. 航迹、地形与撞击",
     "16. Tracks, terrain and collisions"],
    ["移動結算では、指定した終点までの航跡を使います。水面艦の航跡が陸地に入る場合は、その手前で停止します。",
     "移动结算会检查从起点到指定终点的整条航迹。水面舰的航迹进入陆地时，舰船会在陆地前停下。",
     "Movement resolution checks the entire track to the chosen destination. Surface ships stop just before entering land."],
    ["同じ層の艦船のうち、少なくとも一方が移動中に両艦が1マスまで接近すると、その時刻の位置で止めて撞撃を処理します。航跡が交差しても、通過時刻がずれて接触しなければ撞撃は発生しません。",
     "同一层的两艘舰船只要至少一艘在移动，彼此接近至 1 格时就会在当时的位置停下并结算撞击。若只是航迹交叉，经过时间不同且未发生接触，就不会相撞。",
     "Two ships on the same layer stop and collide when they come within 1 cell while at least one is moving. Their positions at that instant count. Tracks crossing at different times cause no collision without contact."],
    ["撞撃では各艦が自艦の最大耐性の半分（端数切り上げ）の被害を受けます。沈没艦に接触した場合は航跡を停止します。撞撃は武器命中とは別の処理です。",
     "撞击使双方各损失自身最大耐性的一半，向上取整。接触已沉没的舰船时也会停止移动。撞击和武器命中分开处理。",
     "Each ship loses half its own maximum durability, rounded up. Contact with a sunken ship also stops movement. Collisions resolve separately from weapon hits."],
  ],
  [
    ["17. 敵・中立の自律行動と交戦距離",
     "17. 敌方与中立的自主行动和交战距离",
     "17. Autonomous behavior and engagement range"],
    ["敵は自陣営が発見した目標に対応します。前回の目標を優先し、失探後の捜索には最後の観測位置だけを使います。航空艦・補助艦・偵察艦は接近を避けます。",
     "敌方只回应本阵营发现的目标，优先追踪上次目标。丢失接触后，只根据最后观察到的位置搜索。航空舰、辅助舰和侦察舰会避免接近。",
     "Enemy forces react to contacts their own side has detected. They favor the previous target and search only from its last observed position after losing contact. Aviation, auxiliary and reconnaissance ships avoid closing in."],
    ["通常の戦闘艦は主戦武器の半射距を目安に、射界と陣形を考えて移動します。中破以降も攻撃可能なら接近を継続します。損管・補給が必要な艦は支援先も検討します。",
     "普通战斗舰以主战武器的半射程为目标距离，兼顾射界和阵型。中破后只要仍可攻击，就会继续接近。需要损管或补给的舰船还会考虑前往支援点。",
     "Warships aim for half the range of their main weapon, accounting for arc and formation. From moderate damage onward they keep closing if still able to attack. Ships needing damage control or resupply also consider support locations."],
    ["陸軍は道路・等高線・渡河・強渡の耐性消費を考慮します。混乱中の攻撃と撤退方向はランダムです。撤退方向が通行不能なら別方向も試します。",
     "陆军会考虑道路、等高线、渡河和强渡消耗的耐性。混乱时随机选择攻击和撤退方向，遇到无法通行的撤退路线会尝试其他方向。",
     "Ground forces consider roads, contours, river crossings and the durability cost of forced crossings. Disorganized units attack and retreat at random, trying other directions if a retreat is blocked."],
    ["自律射撃は識別済みの相手に限り、武器の有効性と予定火力を比較します。PASは航空目標を優先します。爆心付近に味方がいれば範囲射撃を避けますが、未発見の対象も実際の爆発に巻き込まれます。",
     "自主射击只选择已识别目标，并比较武器效果和计划火力。PAS 优先攻击空中目标。爆心附近有友军时会避免范围射击，但未发现的单位仍可能被爆炸波及。",
     "Autonomous fire compares weapon effectiveness and planned firepower against identified targets only. PAS prioritizes aircraft. Forces avoid area fire near friendlies, but blasts can still hit undetected units."],
    ["中立は原則として100マス以内で回避し、直近に被攻撃なら150マスまで警戒します。反撃対象は今回または前回のラウンドに中立側を攻撃した識別済みの相手だけです。",
     "中立通常会避开 100 格以内的单位，近期遭到攻击时警戒距离扩大至 150 格。仅反击本回合或上一回合攻击过中立方且已被识别的对手。",
     "Neutral forces generally evade within 100 cells and stay alert out to 150 after a recent attack. They retaliate only against identified units that attacked their side this round or the last."],
  ],
  [
    ["18. 地図表示・時刻・戦闘記録",
     "18. 地图、时间与战斗记录",
     "18. Map, time and combat logs"],
    ["距離を読むときは「距離グリッドを表示」を使います。XYは5マスが1km、Zは1マスが100mです。垂直誇張倍率は地形の見た目を調整し、高度の数値・射線・移動の判定には実高度を使います。",
     "读取距离时开启距离网格。X、Y 方向每 5 格为 1 千米，Z 方向每格为 100 米。垂直夸张只影响地形外观，高度、射线和移动仍按实际高度判定。",
     "Enable the distance grid to measure range. Five cells on X or Y equal 1 km. One cell on Z equals 100 m. Vertical exaggeration changes only the terrain's appearance. Altitude, lines of fire and movement use true elevation."],
    ["シナリオはDAY1から開始し、回合終了の30分更新で0時を越えるとDAY2、DAY3へ進みます。自定義では開始日も指定できます。シナリオ時刻によって白昼・黒夜・黎明・夕焼の表示が変わります。黎明の赤みは東、夕焼の赤みは西です。偵察距離に使う補正は第10章を参照してください。",
     "剧本默认从 DAY 1 开始，回合结束时推进 30 分钟，越过午夜后依次进入 DAY 2、DAY 3 等。自定义模式可以设置起始日。白昼、黑夜、黎明和夕烧随剧本时间变化，黎明东方泛红，夕烧西方泛红。侦察距离修正见第10章。",
     "Scenarios begin on DAY 1 by default. Each round adds 30 minutes and crossing midnight advances the day. Set a different starting day in the editor. Day, night, dawn and dusk follow scenario time. The glow appears in the east at dawn and west at dusk. See Chapter 10 for reconnaissance modifiers."],
    ["自律行動を無効にしてラウンドを終えると、「ラウンド戦闘記録」で観察陣営の記録を確認できます。攻撃・被弾・撞撃は自陣営が関わったものを表示します。相手艦が結算時に未確認だった場合、後から識別しても記録の艦名は変わりません。",
     "关闭自主行动并结束回合后，可在回合战斗记录中查看当前观察阵营的记录。攻击、受击和撞击只显示己方参与的事件。结算时未确认的对方舰名不会因后来完成识别而补写。",
     "With autonomy off, check the observing side's combat log after the round ends. It lists attacks, hits and collisions involving your side. If the opposing ship was unknown at resolution, later identification does not reveal its name in the log."],
    ["「観察JSONを書き出し」は、現在の観察陣営に見えている情報を書き出します。「推演を終了」した後は地図と戦闘記録を確認できます。終了後の推演では行動や段階を進められないため、終局を確定する際に使います。",
     "导出观察记录 JSON 只会写入当前阵营可见的信息。结束推演后仍可查看地图和战斗记录，但不能再行动或推进阶段，请在确定终局时使用。",
     "Export observation JSON to save only what the current side can see. Ending a simulation leaves its map and combat log available for review and permanently stops actions and phase progression. Use it only when the battle is over."],
  ],
  [
    ["19. 艦船の種類・高度・潜深",
     "19. 舰船种类、高度与潜深",
     "19. Vessel types, altitude and depth"],
    ["特殊ユニットの通常・飛行可能・潜水可能は併用できます。高度は通常0、飛行は正、潜水は負で入力します。飛行中は全ての対地・対艦攻撃方式が選択でき、機動性があれば小隊空戦に参加できます。主動武器・自衛武器・ポッドの射界は全周です。損傷は艦船と同じで、設備被害は順に前部・後部・中部①に対応します。",
     "特殊单位可兼具普通、飞行和潜水能力。通常高度为 0，飞行输入正值，潜水输入负值。飞行时可选所有对地和对舰攻击方式，有机动性即可参加小队空战。主动武器、自卫武器和吊舱均为全周射界，设备受损依次对应前部、后部和中部①。损伤按舰船规则判定。",
     "Special units may combine normal, flight and diving abilities. Enter zero for normal altitude, a positive value for flight and a negative one for diving. While airborne they can use all ground and anti-ship attack methods and join flight combat if they have agility. Active weapons, defensive weapons and pods have all-around arcs and take equipment damage in the fore, aft and midships 1 sections respectively. Ship damage rules apply."],
    ["図鑑の『種類』は、従来の軍種や艦型アイコンとは別の属性です。海軍の艦船を空中艦・水上艦・水中艦・陸上艦に区分します。未設定の旧艦船は水上艦、旧データで水中に指定された艦船は水中艦として引き継ぎます。",
     "图鉴的“种类”独立于军种和舰型图标，将海军舰船分为空中舰、水上舰、水下舰和陆上舰。旧存档未设置种类的舰船默认为水上舰，原来指定在水下的舰船转为水下舰。",
     "The catalog's vessel type is separate from service branch and ship class icon. Naval units can be airborne, surface, underwater or land ships. Legacy entries without a type become surface ships, except those previously set underwater, which become submarines."],
    ["空中艦は高度1から図鑑の上昇限度（既定100）まで飛行し、地形より高い位置を通行します。水上艦は高度・深度0の水面で行動します。水中艦は深度0で浮航し、深度1以上で潜航します。空中艦は飛行中のみ空挺降下が可能です。沈没判定は空中艦では墜落、陸上艦では損壊です。陸上艦は陸地・河川・浅海に配置して移動できます。水上艦と浮航中の水中艦の河川・浅海通行には従来の規模制限が残ります。潜航中は海域を通行します。",
     "空中舰飞行高度从 1 到图鉴升限（默认 100），须从地形上方通过，只能在飞行中实施空降。水上舰位于海面 0。水下舰深度为 0 时浮航，达到 1 时潜航。沉没对空中舰表示坠毁，对陆上舰表示损毁。陆上舰可在陆地、河流和浅海部署与移动。水上舰和浮航潜艇通过河流与浅海仍受体型限制。潜航时只能通过海域。",
     "Airships fly above terrain from altitude 1 to their catalog ceiling (default 100) and can airdrop only in flight. Surface ships travel at sea level 0. Submarines surface at depth 0 and submerge at depth 1 or more. Sinking means a crash for airships and destruction for land ships. Land ships deploy and move on land, rivers and shoals. Size limits still apply to surface ships and surfaced submarines in rivers and shoals. Submerged vessels travel at sea."],
    ["高度・潜深はZ軸の値で、1マスが100mです。移動段階に単艦を選び、移動先とともに高度または潜深を予約します。保存した時点では変化せず、移動処理で反映されます。編隊全体や追随命令と同時に浮上・潜航を指定することはできません。",
     "高度与潜深使用 Z 轴，每格 100 米。在移动阶段选中单舰，和目的地一起指定高度或潜深。保存计划时不改变实际位置，移动结算时才生效。编队整体移动或跟随命令不能同时指定上浮和下潜。",
     "Altitude and depth use the Z axis at 100 m per cell. During movement, select a single ship and plan its altitude or depth with its destination. The change takes effect at resolution. Formation and follow orders cannot include surfacing or diving."],
    ["水中艦には航速・水中航速があります。移動計画で指定した深度が0なら航速、1以上なら水中航速を使います。未設定の速力は従来の速力を引き継ぎます。損傷等による移動補正は従来どおりです。今回、浮上・潜航の追加時間・深度上限・海底による制限は設定していません。",
     "水下舰有水面航速和水下航速。计划深度为 0 时使用水面航速，达到 1 时使用水下航速。未设置的速度沿用旧航速。损伤等移动修正照常生效。目前不计算额外上浮或下潜时间，未设置最大潜深与海底限制。",
     "Submarines have surface and submerged speeds. Use surface speed at a planned depth of 0 and submerged speed at depth 1 or more. Missing speeds inherit the previous speed. Normal damage modifiers apply. Diving and surfacing cost no extra time. There is currently no maximum depth or seabed limit."],
  ],
  [
    ["20. 対潜偵察・水中武器",
     "20. 对潜侦察与水下武器",
     "20. Submarine detection and underwater weapons"],
    ["水中艦自身の偵察は通常の海軍と同じです。深度0の水中艦が発見される条件も通常の艦船と同じですが、潜航中の艦船を発見するには観測側の『対潜偵察』が必要です。未設定の艦船は潜航目標を発見できません。",
     "水下舰自身采用普通海军侦察规则。深度为 0 时也按普通舰船的条件被发现。要发现潜航中的目标，观察单位必须具备对潜侦察能力。",
     "Submarines use standard naval reconnaissance and count as normal ships for detection at depth 0. An observer must have anti-submarine reconnaissance to detect a submerged target."],
    ["対潜偵察には通常偵察と同じ距離・環境補正と等級判定を使います。有効な対潜偵察等級がある場合、距離100以内では識別し、それより遠い有効範囲内では対潜偵察等級が目標の探測強度以上なら影として確認できます。通常の対海偵察だけでは潜航目標を確認できません。",
     "对潜侦察沿用常规距离、环境修正和等级判定。具备有效对潜等级时，100 格内可识别目标。更远但仍在有效范围内时，若对潜等级达到目标探测强度，可发现目标的影子。仅靠对海侦察无法发现潜航目标。",
     "Anti-submarine reconnaissance uses normal range, environment and grade checks. With a valid grade, observers identify targets within 100 cells. Farther out but within effective range, they see a contact if their grade meets the target's detection difficulty. Surface reconnaissance alone cannot find submerged units."],
    ["水中誘導には平射（水中）・曲射（水中）・レーダー（水中）・数値制御（水中）・慣性（水中）があります。それぞれ元の誘導方式の命中計算を使い、水中武器として扱います。威力・装甲・弾薬などの既存の判定は維持します。",
     "水下制导包括平射、曲射、雷达、数控和惯性五种水下版本。分别沿用对应制导方式的命中计算，按水下武器处理。威力、装甲和弹药规则保持不变。",
     "Underwater weapons offer direct, indirect, radar, computer-controlled and inertial guidance. Each uses its original hit calculation and counts as an underwater weapon. Power, armor and ammunition rules still apply."],
    ["潜航中の水中艦は水中武器だけを使用できます。深度0なら通常武器も使用できますが、射距・射界・目標の高度等の既存条件を満たす必要があります。潜航目標への攻撃には従来どおり水中武器が必要です。",
     "潜航时只能使用水下武器。深度为 0 时也可使用普通武器，仍需满足射程、射界和目标高度等条件。攻击潜航目标必须使用水下武器。",
     "Submerged ships can use only underwater weapons. At depth 0 they may also use conventional weapons subject to range, arc and target altitude. Attacking a submerged target requires underwater weapons."],
  ],
  [
    ["21. 建築・飛行場・港湾",
     "21. 建筑、机场与港口",
     "21. Buildings, airfields and ports"],
    ["占領：ラウンド終了時、施設の中心から25マス以内にいる陸軍・特殊ユニットが一陣営だけなら、次ラウンド開始時にその陣営が施設を取得します。駐留する他陣営の陸軍がいる間は占領できません。艦船・航空機だけでは占領を阻止できません。",
     "回合结束时，若设施中心 25 格内只有一个阵营的陆军或特殊单位，该阵营在下一回合开始时占领设施。其他阵营仍有陆军驻守时不能占领。仅有舰船或飞机无法阻止占领。",
     "At round end, if ground or special units from only one side are within 25 cells of a facility's center, that side captures it next round. An opposing ground garrison blocks capture. Ships and aircraft alone do not."],
    ["武器・支援設備・残弾・損傷を引き継ぎます。飛行場の占領時、他陣営の駐機中・整備中・離陸未完了の航空機は全機喪失します。離陸済みの機体は残ります。",
     "占领后保留原武器、支援设备、弹药与损伤。机场被占领时，其他阵营所有停放、整备中或尚未完成起飞的飞机都会损失。已升空的飞机保留。",
     "Captured facilities retain weapons, support equipment, ammunition and damage. At a captured airfield, other sides lose all parked aircraft and those still preparing or taking off. Airborne aircraft survive."],
    ["建築は海軍・陸軍・航空機・特殊と別の分類です。名称・色陣営・作戦関係・耐性・装甲・強度・探測強度・対海／対空／対潜偵察を登録し、装備を配置できます。体型は現在1のみです。",
     "建筑与海军、陆军、航空机、特殊单位分属不同类别。可登记名称、颜色阵营、作战关系、耐性、装甲、强度、探测强度和对海、对空、对潜侦察，并配置装备。目前体型固定为 1。",
     "Buildings have their own category alongside naval, ground, air and special units. Set their name, color faction, allegiance, durability, armor, strength, detection difficulty, surface, air and submarine reconnaissance and equipment. Size is currently fixed at 1."],
    ["飛行場と港湾は直径50マスの施設円で表示します。飛行場は臨時／恒久、形式は滑走路／空中艦／泊地です。滑走路は1～3本を表示し、泊地は2本の滑走路と波を組み合わせます。恒久施設は二重の円で表示します。",
     "机场与港口用直径 50 格的设施圈表示。机场分临时和永久两类，可选跑道、空中舰或泊地形式。跑道形式显示 1～3 条跑道，泊地显示两条跑道和波浪。永久设施有双圈标识。",
     "Airfields and ports use a circle 50 cells across. Airfields may be temporary or permanent and serve runways, airships or anchorages. Runway icons show 1–3 strips. Anchorage icons show two strips and waves. Permanent facilities have double rings."],
    ["港湾は臨時／恒久と、貿易港／貨物港／補給港をそれぞれ選びます。錨にドル記号・積み荷・フックを組み合わせます。円は地表に置き、内部の標識は小さくした直立表示で少し浮かせます。標識の浮上は表示専用で、施設の実高度は変えません。施設は地図範囲内なら地形による配置制限がなく、高度は地表・水面に追随します。",
     "港口可选择临时或永久，再选贸易港、货运港或补给港，分别用锚搭配美元符号、货物或吊钩标示。圆圈贴合地表，内部的小标志略微悬起并保持直立，不改变实际高度。设施可部署在地图范围内的任何地形上，高度随地表或水面变化。",
     "Ports can be temporary or permanent. Trade, cargo and supply ports combine an anchor with a dollar sign, cargo or a hook respectively. The circle lies on the surface with a small upright symbol floating above it. This visual offset does not change altitude. Facilities may deploy on any terrain within the map and follow ground or water level."],
    ["建築の対海・対潜偵察は対応済みの通常偵察判定を使います。対空偵察も対海・対潜と同じ通常偵察判定を使います。建築は移動せず、個別の施設円で表示します。露天／地下／中心に支援設備を配置でき、特殊段階に施設円内の艦船を支援できます。起降と建築への通常攻撃は対応しています。中心耐性0で全設備・滑走路を停止し、滑走路上の機体を失います。格納中の機体は保持します。",
     "建筑采用常规对海、对空和对潜侦察判定，无法移动，各有独立设施圈。可在露天、地下或中心配置支援设备，特殊阶段可支援圈内舰船。支持飞机起降和对建筑的普通攻击。中心耐性归零时全部设备和跑道停用，跑道上的飞机损失，机库内的飞机保留。",
     "Buildings use normal surface, air and submarine reconnaissance. They are stationary and have individual circles. Place support equipment outdoors, underground or in the core. During the special phase it can assist ships inside the circle. Takeoff, landing and regular attacks on buildings are supported. At zero core durability all equipment and runways shut down. Aircraft on runways are lost, but those in hangars survive."],
  ],
  [
    ["発煙筒・探照灯・艦橋",
     "发烟筒、探照灯与舰桥",
     "Smoke, searchlights and bridges"],
    ["図鑑の艦船には『艦橋｜偵察・支援設備』、建築には『中心｜偵察・支援設備』を表示します。三種の偵察能力と追加の支援設備を同じ区画で編集します。艦橋の追加配置は支援装備専用です。旧保存の対海・対空偵察の損傷は艦橋へ移行し、完全破損・当ラウンドの保持発見を失わず、過去の八項目命中記録は書き換えません。",
     "舰船图鉴在舰桥、建筑图鉴在中心集中编辑三项侦察能力和支援设备。舰桥只可额外安装支援装备。旧存档中对海、对空侦察的损伤会迁移到舰桥，保留永久损坏、当回合已发现目标以及原有八项命中记录。",
     "In the catalog, edit all three reconnaissance capabilities and support equipment together under the ship's bridge or building's core. Only support gear can be added to the bridge. Legacy surface and air reconnaissance damage moves to the bridge. Permanent damage, current contacts and historical eight-location hit records are preserved."],
    ["『進行 → 発煙筒・探照灯』で発煙をONにすると、特殊段階に1組を消費します。継続中は各ラウンド1組を消費し、次の移動の実際の経路（転針・途中停止を含む）へ煙幕を展開します。未使用組がなければ新たな発煙はしません。幅1マス、地表・海面より高さ10マス。次の特殊段階の処理まで残り、OFFや装備損傷でも既に発生した煙は消えません。",
     "在“进程 → 发烟筒与探照灯”开启发烟后，每回合特殊阶段消耗 1 组。烟幕沿下次移动的实际路径铺设，包括转向和中途停止。没有未使用组就不会新增烟幕。烟幕宽 1 格，高出地面或海面 10 格，持续至下个特殊阶段结算。关停或装备受损不会清除已生成的烟幕。",
     "Enable smoke under Progress → Smoke and Searchlights. It spends one group per special phase and lays smoke along the next actual route, including turns and early stops. No unused group means no new smoke. The screen is 1 cell wide and extends 10 cells above land or sea until the next special phase resolves. Switching it off or taking equipment damage does not clear existing smoke."],
    ["煙幕を横切る三次元の偵察視線を双方とも遮断します。100マス以内の必見識別と損傷前の保持発見にも適用します。煙より高い視線は通り、完全に水面下を通る対潜視線には影響しません。煙幕自体に命中率・移動・被害の追加修正はありません。",
     "穿过烟幕的三维侦察视线会双向受阻，100 格内强制识别和受损前保留的接触也受影响。视线高于烟幕或对潜视线完全位于水面下时不受阻。烟幕没有额外的命中、移动或伤害修正。",
     "Smoke blocks 3D reconnaissance both ways, including automatic identification within 100 cells and contacts retained after damage. Sight lines above smoke and submarine detection lines entirely underwater pass through. Smoke adds no accuracy, movement or damage modifier."],
    ["探照灯は開始・特殊段階に、1組につき識別済みの1目標を指定します。水平距離100マス以内。照射元と照射目標へ向けた攻撃の黒夜ペナルティを解除し、黎明・夕焼・天候・射距・その他の修正は維持します。照らされた側が別の暗い目標を攻撃しても、黒夜ペナルティを免れません。消費せず、消灯・切替・距離超過・装備損傷・行動不能まで続きます。",
     "在回合开始或特殊阶段，每组探照灯可指定水平距离 100 格以内的 1 个已识别目标。攻击照射方或被照射目标时免除黑夜惩罚，黎明、夕烧、天气、射程等修正保持不变。被照亮的单位攻击其他暗处目标仍受黑夜惩罚。探照灯不消耗，直到关灯、切换、超距、设备受损或无法行动才停止照射。",
     "At round start or in the special phase, each searchlight group can illuminate one identified target within 100 horizontal cells. Attacks on either the source or its target ignore night penalties. Dawn, dusk, weather, range and other modifiers still apply. An illuminated unit attacking another dark target still suffers night penalties. Searchlights are reusable and stay on until switched off, retargeted, out of range, damaged or disabled."],
  ],
  [
    ["電子戦・フレア",
     "电子战与干扰弹",
     "Electronic warfare and flares"],
    ["電子戦ポッドは1組5点。各組はラウンドごとに電子干渉（攻）か電子防御（防）の一方を使います。開始・特殊段階の『電子戦・フレア』で選択し、同じラウンドの再切替はできません。初期設定は防御です。移動段階に入ると現在の設定でそのラウンドを固定し、途中で攻防を兼用できません。効果は水平半径750マス（直径1500）。対象位置を覆う同陣営の攻撃点と他陣営の防御点を合算し、その差で圧制を判定します。双方が同時に圧制でき、範囲外や損傷したポッドは寄与しません。",
     "每组电子战吊舱提供 5 点。每回合可用电子干扰（攻）或电子防御（防）中的一种。默认防御，在回合开始或特殊阶段的“电子战与干扰弹”中选择，同回合不能再次切换。进入移动阶段后，当回合的攻防模式锁定。水平作用半径为 750 格，直径 1500 格。比较覆盖目标位置的本阵营攻击总点数和其他阵营防御总点数，以差值判定压制。双方可以同时压制，超距或损坏的吊舱不计。",
     "Each electronic warfare pod group contributes 5 points and uses either jamming or defense each round. Defense is the default. Choose under Electronic Warfare and Flares at round start or in the special phase. You cannot switch twice in one round. Movement locks the current mode. Horizontal radius is 750 cells, diameter 1,500. Compare friendly attack points against opposing defense points covering the target to determine suppression. Both sides can suppress simultaneously. Damaged or out-of-range pods contribute nothing."],
    ["20点差以上：敵の対海・対空・対潜偵察を無効化し、干渉源の探測難度をEにします。従来の地形遮蔽と100マス以内の必見識別は維持します。強ロックを付与し、フレアと機動判定を使用不能にします（機動硬貨0枚、練度の固定表も0枚）。",
     "差值达到 20 点时，敌方对海、对空、对潜侦察失效，干扰源探测难度变为 E。地形遮挡与 100 格内强制识别仍生效。强锁定使干扰弹和机动判定失效，机动硬币与训练提供的固定正面均为 0。",
     "With a lead of at least 20 points, enemy surface, air and submarine reconnaissance shuts down and the jammer's detection difficulty becomes E. Terrain masking and automatic identification within 100 cells remain. A hard lock prevents flares and maneuver checks, removing both maneuver coins and guaranteed heads from training."],
    ["30点差以上：圧制されたユニットが発射するレーダー誘導の束内硬貨を50%にし、無人機は攻撃不能になります。従来の束判定は残り、数値制御・射線の必中硬貨にはこの低下を適用しません。40点差以上：対海・対空偵察をEとし、飛行中・着陸中の無人機は特殊段階に100%喪失します。20点の偵察無効も累積するため、E設定だけで偵察は復活しません。50点差以上：敵の探測難度をEにし、干渉源自身の等級低下を解除します。元の図鑑能力は書き換えません。",
     "差值达到 30 点时，被压制方雷达制导的每束硬币减半，无人机不能攻击。束判定保留，数控与射线的必中硬币不受影响。达到 40 点时，对海与对空侦察变为 E，飞行或降落中的无人机在特殊阶段全部损失。20 点的侦察失效效果仍叠加，E 级不能恢复侦察。达到 50 点时，敌方探测难度变为 E，干扰源自身的降级解除。图鉴原始能力不变。",
     "With a lead of at least 30 points, suppressed units halve coins per radar-guided volley and drones cannot attack. Volley checks remain. Guaranteed computer-guided and beam hits are unaffected. At 40 or more, surface and air reconnaissance fall to E and all drones in flight or landing are lost in the special phase. The 20-point shutdown still applies, so grade E does not restore reconnaissance. At 50 or more, enemy detection difficulty becomes E and the jammer recovers its original grade. Catalog stats are unchanged."],
    ["フレアは消耗支援装備です。初期設定は自動ONで、パネルからOFFにできます。強ロックされていなければ、レーダー・数値制御攻撃を受ける次序に1組を消費し、その次序内の同ユニットへの該当攻撃を全て無効化します。1ユニットにつき1ラウンド1回です。例：次序4で発動しても、次序3の攻撃には効果がありません。",
     "干扰弹是消耗型支援装备，默认自动开启，可在面板关闭。未被强锁定时，受到雷达或数控攻击的次序会消耗 1 组，抵消本次序内针对该单位的所有此类攻击。每单位每回合最多发动 1 次。例如，次序 4 发动后无法抵挡次序 3 的攻击。",
     "Flares are consumable support gear. Automatic use starts on and can be disabled. Unless under hard lock, a radar or computer-guided attack expends one group to cancel all such attacks against that unit for the entire order. Each unit can do this once per round. Flares used in Order 4 do not protect against Order 3."],
  ],
  [
    ["22. 支援設備・外部支援",
     "22. 支援设备与外部支援",
     "22. Support equipment and external support"],
    ["支援装備は艦船・建築などの共通装備です。修理所は救助を100%成功させ、組数が同時救助数になります。普通艦の硬貨救助も残ります。損管所・補給所も、それぞれの正常な組数が同時支援数です。破損・完全破損した組は使えません。",
     "舰船、建筑等共用支援装备。修理所确保救助必定成功，正常工作的组数决定同时救助数量。普通舰仍可投硬币救助。损管所、补给所的同时支援数量也分别等于可用组数。损坏或永久损坏的组不能使用。",
     "Ships, buildings and other units share support equipment. Repair stations guarantee rescue, with one simultaneous rescue per working group. Ordinary ships can still flip a coin for rescue. Working damage control and supply groups likewise support one target each. Damaged or destroyed groups cannot assist."],
    ["救助は開始ラウンドを第1とし、第2ラウンドの特殊段階で完了します。損管所は毎ラウンド、対象に通常と同じ火災・浸水・設備損管を追加で判定します。失敗時の被害・悪化も適用します。補給所は毎ラウンド、初期総航続距離の25%と各組の登録弾数の25%（端数切上げ）を上限まで回復します。弾薬だけ不足している艦も対象です。",
     "救助从开始回合算起，在第 2 回合的特殊阶段完成。损管所每回合额外进行一次常规火灾、进水和设备损管，失败也会造成伤害和恶化。补给所每回合恢复初始总航程的 25%，并补充各组登记弹数的 25%（向上取整），不超过上限。仅缺弹的舰船也能接受补给。",
     "Counting the starting round as the first, rescue finishes in the second special phase. Damage control stations grant one extra set of fire, flooding and equipment checks per round with the usual penalties for failure. Supply stations restore 25% of initial endurance and 25% of each group's listed ammunition per round, rounded up and capped at full capacity. Ships short only of ammunition also qualify."],
    ["支援中は双方が移動できず、地図に握手マークを表示します。救助中の攻撃制限は従来どおりです。移動を登録するときは中止の確認を表示し、確定した場合だけ関係する支援を中止します。完了済みの効果は保持します。修復・補給完了時は自動で解除します。救助中断時の自然沈没時間は従来どおり補算します。",
     "支援时双方无法移动，地图显示握手标记。救助时仍限制攻击。登记移动前会询问是否中止相关支援，确认后才中止，已经生效的部分保留。修复或补给完成时自动解除。中断救助时会补回暂停的自然沉没时间。",
     "During support, both participants are stationary and a handshake appears on the map. Rescue still restricts attacks. Planning movement prompts you before ending affected support. Completed effects remain. Repairs and resupply end automatically on completion. Breaking off rescue restores the paused sinking time."],
    ["気泡幕弾発射機は1組1回。発射地点から150マス以内の敵味方の対潜偵察は当ラウンド中E以下。発射側または対象が範囲内の水中兵器はレーダー・数控の必中とボーナスを失います。",
     "气泡幕弹发射机每组使用 1 次。当回合内，发射点周围 150 格内敌我对潜侦察均不高于 E。水下武器的发射方或目标只要有一方在范围内，就失去雷达和数控制导的必中与加成。",
     "Each bubble screen launcher group fires once. For the round, all sides' anti-submarine reconnaissance within 150 cells of launch is capped at E. Underwater weapons lose radar and computer guidance bonuses and guaranteed hits if either end is inside the zone."],
    ["統合情報傍受システムは半径1500マス以内の未識別位置を自動表示します。電子戦で偵察不能の場合は停止。傍受だけでは完全識別できません。",
     "综合情报截收系统自动显示半径 1500 格内的未识别位置。电子战使侦察失效时暂停运作。仅靠截收不能完全识别目标。",
     "Integrated signal interception reveals unidentified positions within 1,500 cells. It stops if electronic warfare disables reconnaissance. Interception alone cannot fully identify a target."],
    ["機雷は特殊段階に現在位置の海域・浅海へ1組につき1枚を敷設し、その組を消費します。他陣営の水上艦・潜水艦が水平距離5マス以内を通過すると1回起爆し、威力1（水下）の既存強度・浸水・損傷規則を適用します。自陣営には起爆しません。掃海具は非消耗で、5マス以内の他陣営の機雷を移動中も自動除去し、起爆しません。",
     "特殊阶段可在当前海域或浅海每组布设 1 枚水雷并消耗该组。其他阵营的水上舰或潜艇从水平距离 5 格内经过时引爆一次，按水下威力 1 的强度、进水和损伤规则处理。己方不会触发。扫海具不消耗，移动中也能自动清除 5 格内其他阵营的水雷，不会引爆。",
     "In the special phase, spend one mine group to lay one mine at the current sea or shoal position. A surface ship or submarine from another side passing within 5 horizontal cells triggers it once. Apply underwater power 1 with normal strength, flooding and damage rules. Friendlies do not trigger mines. Reusable minesweepers remove other sides' mines within 5 cells without detonating them, even while moving."],
    ["特殊段階に支援の輸送庫で舟艇を選び、海域・浅海の水上から12.5マス以内の陸地へ直接上陸できます。上陸先はX・Yで変更できます。舟艇は部隊ごとに現在耐性÷2（端数切り上げ）組、船坞舟艇は体型1～4のみ耐性不問で1部隊1組。使用した組は次ラウンドに再使用できます。輸送庫自体の必要枠は現在耐性×体型です。",
     "在特殊阶段的支援面板中，从运输库选择舟艇，可从海面或浅海直接登陆 12.5 格内的陆地。可用 X、Y 更改登陆点。每单位所需普通舟艇组数为当前耐性除以 2 并向上取整。船坞舟艇只运载体型 1～4 的单位，无论耐性，每单位 1 组。下回合可再次使用。运输库本身占用的容量为当前耐性 × 体型。",
     "During the special phase, select landing craft in the transport hold under Support. Land directly from open water or shoals onto land within 12.5 cells. Set X and Y to change the destination. Ordinary craft require half the unit's current durability in groups, rounded up. Dock landing craft take sizes 1–4 only, one group per unit regardless of durability. Craft become available next round. Hold space used equals current durability × size."],
    ["観測気球は特殊段階に手動で上げ下げします。係留点から高度＋30の偵察視点を使い、上昇中は校射＋1。観測員も校射＋1ですが、すべての校射源を合わせて最大＋1です。損傷して使えない装備の効果は無効です。部隊状態の本ボタンは観察中の自陣営だけを編隊別に表示し、耐性・火災・浸水・恐慌・攻撃や支援の状況を確認できます。未識別目標の内部情報は表示しません。",
     "观测气球在特殊阶段手动升降。侦察视点位于系留点上方 30 格，升起时校射 +1。观测员也提供校射 +1，所有来源合计最多 +1。受损失效的装备不提供效果。部队状态按钮按编队列出当前观察阵营的己方单位，可查耐性、火灾、进水、恐慌、攻击和支援状态，不会显示未识别目标的内部信息。",
     "Manually raise or lower observation balloons in the special phase. A raised balloon scouts 30 cells above its tether and adds +1 fire correction. Spotters also give +1, but the total bonus is capped at +1. Disabled equipment has no effect. Unit Status groups the observing side's units by formation and shows durability, fires, flooding, panic, attacks and support without revealing hidden target details."],
    ["駐機枠の組数は機位の数であり、航空機数ではありません。管制塔は廃止しました。建築の装備区域は露天／地下／中心です。遠隔操作所には半径（マス）を設定します。無人機は同陣営の稼働中の遠隔操作所のいずれかの範囲内で行動し、範囲外に出ると滞空時間が即座に0になります。移動航路の途中も検査し、帰還しても計時は回復しません。そのラウンド終了時に墜落します。",
     "停机位的组数表示机位数，不等于飞机数量。管制塔已移除。建筑的装备区为露天、地下和中心。远程操作所设有以格为单位的半径。无人机必须在己方任一正常运作的远程操作所范围内行动，航路途中也会检查。一旦离开，滞空时间立即归零，重新进入也不会恢复，在该回合结束时坠毁。",
     "Parking groups count spaces rather than aircraft. Control towers have been removed. Buildings mount gear outdoors, underground or in the core. Remote stations have a radius in cells. Drones must stay within range of an operational friendly station along their entire route. Leaving coverage immediately sets flight time to zero. Reentry cannot restore it and the drone crashes at round end."],
  ],
  [
    ["23. 航空機テンプレート",
     "23. 飞机模板",
     "23. Aircraft templates"],
    ["航空機は艦載機・陸上機・水上機・無人機・陸上無人機に分類します。艦載機と無人機は艦船・滑走路飛行場、陸上機と陸上無人機は滑走路飛行場、水上機は艦船・泊地を起降先とします。対応する母艦・施設で起降できます。空中艦基地は海軍の空中艦専用です。空中艦は地図上に留まって基地への入港・整備・離陸を登録します。基地作業中は移動・攻撃できません。泊地は水上機を運用します。航空機の対海・対空・対潜偵察は艦船と同じ距離・天候・時刻・等級・地形遮蔽判定を使います。潜航目標には対潜偵察が必要です。",
     "舰载机和无人机在舰船或跑道机场起降，陆基飞机和陆基无人机使用跑道机场，水上机使用舰船或泊地。起降地点必须与机型匹配。空中舰基地只供海军空中舰使用。空中舰留在地图上登记入港、整备和起飞，基地作业期间不能移动或攻击。飞机的对海、对空、对潜侦察与舰船共用距离、天气、时间、等级和地形遮挡规则。发现潜航目标必须具备对潜侦察。",
     "Carrier aircraft and drones operate from ships or runway airfields. Land-based aircraft and drones use runway airfields. Seaplanes use ships or anchorages. The host must support the aircraft type. Airship bases serve only naval airships. They remain on the map when docking, servicing or taking off and cannot move or attack during base operations. Aircraft use the same range, weather, time, grade and terrain checks as ships for surface, air and submarine reconnaissance. Finding submerged targets requires anti-submarine reconnaissance."],
    ["発動機数が最大耐性と必要駐機枠数です。乗員数を登録でき、無人機の初期値は0です。装甲は艦船と同じ等級表記を使います。機動性は1R・2Rなどの整数Rで機動対決に使用します。練度の反応力は見習い0・普通1・精鋭2・エース3です。未設定の旧資料は普通として扱います。艦船の小破・中破や練度補正は適用しません。",
     "发动机数量决定最大耐性和所需机位数。可登记乘员数，无人机默认为 0。装甲采用舰船等级。机动性以 1R、2R 等整数 R 表示，用于机动对决。见习、普通、精锐、王牌的反应力分别为 0、1、2、3。未设置的旧资料按普通处理。飞机不套用舰船的小破、中破或熟练度修正。",
     "Engine count sets maximum durability and parking spaces required. Enter crew size as needed. Drones default to zero crew. Armor uses ship grades. Maneuverability is an integer R value such as 1R or 2R for maneuver contests. Reaction is 0 for Trainee, 1 for Regular, 2 for Elite and 3 for Ace. Older records default to Regular. Ship training and light or moderate damage modifiers do not apply."],
    ["耐性が0になると大破となり、移動以外の行動能力を失います。大破後に再び攻撃が命中すると撃墜です。被害処理の基礎インターフェースを備えますが、空対空の小隊交戦に接続しています。空対地・対艦・対潜攻撃と地対空の対空妨害も接続しています。",
     "耐性为 0 时飞机大破，只能移动，再次被命中即被击落。损伤处理已接入小队空战、对地攻击、对舰攻击、对潜攻击和地对空干扰。",
     "At zero durability, an aircraft takes heavy damage and can only move. Another hit shoots it down. Damage rules cover flight combat, attacks on ground, naval and submarine targets, and anti-air suppression."],
    ["最高速度と航続力は艦船と同じマス換算を使い、実移動距離を残り航続距離から差し引きます。移動高度は1以上、登録した上昇限度以下です。空中衝突・旋回・自律航空行動は未接続です。離陸した同一資料・掛載・航空編隊の機体は最大27機の集群に分けます。",
     "最高速度和航程按舰船公式换算为格数。按实际移动距离扣减剩余航程。飞行高度至少为 1，不超过登记升限。空中相撞、转弯和自主航空行动尚未接入。同模板、同挂载且属于同一航空编队的起飞机体组成最多 27 架的集群。",
     "Convert top speed and range to cells as for ships. Subtract actual travel from remaining range. Altitude must be at least 1 and within the service ceiling. Air collisions, turning and autonomous air operations are not implemented. Departing aircraft with the same template, loadout and formation form groups of up to 27."],
    ["滞空時間は航続力 ÷（最高速度 ÷ 2）の小数切捨てで、単位はラウンドです。1k・200なら10ラウンド＝5時間。初期配置された独立航空機は飛行中、母艦の搭載航空機設定から追加した機体は未整備・駐機中として扱います。飛行中は各ラウンド終了時に1減らします。移動しなくても減少し、0になるとそのラウンド終了時に墜落・除去します。再読込・移動・高度変更では回復しません。",
     "滞空回合数为航程 ÷（最高速度 ÷ 2），向下取整。航程 1k、最高速度 200 时可飞 10 回合，即 5 小时。独立部署的飞机初始在空中，由母舰搭载设置添加的飞机则停放且未经整备。飞行中的飞机每回合结束时扣 1，即使没有移动也照扣。归零时立即坠毁并移除。读档、移动和改变高度均不恢复滞空时间。",
     "Flight time in rounds equals range ÷ (top speed ÷ 2), rounded down. Range 1k at speed 200 gives 10 rounds, or 5 hours. Independently deployed aircraft start in flight. Aircraft added through a host start parked and unserviced. Every airborne round costs 1 at round end, even without movement. At zero, the aircraft crashes and is removed. Reloading, moving and changing altitude do not restore flight time."],
    ["残り滞空時間は自陣営の名称横だけに紫色で表示し、初期値の半分を下回ると赤色に変わります。敵・中立の内部計時は公開しません。",
     "剩余滞空时间只在己方机名旁以紫色显示，低于初始值的一半时变红。敌方和中立的内部计时不会公开。",
     "Remaining flight time appears in purple beside friendly names and turns red below half the initial value. Enemy and neutral timers stay hidden."],
    ["装備は主動武器・自衛武器・ポッド・掛載の4区分です。ポッドには支援装備のみ搭載できます。掛載は名前を付けた複数の構成を保存し、出撃ごとに使用する構成は1つとします。全構成の武装を合算せず、整備時に構成1つまたは空載を選択します。",
     "装备分主动武器、自卫武器、吊舱和挂载四类。吊舱只能装支援装备。可保存多套命名挂载，每次出击只能使用一套。整备时选择一套或空载，不合并其他方案的武器。",
     "Equipment categories are active weapons, defensive weapons, pods and loadouts. Pods carry only support gear. Save multiple named loadouts and select one or none during servicing. Only that loadout's weapons count for the sortie."],
  ],
  [
    ["24. 整備・起降・滑走路誘爆",
     "24. 整备、起降与跑道殉爆",
     "24. Servicing, flight operations and runway explosions"],
    ["装備図鑑は武器と支援装備を分けて表示します。整備区・滑走路・カタパルト・地上整備員・遠隔操作所は支援装備です。施設設定の滑走路数はアイコン専用で、通常機の実際の起降には装備配置の滑走路・カタパルトが必要です。水上機の水面起降には滑走路が不要です。母艦の図鑑で航空機テンプレート・機数・航空編隊名を登録し、必要な駐機枠も装備してください。旧来の名称だけの搭載機編集欄は廃止し、既存保存資料は保持します。航空運用の搭載航空機欄を使用してください。",
     "装备图鉴将武器与支援装备分开。整备区、跑道、弹射器、地勤人员和远程操作所属于支援装备。设施设置里的跑道数只影响图标，普通飞机实际起降要配置跑道或弹射器，水上机在水面起降不需要跑道。在母舰图鉴的航空运用栏登记搭载机模板、数量和航空编队名，并配备足够机位。原先只填写机名的栏位已移除，旧存档保留。",
     "The catalog separates weapons from support equipment. Servicing areas, runways, catapults, ground crews and remote stations are support equipment. A facility's runway count sets only its icon. Regular aircraft require equipped runways or catapults. Seaplanes can use water. In the host's Air Operations section, register aircraft templates, quantities and formation names and provide parking. This replaces the old name-only field while retaining existing saves."],
    ["ラウンド開始の航空運用パネルで、母艦・滑走路・機体・機数・掛載を選んで整備します。整備区1組あたり1ラウンド最大9機で、発動機数や必要駐機枠とは別の機数制限です。航続距離・滞空時間・登録済み弾薬を回復し、耐性や設備損傷は修復しません。損傷した航空機は全快するまで整備できません。地上整備員はラウンド開始に1組あたり1耐性を修復し、同じ機体に集中できます。修復必要量が少ない駐機機から順に全快させます。大破機も修理できますが、撃墜・墜落済み機体は復活しません。",
     "回合开始时，在航空运用面板选择母舰、跑道、机型、数量和挂载进行整备。每组整备区每回合最多整备 9 架，与发动机和机位数无关。整备恢复航程、滞空时间和登记弹药，不修复耐性或设备损伤。受损飞机必须修好才能整备。每组地勤人员在回合开始时修复 1 点耐性，可集中修理同一架飞机，优先修复缺损最少的停放飞机。大破机可修，已被击落或坠毁的飞机不能恢复。",
     "At round start, select host, runway, aircraft, quantity and loadout in Air Operations. Each servicing group handles up to 9 aircraft per round regardless of engines or parking needs. Servicing restores range, flight time and listed ammunition, without repairing durability or equipment. Damaged planes must recover fully first. Ground crews restore 1 durability per group at round start and can combine on one plane. They finish the least damaged parked planes first. Heavy damage is repairable, but crashed or downed aircraft are lost."],
    ["航空管制盤では格納庫・整備区・各発進場所・飛行中の機隊を別々のカードで表示します。機種・中隊・掛載・損傷・起降状態ごとに分け、機数を指定して複数カードを一括操作できます。カードの移動は配置変更だけで、整備枠・駐機枠・弾薬を回復しません。整備済みの機体を整備区へ戻しても整備使用数は返還しません。同ラウンドに整備済みで未発進の機体は掛載だけ再設定でき、固定武器の弾薬と航続は再回復しません。飛行後は同じ整備記録を再使用できません。発進待機機がいる滑走路への着陸は停止し、先に整備区・格納庫へ移します。着陸に使用した滑走路へ発進機を移すこともできません。離陸待機の取消はラウンド開始時だけ可能で、対象分の離陸枠を返還します。即時発進機や着陸中の機体は取消・移動できません。中隊名の変更は出撃編成だけを変更し、練度・ACEの所属履歴や能力は再生成しません。",
     "航空管制盘分卡片显示机库、整备区、各起飞点和空中机队，按机型、中队、挂载、损伤和起降状态分类。可指定数量，批量操作多张卡片。移动卡片只改变位置，不恢复整备名额、机位或弹药。已整备的飞机退回整备区不返还名额。同回合已整备但尚未出发的飞机可重新选择挂载，不会再次补充固定武器弹药或航程。起飞后不能复用原整备记录。跑道上有待飞机时须先移到整备区或机库，才能登记降落。已用于降落的跑道也不能接收待飞机。仅回合开始时可取消待飞并返还相应起飞名额。即时出发或正在降落的飞机不能取消或移动。更改中队名只影响出击编成，不重置熟练度、王牌归属历史或能力。",
     "Air Control shows separate cards for hangars, servicing areas, launch points and airborne groups, divided by type, squadron, loadout, damage and flight status. Select quantities across cards for batch actions. Moving cards changes location only. It restores no servicing slots, parking or ammunition. Returning serviced planes does not refund capacity. Before launch in the same round, you may change their loadout without refilling fixed weapons or range again. A sortie consumes the service record. Clear queued departures into servicing or a hangar before landing on a runway. Runways used for landings cannot accept departures. Cancel queued takeoffs only at round start to recover their slots. Immediate launches and aircraft landing cannot be canceled or moved. Renaming a squadron affects sortie organization only. Training, ace history and abilities remain intact."],
    ["主動武器・自衛武器・ポッドは固定装備です。掛載は別の構成として複数登録でき、整備時に1構成または空載を選びます。ほかの構成の武器や固定装備を掛載誘爆に合算しません。",
     "主动武器、自卫武器和吊舱属于固定装备。可登记多套独立挂载，整备时选一套或空载。挂载殉爆只计算当前方案，不计固定装备和其他方案的武器。",
     "Active weapons, defensive weapons and pods are fixed gear. Register multiple loadouts and choose one or none when servicing. Secondary explosions include only the selected loadout, excluding fixed gear and other configurations."],
    ["回転翼機は母艦・通常飛行場ごとに専用発着区を1か所使用します。滑走路・カタパルト・RATOは不要です。整備後に即時離着陸でき、1ラウンドは離陸または着陸のいずれか最大27機です。",
     "旋翼机在每艘母舰或每座普通机场使用 1 个专属起降区，无需跑道、弹射器或 RATO。整备后可即时起降，每回合最多起飞或降落 27 架，二者只能选一。",
     "Rotorcraft use one dedicated pad per carrier or ordinary airfield. They need no runway, catapult or RATO. Serviced rotorcraft take off and land immediately. Each pad handles up to 27 takeoffs or 27 landings per round, never both."],
    ["航空機の通常整備で主動武器・自衛武器・掛載の弾薬と消費式支援装備を補充します。同ラウンドの掛載変更では固定装備を再補充しません。損傷・完全破損は整備で修理されません。",
     "常规整备补充主动武器、自卫武器和挂载的弹药以及消耗型支援装备。同回合改变挂载不会再次补充固定装备。整备无法修复损伤或永久损坏。",
     "Regular servicing refills active, defensive and loadout ammunition and consumable support gear. A same-round loadout change does not resupply fixed equipment again. Servicing cannot repair damaged or destroyed equipment."],
    ["陸軍の必要な輸送枠は現在の耐性×体型です。従来の輸送専用駒は1枠です。特殊段階に支援範囲内で積載・移送します。港は輸送庫なしで受け入れ可能で、港の範囲内の最寄りの陸地へ荷下ろしできます。輸送中の陸軍はマップに配置されません。",
     "陆军占用的运输名额为当前耐性 × 体型，旧式专用运输算子占 1 格。特殊阶段可在支援范围内装载和移交。港口无需运输库即可接收，可在港口范围内最近的陆地卸载。运输中的陆军不会单独出现在地图上。",
     "Ground units need transport slots equal to current durability × size. Legacy transport counters take 1 slot. Load and transfer within support range in the special phase. Ports can receive cargo without a hold and unload onto the nearest land in range. Embarked troops do not appear separately on the map."],
    ["港湾防雷網は特殊段階で展開し、展開元と指定した味方艦を水中攻撃・機雷から保護します。1組につき支援対象1隻、自ユニットだけにも展開できます。展開中は双方が移動停止。支援の中止・移動による中断・設備停止で保護が終了します。",
     "特殊阶段可展开港口防雷网，保护自身和指定友舰免受水下攻击与水雷伤害。每组可额外保护 1 艘友舰，也可只保护自身。展开期间双方不能移动。停止支援、移动中断支援或设备停用时，保护结束。",
     "Deploy a port torpedo net in the special phase to protect the source and one chosen friendly ship per group from underwater attacks and mines. Self-protection alone is also possible. Both participants remain stationary. Ending support, breaking it by movement or disabling the equipment removes protection."],
    ["普通滑走路1本は1ラウンド最大27機です。離陸を指示した機体は滑走路上で待機し、次ラウンド開始時に地図へ現れます。すべてのカタパルト（水上機用を含む）はRATO搭載機のみが使用でき、1基は最大3機で即時発進し、そのラウンドの移動段階から移動できます。",
     "每条普通跑道每回合最多处理 27 架。下达起飞指令的飞机在跑道上等待，下回合开始时出现在地图上。所有弹射器（包括水上机用弹射器）都只供配备 RATO 的飞机使用，每台最多即时弹射 3 架，当回合移动阶段即可移动。",
     "A normal runway handles up to 27 aircraft per round. Aircraft ordered to launch wait on the runway and appear next round. All catapults, including seaplane models, require RATO. Each launches up to 3 aircraft immediately, allowing movement in the same round."],
    ["同じ滑走路／カタパルトでは、1ラウンド中に離陸と着陸を併用できません。普通滑走路の着陸も次ラウンド開始に完了し、カタパルトの着陸は即時です。着陸を登録した時点で滞空計時を停止します。飛行場半径25マス・艦船半径12.5マス以内で登録してください。着陸後は未整備に戻り、再離陸前に整備が必要です。",
     "同一跑道或弹射器在同一回合内不能兼顾起飞和降落。普通跑道降落在下回合开始时完成，弹射器降落立即完成。登记降落就会暂停滞空计时。须在机场 25 格或舰船 12.5 格内登记。降落后恢复为未整备状态，再次起飞前须重新整备。",
     "A runway or catapult can handle only one direction per round. Normal runway landings finish at the start of the next round, while catapult landings are immediate. Register within 25 cells of an airfield or 12.5 cells of a ship. Registration pauses the flight timer. After landing, service the aircraft before its next departure."],
    ["水上機は整備区の機数を通常どおり消費しますが、通常の離着水は滑走路を必要とせず、滑走路枠や27機制限も消費しません。離陸・着陸は各1ラウンドで、次ラウンド開始に完了します。RATOを搭載しカタパルトを選んだ場合のみ、1基3機・即時起降の規則を使います。",
     "水上机照常消耗整备名额。普通水面起降不占用跑道名额，也不受 27 架限制。起飞和降落各耗时 1 回合，下回合开始时完成。只有装有 RATO 且选择弹射器时，才按每台 3 架、即时起降处理。",
     "Seaplanes use normal servicing capacity. Ordinary water operations require no runway slots and have no 27-plane cap. Takeoff and landing each take one round and finish at the next round start. Only RATO aircraft explicitly using a catapult get the immediate three-per-catapult rule."],
    ["離陸機は機体資料・掛載・色陣営・航空編隊などが一致し、近接している場合だけ最大27機の集群になります。異なる掛載・航空編隊を混ぜません。各機の耐性・弾薬・航続距離は個別に保持します。",
     "起飞后，只有模板、挂载、颜色阵营、航空编队等一致且彼此相近的飞机才组成集群，每群最多 27 架。不同挂载或航空编队不会混编。每架飞机都独立记录耐性、弹药和航程。",
     "Departing aircraft group only when nearby and matching in template, loadout, color faction, air formation and other attributes. Groups hold at most 27. Loadouts and formations never mix. Each aircraft tracks durability, ammunition and range separately."],
    ["整備済み機・離陸待機機のいる部位に攻撃が命中すると、その部位の滑走路上の全機を失い、現在の掛載武器を全命中として母艦に適用します。武器の既存威力・穿深・装甲規則を使います。空載でも機体は失います。大型武器・設備威力など誘爆の専用規則が未接続の掛載は整備時に停止し、被害を0で代用しません。",
     "攻击命中有已整备或待飞飞机的部位时，该部位跑道上的飞机全部损失，当前挂载武器按全部命中母舰处理，沿用原有威力、穿深与装甲规则。空载飞机也会损失。大型武器、设备威力等挂载若尚无对应殉爆规则，系统会在整备时中止，不会按零伤害处理。",
     "A hit on a section with serviced or queued aircraft destroys all planes on its runway, even empty ones. All current loadout weapons hit the host using normal power, penetration and armor rules. Servicing stops if a loadout such as a heavy or equipment-damage weapon lacks secondary explosion rules. It never substitutes zero damage."],
    ["中心停止後、臨時施設は再建できません。恒久施設は各ラウンド開始に中心を1耐性ずつ再建し、全快時に機能を再開します。稼働中の中心は自分自身を修復しません。中心が稼働している間は、露天・地下の各配置がラウンド開始に1耐性ずつ回復します。火災の取得・消火・失敗による1耐性被害と悪化は艦船と同じ判定で、被弾配置ごとに保持します。建築は通常武器で能動攻撃でき、射距・射高・誘導・弾薬を通常どおり照合します。施設配置の水平射界は全周です。",
     "中心停用后，临时设施不能重建。永久设施每回合开始时重建中心 1 点耐性，全满后恢复运作。仍在运作的中心不会自我修复，但会让每个露天、地下配置在回合开始时各恢复 1 点耐性。起火和灭火按舰船规则处理，失败时损失 1 点耐性且火势恶化，各配置分别记录。建筑可用普通武器主动攻击，水平射界为全周，照常检查射程、射高、制导与弹药。",
     "Temporary facilities cannot rebuild a disabled core. Permanent ones regain 1 core durability per round start and restart when fully rebuilt. An operating core does not heal itself. Instead, each outdoor and underground mount regains 1 durability per round start. Track fires per mount using ship rules. Failed firefighting costs 1 durability and worsens the fire. Buildings can initiate normal attacks with all-around horizontal arcs. Check range, altitude, guidance and ammunition as usual."],
    ["建築は配置行ごとに耐性を持ちます。露天・地下・中心の全配置に最大耐性を均等配分し、余りは中心へ与えます。中心は1区画です。対海・対空・対潜偵察を収容し、複数の支援設備配置を追加できます。複数の中心行は同じ耐性区画を共有し、未登録の場合は独立中心を補います。命中ごとに配置を等確率で抽選し、被害はその配置にだけ適用します。余剰被害は他配置へ流しません。配置耐性0でその配置の装備は停止し、中心耐性0で施設全体が停止します。滑走路配置に命中した場合のみ、その配置の待機機を誘爆させます。中心停止でも格納機は保持します。艦船の既存6部位の判定は変更しません。",
     "建筑按配置分配耐性。最大耐性由露天、地下和中心平均分配，余数归中心。中心只有一个区段，包含三种侦察能力和多项支援设备。多行中心配置共用耐性，未登记时自动补上独立中心。每次命中等概率抽取一个配置，伤害只作用于该配置，超额不转移。配置耐性为 0 时该处装备停用。中心耐性为 0 时整座设施停用，但保留机库内飞机。只有直接命中跑道配置才会引发该处待飞机殉爆。舰船仍按原有六部位判定。",
     "Divide maximum building durability equally among outdoor mounts, underground mounts and one core. Give the remainder to the core. All core rows share one section for the three reconnaissance types and any support gear. A missing core is added automatically. Each hit picks a mount with equal probability and damage never spills over. Zero durability disables its gear. A disabled core shuts down the entire facility but preserves hangar aircraft. Only a direct hit on a runway mount detonates its waiting planes. Ships keep their six hit locations."],
  ],
  [
    ["25. 航空機の時間制限・夜間観測",
     "25. 飞行时段与夜间观测",
     "25. Flight hours and night observation"],
    ["通常機の離陸は白昼だけです（薄暮は延長時間を使用）。黎明と夕焼は整備できますが、黎明の新規離陸はできません。夕焼にすでに飛んでいる機体は自由移動・着陸できます。黒夜の通常機は新規離陸・通常整備ができません。すでに飛行中なら移動・着陸を継続できますが、飛行制限時間帯には迷航判定を受けます。",
     "普通飞机只能在白昼起飞，具备薄暮特性的飞机有延长时段。黎明和夕烧可整备，黎明不能新起飞。夕烧时已升空的飞机可自由移动和降落。黑夜时普通飞机不能新起飞或常规整备，在空中的飞机可继续移动和降落，但会在限制时段接受迷航判定。",
     "Regular aircraft take off only in daylight unless Twilight extends their hours. Servicing is available at dawn and dusk, but regular aircraft cannot launch at dawn. Those already airborne at dusk can move and land freely. At night, regular aircraft cannot launch or receive normal servicing. They may move and land if airborne, subject to navigation checks during restricted hours."],
    ["時刻が黒夜に変わるだけでは未着陸機を破壊しません。夜間観測または薄暮の時間延長で許可されていない時間帯に飛ぶ通常機は、特殊段階に全機が迷航判定を行います。普通滑走路で着陸待ちでも未完了なら対象です。離陸待ちのまま白昼を過ぎた機体は地上の整備済み待機に戻り、夕焼に新規発進しません。",
     "入夜不会直接摧毁尚未降落的飞机。在夜间观测或薄暮特性未允许的限制时段飞行，所有普通飞机都须在特殊阶段接受迷航判定，包括普通跑道上尚未完成降落的飞机。白昼结束时仍在待飞的飞机退回地面整备完成状态，不会在夕烧时起飞。",
     "Nightfall alone never destroys airborne planes. Every regular aircraft flying in restricted hours without night observation or Twilight clearance checks for navigation loss in the special phase. This includes aircraft still landing on normal runways. Queued departures left at daylight's end return to serviced standby on the ground instead of launching at dusk."],
    ["機体のポッドなどに正常な夜間観測を装備すると全時間帯の整備・起降・飛行が可能です。母艦・基地に夜間観測がある場合は夜間整備が可能ですが、飛行制限の解除には機体自身の装備が必要です。",
     "飞机自身的吊舱等部位装有正常工作的夜间观测设备时，可全天整备、起降和飞行。母舰或基地装有夜间观测设备只能开放夜间整备，解除飞行时段限制仍需飞机自备设备。",
     "Working night observation on the aircraft, such as in a pod, allows all-hours servicing, takeoff, landing and flight. Equipment on its carrier or base permits night servicing only. Flight clearance requires the aircraft's own equipment."],
  ],
  [
    ["26. 空対空戦闘・小隊交戦",
     "26. 空对空战斗与小队交战",
     "26. Air combat and flight engagements"],
    ["攻撃タブの空対空戦闘で自機隊と識別済み敵機隊を指定します。計画は現在の次序1～5の一括結算で実行します。別途保存した通常攻撃の処理も同じ正式保存に含めます。",
     "在攻击面板的空对空战斗中，选择己方机队和已识别敌机队。计划在当前次序（1～5）统一结算，另行登记的普通攻击也一并正式保存。",
     "In Air Combat under Attack, select your air group and an identified enemy group. The plan resolves with the current order (1–5). The same save includes separately scheduled regular attacks."],
    ["双方の機隊を無作為に並べ替え、3機ごとの小隊に分けます。端数は1機ずつの小隊とします。14機なら3機小隊4隊と単機小隊2隊です。双方の各小隊が相手の小隊を無作為に選び、相互に同じ相手を選んだ組は1交戦にまとめます。",
     "双方各自随机打乱机队，按每 3 架组成小队，余下飞机每架单独成队。例如，14 架分为 4 个三机小队和 2 个单机小队。每个小队随机选择敌方小队，互相选中的两队只交战一次。",
     "Shuffle each side's aircraft into flights of 3. Each leftover aircraft forms a solo flight. Fourteen aircraft make four three-plane flights and two solo flights. Every flight picks a random opposing flight. If two pick each other, they fight once."],
    ["初回は双方が小隊の機動性Rを判定し、表の多い側が主動武器、少ない側が自衛武器を使用します。同数なら双方が主動武器を使用します。小隊の各機がそれぞれ装備で射撃し、双方の本交戦の還撃は同時に成立します。",
     "初次交战时，双方按小队机动性 R 投币。正面较多的一方用主动武器，较少的一方用自卫武器。平局时双方都用主动武器。各机独立使用自身装备射击，双方在该次交战中的还击同时生效。",
     "In the first engagement both flights roll maneuverability R. More heads grants active weapons and fewer heads restricts the flight to defensive weapons. Ties let both use active weapons. Aircraft fire their own equipment and both sides' fire resolves simultaneously."],
    ["2隊目以降との交戦では、反応力の値まで追加の相手ごとに硬貨1枚を判定します。表なら通常の機動対決、裏または反応力を使い切った場合は機動対決の敗北扱いです。裏でも使用回数を消費します。双方とも本交戦に正常対応できない場合は交戦しません。",
     "从第 2 个对手开始，按反应力上限对每个额外对手投 1 枚硬币。正面正常进行机动对决，反面或次数耗尽时按机动对决失败处理。反面也消耗次数。若双方都无法正常应对，就不发生该次交战。",
     "For each additional opponent, flip one coin up to the reaction limit. Heads allows a normal maneuver contest. Tails or exhausted reactions count as a loss. Tails still spends a reaction. If neither flight can respond normally, the engagement is skipped."],
    ["武器は現在次序・射距・射高・誘導・地形・命中・装甲・威力・弾薬を照合します。同じ機体は追加交戦でも再び弾薬を消費して射撃できます。搭載構成を主動武器や自衛武器に合算しません。対地・対艦・対潜攻撃は別の攻撃方式規則を使用します。",
     "武器会检查当前次序、射程、射高、制导、地形、命中、装甲、威力和弹药。额外交战中同一架飞机可再次消耗弹药射击。挂载不计入主动或自卫武器。对地、对舰和对潜攻击采用各自的攻击方式规则。",
     "Check order, range, altitude, guidance, terrain, accuracy, armor, power and ammunition. The same plane may spend more ammunition to fire in another engagement. Loadouts do not add to active or defensive weapons. Ground, anti-ship and anti-submarine attacks have separate rules."],
    ["自封式燃料タンクを持つ航空機は、被弾で耐性が0になった直後に耐性1を自動回復します。空戦では各交戦、通常攻撃・PASでは各装備組の被害適用ごとに即時処理します。使用上限は1機あたり発動機数と同じで、使用済み回数は保存され、返航・整備・修理・ラウンド更新では補充しません。迷航・不時着失敗・滞空時間切れなどの直接墜落は防ぎません。",
     "带自封油箱的飞机被命中降至 0 耐性后，立即恢复 1 点耐性。空战逐次交战处理，普通攻击和 PAS 则逐组装备处理。每架飞机的使用上限等于发动机数。次数永久记录，返航、整备、修理和回合更新都不会补充。自封油箱无法防止迷航、迫降失败或滞空耗尽等直接坠毁。",
     "Self-sealing tanks immediately restore 1 durability when a hit reduces the aircraft to zero. Check after each air engagement or each equipment group's regular or PAS damage. Lifetime uses per aircraft equal its engine count. Returning, servicing, repairs and new rounds do not restore uses. Tanks cannot prevent crashes from navigation loss, failed emergency landings or expired flight time."],
    ["空戦計画と自陣営が参加した交戦記録は空戦パネルに表示します。外方の未参加戦闘・未発見機・残弾・滞空計時を全体表示しません。",
     "空战面板显示己方空战计划和实际参与的交战记录。不会公开未参与的战斗、未发现的飞机或其他阵营的弹药与滞空时间。",
     "The air combat panel shows your plans and engagements involving your side. Battles elsewhere, undetected aircraft and other sides' ammunition and flight timers stay hidden."],
  ],
  [
    ["27. 航空航路・半自律任務",
     "27. 飞行航路与半自主任务",
     "27. Air routes and semi-autonomous missions"],
    ["ラウンド開始の航空運用で離陸を選び、発進前の機体に任務・航点・巡航高度を登録します。航点は1行にX,Yで入力します。保存済み航路は自陣営の観察視点だけで表示し、外方の識別からは開示しません。任務は通常の移動・攻撃一括結算で進み、個別の手動移動計画を保存したラウンドはその計画を優先します。",
     "回合开始时在航空运用中选择起飞，为出发前的飞机设定任务、航点和巡航高度。每行输入一个 X,Y 航点。保存的航路仅本阵营可见，敌方识别飞机后也看不到航路。任务随常规移动和攻击结算推进。若本回合另行保存了手动移动计划，优先执行该计划。",
     "At round start, choose Takeoff under Air Operations. Set the mission, waypoints and cruise altitude before departure. Enter one X,Y pair per line. Routes are visible only to your side, even if others identify the aircraft. Missions advance with normal movement and attack resolution. A manual movement plan takes priority in the round it is saved."],
    ["CARは航点を順に飛行し、終点到達または滞空時間が半分以下になれば帰投します。終点到達時は移動距離が残っていても停止し、次のラウンドから帰投します。滞空時間が半分になるまで待ちません。敵機遭遇で帰投する方針は、100マス以内で自陣営が識別した敵航空機に反応します。任務優先なら航路を継続します。滞空に余裕があれば、種別だけ判明した目標の再確認のため、出撃中に一度だけ移動を見合わせることがあります。",
     "CAR 按顺序飞经航点，到达终点或滞空时间降至一半及以下即返航。到达终点时即使还有移动余量也会停下，下回合开始返航，不会等到滞空时间减半。选择遇敌返航时，会对 100 格内本阵营已识别的敌机作出反应。选择任务优先则继续航路。滞空时间充足时，每次出击可暂停移动一次，复核只确认了类别的目标。",
     "CAR follows the waypoints and returns at the end of the route or at half flight time, whichever comes first. It stops at the final waypoint even with movement left and returns next round. Return on contact reacts to enemy aircraft identified by your side within 100 cells. Mission priority keeps the aircraft on course. If time permits, a sortie may pause once to recheck a contact known only by type."],
    ["CASは航点と選択した識別済み地上・水上・水中目標へ飛行し、主動武器と今回の掛載で攻撃して帰投します。目標位置を更新できるのは現在識別できる場合だけです。攻撃方式は発進前に指定します。護衛任務では飛行中の自陣営CAS攻撃隊を選び、その隊に追随して100マス以内の識別済み敵機と通常の空戦で交戦します。",
     "CAS 经航点飞向已选定并识别的陆上、水面或水下目标，使用主动武器和本次挂载攻击后返航。只有当前仍能识别目标时才更新目标位置。攻击方式须在起飞前指定。护航任务跟随选定的己方在空 CAS 攻击队，用常规空战规则拦截 100 格内已识别的敌机。",
     "CAS follows waypoints to a selected identified land, surface or underwater target, attacks with active weapons and its current loadout, then returns. Target position updates only while identified. Choose the attack method before launch. Escorts follow a friendly airborne CAS group and engage identified enemy aircraft within 100 cells using normal air combat."],
    ["CAPは発進地点を中心に指定半径の円を巡航します。積極交戦では円内の識別済み敵機へ向かい、武器条件を満たせば空戦します。保守巡航では自動的に追撃しません。帰投距離・残り滞空・着陸待ちを見積もり、余裕がなくなる前に帰投します。",
     "CAP 围绕出发点按指定半径巡航。积极交战时向圈内已识别的敌机靠近，满足武器条件后展开空战。保守巡航不主动追击。机队会估算返航距离、剩余滞空时间和降落等待时间，提前返航。",
     "CAP patrols a circle of the chosen radius around the launch point. Aggressive patrols approach identified enemy aircraft in the circle and engage when weapons permit. Conservative patrols do not give chase. Aircraft estimate return distance, remaining flight time and landing delays to leave a safety margin."],
    ["帰投先は発進した母艦・施設の現在位置です。帰投範囲内なら次のラウンド開始に通常の着陸を自動登録します。駐機枠・滑走路使用枠・起降の時間制限・迷航・不時着損失の規則を適用します。母艦が使用不能か到達困難なら、機種に対応する自陣営の代替着陸先を探します。着陸枠の確保や安全な帰投を保証するものではありません。",
     "返航目标是原母舰或设施的当前位置。进入返航范围后，下回合开始时自动登记常规降落。照常检查机位、跑道名额、起降时段、迷航和迫降损失。母舰不可用或难以抵达时，会搜索本阵营能接纳该机型的其他降落地点。不保证一定有空位或安全返航。",
     "Returning aircraft head to the host's current position. Within recovery range they automatically request a normal landing at the next round start. Parking, runway capacity, time limits, navigation loss and emergency landing rules apply. If the original host is unusable or hard to reach, aircraft seek a compatible friendly alternate. A landing slot and safe return are never guaranteed."],
  ],
  [
    ["28. 対地・対艦攻撃方式と射高",
     "28. 对地、对舰攻击方式与射高",
     "28. Ground and naval strikes and altitude limits"],
    ["射高は発射位置より上にある目標への最大相対高度です。陸軍、陸上艦、航空機、空中艦は下方にも射撃できます。三次元射距、水平射界、地形遮蔽、誘導方式、通常武器の水中目標禁止は保持します。水中目標を攻撃するには水中武器が必要です。",
     "射高是武器相对发射位置向上攻击的最大高度。陆军、陆上舰、飞机和空中舰也能向下射击。仍须检查三维射程、水平射界、地形遮挡和制导方式。普通武器不能攻击水下目标，必须使用水下武器。",
     "Weapon altitude limit is the maximum height above the firing point. Ground units, land ships, aircraft and airships can also fire downward. Check 3D range, horizontal arc, terrain and guidance. Only underwater weapons can attack submerged targets."],
    ["航空機の使用可能な攻撃方式は図鑑で複数選択します。攻撃前にその中の1方式を指定してください。滑降攻撃は高度差0～30・不利1、急降下爆撃は0～30・修正なし、雷撃は0～10・不利1、水平爆撃は30超～100・不利2、高高度爆撃は100超・不利3、視程外攻撃は高度差制限なし・修正なしです。",
     "在图鉴中可为飞机勾选多种攻击方式，攻击前须从中指定一种。滑降攻击高度差 0～30，不利 1。俯冲轰炸 0～30，无修正。雷击 0～10，不利 1。水平轰炸大于 30 且不超过 100，不利 2。高空轰炸大于 100，不利 3。超视距攻击不限高度差，无修正。",
     "Register multiple attack methods in the catalog and choose one before attacking. Glide attacks require an altitude difference of 0–30 and take 1 disadvantage. Dive bombing uses 0–30 with no penalty. Torpedo runs use 0–10 with 1 disadvantage. Level bombing requires over 30 and at most 100, with 2 disadvantages. High-altitude bombing requires over 100, with 3. Beyond-visual-range attacks have no altitude limit or penalty."],
    ["方式の不利は通常の命中修正へ加算します。単独Rや数値制御などの既存の命中特性は変更しません。空対空の小隊交戦とPAS自動射撃では、この対地攻撃方式を使用しません。装甲と穿深の図鑑入力は等級の選択式です。",
     "攻击方式的不利与常规命中修正相加。单独 R、数控等原有命中特性不变。小队空战和 PAS 自动射击不使用这些对地攻击方式。图鉴中的装甲和穿深按等级选择。",
     "Add these disadvantages to normal hit modifiers. Standalone R and computer guidance retain their usual accuracy rules. Flight engagements and automatic PAS fire do not use ground strike methods. Choose armor and penetration by grade in the catalog."],
  ],
  [
    ["29. 航空練度・エース・恐慌",
     "29. 航空熟练度、王牌与恐慌",
     "29. Aircrew training, aces and panic"],
    ["練度は見習い・普通・精鋭・エースです。反応力は順に0・1・2・3。機動対決では見習いは硬貨1枚を裏へ、精鋭は1枚を表へ、エースは2枚を表へ固定し、残りだけ投げます。固定枚数は機体の機動性Rを超えません。",
     "见习、普通、精锐、王牌的反应力依次为 0、1、2、3。机动对决时，见习固定 1 枚反面，精锐固定 1 枚正面，王牌固定 2 枚正面，只投剩余硬币。固定数量不能超过飞机的机动性 R。",
     "Trainee, Regular, Elite and Ace crews have 0, 1, 2 and 3 reactions respectively. A maneuver contest fixes one tail for Trainee, one head for Elite and two heads for Ace, up to the aircraft's maneuverability R. Flip only the remaining coins."],
    ["精鋭とエースは図鑑で機隊特性を最大3件選べます。エース機隊には操縦士1名が存在し、図鑑で名前を設定できます。該当機にACEを表示します。撃墜されると機隊の練度は精鋭に下がり、機動・反応・恐慌閾値にも反映します。希孚があれば硬貨2枚とも表（25%）で生存機から後継が現れ、機隊はエースを維持します。戦死1件の判定は再読込や次の交戦で繰り返しません。",
     "精锐和王牌机队可在图鉴中选择最多 3 项特性。王牌机队有 1 名可命名的王牌飞行员，其飞机标有 ACE。若被击落，机队降为精锐，机动、反应与恐慌阈值随之调整。拥有“希孚”特性时，若 2 枚硬币均为正面（25%），将从幸存飞机中产生继任王牌，机队保持王牌级。每次阵亡只判定一次，读档和后续交战不会重投。",
     "Elite and Ace groups can select up to 3 traits in the catalog. Each Ace group has one named pilot whose plane carries the ACE mark. Losing that pilot lowers the group to Elite and adjusts maneuver, reaction and panic thresholds. With Succession, two heads on two coins (25%) promote a surviving pilot and preserve Ace status. Each loss gets one check. Reloading or fighting again cannot reroll it."],
    ["恐慌は空戦で編成された3機小隊だけに適用します。機体を1機喪失するたびに1、機動対決の敗北1回につき1を累積します。端数の単機小隊には適用しません。閾値は見習い1・普通2・精鋭3・エース4。到達時は混乱と撤退を各50%で判定します。混乱は航路を継続できますが能動攻撃はできず、自衛武器だけで還撃します。撤退は任務を放棄して帰投します。恐慌と混乱・撤退状態は着陸完了で解消し、ラウンド終了や再読込では消えません。",
     "恐慌只适用于空战中组成的三机小队，单机小队不计。每损失 1 架飞机或输掉 1 次机动对决，恐慌加 1。见习、普通、精锐、王牌的阈值依次为 1、2、3、4。达到阈值后，混乱或撤退各占 50%。混乱时可继续航路但不能主动攻击，只能用自卫武器还击。撤退则放弃任务并返航。恐慌、混乱和撤退在完成降落后解除，不会因回合结束或重新加载消失。",
     "Only three-plane flights formed in air combat accumulate panic. Solo flights are exempt. Each aircraft lost or maneuver contest lost adds 1. Thresholds are 1 for Trainee, 2 for Regular, 3 for Elite and 4 for Ace. At threshold, disorganization and retreat each have a 50% chance. Disorganized flights stay on course but may only return fire with defensive weapons. Retreating flights abandon the mission and return. Panic and these states clear on landing, never at round end or reload."],
  ],
  [
    ["30. 精鋭機隊の特性",
     "30. 精锐机队特性",
     "30. Elite air group traits"],
    ["薄暮：離陸可能時間を04:30～21:30へ拡張し、その範囲では時間制限による迷航判定も免除されます（大破による迷航は免除されません）。曲技：名称のみ登録し、陸軍士気と1日1回の効果は陸軍規則の接続待ちです。海燕：通常は離陸禁止となる橙色天候でも離陸できます。夜間観測は時刻制限を解除しますが、橙色天候制限を解除しません。",
     "薄暮将起飞时段延长至 04:30～21:30，在此期间免于时段限制引起的迷航判定，但大破仍会迷航。特技飞行目前只登记名称，陆军士气与每日一次效果尚未接入。海燕允许在橙色天气起飞。夜间观测只解除时段限制，不解除橙色天气限制。",
     "Twilight extends takeoff hours to 04:30–21:30 and waives time-related navigation checks in that window. Heavy damage checks remain. Aerobatics currently records the name only. The daily ground morale effect is pending. Petrel allows takeoff in orange weather. Night observation lifts time restrictions but cannot override orange weather."],
    ["殉道：大破機は最寄りの識別済み敵へ体当たりします。移動後に接触した場合、攻撃段階で現在選択中の掛載を誘爆させ、自機を失います。固定武器やポッドは誘爆に含みません。被害・装甲・強度・火災・浸水は従来の掛載誘爆規則を使用します。",
     "殉道使大破机冲向最近的已识别敌人。移动结束时如已接触，在攻击阶段引爆当前挂载并损失自身。固定武器和吊舱不参与殉爆。伤害、装甲、强度、火灾与进水沿用挂载殉爆规则。",
     "Martyr sends a heavily damaged aircraft toward the nearest identified enemy. If it makes contact after movement, its current loadout detonates in the attack phase and the plane is lost. Fixed gear and pods are excluded. Normal loadout detonation rules govern damage, armor, strength, fire and flooding."],
    ["遊雲：任務目標100マス以内で地表・水面上1の超低空に移行します。すべての空中単位は地表・水面からの相対高度が10以下なら通常の対空偵察の対象外です。ただし100マス以内の必定識別、地形遮蔽など既存条件は保持します。地形10なら高度20までが低空です。",
     "游云使飞机在任务目标 100 格内降至离地面或水面 1 格的超低空。所有空中单位在相对地面或水面高度不超过 10 时，均不受常规对空侦察影响。100 格内强制识别和地形遮挡等规则仍生效。例如，地形高度为 10 时，高度 20 及以下都算低空。",
     "Drifting Cloud descends to 1 cell above land or sea within 100 cells of the mission target. All airborne units at 10 or less above the surface evade normal air reconnaissance. Automatic identification within 100 cells and terrain masking still apply. Over terrain at height 10, altitude 20 or below counts as low flight."],
    ["節約：CASの編隊目標への攻撃を識別済みメンバーへ均等化し、予定投射の理論被害ですでに撃破見込みの対象への追加投射を抑えます。実際の撃破を保証するものではありません。伏撃：敵から未発見なら小隊交戦前に主動武器の一方的攻撃を1回行います。機隊につき各ラウンド1回で、通常の射距・射高・地形・弾薬条件を使います。",
     "节约将 CAS 对编队的攻击均分给已识别的成员。按计划投射的理论伤害已足以击毁目标时，减少追加投射，但不保证击毁。伏击使尚未被敌方发现的机队在小队交战前用主动武器单方面攻击 1 次。每机队每回合最多 1 次，仍须符合射程、射高、地形与弹药条件。",
     "Conservation distributes CAS fire across identified formation members and limits further shots when projected damage should destroy a target. Actual destruction is not guaranteed. Ambush gives an undetected group one unanswered active-weapon attack before flight combat, once per group per round. Normal range, altitude, terrain and ammunition checks apply."],
    ["弁舌：掛載武器は理論被害が最大となる艦船部位を選びます。現在の部位装甲は共通なので、艦砲では過貫通しない中部・両舷を優先します。命中、進失、水中命中の硬貨を省略したり命中を保証したりはしません。無畏：恐慌は記録しますが、その混乱と撤退を受けません。伏撃・弁舌・無畏は機体の役割種別では制限しません。",
     "雄辩让挂载武器选择理论伤害最大的舰船部位。现有各部位装甲相同，舰炮优先选不会过贯通的中部和两舷。命中、进失及水下命中仍须投币，不保证命中。无畏保留恐慌记录，却不会因恐慌而混乱或撤退。伏击、雄辩和无畏不受机型角色限制。",
     "Eloquence targets the ship section with the most theoretical loadout damage. Equal section armor currently favors midships or sides where shells cannot overpenetrate. Hit, failed penetration and underwater hit coins still apply. Hits are not guaranteed. Fearless records panic without its disorganization or retreat. Any aircraft role may use Ambush, Eloquence or Fearless."],
  ],
  [
    ["31. 迷航損失・不時着損失",
     "31. 迷航与迫降损失",
     "31. Navigation loss and emergency landings"],
    ["特殊段階に、未着陸の大破機を1機ずつ判定します。見習い1枚・普通2枚・精鋭3枚・エース4枚の硬貨を投げ、すべて裏なら墜落です。機動性の固定表・裏は使わず、全枚を無作為に投げます。夜間観測や薄暮の時間許可がない制限時間帯では、無傷・損傷を問わず飛行中の全機が同じ判定を受けます。大破と時刻制限の両方に該当しても1ラウンド1回だけです。",
     "特殊阶段对每架尚未降落的大破机分别判定。见习、普通、精锐、王牌依次投 1、2、3、4 枚硬币，全为反面则坠毁。所有硬币随机，不套用机动对决的固定正反面。处于限制时段且未获夜间观测或薄暮许可时，所有在空飞机无论有无损伤都要接受相同判定。同时满足大破与时段限制也每回合只判定 1 次。",
     "In the special phase, check each heavily damaged aircraft still aloft. Flip 1 coin for Trainee, 2 for Regular, 3 for Elite and 4 for Ace. All tails means a crash. No maneuver results are fixed. During restricted hours every aircraft in flight without night observation or Twilight clearance makes the same check, damaged or not. Both conditions together still trigger only one check per round."],
    ["普通滑走路の着陸待ちも、完了前は未着陸として迷航対象です。駐機中・離陸待機中の機体は対象外です。滞空時間0による墜落は別に保持し、迷航に成功しても燃料・滞空時間は回復しません。",
     "普通跑道降落尚未完成的飞机仍算在空，须判定迷航。停放和待飞的飞机不参与。滞空时间归零仍会单独导致坠毁，通过迷航判定不会恢复燃油或滞空时间。",
     "Aircraft still landing on a normal runway count as airborne for navigation checks. Parked and queued departures are exempt. Running out of flight time causes a separate crash. Passing a navigation check restores neither fuel nor flight time."],
    ["大破機の着陸指示時に1枚投げ、表なら着陸処理を継続、裏なら自動再試行します。再試行上限は見習い0回・普通1回・精鋭2回・エース3回。1枚でも表が出れば停止し、すべての試行が裏なら墜落です。再試行で追加の滑走路枠・ラウンドは消費しません。",
     "大破机接到降落命令时投 1 枚硬币。正面继续降落，反面自动重试。见习、普通、精锐、王牌最多分别重试 0、1、2、3 次。出现一次正面就停止，全部反面则坠毁。重试不额外消耗跑道名额或回合。",
     "When a heavily damaged aircraft receives a landing order, flip one coin. Heads allows landing and tails triggers automatic retries. Trainee gets 0 retries, Regular 1, Elite 2 and Ace 3. Stop at the first head. All tails means a crash. Retries cost no extra runway slots or rounds."],
    ["普通滑走路で待機中に新たに大破した場合は着陸完了時に不時着判定を行います。指示時にすでに成功した判定は再読込・着陸完了時に繰り返しません。判定履歴は航空運用と自陣営のラウンド戦闘記録に表示します。エース喪失・希孚は迷航と不時着にも適用します。",
     "在普通跑道等待降落期间才达到大破的飞机，于降落完成时判定迫降。下达命令时已经通过的判定不会因读档或降落完成而重做。判定记录可在航空运用和己方回合战斗记录中查看。迷航和迫降损失同样适用王牌损失与希孚规则。",
     "Aircraft first suffering heavy damage while awaiting a normal landing check for emergency landing at completion. Passing at the time of the order prevents any reroll on reload or completion. Air Operations and your round combat log show the results. Ace loss and Succession apply to both navigation and landing losses."],
  ],
  [
    ["32. 陸軍・道路・士気",
     "32. 陆军、道路与士气",
     "32. Ground forces, roads and morale"],
    ["陸軍と特殊ユニットは施設の占領が可能です。飛行場の航空機喪失条件は第21章を参照してください。",
     "陆军和特殊单位都能占领设施。占领机场时的飞机损失规则见第21章。",
     "Ground and special units can capture facilities. See Chapter 21 for aircraft losses when an airfield changes hands."],
    ["工兵の記号は横線の下に縦線が3本並びます。移動と渡河には歩兵と同じ規則を適用します。",
     "工兵的标识为一条横梁下接三条竖线。工兵的移动和渡河规则与普通步兵相同。",
     "The combat engineer symbol has three vertical strokes beneath a horizontal bar. Combat engineers follow the same movement and river-crossing rules as infantry."],
    ["作戦エディターの地形ブラシで道路を描画します。道路と河川は重ねて描画できます。機動歩兵、戦車、重戦車、偵察戦車、自走砲は道路外の区間で移動力を2倍消費します。",
     "用作战编辑器的地形笔刷绘制道路。道路可以和河流重叠。机动步兵、坦克、重型坦克、侦察战车和自行火炮在道路以外的路段消耗双倍移动力。",
     "Draw roads with the operation editor's terrain brush. Roads can overlap rivers. Motorized infantry, tanks, heavy tanks, reconnaissance tanks and self-propelled guns pay double movement off road."],
    ["道路のない等高線を越える場合、戦車、重戦車、自走砲は通行不可。山岳歩兵を除く他兵種は移動力をさらに2倍消費します。判定には作戦で設定した等高線間隔を使います。",
     "没有道路时，坦克、重型坦克和自行火炮不能跨越等高线。除山地步兵外的其他兵种，跨越时移动力消耗再翻倍。判定使用作战设置的等高距。",
     "Tanks, heavy tanks and self-propelled guns cannot cross a contour line without a road. Other troops except mountain infantry double movement cost again for the crossing. The operation's contour interval determines these checks."],
    ["水陸両用歩兵は浅海・河川を通行できます。他の陸軍の渡河には道路か浮橋が必要です。移動段階に支援画面で浮橋の提供元と対象を選びます。特殊段階に空中の輸送元から空中突撃歩兵を降下させられます。直下が水域なら壊滅します。",
     "两栖步兵可通过浅海与河流。其他陆军渡河须有道路或浮桥。移动阶段可在支援界面选择浮桥提供方和使用方。特殊阶段可从飞行中的运输单位空降空中突击步兵。若正下方是水域，部队全灭。",
     "Amphibious infantry can cross shoals and rivers. Other troops require a road or pontoon bridge to cross rivers. In Support during movement, choose who provides and uses the bridge. During the special phase, airborne transports can airdrop air assault infantry. A drop directly over water destroys the unit."],
    ["耐性は使用区画に均等配分し、余りは指揮に加えます。指揮は複数行でも1区画です。各命中で残存区画を1つ抽選し、余剰損害は他区画に移りません。指揮が失われると混乱または撤退し、次ラウンドに他の区画から耐性1を移します。",
     "耐性平均分给使用中的区段，余数归指挥区。即使有多行指挥配置，也只算一个指挥区。每次命中随机抽取一个剩余区段，不转移多余伤害。指挥区损失后，单位陷入混乱或撤退，下一回合从其他区段调入 1 点耐性。",
     "Distribute durability evenly among occupied sections. Command takes the remainder and counts as one section regardless of its rows. Each hit selects a surviving section at random. Excess damage does not spill over. Losing command causes disorganization or retreat. Next round, transfer 1 durability from another section to command."],
    ["士気は被攻撃ラウンドに5、耐性損失1ごとにさらに5低下します。0で混乱または撤退し、手動操作を停止します。士気の低下がないラウンドが2回続くと毎回5、都市内では10回復します。",
     "受攻击的回合士气下降 5，每损失 1 点耐性再下降 5。士气归零时部队混乱或撤退，暂停手动操作。连续两个回合未损失士气后，每回合恢复 5 点，在城市内恢复 10 点。",
     "Morale drops by 5 during a round under attack and by another 5 per durability lost. At zero, troops become disorganized or retreat and manual control stops. After two consecutive rounds without morale loss, recover 5 each round or 10 in a city."],
  ],
  [
    ["33. 戦役目標・戦役結果",
     "33. 战役目标与战役结果",
     "33. Campaign objectives and results"],
    ["作戦エディターの「戦役目標」で味方・敵・中立ごとに勝利目標と敗北条件を各5件まで設定できます。設定は任意です。推演中は「作戦」から自陣営の進捗を確認できます。",
     "在作战编辑器的“战役目标”中，可为我方、敌方和中立分别设置最多 5 项胜利目标和 5 项失败条件。设置可选。推演中可从“作战”查看己方进度。",
     "Under Campaign Objectives in the operation editor, each side can have up to 5 victory objectives and 5 defeat conditions. All are optional. Check your side's progress under Operation during the simulation."],
    ["指定対象は全件、種類指定は合計が設定値を超えると成立。占領は施設のみ。偵察は完全識別が必要です。期限は指定ラウンド末の占領までを含みます。",
     "指定目标时须全部满足，按类别指定时总数必须超过设定值。只能占领设施，侦察须达到完全识别。期限包含指定回合结束时的占领判定。",
     "Named targets must all meet the requirement. For a category, the total must exceed the chosen threshold. Only facilities can be captured. Reconnaissance requires full identification. A deadline includes the capture check at the end of the specified round."],
    ["勝利目標1件につき★1つを獲得し、推演は続きます。いずれかの陣営が敗北条件を満たすと終了し、全陣営の結果を表示します。防衛失敗は指定期間中に同じ陣営の他の敗北条件が成立した場合のみです。",
     "每完成 1 项胜利目标获得 1 颗星，推演继续。任一阵营满足失败条件时结束推演并显示各阵营结果。仅当指定期限内同一阵营触发其他失败条件时，才计为防守失败。",
     "Each victory objective earns one star and play continues. Meeting a defeat condition on any side ends the simulation and shows all sides' results. Defense fails only if that side triggers another defeat condition during the specified period."],
    ["終局図は終了時の視点で固定されます。地図をドラッグして移動、ホイールで拡大縮小、ダブルクリックで部隊位置に戻ります。右側の陣営名を選ぶと目標と損害が切り替わります。",
     "终局图保留结束时的战场状态。拖动平移，滚轮缩放，双击回到部队位置。点击右侧阵营名可切换该阵营的目标与损失。",
     "The final map preserves the battlefield at the end of the campaign. Drag to pan, scroll to zoom and double-click to return to unit positions. Select a side on the right to view its objectives and losses."],
    ["損害の「1-1」は喪失1、残存部隊の大破1を表します。艦船と特殊部隊は大破・沈没寸前、航空機は駐機中を含めて損傷の残る機体と大破機、陸軍は耐性を半分より多く失った部隊が後者に入ります。施設は破壊・再建中の件数のみです。",
     "损失栏的“1-1”表示损失 1 个单位，另有 1 个存活单位严重受损。后者包括大破或濒临沉没的舰船和特殊单位，仍有损伤或大破的飞机（含停放中的飞机），以及耐性损失超过一半的陆军。设施只统计遭破坏或重建中的数量。",
     "A loss entry of 1-1 means one unit lost and one surviving unit seriously damaged. The second figure includes heavily damaged or sinking ships and special units, aircraft with any remaining damage including parked aircraft, and ground units that have lost more than half their durability. Facilities count only those destroyed or rebuilding."],
  ],
];

// Glossary targets use chapter numbers, not positions in the list.
const glossary = {
  2: ["ラウンド進行", "回合流程", "round sequence"],
  3: ["同時処理,次序", "同时结算,次序", "simultaneous resolution,order,orders"],
  4: ["弾道弾,大型慣性", "弹道弹,大型惯性", "ballistic missile,heavy inertial"],
  5: ["PAS", "PAS", "PAS"],
  7: ["耐性,中破,大破", "耐性,中破,大破", "durability,heavy damage,moderate damage"],
  8: ["救助,自然沈没", "救助,自然沉没", "rescue,sinking timer"],
  9: ["強度", "强度", "strength"],
  10: ["偵察,探測強度,強制識別,未識別", "侦察,探测强度,强制识别,未识别", "reconnaissance,detection difficulty,automatic identification,unidentified"],
  11: ["航続距離,速力", "续航距离,航速", "endurance,speed"],
  12: ["装備組,残弾,弾薬", "装备组,残弹,弹药", "equipment group,ammunition"],
  13: ["攻撃計画,射距,射界", "攻击计划,射程,射界", "attack plan,range,arc"],
  14: ["命中,装甲,被害", "命中,装甲,伤害", "hit,armor,damage"],
  15: ["火災,浸水,損管,設備損傷", "火灾,进水,损管,设备损伤", "fire and flooding,fires,flooding,damage control,equipment damage"],
  16: ["地形,撞撃", "地形,撞击", "terrain,collision"],
  17: ["自律行動", "自主行动", "autonomy"],
  18: ["戦闘記録", "战斗记录", "combat log"],
  19: ["潜深", "潜深", "depth"],
  20: ["対潜偵察,水中武器", "对潜侦察,水下武器", "anti-submarine reconnaissance,underwater weapons"],
  21: ["占領,建築,飛行場,港湾", "占领,建筑,机场,港口", "capture,building,airfield,port"],
  22: ["支援設備,外部支援,損管所,補給所,修理所", "支援设备,外部支援,损管所,补给所,修理所", "support equipment,external support,damage control station,supply station,repair station"],
  23: ["航空機", "飞机", "aircraft"],
  24: ["整備,滑走路,離陸,着陸", "整备,跑道,起飞,降落", "servicing,runway,takeoff,landing"],
  25: ["夜間観測", "夜间观测", "night observation"],
  26: ["小隊交戦,機動性対決,機動対決,空対空戦闘", "小队交战,机动对决,空对空战斗", "flight combat,maneuver contest,air combat"],
  27: ["半自律任務,航空航路", "半自主任务,飞行航路", "semi-autonomous missions,air routes"],
  28: ["射高,雷撃", "射高,雷击", "altitude limit,torpedo runs"],
  29: ["エース,恐慌", "王牌,恐慌", "ace,panic"],
  30: ["薄暮,海燕,殉道,遊雲", "薄暮,海燕,殉道,游云", "twilight,petrel,martyr,drifting cloud"],
  31: ["不時着,迷航", "迫降,迷航", "emergency landing,navigation loss"],
  32: ["陸軍,士気,道路,浮橋,空挺降下,撤退,混乱", "陆军,士气,道路,浮桥,空降,撤退,混乱", "ground forces,morale,road,pontoon bridge,airdrop,retreat,disorganization"],
  33: ["勝利目標,敗北条件", "胜利目标,失败条件", "victory objectives,defeat conditions"],
};

// Vector figures use only fixed tutorial examples. They never access live units.
function ruleDiagram(chapter){
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  const ink='#a1bfd3',teal='#83ddce',warm='#edb682';
  const put=(tag,attrs,text='')=>{
    const part=document.createElementNS(svg.namespaceURI,tag);
    for(const [k,v] of Object.entries(attrs))part.setAttribute(k,v);
    part.textContent=text;svg.append(part);
  };
  const line=(d,color=ink,fill='none',dash='none')=>
    put('path',{d,fill,stroke:color,'stroke-width':1.6,'stroke-linejoin':'round','stroke-dasharray':dash});
  const captions={
    '自艦':['自舰','Shooter'], '完全識別':['完全识别','Full ID'],
    '潜水艦':['潜艇','Submarine'], '次序 5 → 1':['次序 5 → 1','Order 5 → 1']
  };
  const label=(x,y,text,fill=ink)=>{
    const caption=locale!=='ja' && captions[text] ? captions[text][locale==='en'?1:0] : t(text);
    put('text',{x,y,fill,'text-anchor':'middle','font-size':locale==='en'?13:15},caption);
  };
  const dot=(cx,cy,r=5,fill=teal)=>put('circle',{cx,cy,r,fill});
  const arrow=(x,y,w)=>line(`M${x} ${y}h${w}m-7 -5l7 5 -7 5`,teal);
  const ship=(x,y,color)=>line(`M${x-16} ${y-6}l25 1 10 5 -10 5 -25 1 -5 -6Z`,color);
  let height=120,title;
  switch(chapter){
    case 2:
      height=93;title='ラウンドの進行順';
      ['開始','移動','次序 5 → 1','PAS','特殊','終了'].forEach((name,i)=>{
        const x=50+i*100;
        if(i<5)arrow(x+14,30,72);
        dot(x,30,8,i===2?warm:teal);label(x,68,name,i===2?warm:ink);
      });
      break;
    case 10:
      title='通常偵察による種別と詳細の識別';
      dot(64,43);line('M48 26a23 23 0 1 0 32 0',ink,'none','6 4');
      label(64,93,'未識別');arrow(108,43,128);label(170,25,'初回');
      ship(291,43,teal);label(291,93,'種別判明');
      arrow(340,43,151);label(416,25,'２部隊目・次の回');
      ship(546,43,teal);line('M514 32V23H526M564 23H576V32M514 53V62H526M564 62H576V53',teal);
      label(546,93,'完全識別',teal);
      break;
    case 13:
      height=156;title='射距と射界の関係';
      line('M105 82L343 16Q374 82 343 148Z',teal,'#83ddce12');
      line('M105 82H360',ink,'none','4 4');ship(105,82,teal);
      label(49,87,'自艦');label(204,69,'射界');label(388,88,'射距');
      dot(292,93);label(292,119,'範囲内',teal);
      dot(150,27,5,warm);label(96,32,'射界外',warm);
      dot(475,82,5,warm);label(533,88,'射距外',warm);
      break;
    case 19:
      title='海面を基準とした高度・潜深';height=171;
      line('M0 85H600V171H0Z','#37697b','#163448');
      line('M193 36V85M345 85V137',teal,'none','4 4');
      line('M175 45L193 18L211 45L193 37Z',teal);ship(274,78,teal);ship(345,137,teal);
      label(92,37,'空中艦');label(92,80,'海面');label(92,142,'潜水艦');
      label(493,37,'高度　Z > 0');label(493,80,'Z = 0',teal);label(493,142,'潜深　Z < 0');
      break;
    case 33:
      title='勝利目標と敗北条件';
      label(107,39,'勝利目標を達成');arrow(203,34,126);label(444,39,'★ １つ獲得・推演を続行',teal);
      label(107,87,'敗北条件が成立');arrow(203,82,126);label(444,87,'推演を終了・結果を表示',warm);
      break;
    default:return null;
  }
  svg.setAttribute('class','sim-rule-diagram');
  svg.setAttribute('role','img');svg.setAttribute('aria-label',t(title));
  svg.setAttribute('viewBox','0 0 600 '+height);
  return svg;
}

export function mountSimulationRulebook(store,{standalone=false}={}) {
  if (document.getElementById("simulationRulesPanel")) {
    throw new Error("ルールブックはすでに表示されています。");
  }

  const column = locale==='en'?2:locale==='zh'?1:0;
  const sections = chapters.map(([heading,...rows])=>({
    title:heading[column], paragraphs:rows.map(row=>row[column])
  }));
  const aside = document.querySelector("aside");

  if (!aside && !standalone) {
    throw new Error("推演画面のサイドバーが見つかりません。");
  }

  function element(tag, text = "", className = "") {
    const result = document.createElement(tag);
    result.textContent = t(text);
    if (className) result.className = className;
    return result;
  }

  function makeButton(text, action) {
    const result = element("button", text);
    result.type = "button";
    result.addEventListener("click", action);
    return result;
  }

  let ownsStyles = false;
  let styles = document.getElementById("simulation-rulebook-styles");

  if (!styles) {
    styles = element("link");
    styles.id = "simulation-rulebook-styles";
    styles.rel = "stylesheet";
    styles.href = new URL(
      "./simulation-rulebook.css?v=590",
      import.meta.url
    ).href;
    document.head.append(styles);
    ownsStyles = true;
  }

  // 左栏只放控制与入口，不再塞入规则正文。
  const panel = element("section");
  panel.id = "simulationRulesPanel";
  panel.append(element("h3", "推演制御"));

  const checkbox = element("input");
  checkbox.type = "checkbox";
  checkbox.id = "enemyAutonomy";
  checkbox.style.width = "auto";

  const label = element("label");
  label.append(checkbox, element("span", "敵・中立の自律行動"));

  const status = element("p", "", "note");
  status.setAttribute("aria-live", "polite");

  const dialog = element("dialog", "", "sim-rulebook");
  dialog.id = "simulationRulebookDialog";
  // The rulebook already renders in the chosen language. Do not translate
  // the small pieces of text on either side of a glossary link again.
  dialog.setAttribute("translate","no");
  dialog.setAttribute("aria-labelledby", "simulationRulebookTitle");

  const shell = element("div", "", "sim-rulebook-shell");
  const header = element("header", "", "sim-rulebook-header");

  const title = element("h2", "推演ルールブック");
  title.id = "simulationRulebookTitle";

  const close = makeButton("閉じる", () => dialog.close());
  header.append(title, close);

  const toolbar = element("div", "", "sim-rulebook-toolbar");
  const search = element("input");
  search.type = "search";
  search.placeholder = t("規則を検索");
  search.setAttribute("aria-label", t("章のタイトルと本文を検索"));

  const count = element("span");
  count.setAttribute("role", "status");
  count.setAttribute("aria-live", "polite");

  toolbar.append(
    search,
    makeButton("検索をクリア", () => {
      search.value = "";
      renderChapters();
      search.focus();
    }),
    count
  );

  const body = element("div", "", "sim-rulebook-body");
  const navigation = element("nav", "", "sim-rulebook-nav");
  navigation.setAttribute("aria-label", t("ルールブックの目次"));

  const content = element("main", "", "sim-rulebook-content");
  const notice = element(
    "p",
    "推演モードの操作と判定を説明します。目次を選ぶか、「射距」「損管」「撞撃」などの用語で検索できます。",
    "sim-rulebook-notice"
  );

  const chaptersHost = element("div");
  content.append(notice, chaptersHost);
  body.append(navigation, content);
  shell.append(header, toolbar, body);
  dialog.append(shell);
  document.body.append(dialog);

  const topics=new Map();
  const key = word => locale==='en'?word.toLowerCase():word;
  sections.forEach(({title},i)=>{
    const number=parseInt(title,10);
    if(!number)return;
    topics.set(locale==='en'?'chapter '+number:'第'+number+'章',i);
    const terms=glossary[number]?.[column]??'';
    for(const word of terms.split(','))if(word)topics.set(key(word),i);
  });
  // Keep multi-word links intact and avoid matching e.g. "ace" in "surface".
  const alternatives=[...topics.keys()].sort((a,b)=>b.length-a.length)
    .map(word=>word.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|');
  const boundary=locale==='en'?'\\b':'';
  const links=new RegExp(boundary+'('+alternatives+')'+boundary,locale==='en'?'gi':'g');
  const trail=[];
  const back=makeButton('← 戻る',()=>{
    const prev=trail.pop();
    if(!prev)return;
    search.value=prev.query;
    renderChapters();
    content.scrollTop=prev.top;
    navigation.scrollTop=prev.nav;
    back.disabled=!trail.length;
    chaptersHost.querySelector('#'+prev.id)?.focus({preventScroll:true});
  });
  back.disabled=true;
  toolbar.prepend(back);
  function go(index,origin){
    trail.push({query:search.value,top:content.scrollTop,nav:navigation.scrollTop,id:origin});
    if(trail.length>40)trail.shift();
    back.disabled=false;
    const id='simulation-rulebook-chapter-'+index;
    if(!document.getElementById(id)){search.value='';renderChapters()}
    const heading=document.getElementById(id);
    heading.scrollIntoView({block:'start'});
    heading.focus({preventScroll:true});
  }

  const navItems=[];
  let current;
  function syncChapter(){
    if(!dialog.open||!navItems.length)return;
    const edge=content.getBoundingClientRect().top+48;
    let active=navItems[0];
    for(const item of navItems){
      if(item.heading.getBoundingClientRect().top>edge)break;
      active=item;
    }
    if(content.scrollTop>0 && content.scrollTop+content.clientHeight>=content.scrollHeight-1) active=navItems.at(-1);
    if(current!==active.link){
      current?.removeAttribute('aria-current');
      current=active.link;
      current.setAttribute('aria-current','location');
      current.scrollIntoView({block:'nearest',inline:'nearest'});
    }
  }
  content.addEventListener('scroll',syncChapter,{passive:true});
  function renderChapters() {
    navItems.length=0;current=null;
    navigation.replaceChildren();
    chaptersHost.replaceChildren();

    const term = search.value.trim().toLocaleLowerCase();
    let matched = 0;
    const groups={1:'操作と進行',7:'艦船と偵察',13:'攻撃と地図',19:'艦種と支援',23:'航空機',32:'陸軍と戦役'};
    let sectionName,lastGroup;

    sections.forEach((chapter, index) => {
      const number=parseInt(chapter.title,10);
      sectionName=groups[number]??sectionName;
      const searchable = [
        chapter.title,
        ...chapter.paragraphs
      ].join("\n").toLocaleLowerCase();

      if (term && !searchable.includes(term)) return;
      matched += 1;

      const section = element("section", "", "sim-rulebook-chapter");
      const heading = element("h3", chapter.title);
      heading.id = `simulation-rulebook-chapter-${index}`;
      heading.tabIndex = -1;
      section.append(heading);
      const diagram=ruleDiagram(number);
      if(diagram)section.append(diagram);

      const list = element("ul");

      for (const paragraph of chapter.paragraphs) {
        const li=element('li');
        for(const word of paragraph.split(links)){
          const target=topics.get(key(word));
          if(target===undefined||index===target){li.append(word);continue}
          const term=makeButton(word,()=>go(target,heading.id));
          term.className='rule-term';term.title=sections[target].title;
          li.append(term);
        }
        list.append(li);
      }

      section.append(list);
      chaptersHost.append(section);

      if(sectionName!==lastGroup){
        navigation.append(element('span',sectionName,'sim-rule-group'));
        lastGroup=sectionName;
      }
      const link=makeButton(chapter.title,()=>go(index,heading.id));
      link.setAttribute('aria-controls',heading.id);
      navItems.push({heading,link});navigation.append(link);
    });

    count.textContent = matched+' / '+sections.length+(locale==='en'?' sections':'章');

    if (!matched) {
      chaptersHost.append(element(
        "p",
        "一致する規則がありません。"
      ));
    }

    content.scrollTop = 0;navigation.scrollTop = 0;syncChapter();
  }

  search.addEventListener("input", renderChapters);

  const open = makeButton("ルールブックを開く", () => {
    if (!dialog.open) dialog.showModal();
    syncChapter();
    search.focus();
  });
  open.setAttribute("aria-haspopup", "dialog");
  open.setAttribute("aria-controls", dialog.id);

  if(standalone){
    renderChapters();
    return {open:()=>open.click(),destroy:()=>{dialog.remove();if(ownsStyles)styles.remove()}};
  }
  panel.append(label, status, open);
  aside.prepend(panel);

  function sync() {
    const enabled = store.getControlSettings().enemyAutonomy;
    checkbox.checked = enabled;

    status.textContent = t(enabled
      ? "観察は味方に固定。敵・中立の艦船、陸軍、特殊ユニットが自律行動します。"
      : "観察陣営を切り替えて各陣営を手動操作できます。");
  }

  checkbox.addEventListener("change", () => {
    try {
      store.setEnemyAutonomy(checkbox.checked);
      sync();
    } catch (error) {
      console.error(error);
      sync();
      status.textContent = t(error.message);
    }
  });

  const unsubscribe = store.subscribe(sync);
  renderChapters();
  sync();

  // 原调用接口保持不变。
  return () => {
    unsubscribe();
    dialog.remove();
    panel.remove();
    if (ownsStyles) styles.remove();
  };
}

