# AMA
AMAベースのルール計算システム

## AMA 5.9.30 Beta R4.14 · Windows x64

完整包（Windows-x64）可独立运行。解压整个 AMA 文件夹后，双击 AMA.exe。
覆盖包（Windows-Update）适用于 5.9.30 Beta R4.6、R4.7（含海图对位补丁）、R4.7 Rev.2、R4.8、R4.9、R4.10、R4.11、R4.12 及 R4.13 Windows x64 完整版，可直接覆盖更新。
先退出 AMA。假设你原来运行的是 D:\Games\AMA\AMA.exe，把覆盖包解压到 D:\Games，合并 AMA 文件夹并替换同名文件。
如果旧文件夹改过名，可先在其他位置解压覆盖包，再把里面 AMA 文件夹中的全部内容复制到原 AMA.exe 所在目录。不要多套一层 AMA。
打开原来的 AMA.exe，主菜单版本应为 5.9.30 Beta R4.14。存档仍在 %APPDATA%\AMA-Desktop。覆盖不会删除另存的文件。
若曾手动改过程序文件或图鉴数据，请先备份这些改动。若缺少运行文件，使用完整包。

Windows x64 版の Beta R4.6、R4.7（Rev.2 を含む）、R4.8、R4.9、R4.10、R4.11、R4.12、R4.13 から更新する場合は、AMA を終了し、更新用 ZIP の AMA フォルダーの中身を既存の AMA.exe と同じ場所に上書きコピーしてください。AMA.exe を起動し、メインメニューに Beta R4.14 と表示されることを確認してください。

To update Beta R4.6, R4.7 (including Rev.2), R4.8, R4.9, R4.10, R4.11, R4.12 or R4.13 on Windows x64, quit AMA and copy the contents of the update’s AMA folder into the folder containing AMA.exe. Replace matching files, then launch the same AMA.exe and check that the main menu shows Beta R4.14.

### R4.14 更新

- 自定义模式保留蓝色玻璃、原有编辑布局与快捷操作。顶部工具栏、六个分页、折叠区、编成与部署、图层和单位卡增加短促的交互反馈，页签沿用暖金色指示线。
- 鼠标经过单位或名称时，地图上对应图标短暂提亮。画笔、拖拽和批量部署期间暂停此提示。远空星光仅出现在网格外。
- 「图层 → 画质与演出」可以单独关闭编辑动效。远空星光开关与专注模式共用，不写入作战存档。系统开启减弱动态效果时精简过渡，低画质时星光静止。
- 优化密集单位和文字重绘、批量修改、编队筛选、阵形拖动与范围校验。推演规则及存档格式保持不变。

カスタムモードの青いガラス調の画面に、タブやユニットカードの切り替え演出を追加しました。レイヤー設定で編集画面の動きと遠景の星明かりを切り替えられます。星明かりの設定は集中モードと共通です。大部隊の表示と陣形編集の処理を軽くしました。

The custom editor keeps its blue glass panels and adds brief transitions, a linked hover highlight and stars outside the chart. Editor motion has its own layer setting. Distant stars share a setting with the focus view. Large formations, batch edits and chart labels now require less work. Save formats and simulation rules are unchanged.

### R4.13 更新

- 专注模式的顶部工具、命令栏、阶段切换、玻璃弹窗和单位卡加入短动效。鼠标划过单位或名称时，图标短暂提亮，光晕加宽。点击选择和下达命令的方式保持不变。
- 交战开始、镜头切换和战果确认采用连贯的入场与收束演出。保留战斗记录、重播和跳过。推演规则不变。
- 海图外的远空星光随拖动轻微偏移，偶尔有一颗星缓慢亮起、熄灭。可在「图层 → 画质与演出」关闭。低画质或系统减弱动态效果时保持静态。
- 复用单位标签与卡片纹样，按需绘制航迹和空中舰投影，减少大地图和密集交战中的重复计算。

集中モードの操作パネル、確認画面、ユニットカード、交戦の開始・結果表示の演出を調整しました。ユニット名にポインターを重ねると、対応するアイコンが短く光ります。海図の外の星明かりはレイヤー設定でオフにできます。

The focus view adds short transitions to its controls, dialogs, unit cards and engagement screens. Hover over a unit or its name to highlight the icon. Distant stars can be turned off in layer settings. The simulation rules are unchanged.

### R4.12 更新

专注模式的动态海图响应实际航线和已观测的命中。可在「图层 → 画质与演出」中调节。单位选中样式保持不变。

同一空战命令下的可见小队会同时入镜。开火和自卫顺序跟随已结算的机动对决。战斗记录可以回看单次交锋。新增陆地命中、建筑坍塌、舰船沉没和坠落演出。修复被击沉的单位在命中前就消失的问题。优化密集齐射、烟迹和大编队回放。存档格式和伤害结算规则保持不变。

