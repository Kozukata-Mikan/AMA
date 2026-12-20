import { supportEquipmentSeed } from "../tactical-map/support-equipment.js?v=visual-support-bridge-1";
// ===== 图鉴初始资料与字段定义 =====
// 界面文案使用日文，注释使用中文。
// 未确定的规则只保存参数，不执行计算。
// 保存稳定的词条ID；具体战斗效果由推演规则接入。
export const TRAINING_TRAIT_OPTIONS = [
  {
    id: "high-training",
    label: "高練度",
    definition: "命中判定に有利判定1回。"
  },
  {
    id: "low-training",
    label: "低練度",
    definition: "命中判定に不利判定1回。"
  },
  {
    id: "one-against-thousand",
    label: "一騎当千",
    definition:
      "中破後、各ラウンドに50％の確率で発動。有利判定2回。"
  },
  {
    id: "night-training",
    label: "夜間特訓",
    definition: "時間帯が夜間の場合、有利判定1回。"
  },
  {
    id: "underwater-training",
    label: "水雷特訓",
    definition: "水中武器による攻撃の場合、有利判定1回。"
  },
  {
    id: "excellent-sea-fire-control",
    label: "優秀な対海射撃管制",
    definition:
      "対海偵察がA以上の場合、海軍・陸軍目標への攻撃に有利判定1回。"
  },
  {
    id: "excellent-air-fire-control",
    label: "優秀な対空射撃管制",
    definition:
      "対空偵察がA以上の場合、航空機・特殊目標への攻撃に有利判定1回。"
  },
  {
    id: "poor-sea-armament",
    label: "劣悪な対海兵装",
    definition: "海軍・陸軍目標への攻撃に不利判定1回。"
  },
  {
    id: "poor-air-armament",
    label: "劣悪な対空兵装",
    definition: "航空機・特殊目標への攻撃に不利判定1回。"
  }
];

export function getTrainingTraitLabel(id) {
  return TRAINING_TRAIT_OPTIONS.find(item => item.id === id)?.label ?? id;
}

export const UNIT_FIELDS = [
   {
    key: "name",
    label: "名称",
    type: "text",
    definition: "図鑑の表示名。個体名は参戦追加時に選択できます。"
  },
  {
    key: "branch",
    label: "軍種",
    type: "branch",
    definition: "海軍・航空機・陸軍・特殊・建築の分類。配置条件と表示形状に使用します。"
  },
  {key:"naval.kind",label:"種類",type:"naval-kind",definition:"空中艦・水上艦・水中艦・陸上艦の行動区分。軍種や艦船マークとは別の設定です。"},
  {
    key: "naval.iconType",
    label: "艦船マーク",
    type: "naval-symbol",
    definition: "戦闘艦・補助艦・偵察艦・装甲艦・航空艦。上が艦艏。表示専用で戦闘属性には影響しません。"
  },
  {
    key: "naval.type",
    label: "属性",
    type: "text",
    definition: "BB などの属性コード。詳細な適用ルールは後で接続します。"
  },
  {
    key: "sizeLevel",
    label: "体型",
    type: "size",
    definition: "1～5 のサイズ。地図上のユニット表示サイズと配置条件に直接使用します。"
  },
  {
    key: "maxHp",
    label: "耐性 / 最大生命",
    type: "number",
    definition: "基礎最大生命値。参戦個体の現在生命をこの値で初期化します。"
  },
  {
    key: "naval.strength",
    label: "強度",
    type: "optional-number",
    definition: "独立した強度パラメーター。計算式は未設定です。"
  },
  {
    key: "faction",
    label: "初期色陣営",
    type: "faction",
    definition: "参戦追加時に引き継ぐ資料上の色陣営。味方・敵・中立とは独立しています。"
  },
  {
    key: "protected",
    label: "編集保護",
    type: "checkbox",
    definition:
      "有効にすると変更・削除・保護解除に編集パスワードが必要です。" +
      "閲覧と地図への追加は制限しません。"
  },
  {
    key: "naval.detection",
    label: "探測強度",
    type: "text",
    definition: "目標の発見しにくさを表す等級。偵察側の等級と比較します。"
  },
  {
    key: "naval.seaRecon",
    label: "対海偵察",
    type: "text",
    definition: "水上目標に対する偵察等級。潜航目標には対潜偵察を使います。"
  },
  {
    key: "naval.airRecon",
    label: "対空偵察",
    type: "text",
    definition: "航空目標に対する偵察能力の等級。"
  },
  {key:"naval.aswRecon",label:"対潜偵察",type:"text",definition:"潜航目標の偵察等級。対海偵察と同じ判定を使います。空欄は対潜偵察能力なしです。"},
  {
    key: "naval.armor",
    label: "装甲",
    type: "armor-grade",
    definition: "防護等級。F--からS++、Uまで選択できます。穿深との比較に使用します。"
  },
  {
    key: "naval.speedKnots",
    label: "航速（ノット）",
    type: "optional-number",
    definition: "通常の航速。水中艦では浮航時（深度0）に使用します。"
  },
  {key:"naval.submergedSpeedKnots",label:"水中航速（ノット）",type:"optional-number",definition:"水中艦の潜航時に使う航速。空欄は通常の航速を引き継ぎます。"},
  {
    key: "naval.endurance",
    label: "続航力",
    type: "text",
    definition: "続航距離の原表記。7.2k などを保持します。単位と消費計算は未設定です。"
  },
   {
    key: "trainingTraits",
    label: "練度・特訓・特殊能力",
    type: "training-traits",
    definition:
      "該当する項目を複数選択できます。未選択の場合、補正はありません。" +
      "図鑑では能力を登録し、発動判定と補正計算は推演で行います。"
  }
];

