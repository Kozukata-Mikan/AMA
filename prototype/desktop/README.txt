AMA 5.9.30 Beta R4.14 · Windows x64

完整包（Windows-x64）可独立运行。解压整个 AMA 文件夹后，双击 AMA.exe。
覆盖包（Windows-Update）适用于 5.9.30 Beta R4.6、R4.7（含海图对位补丁）、R4.7 Rev.2、R4.8、R4.9、R4.10、R4.11、R4.12 及 R4.13 Windows x64 完整版，可直接覆盖更新。
先退出 AMA。假设你原来运行的是 D:\Games\AMA\AMA.exe，把覆盖包解压到 D:\Games，合并 AMA 文件夹并替换同名文件。
如果旧文件夹改过名，可先在其他位置解压覆盖包，再把里面 AMA 文件夹中的全部内容复制到原 AMA.exe 所在目录。不要多套一层 AMA。
打开原来的 AMA.exe，主菜单版本应为 5.9.30 Beta R4.14。存档仍在 %APPDATA%\AMA-Desktop。覆盖不会删除另存的文件。
若曾手动改过程序文件或图鉴数据，请先备份这些改动。若缺少运行文件，使用完整包。

Windows x64 版の Beta R4.6、R4.7（Rev.2 を含む）、R4.8、R4.9、R4.10、R4.11、R4.12、R4.13 から更新する場合は、AMA を終了し、更新用 ZIP の AMA フォルダーの中身を既存の AMA.exe と同じ場所に上書きコピーしてください。AMA.exe を起動し、メインメニューに Beta R4.14 と表示されることを確認してください。

To update Beta R4.6, R4.7 (including Rev.2), R4.8, R4.9, R4.10, R4.11, R4.12 or R4.13 on Windows x64, quit AMA and copy the contents of the update’s AMA folder into the folder containing AMA.exe. Replace matching files, then launch the same AMA.exe and check that the main menu shows Beta R4.14.

R4.14 更新

- 自定义模式保留蓝色玻璃、原有编辑布局与快捷操作。顶部工具栏、六个分页、折叠区、编成与部署、图层和单位卡增加短促的交互反馈，页签沿用暖金色指示线。
- 鼠标经过单位或名称时，地图上对应图标短暂提亮。画笔、拖拽和批量部署期间暂停此提示。远空星光仅出现在网格外。
- 「图层 → 画质与演出」可以单独关闭编辑动效。远空星光开关与专注模式共用，不写入作战存档。系统开启减弱动态效果时精简过渡，低画质时星光静止。
- 优化密集单位和文字重绘、批量修改、编队筛选、阵形拖动与范围校验。推演规则及存档格式保持不变。

カスタムモードの青いガラス調の画面に、タブやユニットカードの切り替え演出を追加しました。レイヤー設定で編集画面の動きと遠景の星明かりを切り替えられます。星明かりの設定は集中モードと共通です。大部隊の表示と陣形編集の処理を軽くしました。

The custom editor keeps its blue glass panels and adds brief transitions, a linked hover highlight and stars outside the chart. Editor motion has its own layer setting. Distant stars share a setting with the focus view. Large formations, batch edits and chart labels now require less work. Save formats and simulation rules are unchanged.

R4.13 更新

- 专注模式的顶部工具、命令栏、阶段切换、玻璃弹窗和单位卡加入短动效。鼠标划过单位或名称时，图标短暂提亮，光晕加宽。点击选择和下达命令的方式保持不变。
- 交战开始、镜头切换和战果确认采用连贯的入场与收束演出。保留战斗记录、重播和跳过。推演规则不变。
- 海图外的远空星光随拖动轻微偏移，偶尔有一颗星缓慢亮起、熄灭。可在「图层 → 画质与演出」关闭。低画质或系统减弱动态效果时保持静态。
- 复用单位标签与卡片纹样，按需绘制航迹和空中舰投影，减少大地图和密集交战中的重复计算。