集中モードの海図に航跡と観測済みの着弾を表示します。「レイヤー」の画質設定から調整できます。同じ空戦命令に参加した小隊の交差、機動対決と自衛射撃を再現します。艦艇の沈没、墜落、建物の倒壊を調整し、命中前に艦体が消える不具合を修正しました。大規模な交戦の描画負荷を軽減しました。

Focus mode shows wakes and observed impacts on the chart. Adjust the effect under Layers. Squadrons in the same air combat order share a sequence, with maneuver outcomes and defensive fire drawn from the resolved combat log. The replay now shows sinking, crashes and structural collapse in stages. Vessels remain visible before the fatal hit. Rendering work is reduced during large engagements.

### R4.11 更新

自定义模式的弹窗采用无框蓝色玻璃，保留暖金标题和阵营识别色。中、日、英文字沿用专注模式的低清方角字，数字保持像素字。原有的布局、操作方式和专注模式配色保持不变。

カスタムモードのパネルを枠のない青いすりガラス調に変更しました。見出しは淡い金色で、陣営ごとの色分けも維持しています。日本語・中国語・英語の書体は集中モードと同じ低解像度の角文字に揃え、数字はドット表示のままです。レイアウトや操作方法、集中モードの配色は変わりません。

Custom mode panels now use borderless blue glass with warm gold headings and distinct team colors. They share Focus mode’s low-resolution lettering for Chinese, Japanese and English, with pixel digits. Layout, controls and Focus mode colors are unchanged.

### R4.10 更新

专注模式的弹窗改用低清方角字，中文、日文和英文共用同一种显示风格，数字沿用像素字。进行、移动、攻击、部队、编队、支援、资料等面板的控件采用航空管制的玻璃样式，保留原有操作和状态配色。

集中モードの各パネルでは、日本語・中国語・英語の文字を低解像度の角ばった書体に変更しました。数字は従来のドット表示のままです。ボタンや入力欄には航空管制盤と同じ半透明のデザインを採用しました。操作手順は変わりません。

Focus mode panels now use low-resolution, square-cut lettering in Chinese, Japanese and English. Numbers retain their pixel font. Buttons and fields follow the flight deck’s translucent styling, with the existing controls and status colors preserved.

### R4.9 更新

航空管制按实际装备显示起降区。点击细框编号切换跑道，也能把已整备的机队拖到对应编号上。切换时保留操作架数和选择。支援管制中心沿用航空的暖金标题，新增十字标志。
攻击面板用图标表示可用、已使用、射界外等状态。悬停或用键盘聚焦可查看原因。专注模式加入友方和中立单位的选中动效，细化地形和昼夜光照。遥望海面微光可在「图层 → 画质与演出」中开关，性能优先模式下停用。

航空管制盤では、番号を選んで発着場所を切り替えたり、整備済みの機体を番号にドラッグしたりできます。支援管制センターの見出しに十字のマークを追加しました。攻撃装備の状態はアイコンにカーソルを合わせて確認できます。海図の地形と時間帯ごとの光を調整し、地図レイヤーの画質設定に遥望時の海面のきらめきを追加しました。

Select a numbered tab to view one flight lane or drop a prepared group onto its number. Support now shares the gold aviation heading and has its own cross emblem. Hover over a weapon status icon or focus it with the keyboard for details. The chart shows new selection cues, relief shading and daylight transitions. You can turn off sea glints in the map layer graphics settings.

### R4.8 更新

暖金色 HIT 表示本次序有交战，银蓝色 NONE 表示无交战。连续结算的空次序共用短提示。遥望回放底栏使用像素图标、分段进度条和章节标记，快捷键与操作方式不变。优化多单位结算、编队显示和回放绘制，保留 R4.7 Rev.2 的海图对位与航空机飞行。

交戦がある場合は金色の HIT、ない場合は青みがかった白の NONE を表示します。再生バーにブラウン管風の目盛りとドット絵のボタンを採用しました。大規模戦闘の処理と再生を軽くし、従来の操作方法を維持しています。

Warm gold HIT indicates an engagement. Silver-blue NONE indicates an empty order. Replay controls use pixel icons and a segmented CRT-style progress bar. Large orders, formation updates and replay rendering have been optimized. Keyboard shortcuts, recorded positions and aircraft motion are unchanged.

### R4.7 更新

Rev.2 · 海图对位与独立飞行
交战开场沿用海图方向与记录中的单位位置。岸线取自交战区域的地形。自动运镜和手动观察时，已识别且在空中的固定翼飞机会沿航向小幅前移、侧倾，旋翼机轻微悬停。按 V 切到海图全景可核对记录坐标。飞行动作只用于回放，不改变战斗结算和存档。

