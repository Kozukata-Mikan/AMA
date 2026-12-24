import test from 'node:test';
import assert from 'node:assert/strict';
import {locale, setLanguage, t} from '../js/locale.js';
import {indexSupportRoster,filterSupportRoster} from '../tactical-map/support-roster.js';

test.afterEach(()=>setLanguage('ja'));

test('every localized interface string keeps all substitution slots',async()=>{
  for(const name of ['editor','sim','units','core','battle','book','extra']){
    const rows=(await import('../js/l10n-'+name+'.js')).default;
    for(const [source,zh,en] of rows){
      for(const translation of [zh,en]){
        assert.ok(source.trim() && translation.trim(),name+' / '+source);
        assert.equal(translation.split('{}').length,source.split('{}').length,name+' / '+source);
      }
    }
  }
});

test('editor, slot labels, recovery warning and dynamic exercise controls switch both ways',()=>{
  const warning='保存データの復元に失敗しました。元データは上書きしていません。編集前にバックアップと復元が必要です。';
  const examples=[
    ['作戦エディター','作战编辑器','Operation Editor'],
    ['スロット 7：空き','存档槽 7　空','Slot 7 · Empty'],
    ['白色天候 · 晴れ','白色天气 · 晴天','White weather · Clear'],
    ['航空機 · テスト用航空機','飞机 · 测试用飞机','Aircraft · Test aircraft'],
    ['次序5 結算　›','结算次序5　›','Resolve order 5　›'],
    ['演習速射砲 ×2','演习速射炮 ×2','Training quick-firing gun ×2'],
    ['火災','起火','Fire'],
    ['F級偵察：100マス','F 级侦察：100 格','Grade F recon: 100 cells'],
  ];
  for(const [lang,column] of [['en',2],['zh',1],['ja',0],['zh',1],['en',2]]){
    setLanguage(lang);
    for(const pair of examples)assert.equal(t(pair[0]),pair[column]);
    assert.equal(t('Keel 98 / 阿斯特拉'), 'Keel 98 / 阿斯特拉');
    assert.equal(t(undefined),undefined);
    assert.match(t(warning),{en:/has not been overwritten/,zh:/原数据未被覆盖/,ja:/上書きしていません/}[lang]);
  }
  setLanguage('unsupported');
  assert.equal(locale,'ja');
});

test('support search accepts originals and localized names without modifying the scene or exposing foreign units',()=>{
  const unit={instanceId:'A',name:'汐風',groupId:null,currentHp:10,snapshot:{maxHp:10},observationOwn:true};
  const scene={groups:[],instances:[unit,{...unit,instanceId:'B',observationOwn:false}]};
  const before=JSON.stringify(scene);
  for(const [lang,name] of [['en','SHIOKAZE'],['zh','汐风']]){
    setLanguage(lang);
    const roster=indexSupportRoster(scene);
    for(const query of ['汐風',name,t('編隊なし')]){
      assert.deepEqual(filterSupportRoster(roster,'',query,false),[unit]);
    }
  }
  assert.equal(JSON.stringify(scene),before);
});