// 建筑复用共用性能槽位，但不展示舰船航速、舰型、训练字段。
export const BUILDING_FIELDS = [
  ...UNIT_FIELDS.filter(field=>['name','branch','faction','maxHp','sizeLevel','protected','naval.armor','naval.strength','naval.detection','naval.seaRecon','naval.airRecon','naval.aswRecon'].includes(field.key)).map(field=>field.key==='sizeLevel'?{...field,type:'building-size',definition:'現在の建築の体型は1のみ。地図上の施設円は直径50マスです。'}:field),
  {key:'building.kind',label:'施設種別',type:'building-kind',definition:'飛行場または港湾を選択します。地形による配置制限はありません。'},
  {key:'building.permanence',label:'施設区分',type:'airport-durability',definition:'飛行場・港湾ともに臨時／恒久を選択します。恒久施設は二重の円で表示します。'},
  {key:'building.airportType',label:'飛行場形式',type:'airport-type',definition:'滑走路・空中艦・泊地から選択します。'},
  {key:'building.runways',label:'滑走路数（アイコン専用）',type:'runway-count',definition:'1～3本。表示のみ。実際の起降には装備配置の滑走路・カタパルトが必要です。'},
  {key:'building.cityType',type:'city-type',label:'都市形式',definition:'市内の陸軍は士気回復時に10回復します。'},
  {key:'building.portType',label:'港湾区分',type:'port-type',definition:'貿易港（$）・貨物港（積み荷）・補給港（フック）。施設区分とは独立しています。'}
];
const relation={key:'defaultSide',type:'relation',label:'作戦関係',definition:'配置時に変更できます。'};
export const ARMY_FIELDS=[
 ...UNIT_FIELDS.filter(f=>!['naval.type','naval.kind','naval.iconType','naval.submergedSpeedKnots','trainingTraits'].includes(f.key)),
 relation,{key:'army.type',type:'army-type',label:'兵種',definition:'兵種に応じて地図記号と移動条件が変わります。'},
 {key:'army.morale',type:'number',label:'最大士気',definition:'耐性を1失うごとに−5、攻撃を受けたラウンドに−5。'},
 {key:'army.training',type:'text',label:'練度',definition:'複数選択可。未選択は通常。'}
];
export const AIRCRAFT_FIELDS = [relation,
  ...UNIT_FIELDS.filter(field=>['name','branch','faction','sizeLevel','protected','naval.armor','naval.detection','naval.seaRecon','naval.airRecon','naval.aswRecon'].includes(field.key)).map(field=>field.key==='naval.detection'?{...field,label:'探測難度'}:field.key==='naval.armor'?{...field,definition:'艦船と同じ装甲等級を使用します。空戦とPAS対空攻撃では、命中後に装甲・耐性の規則で被害を処理します。'}:field),
  {key:'aircraft.type',label:'種別',type:'aircraft-type',definition:'艦載機・陸上機・水上機・無人機・陸上無人機。起降可能な母艦・施設の区分です。'},
  {key:'aircraft.engines',label:'発動機数 / 最大耐性',type:'number',definition:'発動機数が最大耐性です。耐性0は大破、その後の被攻撃で撃墜。小破・中破はありません。'},
  {key:'aircraft.selfSealingTank',label:'自封式燃料タンク',type:'checkbox',definition:'被弾で耐性0になる直後に耐性1を自動回復。1機につき発動機数まで使用でき、返航・整備・修理では回数を回復しません。'},
  {key:'aircraft.crew',label:'乗員数',type:'number',definition:'搭乗する乗員の人数。無人機の初期値は0。現時点では性能補正はありません。'},
  {key:'naval.speedKnots',label:'最高速度（ノット）',type:'optional-number',definition:'艦船と同じ速度換算を使用します。滞空時間は航続距離 ÷（最高速度 ÷ 2）の小数切捨てです。'},
  {key:'aircraft.attackModes',label:'使用可能な対地・対艦攻撃方式',type:'air-attack-modes',definition:'複数選択できます。高度差は目標との実高度差で判定し、方式の不利判定を通常命中修正に加算します。'},
  {key:'aircraft.maneuverability',label:'機動性',type:'text',definition:'1R・2Rなど。空戦では小隊ごとに指定枚数の硬貨を投げ、表の数で機動対決を行います。'},
  {key:'aircraft.ceiling',label:'上昇限度（高度単位）',type:'optional-number',definition:'移動できる最大高度。地図の高度1単位は100mです。'},
  {key:'naval.endurance',label:'航続力',type:'text',definition:'艦船と同じ距離表記。1kは1000。入力すると滞空時間を自動計算します。'},
  {key:'aircraft.traits',label:'精鋭機隊の特性（最大3件）',type:'air-traits',definition:'精鋭・エース専用。希孚はエースだけに指定できます。曲技の士気機能は陸軍規則を待っています。'},
  {key:'aircraft.acePilotName',label:'エース操縦士名',type:'text',definition:'エース機隊に1名。撃墜されると機隊は精鋭へ降格します。'},
  {key:'aircraft.training',label:'練度 / 反応力',type:'air-training',definition:'反応力は見習い0・普通1・精鋭2・エース3。機動判定は見習いが裏1枚、精鋭が表1枚、エースが表2枚を固定（R上限）。恐慌閾値は順に1・2・3・4です。'},
];
const SPECIAL_FIELDS=[
 ...ARMY_FIELDS.filter(f=>!f.key.startsWith('army.')),
 {key:'special.star',label:'標識',type:'star',definition:'地図と編隊の星形。'},
 ...[['regular','通常'],['flight','飛行可能'],['dive','潜水可能']].map(([key,label])=>({key:'special.'+key,label,type:'checkbox',definition:'複数選択可'})),
 {key:'special.maneuverability',label:'機動性',type:'text',definition:'空欄は空戦不参加。0R以上で参加。'},
 {key:'special.ceiling',label:'上昇限度',type:'optional-number',definition:'1マス＝100m、既定100。'},
 UNIT_FIELDS.find(f=>f.key==='naval.submergedSpeedKnots'),
 {key:'special.training',label:'練度',type:'text',definition:'記録のみ。'}
];
const navalCatalogFields = [...UNIT_FIELDS, {key:"naval.ceiling",label:"空中艦の上昇限度",type:"optional-number",definition:"海抜高度。1マス＝100m、空欄は100マス。"},  {key:"naval.laidDown", label:"起工年月日", type:"text", definition:"艦種内の標準順に使用します。YYYY-MM-DD、年のみ、または空欄。"}];
export const getUnitFields = unit => unit.branch==="special"?SPECIAL_FIELDS:unit.branch==='army'?ARMY_FIELDS: unit.branch==='building'?BUILDING_FIELDS:unit.branch==='air'?AIRCRAFT_FIELDS:unit.branch==='navy'?navalCatalogFields:UNIT_FIELDS;