戦闘開始時は海図と同じ向きで記録位置を表示します。飛行中の固定翼機はわずかに前進し、回転翼機はホバリングします。V キーで海図全景に切り替えると記録位置を確認できます。演出は戦闘結果やセーブデータに影響しません。

The opening view matches the chart orientation and recorded positions. Identified airborne aircraft move subtly in auto and manual views. Press V for a static chart view. Flight animation affects playback only.

次序结算出现 HIT 后，镜头自动移到第一场交战。可播放、切换或关闭对阵页。回到海图后，可从罗盘下方重新进入。战果页按层显示剪影，集群使用最多六段的余量标记。选择剪影可查该单位的战斗记录，选择记录可回看对应片段。
播放中按空格暂停或继续，按 V 切换视角，按 L 查看战斗记录，按 M 切换声音。拖动或滚轮可手动调整镜头。Esc 先关闭记录，播放时跳到战果，在对阵或战果页返回海图。
大型交战分段取景，按画面负载调整远处模型与粒子细节。复用水花素材，按需加载记录。回放只使用观察方可见信息，沿用原有结算规则。

交戦通知の後、最初の交戦地点に移動します。対戦画面で再生・切り替え・終了を選べます。戦果画面ではシルエットから部隊別の戦闘記録を開き、該当場面を再生できます。大規模戦では遠景の描画負荷を抑えました。

After HIT, the chart moves to the first engagement. Play, switch or return to the chart. Select a silhouette on the results screen to filter the combat log, then select a record to review the shot. Large engagements use staged camera cuts and lighter rendering of distant units. Space pauses, V switches views, L opens the log and M toggles audio.

### R4.6 更新

专注模式的海图增加弯曲与远近透视。沿用原来的仪表弧度、布局和拖动手感。海图、射界、航线与单位使用同一投影，地图点选和滚轮缩放同步校正。可通过原有的球面曲率设置调节强度，调至 0 恢复平面海图。

集中モードの海図に湾曲と遠近感を加えました。計器の配置や動きは従来どおりです。「球面の曲率」を 0 にすると平面表示に戻ります。

The focus chart gains curvature and perspective. Instruments retain their existing layout and motion. Set the existing curvature control to zero for a flat chart.

### R4.5 更新

- 战斗回放取消预绘弹道。电磁炮与射线产生压力波，雷达和数控武器留下扩散的白烟，普通平射与抛射使用短白迹。大型惯性武器发射时产生气浪，升空后喷出尾焰。普通惯性武器不留尾迹，水下航迹保持原样。
- 普通射线和高热射线采用 03 节奏。提前贯通，持续照射，命中后收束。保留 02 爆炸、命中判定和存档格式。
- 复用尾烟采样点和颜色，减少密集齐射与兼容渲染的重复计算。入场动画右下角的跳过按钮恢复原有半透明样式。

戦闘リプレイの軌道の事前表示を廃止し、誘導方式ごとに航跡や衝撃波を描くようにしました。通常・高熱の両ビームは照射時間を延ばし、着弾後に余光が消えます。斉射時の描画負荷を軽減し、演出中のスキップボタンを元の半透明表示に戻しました。

Replays now show weapon-specific trails and pressure waves as shots travel. Both beams fire sooner and hold until impact. Repeated smoke samples and colours are reused during salvos. The original translucent skip control is back. Hit resolution and save data are unchanged.

### R4.4 更新

- 优化大地图平移和缩放。自定义模式复用视野重叠区域的地形和未变化的单位图标。推演模式减少视野刷新时的地形数据传输。
- 改善密集编队的地图标注、编队管制多选、图层调整和部队状态列表的响应速度。
- 减少遥望与战斗回放中的重复绘制。保留 02 爆炸时序、无框玻璃和拖动动效。推演规则与存档格式保持不变。

広いマップの移動と拡大・縮小、多数のユニットを含む編隊の選択や表示を軽くしました。望遠表示と戦闘リプレイで重複する描画を削減しました。爆発のタイミング、パネルの表示効果、戦闘判定、セーブデータの形式は従来どおりです。

Large maps reuse terrain samples during panning and zooming. The editor keeps unchanged unit symbols, and the formation board updates only affected selections. The 3D viewer and battle replay skip redundant drawing. Explosion timing, glass effects, simulation rules and save formats are unchanged.

### R4.3 更新

- 专注模式和自定义模式的弹窗改用无框半透明玻璃。功能面板呈暖白色，单位卡按阵营着色。专注模式保留弧面侧栏和展开动画。
- 拖动地图时，玻璃后的画面暂时变清晰，松手后恢复磨砂效果。按钮操作、推演规则和存档位置保持不变。