集中モードの操作パネル、確認画面、ユニットカード、交戦の開始・結果表示の演出を調整しました。ユニット名にポインターを重ねると、対応するアイコンが短く光ります。海図の外の星明かりはレイヤー設定でオフにできます。

The focus view adds short transitions to its controls, dialogs, unit cards and engagement screens. Hover over a unit or its name to highlight the icon. Distant stars can be turned off in layer settings. The simulation rules are unchanged.

R4.12 更新

专注模式的动态海图响应实际航线和已观测的命中。可在「图层 → 画质与演出」中调节。单位选中样式保持不变。

同一空战命令下的可见小队会同时入镜。开火和自卫顺序跟随已结算的机动对决。战斗记录可以回看单次交锋。新增陆地命中、建筑坍塌、舰船沉没和坠落演出。修复被击沉的单位在命中前就消失的问题。优化密集齐射、烟迹和大编队回放。存档格式和伤害结算规则保持不变。

集中モードの海図に航跡と観測済みの着弾を表示します。「レイヤー」の画質設定から調整できます。同じ空戦命令に参加した小隊の交差、機動対決と自衛射撃を再現します。艦艇の沈没、墜落、建物の倒壊を調整し、命中前に艦体が消える不具合を修正しました。大規模な交戦の描画負荷を軽減しました。

Focus mode shows wakes and observed impacts on the chart. Adjust the effect under Layers. Squadrons in the same air combat order share a sequence, with maneuver outcomes and defensive fire drawn from the resolved combat log. The replay now shows sinking, crashes and structural collapse in stages. Vessels remain visible before the fatal hit. Rendering work is reduced during large engagements.

R4.11 更新

自定义模式的弹窗采用无框蓝色玻璃，保留暖金标题和阵营识别色。中、日、英文字沿用专注模式的低清方角字，数字保持像素字。原有的布局、操作方式和专注模式配色保持不变。

カスタムモードのパネルを枠のない青いすりガラス調に変更しました。見出しは淡い金色で、陣営ごとの色分けも維持しています。日本語・中国語・英語の書体は集中モードと同じ低解像度の角文字に揃え、数字はドット表示のままです。レイアウトや操作方法、集中モードの配色は変わりません。

Custom mode panels now use borderless blue glass with warm gold headings and distinct team colors. They share Focus mode’s low-resolution lettering for Chinese, Japanese and English, with pixel digits. Layout, controls and Focus mode colors are unchanged.

R4.10 更新

专注模式的弹窗改用低清方角字，中文、日文和英文共用同一种显示风格，数字沿用像素字。进行、移动、攻击、部队、编队、支援、资料等面板的控件采用航空管制的玻璃样式，保留原有操作和状态配色。

集中モードの各パネルでは、日本語・中国語・英語の文字を低解像度の角ばった書体に変更しました。数字は従来のドット表示のままです。ボタンや入力欄には航空管制盤と同じ半透明のデザインを採用しました。操作手順は変わりません。

Focus mode panels now use low-resolution, square-cut lettering in Chinese, Japanese and English. Numbers retain their pixel font. Buttons and fields follow the flight deck’s translucent styling, with the existing controls and status colors preserved.

R4.9 更新

航空管制按实际装备显示起降区。点击细框编号切换跑道，也能把已整备的机队拖到对应编号上。切换时保留操作架数和选择。支援管制中心沿用航空的暖金标题，新增十字标志。
攻击面板用图标表示可用、已使用、射界外等状态。悬停或用键盘聚焦可查看原因。专注模式加入友方和中立单位的选中动效，细化地形和昼夜光照。遥望海面微光可在「图层 → 画质与演出」中开关，性能优先模式下停用。

航空管制盤では、番号を選んで発着場所を切り替えたり、整備済みの機体を番号にドラッグしたりできます。支援管制センターの見出しに十字のマークを追加しました。攻撃装備の状態はアイコンにカーソルを合わせて確認できます。海図の地形と時間帯ごとの光を調整し、地図レイヤーの画質設定に遥望時の海面のきらめきを追加しました。

