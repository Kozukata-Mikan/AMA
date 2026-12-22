import {buildingMountAvailable,buildingAlive} from './building-state.js?v=visual-support-bridge-1';
// Read-only role lookup; legacy names below are explicit compatibility aliases.
export const SUPPORT_EFFECTS=[['','なし'],['bubble-launcher','気泡幕弾発射機'],['signal-listener','統合情報傍受システム'],['pontoon','浮橋'],['repair-station','修理所（救助）'],['damage-control-station','損管所'],['supply-station','補給所'],['harbor-net','港湾防雷網'],['transport-hold','輸送庫'],['parking-stand','駐機枠'],['remote-station','遠隔操作所'],['ground-crew','地上整備員'],['night-observation','夜間観測'],['preparation-area','整備区'],['runway','滑走路'],['catapult','カタパルト'],['mine','機雷'],['mine-guard','掃海具'],['boat','舟艇'],['dock-boat','船坞舟艇'],['observation-balloon','観測気球'],['spotter','観測員'],['drop-tank','増槽（航続距離＋25%）'],['rato','RATO発進補助'],['electronic-warfare-pod','電子戦ポッド'],['flare','フレア'],['smoke-generator','発煙筒'],['searchlight','探照灯']];
export const STATION_IDS=['bubble-launcher','signal-listener','pontoon','repair-station','damage-control-station','supply-station','harbor-net','transport-hold','parking-stand','control-tower','remote-station','ground-crew','night-observation','preparation-area','runway','catapult','mine','mine-guard','boat','dock-boat','observation-balloon','spotter','drop-tank','rato','electronic-warfare-pod','flare','smoke-generator','searchlight'];
const LEGACY_SUPPORT_NAMES=new Map([['増槽','drop-tank'],['观测气球','observation-balloon'],['観測気球','observation-balloon'],['破雷卫','mine-guard'],['破雷衛','mine-guard'],['舟艇','boat'],['船坞舟艇','dock-boat']]);
export const supportEffectOf=equipment=>equipment?.supportEffect||(equipment?.kind==='support'?(equipment.id==='eq-seaplane-catapult'?'catapult':LEGACY_SUPPORT_NAMES.get(equipment.name?.trim())??(/(?:弹射器|彈射器|カタパルト)/.test(equipment.name??'')?'catapult':'')):'');
export const SUPPORT_NAMES={rescue:'救助','damage-control':'外部損管',supply:'補給','harbor-net':'港湾防雷網'};
export function supportCapacity(unit,effect){
 if(unit.armyState?.disorder)return 0;
 const usable=index=>!unit.armyState||unit.armyState.sections.some(s=>s.name===unit.snapshot.mounts[index]?.position&&s.hp>0);
 const snapshots=unit.snapshot?.equipmentSnapshots??[];
 if(!snapshots.some(item=>item.kind==='support'&&supportEffectOf(item)===effect))return 0;
 const equipment=new Map(snapshots.map(item=>[item.id,item]));
 if(unit.equipmentState?.groups)return unit.equipmentState.groups.filter(group=>usable(group.mountIndex)&&buildingMountAvailable(unit,group.mountIndex)&&!group.damaged&&!group.destroyed&&!group.consumed&&equipment.get(group.equipmentId)?.kind==='support'&&supportEffectOf(equipment.get(group.equipmentId))===effect).length;
 return (unit.snapshot?.mounts??[]).reduce((n,m,index)=>n+(usable(index)&&buildingMountAvailable(unit,index)&&equipment.get(m.equipmentId)?.kind==='support'&&supportEffectOf(equipment.get(m.equipmentId))===effect&&Number.isSafeInteger(m.count)&&m.count>0?m.count:0),0);
}
export const hasSupportEquipment=unit=>(unit.snapshot?.equipmentSnapshots??[]).some(item=>item.kind==='support'&&STATION_IDS.includes(supportEffectOf(item)));
export const supportRadius=unit=>unit.branch==='building'?25:12.5;
export const inSupportRange=(provider,target)=>[provider.x,provider.y,target.x,target.y].every(Number.isFinite)&&Math.hypot(provider.x-target.x,provider.y-target.y)<=supportRadius(provider)+1e-7;
export const supportActive=scene=>(scene.supportRuntime?.tasks??[]).filter(task=>task.status==='active');
export function harborNetProtectedUnits(scene){
 const protectedIds=new Set();
 const nets=supportActive(scene).filter(t=>t.kind==='harbor-net');
 if(!nets.length)return protectedIds;
 const units=new Map(scene.instances.map(u=>[u.instanceId,u])),used=new Map();
 for(const task of nets){
  const provider=units.get(task.providerId),target=units.get(task.targetId);
  if(!provider||!target||provider.side!==target.side||!inSupportRange(provider,target))continue;
  const disabled=u=>u.branch==='navy'?['sinking','sunk'].includes(u.shipState?.status):!buildingAlive(u);
  const slots=used.get(provider)??0;
  if(disabled(provider)||disabled(target)||slots>=supportCapacity(provider,'harbor-net'))continue;
  used.set(provider,slots+1);protectedIds.add(provider.instanceId);protectedIds.add(target.instanceId);
 }
 return protectedIds;
}
export const supportConflicts=(scene,ids)=>{const members=new Set(ids);return supportActive(scene).filter(t=>members.has(t.providerId)||members.has(t.targetId));};
export const rescueSupported=(scene,id)=>supportActive(scene).some(task=>task.kind==='rescue'&&task.targetId===id);
export function synchronizeSupportLocks(scene){
 const locked=new Set(),rescueLocked=new Set();for(const task of supportActive(scene)){locked.add(task.providerId);locked.add(task.targetId);if(task.kind==='rescue'){rescueLocked.add(task.providerId);rescueLocked.add(task.targetId);}}
 for(const unit of scene.instances){unit.supportLocked=locked.has(unit.instanceId);unit.rescueSupportLocked=rescueLocked.has(unit.instanceId);}
}
export function supportEquipmentSeed(){return [
 ['repair-station','修理所','沈没寸前の艦船を第2ラウンドに必ず救助します。組数が同時救助数です。'],
 ['damage-control-station','損管所','対象艦に通常と同じ損管判定を追加で実施します。失敗時の影響も同じです。'],
 ['supply-station','補給所','毎ラウンド、初期航続距離の25%と各装備組の登録弾数の25%（端数切上げ）を上限まで補給します。'],
 ['parking-stand','駐機枠','組数は駐機枠数です。航空機数とは異なります。搭載・着陸時に発動機数に応じて消費します。'],
 ['remote-station','遠隔操作所','同陣営の無人機は有効な遠隔操作範囲内で行動します。範囲外では滞空時間が直ちに0になります。'],
 ['night-observation','夜間観測','機体に装備すると全時間帯の飛行・起降が可能です。母艦・施設に装備すると夜間整備が可能です。'],
 ['ground-crew','地上整備員','1組につき毎ラウンド1耐性を修復。損傷が少ない駐機中の航空機から集中して全快させます。'],
 ['preparation-area','整備区','1組につき毎ラウンド最大9機を整備します。機位数ではなく機数です。'],
 ['runway','滑走路','1本につき毎ラウンド最大27機。同一ラウンドに離陸・着陸を併用できません。'],
 ['catapult','カタパルト','RATO搭載機のみ、1基につき毎ラウンド最大3機。同ラウンドの移動段階から飛行できます。'],
 ['pontoon','浮橋','移動段階に味方の陸軍1個を選び、そのラウンドの渡河を可能にします。'],
 ['transport-hold','輸送庫','陸軍の必要枠は現在の耐性×体型。特殊段階に港や他の輸送庫へ移送します。'],
 ['harbor-net','港湾防雷網','特殊段階で展開。1組につき自ユニットまたは支援範囲内の味方艦1隻を指定します。展開元と対象は移動を停止し、水中攻撃と機雷の被害を無効化します。'],
 ['mine','機雷','特殊段階に現在の海域へ敷設します。他陣営の艦船が5マス以内を通過すると起爆し、威力1（水下）を適用します。'],
 ['mine-guard','掃海具','機雷を起爆させず、周囲の機雷を除去できます。'],
 ['boat','舟艇','特殊段階に輸送庫から12.5マス以内の陸地へ上陸。1組につき現在耐性2まで。次ラウンドに再使用可能。'],
 ['dock-boat','船坞舟艇','輸送庫から12.5マス以内の陸地へ。体型1～4のみ、耐性不問で1組1部隊。次ラウンドに再使用可能。'],
 ['bubble-launcher','気泡幕弾発射機','1組1回。発射位置から150マス、当ラウンド中は敵味方の対潜偵察がE以下。発射側か目標が範囲内の水中兵器はレーダー・数控の必中と有利判定を失う。'],
 ['signal-listener','統合情報傍受システム','電子圧制による偵察不能時を除き、1500マス以内の未識別位置を取得。識別の証人にはならない。'],
 ['observation-balloon','観測気球','高度30の係留気球を展開し、偵察視点を高くします。特殊段階で上げ下げします。展開中は校射＋1。全校射源の合計は最大＋1。'],
 ['spotter','観測員','装備するユニットの校射＋1。気球を含む全校射源の合計は最大＋1。'],
 ['electronic-warfare-pod','電子戦ポッド','1組で電子攻撃または電子防御5点。直径1500マスの範囲で対抗し、20/30/40/50点差の電子圧制を適用します。'],
 ['smoke-generator','発煙筒','特殊段階に発煙を開始。毎ラウンド1組消費し、次回の実移動経路に幅1・地表上10の煙幕を展開。次の特殊段階まで双方の偵察視線を遮蔽します。'],
 ['searchlight','探照灯','1組につき識別済みの1目標を100マス以内で照射。照射元と目標へ向けられた攻撃の黒夜ペナルティを解除。黎明・夕焼の修正は残ります。'],
 ['flare','フレア','1組を消費して同一次序のレーダー・数値制御攻撃を無効化。1ユニット1ラウンド1回、自動使用は初期ON。強ロック中は使用不可。'],
 ['drop-tank','増槽','航空機のポッドに装備すると基礎航続距離が25%増加します。複数装備しても加算は1回です。'],
 ['rato','RATO発進補助','搭載機がカタパルトを使用するための発進補助装置です。']
 ].map(([supportEffect,name,note])=>({id:'eq-support-'+supportEffect,name,kind:'support',supportEffect,note,remoteRange:supportEffect==='remote-station'?0:null,barrelCount:null,projectionCoefficient:null,projectionSuffix:'',ammo:null,slot:'',powerRule:'',penetration:'',ceilingU:null,range:null,maxOrder:'',guidance:'',targetScope:''}));}