推演モードと作戦エディターのパネルを、縁取りのない半透明のガラス調に変更しました。操作パネルには温かみのある白を、ユニットカードには各陣営の色を使っています。地図をドラッグしている間はパネルの背景が鮮明になり、指を離すと再びぼかしがかかります。操作方法、戦闘判定、セーブデータの保存先は従来どおりです。

The simulation and operation editor now use borderless, translucent panels. Controls sit on warm white glass, and unit cards take on their faction’s color. The map behind the panels clears while you drag it and softens again on release. Controls, simulation rules and the save location are unchanged.

### R4.2 更新

- 在专注模式拖动地图时，顶部方位刻度滚动，中央指针指示视野移动的方向。地图向左拖，视野就向右移动。松开后保留最后的读数，地图投影和单位朝向不变。
- 主地图的常驻控件保留透明背景。表盘刻度、DAY 和时钟采用像素字，天气、阶段与菜单使用原有字体。
- 弧面侧栏与功能面板用暖白色断角边框，单位卡边框沿用阵营色。短读数和操作项采用像素字，长说明保留原字体。
- 遥望回放采用新版命中特效。命中时先出现亮闪和向外飞散的火花，火光回落后余烟逐渐散去。耗弹、伤害与战斗判定保持不变。

### R4.1 更新

- 专注模式保留球面面板和紫色「遥望 3D」。舰名只列一次，读数采用等宽数字。起火为橙色，进水为蓝色。自定义模式沿用同一套字形与读数层级。
- 点单位卡中的剪影可切换图鉴视图。剪影取自图鉴模型，创建时在后台生成，旧存档首次使用时补齐。点「遥望」查看当时可见的单位和损伤，再点「资料」返回。
- 指定敌方目标可查看能攻击的我方单位或编队，选择友方支援对象可查看支援范围与可用单位。候选标记不会自动下达命令。
- 探测难度为 S 的航空机采用隐形切面。飞翼、旋翼保留构型，其他 S 级机优先采用隐形构型。
- 穿深为 0 的抛射、平射、雷达和数控武器改用小弹体短促三连射。命中时快速扩散的火花逐段熄灭，热焰和烟气随后上升。仅改变表现，不改变耗弹、伤害和战斗判定。

专注模式的 None 和金色 hit 共用单层弧形边框。切换交战时，运镜按距离和缩放幅度调整到约 0.9–1.6 秒，靠近目标时减速。
新增工兵，沿用步兵通行规则。两栖步兵在遥望和图鉴中使用船型履带战车。原骑兵战车改名为侦察战车，保留既有战役目标与单位编号。

GitHub 的 Code → Download ZIP 下载源码。运行 Actions 中的 AMA Windows desktop verification，成功后可在 Artifacts 分别取得 `AMA-Windows-x64` 和 `AMA-Windows-Update`。如果下载的外层压缩包里仍有 ZIP，请继续解压到看到 AMA 文件夹。

After the terrain build, produce both Windows archives from the same application files. Use one `--verify-base` per supported previous ZIP to check for stale files and binary mismatches before distributing an update.

```sh
python prototype/desktop/package.py electron.zip AMA-5.9.30-R4.6-Windows-x64.zip --update-output AMA-5.9.30-R4.6-Windows-Update.zip --verify-base AMA-5.9.30-R4.5-Windows-x64.zip
```

## AMA 5.9.30 Beta R3.4

次序结算后，金色 hit 表示本次序有可见交战，即使全部未命中也会显示。没有可见交战时显示 None。点击地图或遥望窗口顶部的数字，展开本次序的交战列表。达到 8 场时可按编号或单位名搜索。按 Esc 收起列表，再按 Esc 返回地图。进入下一次序后清除旧回放，PAS 不显示切换控件。

次序の処理後、観察できる交戦があれば金色の「hit」、なければ「None」が点灯します。「hit」は命中の判定ではありません。地図と再生画面の上部にある数字を押すと、その次序の交戦を一覧から選べます。8 件以上なら番号や部隊名で検索できます。Esc で一覧を閉じ、再生中に Esc を押すと地図に戻ります。次の次序に進むと前の映像は消去されます。PAS では切替ボタンは表示されません。

After each numbered order, gold “hit” means you observed an engagement, even if every shot missed. “None” means no engagement was visible. Select the counter above the map or replay to pick an engagement from that order. For eight or more, search by number or unit name. Esc closes the list, then returns to the map. Moving on clears the recording. Controls are hidden during PAS.

## AMA 5.9.30 Beta R3.2

遥望与图鉴按探测、机动性、武器和设施类型区分模型。战斗播放更新强射线、电磁炮、雷达及数控轨迹，并按穿深分档表现开火震动。战斗判定、存档位置不变。

遥望と図鑑の艦船・航空機・施設モデルを更新しました。強力な射線、電磁砲、誘導弾の軌跡、発射時の揺れを調整しました。戦闘判定と保存先は従来どおりです。

