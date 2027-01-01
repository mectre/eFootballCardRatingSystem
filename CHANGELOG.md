# Changelog

## Unreleased

### Added

- Added separate OCR templates for the Chinese wide report and English player-details screenshot, with automatic layout selection and manual override.
- Added PaddleOCR-only recognition with the browser SDK's English or Chinese PP-OCRv5 model, using separate screenshot layouts and retaining whole-image recognition as a fallback.
- Added dedicated crops for all 26 stat value boxes across the attacking, defending/goalkeeping, and physical columns in English and Chinese layouts. Chinese and English defensive row orders are mapped separately, and the crops exclude red progression bonuses.
- Added a loopback-only local static server launcher and a clear PaddleOCR message for pages opened with `file://`.
- Improved weak-foot accuracy parsing across PaddleOCR line breaks, isolated ST-skill matching to the Skills region, added one-character OCR tolerance, and cleared stale skill selections before each extraction.
- Added a bilingual, system-language-aware position landing page.
- Added separate GitHub Pages routes for all 11 positions: CF, SS, cut-in winger, crossing winger, AMF, CMF, DMF, offensive full-back, defensive full-back, CB, and GK.
- Moved the working Shadow Striker calculator to `positions/ss/index.html` and added a link back to the position list.
- Added position-specific placeholder pages for roles whose scoring weights are still being defined.
- Added English/Chinese switching to the position pages.
- Added OCR support for leg reach diameter as a recorded field; it is not included in the current SS score.

### Changed

- Updated OCR to read all attacking, defending/goalkeeping, and physical numeric value boxes directly and ignore red progression bonuses to their left, so fields can be reused by future position calculators.
- Updated position links to point directly to each page's `index.html` for reliable local and GitHub Pages navigation.
- Clarified attribute aliases and the Shadow Striker scoring rules, including variable breakpoint `T`, direct ST skill points, weak-foot accuracy points, and height points.

### 未发布

#### 新增

- 仅保留 PaddleOCR 识别，使用官方浏览器 SDK 按截图布局选择 PP-OCRv5 英文或中文模型，并保留整图识别备用模式。
- 为中英文布局的进攻、防守/门将、力量三列共 26 项属性分别截取数值框；分别处理中英文防守属性顺序，并排除红色加点。
- 添加仅监听本机的静态页面启动脚本；通过 `file://` 打开时会提示切换到 HTTP 地址使用 PaddleOCR。
- 加强非惯用脚精度的跨行识别；ST 技能只在技能区域匹配，并容忍单字符 OCR 错误；每次提取前清除上次残留的勾选。
- 新增根据系统语言默认显示的中英文位置导航页。
- 为 11 个位置建立独立的 GitHub Pages 页面入口：中锋、影锋、内切型边锋、传中型边锋、前腰、中前卫、后腰、进攻型边后卫、防守型边后卫、中后卫和守门员。
- 将可用的影锋评分器放到 `positions/ss/index.html`，并添加返回位置列表的入口。
- 为尚未确定评分权重的位置添加待配置页面。
- 位置页面支持英文和中文切换。
- 添加伸腿覆盖直径识别和记录；当前不计入影锋分数。

#### 修改

- 改进 OCR：直接读取进攻、防守/门将、力量三列的属性数值框，并忽略左侧红色加点，供后续位置评分器复用。
- 位置卡片链接改为直接指向各自的 `index.html`，兼容本地预览和 GitHub Pages。
- 更新属性别名和影锋计分规则说明，包括可配置拐点 `T`、ST 技能直接加分、非惯用脚精度加分和身高加分。