export const EQUIPMENT_FIELDS = [
  {
    key: "name",
    label: "装備名",
    type: "text",
    definition: "装備の名称。連装数や艦船上の装備組数を名称に含める必要はありません。"
  },
  {
    key: "faction",
    label: "所属色陣営",
    type: "faction",
    definition: "装備資料の色陣営。搭載艦の色陣営や作戦関係とは独立しています。"
  },
  {
    key: "kind",
    label: "装備種別",
    type: "equipment-kind",
    definition: "weapon は武器、support は支援装備。種別だけでは戦闘能力を決定しません。"
  },
  {
    key: "barrelCount",
    label: "砲身数 / 連装数",
    type: "optional-number",
    definition: "装備 1 組あたりの砲身数。投射率 X × YR の Y に対応します。非砲身装備は空欄です。"
  },
  {
    key: "projectionCoefficient",
    label: "投射率の X",
    type: "optional-number",
    definition: "投射率 X × YR の X。式の計算上の意味は後で定義します。"
  },
  {
    key: "projectionSuffix",
    label: "投射率の接尾記号",
    type: "text",
    definition: "R などの原表記。現段階では時間や弾数への換算を行いません。"
  },
  {
    key: "note",
    label: "備考",
    type: "text",
    definition: "補足説明。文章を自動的にルール効果として解釈しません。"
  },
  {
    key: "slot",
    label: "スロット",
    type: "text",
    definition: "取付制限・占有仕様の原表記。空欄や - をゼロ占有として扱いません。"
  },
  {
    key: "powerRule",
    label: "威力 / 参照ルール",
    type: "text",
    definition: "傷害計算に使用する規則名または原表記。艦砲規則の式はまだ接続していません。"
  },
  {
    key: "penetration",
    label: "穿深",
    type: "penetration-grade",
    definition: "装甲貫通能力の等級。「-」は穿深0を表します。" +
      "図鑑の編集・保存だけでは傷害計算を実行しません。"
  },
  {
    key: "ceilingU",
    label: "射高（u）",
    type: "optional-number",
    definition: "発射位置より上方への最大相対射高です。航空機・空中艦は下方にも射撃できます。"
  },
  {
    key: "range",
    label: "射距",
    type: "optional-number",
    definition: "攻撃距離制限の値。距離単位と地図上の換算は未設定です。"
  },
  {
    key: "maxOrder",
    label: "最高次序",
    type: "text",
    definition: "参加可能な攻撃次序の原表記。数字や PAS を保持し、未定義のまま数値計算しません。"
  },
  {
    key: "guidance",
    label: "引導方式",
    type: "guidance",
    definition: "曲射・平射などの攻撃方式。「水中」は潜航中も使用できる水中武器です。"
  },

  {
    key: "targetScope",
    label: "攻撃範囲",
    type: "text",
    definition: "集群・単体などの目標選択粒度。集群全員への自動傷害を意味するものではありません。"
  },
  {
    key: "ammo",
    label: "予備弾数",
    type: "optional-number",
    definition:
      "装備1組の初期予備弾数。0以上の整数で指定します。" +
      "0は残弾なし、空欄は未登録であり、無限弾薬を意味しません。" +
      "攻撃時の消費量は投射表記に基づきます。"
  }
];