Updated 3D models, high-power rays, railguns, radar and computer-guided flight paths, and recoil by penetration class. Combat rules and the save location are unchanged.

## AMA 5.9.30 Beta R3.1 · Windows

「設定」で画質を選び、「フレームレートを測定」で海峡演習を実行できます。測定用の戦場は一時的なもので、セーブには残りません。

在主页面「设置」中选择画质并运行帧率测试。海峡演习在临时战场上测试专注缩放、平移和遥望环视，不占用存档。可在结果页导出 JSON。

Open Settings, select Graphics Quality and choose Run frame rate test. A temporary Strait Exercise measures Focus zoom, pan and 3D orbit. You can export the result as JSON. No campaign save is created.

## AMA 5.9.30 Beta R3

集中モードで、海図を拡大・縮小した際の再描画を減らしました。ドラッグ中にホイールを回しても、カーソルを基準に操作を続けられます。

专注模式的滚轮缩放和连续拖动会复用地形图层。按住鼠标拖动时也可以用滚轮缩放。Windows 版沿用正式版存档，独立镜头测试版的记录可通过完整存档导入。

Focus mode reuses terrain layers during zoom and pan. You can zoom around the cursor while dragging. The Windows build keeps the regular save profile. Use full save export and import to transfer records from the separate camera test builds.

「設定」→「言語」から日本語・简体中文・English を選べます。作戦編集、推演、図鑑、ルールブックも切り替わります。地形を描いた直後に地図を保存すると最後の描画が抜ける問題と、壊れたラウンド記録が以前の作戦の再開を妨げる問題を修正しました。作戦確認で未登録の予備弾数を検出し、該当する武器の編集欄を開けるようになりました。

通过 **設定 → 言語 → 简体中文** 切换语言。网页链接加上 `?lang=zh` 或 `?lang=en` 可直接以指定语言打开。界面语言不改变存档里的自定义名称和备注。

Choose **設定 → 言語 → English** for the menus, operation editor, simulation, catalog and rulebook. Use `?lang=en` to open the web version in English without changing the saved preference. Story Mode is unavailable in this beta.

For a quick test, choose **Edit Mode → Open Records → Start Strait Exercise**. A fresh eight-ship scenario opens with both sides under manual control. Each run uses a separate save.

To transfer a simulation between browsers or devices, export a full save (完全セーブ) and import it under **Edit Mode → Open Records**. An observation log cannot resume a simulation. Back up your saves before testing. Report issues with the version, browser or OS, steps to reproduce, and turn and phase if applicable.

## AMA 5.9.29　地形の描画と施設の確認

作戦編集で「地形」を開き、地形編集モードを有効にします。ブラシは地表に沿って表示されます。前の終点から直線を引くには Shift を押しながらクリックします。半径は [ と ]、描画の取消は Esc、地形の履歴は Ctrl + Z と Ctrl + Y で操作できます。

浅海と河川は、配置判定と同じ海岸線で描き分けます。既存の地図は自動で塗り替えません。細かい作業には「地図サイズと等高線」で「1 格単位に設定」を選び、設定を適用してから地図を拡大してください。

施設は従来どおり中心点の地表に追随します。地形パネルで施設の位置、範囲外の施設、搭載機の上昇限度を超える発進高度を確認できます。

## AMA 5.9.28　集中表示のパネル応答

航空管制盤と支援管制センターは、ガラス面の色だけを事前に描き、背後の地図はその時点の表示をぼかして使います。短い間隔で開閉しても、前のパネルの処理が残りにくいように表示時間を調整しました。編隊一覧の画面外の行は必要になってからレイアウトし、支援名簿の追加表示では既存の行を維持します。推演規則と記録形式は従来どおりです。

## AMA 5.9.27　作戦編集・推演の起動と操作パネル

作戦編集と推演は、現在の操作画面が整ってから地図を表示します。読み込みが長引いても初期レイアウトには戻りません。起動に失敗した場合は、エラーの内容を確認し、再読み込みまたはメニューへの移動ができます。

集中表示では、部隊・編隊の長い一覧は画面に近い範囲からレイアウトします。支援元を替えたときは支援範囲だけを更新します。航空・支援の一覧は同じ観察状態で再利用し、陣営や戦況の変化に合わせて更新します。曲面、ガラスのぼかし、表示時の演出は維持しています。

起動と操作パネルの回帰確認には、既存の `check-arrivals.mjs` と同じ環境変数で `prototype/baseline/check-map-start.mjs` と `prototype/baseline/check-focus-panels.mjs` を実行してください。

## AMA 5.9.26　終局図の風景と時刻

戦役終了後の終局図には、味方・敵・中立を同じ地図に表示します。右の陣営タブは目標と損害だけを切り替えます。推演中の視界や記録の公開範囲は変わりません。風景は戦役終了時刻に合わせて黎明・白昼・夕焼・黒夜の四つから選ばれます。

