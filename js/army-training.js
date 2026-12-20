export const ARMY_TRAITS=[
 ['fanatic','狂熱','攻撃したラウンドは耐性損失による士気低下を無効化。被攻撃分は残る。','狂热'],
 ['hold','堅守','稼働中の施設から25マス以内で士気回復量が2倍。','坚守'],
 ['multi','多面','当ラウンドに複数の敵と交戦すると有利判定＋1。','多面'],
 ['duel','決闘','当ラウンドの交戦相手が1部隊なら有利判定＋1。','决斗'],
 ['cross','強渡','海洋以外の通行制限・減速を無視。連続した難所ごとに耐性−1。','强渡'],
 ['charge','突撃','連続交戦の2ラウンド目から毎回有利判定＋1。士気低下2倍。士気0で累積解除。','突击'],
 ['leader','名将','混乱・撤退の発生前に表なら回避。','名将'],
 ['surprise','驚愕','前ラウンドに敵が未発見・未識別なら対敵有利＋2、敵の攻撃に不利＋2。','惊愕'],
 ['panic','潰意','士気が最大値の半分未満のとき士気低下2倍。','溃意'],
 ['raw','不慣れ','すべての攻撃に不利判定＋1。','生疏'],
 ['green','青柿','士気回復には士気低下のない4ラウンドが必要。','青柿'],
 ['poor','庸将','混乱・撤退の解除時に裏なら次ラウンドまで継続。指揮の復旧も延期。','庸将']
];
const aliases=new Map(ARMY_TRAITS.flatMap(([id,jp,,cn])=>[[id,id],[jp,id],[cn,id]]));
export function traits(value){
 const values=Array.isArray(value)?value:String(value??'').split(/[、,，\s/]+/);
 return [...new Set(values.map(x=>aliases.get(x)).filter(Boolean))];
}
export const trained=(u,id)=>u.branch==='army'&&traits(u.snapshot.army?.training).includes(id);
export function trainingNames(value){
 return traits(value).map(id=>ARMY_TRAITS.find(t=>t[0]===id)[1]).join('・')||String(value||'なし');
}
