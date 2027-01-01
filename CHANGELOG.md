# Changelog

## Unreleased

### Added

- Added separate OCR templates for the Chinese wide report and English player-details screenshot, with automatic layout selection and manual override.
- Added per-column OCR crops for the Chinese defensive stats that were previously omitted, and dedicated stat, weak-foot, height, leg-reach, and skill regions for the English layout.
- Added digit-only crops for the English stat-value columns, mapping recognized number boxes to rows by their vertical positions and reporting the 16 scored-stat read count.
- Added an on-demand PaddleOCR.js option using the browser SDK's English or Chinese PP-OCRv5 model, while keeping Tesseract selectable for comparison and fallback.
- Added a loopback-only local static server launcher and a clear PaddleOCR message for pages opened with `file://`.
- Improved weak-foot accuracy parsing across PaddleOCR line breaks, isolated ST-skill matching to the Skills region, added one-character OCR tolerance, and cleared stale skill selections before each extraction.
- Selects OCR language data based on the chosen screenshot template and retains whole-image recognition as a fallback.
- Added a bilingual, system-language-aware position landing page.
- Added separate GitHub Pages routes for all 11 positions: CF, SS, cut-in winger, crossing winger, AMF, CMF, DMF, offensive full-back, defensive full-back, CB, and GK.
- Moved the working Shadow Striker calculator to `positions/ss/index.html` and added a link back to the position list.
- Added position-specific placeholder pages for roles whose scoring weights are still being defined.
- Added English/Chinese switching to the position pages.
- Added OCR support for leg reach diameter as a recorded field; it is not included in the current SS score.

### Changed

- Updated wide report OCR to split and enlarge stat regions, and to prefer the final stat value when a progression bonus appears before it.
- Updated position links to point directly to each page's `index.html` for reliable local and GitHub Pages navigation.
- Clarified attribute aliases and the Shadow Striker scoring rules, including variable breakpoint `T`, direct ST skill points, weak-foot accuracy points, and height points.

### 未发布

#### 新增

- 为中文横版报告和英文球员详情截图添加独立 OCR 模板，支持自动判断和手动选择。
- 补上此前未分区读取的中文防守属性，并为英文布局单独截取属性列、惯用脚、身高、伸腿覆盖直径和技能区域。
- 英文模板改为单独识别两列属性数值框，并按数值框纵向位置对应属性行，同时提示 16 项计分属性的识别数量。
- 新增按需加载的 PaddleOCR.js 识别选项，按截图选择 PP-OCRv5 英文或中文模型；Tesseract 仍可切换作对照和备用。
- 添加仅监听本机的静态页面启动脚本；通过 `file://` 打开时会提示切换到 HTTP 地址使用 PaddleOCR。
- 加强非惯用脚精度的跨行识别；ST 技能只在技能区域匹配，并容忍单字符 OCR 错误；每次提取前清除上次残留的勾选。
- 按截图模板选择 OCR 语言，并保留整图识别作为备用选项。
- 新增根据系统语言默认显示的中英文位置导航页。
- 为 11 个位置建立独立的 GitHub Pages 页面入口：中锋、影锋、内切型边锋、传中型边锋、前腰、中前卫、后腰、进攻型边后卫、防守型边后卫、中后卫和守门员。
- 将可用的影锋评分器放到 `positions/ss/index.html`，并添加返回位置列表的入口。
- 为尚未确定评分权重的位置添加待配置页面。
- 位置页面支持英文和中文切换。
- 添加伸腿覆盖直径识别和记录；当前不计入影锋分数。

#### 修改

- 改进横版报告 OCR：分区放大识别；属性行含加点时优先提取最终卡面值。
- 位置卡片链接改为直接指向各自的 `index.html`，兼容本地预览和 GitHub Pages。
- 更新属性别名和影锋计分规则说明，包括可配置拐点 `T`、ST 技能直接加分、非惯用脚精度加分和身高加分。