Select a numbered tab to view one flight lane or drop a prepared group onto its number. Support now shares the gold aviation heading and has its own cross emblem. Hover over a weapon status icon or focus it with the keyboard for details. The chart shows new selection cues, relief shading and daylight transitions. You can turn off sea glints in the map layer graphics settings.

R4.8 更新

暖金色 HIT 表示本次序有交战，银蓝色 NONE 表示无交战。连续结算的空次序共用短提示。遥望回放底栏使用像素图标、分段进度条和章节标记，快捷键与操作方式不变。优化多单位结算、编队显示和回放绘制，保留 R4.7 Rev.2 的海图对位与航空机飞行。

交戦がある場合は金色の HIT、ない場合は青みがかった白の NONE を表示します。再生バーにブラウン管風の目盛りとドット絵のボタンを採用しました。大規模戦闘の処理と再生を軽くし、従来の操作方法を維持しています。

Warm gold HIT indicates an engagement. Silver-blue NONE indicates an empty order. Replay controls use pixel icons and a segmented CRT-style progress bar. Large orders, formation updates and replay rendering have been optimized. Keyboard shortcuts, recorded positions and aircraft motion are unchanged.

R4.7 更新

Rev.2 · 海图对位与独立飞行
交战开场沿用海图方向与记录中的单位位置。岸线取自交战区域的地形。自动运镜和手动观察时，已识别且在空中的固定翼飞机会沿航向小幅前移、侧倾，旋翼机轻微悬停。按 V 切到海图全景可核对记录坐标。飞行动作只用于回放，不改变战斗结算和存档。

戦闘開始時は海図と同じ向きで記録位置を表示します。飛行中の固定翼機はわずかに前進し、回転翼機はホバリングします。V キーで海図全景に切り替えると記録位置を確認できます。演出は戦闘結果やセーブデータに影響しません。

The opening view matches the chart orientation and recorded positions. Identified airborne aircraft move subtly in auto and manual views. Press V for a static chart view. Flight animation affects playback only.

次序结算出现 HIT 后，镜头自动移到第一场交战。可播放、切换或关闭对阵页。回到海图后，可从罗盘下方重新进入。战果页按层显示剪影，集群使用最多六段的余量标记。选择剪影可查该单位的战斗记录，选择记录可回看对应片段。
播放中按空格暂停或继续，按 V 切换视角，按 L 查看战斗记录，按 M 切换声音。拖动或滚轮可手动调整镜头。Esc 先关闭记录，播放时跳到战果，在对阵或战果页返回海图。
大型交战分段取景，按画面负载调整远处模型与粒子细节。复用水花素材，按需加载记录。回放只使用观察方可见信息，沿用原有结算规则。

交戦通知の後、最初の交戦地点に移動します。対戦画面で再生・切り替え・終了を選べます。戦果画面ではシルエットから部隊別の戦闘記録を開き、該当場面を再生できます。大規模戦では遠景の描画負荷を抑えました。

After HIT, the chart moves to the first engagement. Play, switch or return to the chart. Select a silhouette on the results screen to filter the combat log, then select a record to review the shot. Large engagements use staged camera cuts and lighter rendering of distant units. Space pauses, V switches views, L opens the log and M toggles audio.

R4.6 更新

专注模式的海图增加弯曲与远近透视。沿用原来的仪表弧度、布局和拖动手感。海图、射界、航线与单位使用同一投影，地图点选和滚轮缩放同步校正。可通过原有的球面曲率设置调节强度，调至 0 恢复平面海图。

集中モードの海図に湾曲と遠近感を加えました。計器の配置や動きは従来どおりです。「球面の曲率」を 0 にすると平面表示に戻ります。

The focus chart gains curvature and perspective. Instruments retain their existing layout and motion. Set the existing curvature control to zero for a flat chart.

R4.5 更新

