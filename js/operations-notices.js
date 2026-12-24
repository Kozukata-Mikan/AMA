// The title screen must not fetch credits, including in the standalone preview.
// Keep these entries in sync with terrain-geography.js and the desktop package.
export const notices = {
  en: [
    ['AMA artwork and data',
      'The title seascape, unit symbols, 3D models and combat effects are drawn in code. The scene at 80° S is fictional and does not show a saved operation or a surveyed location.'],
    ['Coastlines',
      'Made with Natural Earth. Includes simplified land data from Natural Earth 1:10m Land v5.1.1 (public domain), www.naturalearthdata.com.'],
    ['Place search · optional network access',
      'Searching for a place outside the presets and search history sends the query to geocoding-api.open-meteo.com. The Open-Meteo Geocoding API returns place names from GeoNames. Enter coordinates directly to skip this search.'],
    ['Elevation · optional network access',
      'Online elevation requests Mapzen / Tilezen Terrain Tiles (Terrarium) from s3.amazonaws.com using tile numbers for the selected area. The approximate mountain and flat terrain options work offline. Seabed depth is simulated.'],
    ['Catalog, operations and external sites',
      'Place searches and elevation requests do not transmit your catalog or saves. Check the provider of any imported data for attribution. The terrain editor lists data sources and licenses. References to www.w3.org in code identify namespaces such as SVG.'],
    ['Fonts',
      'The Waterline and Shako display glyphs were designed around the AMA logo. Other glyphs use Hakumei or system fonts. AMA Deck Mincho is a subset of Noto Serif CJK JP Bold (© 2017–2024 Adobe). AMA Hakumei adapts that subset with adjusted horizontal strokes and widths, redrawn numerals and symbols, and selected kanji and kana. The full SIL Open Font License 1.1 is included in tactical-map/mincho-subset.css.'],
    ['Graphics and runtime',
      '3D rendering uses Three.js r187 (MIT). The Windows build uses Electron and includes LICENSE, LICENSES.chromium.html and THREE-LICENSE.txt beside AMA.exe.'],
  ],
  ja: [
    ['AMA の画面と資料',
      'タイトルの海景、部隊の記号、立体模型、戦闘演出はプログラムで描画します。タイトルの南緯80度は演出上の風景です。実測地図や保存した作戦の位置を表示するものではありません。'],
    ['海岸線　／　同梱データ',
      'Made with Natural Earth 1:10m Land v5.1.1（Public domain）。www.naturalearthdata.com の陸地データを簡略化して収録しています。'],
    ['地名検索　／　任意の通信',
      'プリセットや検索履歴にない地名を検索すると、検索語を geocoding-api.open-meteo.com に送ります。Open-Meteo Geocoding API が GeoNames の地名情報を返します。座標を直接入力すれば検索は不要です。'],
    ['標高　／　任意の通信',
      'オンライン高程を選ぶと、対象範囲のタイル番号を使い、s3.amazonaws.com から Mapzen / Tilezen Terrain Tiles（Terrarium）を取得します。近似山地・平坦では取得しません。海底は指定した仮の深さです。'],
    ['図鑑・作戦と外部サイト',
      '地名検索と標高取得の際に、図鑑やセーブデータは送信しません。インポートした資料の出典は各資料の提供元をご確認ください。地形編集の「資料の出典とライセンス」には参照先を掲載しています。コード内の www.w3.org は SVG などの名前空間を示します。'],
    ['同梱フォント',
      '見出しの「水線」と比較用の「斜光」は、AMA のロゴから設計した専用字形です。未収録の文字には薄明や端末の書体を使います。AMA Deck Mincho は Noto Serif CJK JP Bold（© 2017–2024 Adobe）のサブセットです。見出し用の AMA Hakumei（薄明）は、このサブセットをもとに横画と字幅を調整し、数字・記号と一部の漢字・仮名を描き直した派生書体です。SIL Open Font License 1.1 の全文は tactical-map/mincho-subset.css に収録しています。'],
    ['描画と実行環境',
      '3D 描画には Three.js r187（MIT）を使用しています。Windows 版は Electron を使用し、AMA.exe と同じフォルダーに LICENSE、LICENSES.chromium.html、THREE-LICENSE.txt を同梱しています。'],
  ],
  zh: [
    ['AMA 画面与资料',
      '标题海景、单位标识、立体模型和战斗特效均由程序绘制。标题中的南纬 80° 是艺术场景，不代表实测地图或当前存档的位置。'],
    ['海岸线　／　内置数据',
      'Made with Natural Earth 1:10m Land v5.1.1（公有领域）。随包提供的海岸线由 www.naturalearthdata.com 的陆地数据简化而来。'],
    ['地名搜索　／　可选联网',
      '搜索预设和缓存中没有的地名时，系统将搜索词发送至 geocoding-api.open-meteo.com，由 Open-Meteo Geocoding API 返回 GeoNames 地名数据。直接输入坐标可跳过搜索。'],
    ['高程　／　可选联网',
      '选择在线高程时，系统按所选区域的瓦片编号从 s3.amazonaws.com 获取 Mapzen / Tilezen Terrain Tiles（Terrarium）。选择近似山地或平坦地形可跳过下载。海底采用自行设定的模拟深度。'],
    ['图鉴、作战与外部网站',
      '地名搜索和高程下载均不上传图鉴或存档。自行导入的资料请查阅提供者的来源说明。地形编辑器的「資料の出典とライセンス」列有参考链接。代码中的 www.w3.org 用于标识 SVG 等命名空间。'],
    ['内置字体',
      '标题字「水線」和对比用的「斜光」按 AMA 标志重新绘制。未收录的字使用薄明或系统字体。AMA Deck Mincho 是 Noto Serif CJK JP Bold（© 2017–2024 Adobe）的字体子集。标题字 AMA Hakumei（薄明）由这一子集改制，调整了横画和字宽，重新绘制了数字、标点及部分汉字、假名。SIL Open Font License 1.1 全文收录于 tactical-map/mincho-subset.css。'],
    ['渲染与运行环境',
      '三维渲染使用 Three.js r187（MIT）。Windows 版使用 Electron，相关许可文件 LICENSE、LICENSES.chromium.html 和 THREE-LICENSE.txt 位于 AMA.exe 所在目录。'],
  ],
};

// Included here for the offline HTML, where the separate reference page is unavailable.
export const terrainCredits = `Mapzen / Tilezen; USGS: 3DEP (NED), GMTED2010, SRTM.
ArcticDEM: DEM(s) were created from DigitalGlobe, Inc., imagery and funded under National Science Foundation awards 1043681, 1559691, and 1542736.
Australia: © Commonwealth of Australia (Geoscience Australia) 2017.
Austria: © offene Daten Österreichs – Digitales Geländemodell (DGM) Österreich.
Canada: Contains information licensed under the Open Government Licence – Canada.
Europe: Produced using Copernicus data and information funded by the European Union – EU-DEM layers.
ETOPO1: U.S. National Oceanic and Atmospheric Administration.
Mexico: INEGI, Continental relief, 2016.
New Zealand: Copyright 2011 Crown copyright (c) Land Information New Zealand and the New Zealand Government. All rights reserved.
Norway: © Kartverket.
United Kingdom: © Environment Agency copyright and/or database right 2015. All rights reserved.
United States 3DEP and global GMTED2010 / SRTM: courtesy of the U.S. Geological Survey.`;

export const licenseText = `The MIT License

Copyright © 2010-2026 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
`;