EQUIPMENT_FIELDS.splice(3,0,
 {key:'supportEffect',label:'支援機能',type:'support-effect',definition:'装備名とは別に支援機能を選択します。艦船・建築などで共通です。組数が同時支援数／駐機枠数です。'},
 {key:'remoteRange',label:'遠隔操作範囲（マス）',type:'optional-number',definition:'遠隔操作所の有効半径。水平距離で判定し、正常な同陣営の操作所のどれかが届く必要があります。'}
);

export const EXTRA_DEFINITIONS = [
  ["艦名", "同じ艦級テンプレートから作成する個体の名称候補。名称自体は能力補正を与えません。"],
  ["装備位置", "装備の取付区域。射界や局部損傷の規則は未設定です。"],
  ["装備組数", "その区域に取り付ける装備の組数。装備 1 組の砲身数とは別の値です。"],
  ["総砲身数", "装備組数 × 1 組あたりの砲身数で算出する構造上の集計です。攻撃回数ではありません。"],
  ["搭載機", "搭載航空機の名称と機数。航空機性能が未登録のため、今回は参戦航空機として自動生成しません。"]
];

function gun(
  id,
  name,
  barrelCount,
  projectionCoefficient,
  penetration,
  ceilingU,
  range,
  maxOrder,
  guidance,
  targetScope
) {
  return {
    id,
    name,
    kind: "weapon",
    barrelCount,
    projectionCoefficient,
    projectionSuffix: "R",
    ammo: null,
    note: "",
    slot: "-",
    powerRule: "舰炮规则",
    penetration,
    ceilingU,
    range,
    maxOrder: String(maxOrder),
    guidance,
    targetScope
  };
}