• 战斗回放取消预绘弹道。电磁炮与射线产生压力波，雷达和数控武器留下扩散的白烟，普通平射与抛射使用短白迹。大型惯性武器发射时产生气浪，升空后喷出尾焰。普通惯性武器不留尾迹，水下航迹保持原样。
• 普通射线和高热射线采用 03 节奏。提前贯通，持续照射，命中后收束。保留 02 爆炸、命中判定和存档格式。
• 复用尾烟采样点和颜色，减少密集齐射与兼容渲染的重复计算。入场动画右下角的跳过按钮恢复原有半透明样式。

戦闘リプレイの軌道の事前表示を廃止し、誘導方式ごとに航跡や衝撃波を描くようにしました。通常・高熱の両ビームは照射時間を延ばし、着弾後に余光が消えます。斉射時の描画負荷を軽減し、演出中のスキップボタンを元の半透明表示に戻しました。

Replays now show weapon-specific trails and pressure waves as shots travel. Both beams fire sooner and hold until impact. Repeated smoke samples and colours are reused during salvos. The original translucent skip control is back. Hit resolution and save data are unchanged.

R4.4 更新

• 优化大地图平移和缩放。自定义模式复用视野重叠区域的地形和未变化的单位图标。推演模式减少视野刷新时的地形数据传输。
• 改善密集编队的地图标注、编队管制多选、图层调整和部队状态列表的响应速度。
• 减少遥望与战斗回放中的重复绘制。保留 02 爆炸时序、无框玻璃和拖动动效。推演规则与存档格式保持不变。

広いマップの移動と拡大・縮小、多数のユニットを含む編隊の選択や表示を軽くしました。望遠表示と戦闘リプレイで重複する描画を削減しました。爆発のタイミング、パネルの表示効果、戦闘判定、セーブデータの形式は従来どおりです。

Large maps reuse terrain samples during panning and zooming. The editor keeps unchanged unit symbols, and the formation board updates only affected selections. The 3D viewer and battle replay skip redundant drawing. Explosion timing, glass effects, simulation rules and save formats are unchanged.

R4.3 更新

• 专注模式和自定义模式的弹窗改用无框半透明玻璃。功能面板呈暖白色，单位卡按阵营着色。专注模式保留弧面侧栏和展开动画。
• 拖动地图时，玻璃后的画面暂时变清晰，松手后恢复磨砂效果。按钮操作、推演规则和存档位置保持不变。

推演モードと作戦エディターのパネルを、縁取りのない半透明のガラス調に変更しました。操作パネルには温かみのある白を、ユニットカードには各陣営の色を使っています。地図をドラッグしている間はパネルの背景が鮮明になり、指を離すと再びぼかしがかかります。操作方法、戦闘判定、セーブデータの保存先は従来どおりです。

The simulation and operation editor now use borderless, translucent panels. Controls sit on warm white glass, and unit cards take on their faction’s color. The map behind the panels clears while you drag it and softens again on release. Controls, simulation rules and the save location are unchanged.

R4.2 更新

• 在专注模式拖动地图时，顶部方位刻度滚动，中央指针指示视野移动的方向。地图向左拖，视野就向右移动。松开后保留最后的读数，地图投影和单位朝向不变。
• 主地图的常驻控件保留透明背景。表盘刻度、DAY 和时钟采用像素字，天气、阶段与菜单使用原有字体。
• 弧面侧栏与功能面板用暖白色断角边框，单位卡边框沿用阵营色。短读数和操作项采用像素字，长说明保留原字体。
• 遥望回放采用新版命中特效。命中时先出现亮闪和向外飞散的火花，火光回落后余烟逐渐散去。耗弹、伤害与战斗判定保持不变。

R4.1 更新

• 专注模式保留球面面板和紫色「遥望 3D」。舰名只列一次，读数采用等宽数字。起火为橙色，进水为蓝色。自定义模式沿用同一套字形与读数层级。
• 点单位卡中的剪影可切换图鉴视图。剪影取自图鉴模型，创建时在后台生成，旧存档首次使用时补齐。点「遥望」查看当时可见的单位和损伤，再点「资料」返回。
• 指定敌方目标可查看能攻击的我方单位或编队，选择友方支援对象可查看支援范围与可用单位。候选标记不会自动下达命令。
• 探测难度为 S 的航空机采用隐形切面。飞翼、旋翼保留构型，其他 S 级机优先采用隐形构型。
• 穿深为 0 的抛射、平射、雷达和数控武器改用小弹体短促三连射。命中时快速扩散的火花逐段熄灭，热焰和烟气随后上升。仅改变表现，不改变耗弹、伤害和战斗判定。