黎明「覚醒」と夕焼「途絶」は初期のタイトル画面の描画処理を使い、白昼「氷海」と黒夜「再受信」は現在のメインメニューと同じ三次元シーンから描画します。目標・損害・操作ボタンと地図周囲の光も、終了時刻に合わせて変わります。地図上の陣営色は全時間帯で共通です。

「氷海」の遠景には双発機三機と、風にほどける飛行機雲が浮かびます。機影は既存の艦載機モデルをビルド時に投影し、空と一緒に一度だけ描画します。艦載機モデルの変更後は `node prototype/terrain/build-flight.mjs` で輪郭を更新できます。機影や「途絶」の傾いた鉄塔・煙は背景演出で、参戦部隊や実際の損害を示すものではありません。

背景比較用の単体 HTML を作る場合は、共有可能な終了済み演習の完全セーブを使います。通常版に比較メニューは表示されません。

`node prototype/terrain/preview-59.mjs Horizons.html finished-save.json --horizons`

## AMA 5.9.25　戦役結果とタイトルへの復帰

終局図では海岸線と地形の陰影を整え、戦役名の背景に極海の通信塔を描きました。「確定」で受像機の画面が一度閉じ、メインメニューに戻ります。演出は信号効果と入場演出の設定に従います。戦場を引き続き確認する場合は、右上の「×」か Esc で閉じてください。

## AMA 5.9.24　大規模交戦の再生と艦艇モデル

海・空・陸の一斉射撃を再生するとき、発射と着弾のタイミングを少しずつずらします。全景では似た弾道を代表線で示し、近接して発生する爆光の重なりを抑えます。接近すると個々の弾道と着弾を確認できます。名称は交戦中の部隊を優先して表示します。これらは再生時の処理に限り、命中や損害の判定は変わりません。

水中艦は潜水艦型の船体に、陸上艦は船体下部に履帯を備えた形状に変更しました。図鑑の装備配置は維持されます。

## AMA 5.9.23　遥望の弾道線と一斉射撃

戦闘再生で発射点から着弾点までの軌道を再び表示します。弾体を追いやすいように線を以前より薄くし、水中の区間は破線で描きます。

識別済みの水上艦同士の交戦では、自軍の発射数が記録されている場合に、同じ艦から同じ目標に向けて発射した通常の曲射弾やレーダー誘導弾を、種類ごとに数発にまとめて表示します。弾ごとに着弾の時刻をずらし、爆発や水柱が順に現れます。弾薬の消費量、命中数、損害の判定は変わりません。

## AMA 5.9.22　遥望の戦闘再生

砲撃の発射炎と煙、慣性弾の閃光、射線の収束、レーダーと数控誘導の進路修正を調整しました。水中では気泡と航跡を描き、航空魚雷は着水時に表現を切り替えます。

大型慣性弾は発射と翌ラウンドの再突入を別々に再生します。識別済みの弾体は上昇中も追跡でき、迎撃された場合は予定地点に爆発を表示しません。戦闘の判定とセーブ形式は従来通りです。

## AMA 5.9.21　地図操作と描画の負荷を軽減

地図の拡大・縮小や選択時に、投影と表示中のラベルを再利用します。各段階の更新時には、表示内容が変わらない自軍のマークと部隊一覧を保持します。遥望と戦闘再生では、モデルの位置や色などの変更範囲だけを転送します。保存時は確定済みの火災・浸水記録を再利用し、全履歴を保持します。

## AMA 5.9.20　視点移動と長期作戦

集中画面のドラッグとホイール操作中は、表示中の地図をまとめて動かし、操作が終わると指定した位置で細部を描き直します。遥望画面では機体・艦体の頂点処理を共有し、静止時の環境アニメーションの更新頻度を画質とは別に設定できます。長期作戦では各段階に必要な履歴だけを処理し、保存時には全履歴を保持します。

## AMA 5.9.19　大規模作戦の処理負荷を軽減

大部隊の選択と地図の拡大・縮小、編隊の編集、図鑑の検索で、変化のない情報の再描画や複製を削減しました。推演では変更されない装備定義を共有し、移動・攻撃の処理と保存の負荷を軽減しました。遠望では静止時の地形描画を再利用し、戦闘再生中の履歴と損害表示は内容の変化に合わせて更新します。

## AMA 5.9.18　白色天候と夜空

「オーロラ」「流星群」は黎明・夕焼・黒夜に、「満月」は黒夜に現れます。時間外は晴れとして扱い、設定自体は保存されます。局地天候の移動と残り時間はそのまま進みます。遠望と戦闘再生は同じ描画を使い、「3D 気象演出」で非表示にできます。これらの白色天候には追加の索敵・移動ペナルティはありません。