export function createCatalogSeed() {
  const equipment = [
    gun(
      "eq-type94-460-triple",
      "九四式460mm舰炮",
      3, 1, "S+", 150, 200, 2, "抛射", "集群"
    ),
    gun(
      "eq-type3-155-triple",
      "三年式155mm舰炮",
      3, 2, "D++", 120, 75, 1, "抛射", "集群"
    ),
    gun(
      "eq-type89-127-twin",
      "八九式127mm两用炮",
      2, 3, "D--", 120, 75, 1, "抛射", "集群"
    ),
    gun(
      "eq-type96-25-triple",
      "九六式25mm高射炮",
      3, 1, "F-", 70, 25, 1, "平射", "单体"
    ),
    gun(
      "eq-13-2-twin",
      "13.2mm高射机枪",
      2, 1, "-", 50, 25, "PAS", "平射", "单体"
    ),
    {
      id: "eq-seaplane-catapult",
      name: "水上飞机弹射器",
      kind: "support",
      barrelCount: null,
      projectionCoefficient: null,
      projectionSuffix: "",
      ammo: null,
      note: "性能と装備組数は未登録。",
      slot: "",
      powerRule: "",
      penetration: "",
      ceilingU: null,
      range: null,
      maxOrder: "",
      guidance: "",
      targetScope: ""
    }
  ];

  const units = [
    {
      id: "navy-yamato-class-1941",
      name: "大和级（1941）",
      branch: "navy",
      maxHp: 18,
      sizeLevel: 5,
      description: "",
      hullNames: ["大和号", "武藏号"],

      naval: {
        type: "BB",
        strength: 3,
        detection: "E",
        seaRecon: "C",
        airRecon: "C",
        armor: "B-",
        speedKnots: 27,
        endurance: "7.2k"
      },

      mounts: [
        {
          position: "前部",
          equipmentId: "eq-type94-460-triple",
          count: 2
        },
        {
          position: "中部①",
          equipmentId: "eq-type3-155-triple",
          count: 2
        },
        {
          position: "中部②",
          equipmentId: "eq-type3-155-triple",
          count: 2
        },
        {
          position: "两舷",
          equipmentId: "eq-type89-127-twin",
          count: 6
        },
        {
          position: "两舷",
          equipmentId: "eq-type96-25-triple",
          count: 8
        },
        {
          position: "两舷",
          equipmentId: "eq-13-2-twin",
          count: 2
        },
        {
          position: "后部",
          equipmentId: "eq-type94-460-triple",
          count: 1
        },
        {
          position: "尾部",
          equipmentId: "eq-seaplane-catapult",
          count: null
        }
      ],

      embarked: [
        {
          name: "F1M2_零式水观",
          count: 7
        }
      ]
    }
  ];

  equipment.push(...supportEquipmentSeed());
  return { units, equipment };
}

export function getBarrelLabel(count) {
  if (count === null || count === undefined) return "";

  const labels = {
    1: "単装",
    2: "双聯装",
    3: "三聯装",
    4: "四聯装"
  };

  return labels[count] ?? `${count} 聯装`;
}

export function getEquipmentLabel(item) {
  return [
    getBarrelLabel(item.barrelCount),
    item.name
  ].filter(Boolean).join(" ");
}

export function getProjectionLabel(item) {
  if (
    item.projectionCoefficient === null ||
    item.barrelCount === null
  ) {
    return "未設定";
  }

  return (
    `${item.projectionCoefficient} × ` +
    `${item.barrelCount}${item.projectionSuffix}`
  );
}