专注模式的 None 和金色 hit 共用单层弧形边框。切换交战时，运镜按距离和缩放幅度调整到约 0.9–1.6 秒，靠近目标时减速。
新增工兵，沿用步兵通行规则。两栖步兵在遥望和图鉴中使用船型履带战车。原骑兵战车改名为侦察战车，保留既有战役目标与单位编号。

解压整个文件夹，运行 AMA.exe。在「設定 → 言語」选择简体中文，编辑器、推演、图鉴和规则书也会切换。自定义名称和备注保留原文。
Extract the entire folder and run AMA.exe. Select 設定 → 言語 → English for menus, the operation editor, simulation, catalog and rulebook. Custom names and notes are preserved.
主菜单 → 设置 → 画质，选择性能优先、标准或高画质。Windows 会记住本机的选择。
选择「运行帧率测试」后，海峡演习会自动测试专注缩放、平移和遥望环视，约需 16 秒。请保持窗口可见且大小不变。按 Esc 可停止。
测试用的是临时战场，不会占用存档。对比不同画质时请保持窗口尺寸一致。结果页可导出 JSON，文件名含桌面版本和画质。
設定 → 画質で画質を選び、「フレームレートを測定」を押します。測定中はウィンドウのサイズを変えないでください。セーブデータには影響しません。
Settings → Graphics Quality → Run frame rate test. Keep the window visible at a fixed size. Esc stops the test. You can save the results as JSON. Your campaign saves are untouched.

次序结算后，金色 hit 表示本次序有可见交战，即使全部未命中也会显示。没有可见交战时显示 None。点击地图或遥望窗口顶部的数字，展开本次序的交战列表。达到 8 场时可按编号或单位名搜索。按 Esc 收起列表，再按 Esc 返回地图。进入下一次序后清除旧回放，PAS 不显示切换控件。
次序の処理後、観察できる交戦があれば金色の「hit」、なければ「None」が点灯します。「hit」は命中の判定ではありません。地図と再生画面の上部にある数字を押すと、その次序の交戦を一覧から選べます。8 件以上なら番号や部隊名で検索できます。Esc で一覧を閉じ、再生中に Esc を押すと地図に戻ります。次の次序に進むと前の映像は消去されます。PAS では切替ボタンは表示されません。
After each numbered order, gold “hit” means you observed an engagement, even if every shot missed. “None” means no engagement was visible. Select the counter above the map or replay to pick an engagement from that order. For eight or more, search by number or unit name. Esc closes the list, then returns to the map. Moving on clears the recording. Controls are hidden during PAS.

遥望与图鉴按探测、机动性、武器和设施类型区分模型。战斗播放更新强射线、电磁炮、雷达及数控轨迹，并按穿深分档表现开火震动。战斗判定、存档位置不变。
遥望と図鑑の艦船・航空機・施設モデルを更新しました。強力な射線、電磁砲、誘導弾の軌跡、発射時の揺れを調整しました。戦闘判定と保存先は従来どおりです。
Updated 3D models, high-power rays, railguns, radar and computer-guided flight paths, and recoil by penetration class. Combat rules and the save location are unchanged.