## AMA 5.9.17　遠望と戦闘再生の光と天候

作戦時刻に合わせて空の色、光の向き、海面の反射が分単位で変わります。時刻が進むのは従来どおり推演が進んだときです。昼夜の判定、索敵、戦闘の規則は変わりません。

雨と雪の流れ、霧、雷光、台風の渦、波頭を気象域に合わせて描きます。気象域が重なる場所は推演と同じ優先順位で決まります。左上には視点の中心の天候が表示されます。「3D 気象演出」をオフにしても時刻による光と天候表示は残ります。互換描画では霧と波を簡略化し、動きを減らす設定では稲光を止めます。

画面の検証にはローカル HTTP サーバーのルートを `AMA_URL`、Chromium を `CHROME_PATH` に指定し、`node prototype/baseline/check-climate.mjs` を実行します。WebGL 2 と互換描画の両方で時刻、重なった気象域、海面、ターン進行と戦闘再生を確認できます。

## AMA 5.9.16　軌道上の受信表示と集中モードの曲面

作戦編集から推演に移ると、地球の回転に合わせて左上に作戦日と時刻、右に作戦名が現れます。遠望画面のドット文字と淡い紫の走査線を使います。

集中モードでは、周辺の指令と小さなウィンドウを「球面の曲率」に合わせて投影します。投影前の面積が画面の半分以上のウィンドウは平面のままです。曲率を 0 にすると平面に戻せます。地図の座標と推演の規則は変わりません。

## AMA 5.9.15　見出し書体「水線」の適用範囲を拡大

作戦編集と図鑑、集中モードの指揮・航空・支援・編隊・部隊情報・戦闘一覧、終局図と戦役結果の見出しに「水線」を使用します。短い固定タイトルには OpenType の連結字形を使い、プレイヤーが入力する部隊名・作戦名や小見出しは通常の字形で表示します。表題用に 469 文字を収録しています。範囲外の文字は「薄明」と端末の書体で補います。ホーム画面、遠望モードと戦闘再生の映像には適用しません。

「水線」の生成方法は下記の 5.9.14 と同じです。`python scripts/check-suisen.py` で見出しの文字と連結字形を検査できます。ローカル HTTP サーバーのルートを `AMA_URL`、Chromium を `CHROME_PATH` に設定し、`node prototype/baseline/check-headings.mjs` で描画時の書体を、`node prototype/baseline/check-arrivals.mjs` で画面遷移を確認できます。

## AMA 5.9.14　見出し書体「水線」と「斜光」

編隊一覧・図鑑算子・航空管制盤・支援管制センターなどの見出しに、ロゴの太細と横画を取り入れた「水線」を使用します。大見出しだけで OpenType の `ss01` を有効にし、特定の語を一続きの字形に切り替えます。艦級名や追加先は通常の字形です。未収録の文字は「薄明」やシステム書体で補います。

単体 HTML の「書体比較」で、左上の書体名を押すと「水線」「斜光」「薄明」の順で切り替わります。比較用の操作はプレビュー限定です。新しい二書体は `scripts/suisen_*.py` の座標から描画します。fontTools を用意し `python scripts/build-suisen.py` で WOFF を再生成できます。OTF が必要な場合は `--otf 出力先ディレクトリ` を追加します。

## AMA 5.9.13　軌道上の砲火と見出し書体「薄明」

地球の常設夜景を取り除き、散発的な発射・再突入・着弾を表示します。雲と光はメインメニューと共通の `js/polar-field.js`、衛星は遠望のモデル部品と塗装、弾道・閃光は戦闘再生の描画を使用します。発射地点は演出専用で、推演データや乱数列を参照しません。衛星の再生成は `node prototype/terrain/build-orbiter.mjs` です。

見出しの「薄明」は同梱の AMA Deck Mincho をベースに、横画・字面・仮名の送りを調整し、数字や括弧、一部の漢字・片仮名を個別に描いた派生書体です。未収録の字は従来の明朝体に切り替わります。本文・操作・地図記号の書体は維持しています。OFL 1.1 の全文はフォント内と `tactical-map/mincho-subset.css` に収録されています。`python scripts/build-hakumei.py`（fontTools 4.61）で WOFF を再生成できます。単体フォントが必要な場合は `--otf 出力先.otf` を追加します。

単体 HTML では、メニューの「書体比較」から編隊一覧の左上で新旧の見出しを切り替えられます。「地球演出」は確認用の海峡演習に直接移動します。この二つのショートカットは配布版の操作には含まれません。

## AMA 5.9.12　編成算子と入場演出