快速开始演习（双方均手动操作） / Quick start (manual control of both sides)
编辑模式 → 打开记录 → 开始海峡演习 / Edit Mode → Open Records → Start Strait Exercise
5.9.30 Beta R3 · 专注模式减少连续缩放和平移时的重复绘制。沿用正式版存档。独立镜头测试版的战役可通过完整存档导入。
5.9.30 · 修复连续绘制后立即保存地图可能遗漏笔画、损坏回合记录妨碍恢复的问题。跨版本测试前请导出完整存档。
5.9.29 · 修复自定义模式贴岸浅海与河川断缝，新增地形笔刷预览、直线描绘和设施地表检查。
5.9.28 · 优化专注模式的弹窗响应，复用玻璃渐变，保留实时模糊和曲面效果。改进大编队的列表、支援筛选及航空管制盘的重复打开。
5.9.27 · 修复作战编辑、推演加载时旧界面闪现。优化专注模式的部队、编队、支援管制及航空管制切换，保留曲面、模糊和淡入效果。
5.9.26 · 终局图显示三方最终位置。背景、任务与损失列表按结算时刻切换为「覚醒」「氷海」「途絶」「再受信」。白昼的机群和夕烧的断塔是背景演出。
5.9.25 · 更新战役终局图与结算页。点击「確定」经电视切屏返回主菜单。点击右上角 × 或按 Esc 可留在战场复盘。
5.9.24 · 遥望的大规模齐射采用错峰发射与着弹。全景合并近似轨道及相邻爆光，放大后可查看各条弹道。更新水下舰与履带式陆上舰模型。
5.9.23 · 遥望回放恢复完整的淡色弹道线，水下段用虚线。双方水面舰均已识别时，按己方发射记录分组显示抛射弹和雷达制导弹，每组用少量弹体表现先后着弹的效果。耗弹、命中和损伤结算保持不变。
5.9.22 · 遥望战斗回放更新。大型惯性弹分别显示发射和次回合再入，支持弹体跟拍、入水尾流与射线蓄力。
5.9.21 · 减少地图缩放、单位选择、回合刷新与遥望运镜时的重复计算。
5.9.20 · 优化专注模式平移与滚轮缩放、遥望画面更新和长程战役历史读写。
5.9.19 · 大型战役性能更新，优化编队、图鉴、地图、回合结算、存档、遥望与战斗播放。
5.9.18 · 新增白色天气「极光」「流星雨」「满月」。极光与流星雨在黎明、夕烧和黑夜出现，满月仅在黑夜出现。其余时段按晴天处理，存档保留天气设置。
5.9.17 · 遥望与战斗回放按战役时刻计算光照。局部天气控制雨雪、雾层、雷光与海浪，兼容渲染也有简化演出。关闭气象演出仍保留昼夜和天气读数。
5.9.16 · 地球转场显示战役名与推演时刻，加入淡紫色扫描线。专注模式的指令栏、阶段栏和小窗口跟随球面曲率，达到半屏的窗口保持平面。
5.9.15 · 将「水線」扩展到作战编辑、图鉴、推演指挥、管制窗口和战役结算的标题。保留主菜单、遥望与播放画面的排字。
5.9.14 · 编队、图鉴算子和管制窗口采用新标题字体「水線」。大标题启用连写，舰级名和追加先保留独立字形。
5.9.13 · 地球转场沿用极地天空、遥望模型与战斗弹道，交火为虚构演出。编辑及指挥窗口标题使用内置日文字体「薄明」。
5.9.12 · 编成算子恢复实色底。主菜单进入作战编辑、继续推演时播放极地开场。编辑页启动或恢复推演时使用地球转场。可用 Esc、点击跳过，或在设置里缩短、关闭。
5.9.11 · 2026-12-23 · 保留原有六类编辑入口。调整编辑、推演侧栏、航空和支援管制盘的分栏与字体。在编队一括攻击中选择单舰目标可预览带方位、距离的虚线。
5.9.10 · 2026-12-23 · 专注模式下，拖动地图时的球面晃动更明显，选中单位的内外环略微提亮。点击名称旁的小三角可查看单位卡。日期、时间与天气分两行显示。
5.9.9 · 结算页左侧为战场终局图，拖动平移，滚轮缩放，双击回到部队。右侧按阵营列出任务和损害。1-1 表示损失 1 个、重损 1 个，建筑只列损失数。关闭完整战斗记录可回到结算。
5.9.8 · 主菜单与编辑菜单切换时，文字会短暂错位并重新显现。系统减少动态效果、关闭信号切换或演出强度归零均可停用该效果。
5.9.7 · 南纬 80° 的海面和通信塔延续到推演入场。选择「編集モード」时仍在菜单。开始或恢复进行中的推演才播放，点击画面或按 Esc 可跳过。「設定」中可把「推演開始時の演出」改为短缩或关闭。遥望及战斗回放的天光和水面随时段及天气变化。
5.9.6 · 主菜单为南纬 80° 海景。「設定」可切换首页和编辑菜单为简体中文或日文，其余工作界面为日文。图鉴入口在右下角。
「編集モード」下的「作戦を再開」直达最近仍在进行的推演。「記録を開く」查看存档、导入完整推演 JSON。「作戦を編集」进入作战编辑器。「ルールブック」查看规则书。「ゲームを終了」确认后关闭所有 AMA 窗口，请先保存。
5.9.5 · 遥望模式采用独立观察镜头、电视受像效果与点阵字幕。战斗回放保留播放控制及战况记录。
5.9.4 · 遥望地图、战斗回放和图鉴共用参数化舰船、航空机与陆军模型。海雾涂装、石墨金属与黄昏斜光。命中时分层呈现放射火花、冲击波和滞留烟尘。
先解压整个文件夹，然后双击 AMA.exe。首页进入作战编辑器，可从已有作战或导入的作战 JSON 开始推演。菜单 AMA 可打开新窗口或独立地形编辑器。
推演仅在「集中 2D」下达指令。点击「遥望 3D」进入观察画面，左拖平移、右拖旋转、滚轮缩放、空格复位，右上角「集中に戻る」或 Esc 返回。战斗播放集统一使用三维视角。画质档位在主菜单的「设置」中调整。遥望滤镜、兼容渲染和环境刷新频率仍在推演的显示选项中。
自定义「時間と天候」→「局地天候・移動」添加天气区并保存。推演右上「気象予報」可查看未来六小时，关闭气象图或三维特效不影响规则。
存档保存在当前 Windows 用户的应用数据目录 AMA-Desktop。关闭程序后使用同一个 Windows 账户打开即可继续。与浏览器版互通请使用完整推演存档 JSON 的导出和导入。
推演操作 · 左键选中己方单位，右键点击地图或单位查看当前阶段的指令。攻击目标和爆心选好后，请在攻击面板保存。底栏阶段名打开对应工具，右下角按钮推进。连续结算仅处理攻击阶段，遇到交战暂停。按 Esc 可关闭菜单、退出纯地图或收起侧栏。
3.6.0 · 自律行动会综合交战距离、射界、已分配火力、损伤和补给需求。航空任务会估算返航余量，PAS 优先考虑空中威胁。
3.5.1 · 陆军新增七种兵种标识，城镇、城市、要塞都市分别显示住宅、楼群和城门。
3.5.0 · 陆军图鉴的「練度」可多选。远距离首次发现仅显示种类，同回合第二个单位确认或下一回合连续观测后显示详情。失联后重新确认。
3.4.3 · 自定义模式选择「編成・配置」后可用 Ctrl 和 Shift 多选候补名。「一括配置」预览未部署成员，滚轮旋转，Shift 微调，左键锁定位置，右键取消。核对位置后按「配置を確定」。作战检查在「確認」。Ctrl+Z / Ctrl+Y 撤销和重做当前编辑会话内的操作，切换作战会清空历史。
双击地图单位或点击「詳細」打开卡片。拖动标题栏移动，拖动右下角调整大小。打开其他单位可并排查看。自定义图鉴右键候补名可比较模板。Ctrl+F 搜索单位和编队。XYZ 采用地图坐标和实际高度，不受地形显示倍率影响。
地图「レイヤー」可锁定战略、战役、战术、详细层级。点击编队标识查看成员，双击展开当地分队，右键打开编队操作。推演移动阶段拖动编队按显示中的所属单位整体移动，含远处的同编队成员，隐藏或禁止选择的单位除外。四个自定义显示方案按编辑器和推演分别保存。