編成・配置の左右の算子は不透明な地色に戻し、使用数を記号の横に表示します。
メインメニューから作戦編集や推演に入ると、海氷と通信塔の演出が流れます。編集画面で推演を開始・再開すると地球と人工衛星の映像に切り替わり、読み込みが終わるまで軌道上で待機します。設定の「入場演出」で短縮・オフに変更できます。クリックまたは Esc でもスキップできます。

地球の輪郭は同梱の Natural Earth 海岸線から生成しています。再生成は `node prototype/terrain/build-coast.mjs` で行えます。雲や明かりは演出用で、作戦データを参照しません。

## AMA 5.9.11　作戦編集・集中モードの操作画面（2026-12-23）

自定義モードの「作戦・地形・部隊・編隊・図鑑・推演」は従来の順序で使えます。地図の上に開く操作欄、航空管制盤、支援管制センターの文字と区切りを調整しました。画質を「性能優先」にすると背景のぼかしを省きます。

集中モードで「攻撃」から「編隊一括攻撃」を展開し、攻撃する編隊と単艦目標を選ぶと、主線に方位と距離、ほかの艦に細い破線を表示します。線は計画の目安です。保存時や結算時の判定は従来通りです。

## AMA 5.9.10　集中モードの表示調整（2026-12-23）

「集中 2D」で地図をドラッグすると、球面ディスプレイの揺れがよりはっきり伝わります。選択中の部隊を示す内外のリングを少し明るくしました。部隊名の横の三角を押すと、太めの明朝体で部隊の詳細を表示します。日付と時刻、天候と時間帯は2行に分けて表示します。

推演終了後に「終局図」を開きます。左の地図は終了時の観察陣営に固定されます。ドラッグとホイール、または矢印キーと＋／－で移動・拡大縮小できます。ダブルクリックで部隊位置、Home で全体を表示します。右側は陣営ごとに切り替えられます。「戦闘記録を開く」を閉じると同じ位置に戻ります。再表示は「作戦」から「戦役結果」を選びます。

損害は「喪失 - 大破」の順です。大破には沈没寸前の艦船、損傷の残る航空機、耐性を半分より多く失った陸軍、大破または沈没寸前の特殊部隊を含みます。施設は破壊・再建中の件数のみ表示します。

タイトル画面の項目を選ぶと、文字が一瞬揺れて切り替わります。システムで視差効果を減らすか、推演の「画質・演出」で「画面切替演出」をオフにするか演出の強さをゼロにすると、すぐに切り替わります。

「編集モード」では海景のまま行き先を選べます。作戦を開始・再開すると、流氷を抜けて通信塔に近づき、実際の作戦の「集中 2D」に移ります。クリック、タップ、Esc でスキップできます。「設定」の「推演開始時の演出」で標準、短縮、オフを選べます。演出用の海と塔は作戦データに含まれません。

「編集モード」から「作戦を再開」で直近の進行中の推演へ進みます。保存一覧と完全セーブの読み込みは「記録を開く」、初期配置は「作戦を編集」、操作とルールは「ルールブック」です。図鑑は右下にあります。単体 HTML の「海峡演習を開始」は編集モードの右下に表示します。

「設定」の言語は日本語、簡体字中国語、英語に対応します。資料の出典と任意の通信先は「著作権表記」で確認できます。ストーリーモードは準備中です。

「集中 2D」で指揮します。「遥望 3D」は観察専用です。左ドラッグで移動、右ドラッグで回転、ホイールで拡大・縮小します。右上の「集中に戻る」または Esc で戻ります。戦闘再生は遥望のみです。推演画面の「レイヤー」→「画質・演出」で表示負荷と演出の強さを調整してください。初期設定は標準画質です。端末ごとの表示設定は作戦データに含めません。

### 実行

Web 版はルートから HTTP で配信します。ローカル確認には `python -m http.server 8908 --bind 127.0.0.1` を実行し、ブラウザーで http://127.0.0.1:8908/ を開きます。既存のセーブを利用する際は同じブラウザー・オリジンを使うか、完全セーブ JSON を読み込んでください。

### ビルド

1. Node.js 24 でルートの `npm ci` と `npm test` を実行します。
2. `prototype/terrain` で `npm ci`、`npm run build`、`node --test *.test.js` を実行します。地形、推演、図鑑の描画モジュールを生成します。
3. 単体の体験版を必要とする場合は、ルートで `node prototype/terrain/preview-59.mjs` を実行します。演習用の配置とブラウザー内の独立したセーブ領域を使います。
4. デスクトップ版は公式 Electron v45.5.0 win32-x64 ZIP を用意し、ルートで `python prototype/desktop/package.py electron.zip AMA-Windows-x64.zip` を実行します。ハッシュ照合後、Web 版と同一のファイルを格納します。

計測条件と制限事項は docs/PERF-5.9.md、段階ごとの確認手順は docs/ACCEPTANCE-5.9.md を参照してください。
