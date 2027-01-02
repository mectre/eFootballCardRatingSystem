# Changelog / 更新日志

This project follows Semantic Versioning. Since the app is still in beta, releases use `0.y.z` versions.

本项目使用语义化版本号。应用仍处于测试阶段，因此版本号采用 `0.y.z`。

## [Unreleased / 未发布]

## [0.5.2] - 2027-01-03

### Changed / 修改

- Simplified copied score summaries to include only the player name, base-attribute score, each applicable special-score item, and total score. Added explicit English, Chinese, and Japanese labels.
- 精简复制导出的评分结果，仅保留球员姓名、基础属性得分、各项适用的特殊评分和总评分，并补齐中、英、日三种语言的标签。


## [0.5.1] - 2027-01-03

### Changed / 修改

- Rebalanced the Cut-in Winger scoring tiers to 30%, 36%, 20%, and 9% total tier weights, corresponding to per-attribute weights of 15%, 9%, 5%, and 3%. Moved Finishing into Tier 1; the base-attribute weight total is 95%.
- 调整内切型边锋四档总权重为 30%、36%、20% 和 9%，对应单项属性权重 15%、9%、5% 和 3%。将射门提升至第一档，基础属性权重总和为 95%。

## [0.5.0] - 2027-01-03

### Added / 新增

- Added the Crossing Winger scoring calculator with 13 attributes and individual weights of 16%, 8%, 5%, and 2.5% by tier. It reuses global breakpoints and adds 1 point per Show Time skill; height and weak-foot accuracy do not affect the score.
- 新增传中型边锋评分计算器，包含 13 项属性，四档单项权重分别为 16%、8%、5% 和 2.5%。沿用全局收益拐点，每个 Show Time 技能加 1 分；身高和非惯用脚精度不参与评分。

## [0.4.1] - 2027-01-03

### Fixed / 修复

- Hid Leg Reach Diameter from the SS, CF, and Cut-in Winger pages because it is not used in scoring. Updated the Cut-in Winger score explanation to show only its actual Show Time bonus.
- 隐藏 SS、CF 和内切型边锋页面中不参与评分的伸腿覆盖直径；同时修正内切型边锋的评分说明，只保留实际生效的 Show Time 技能加分。

## [0.4.0] - 2027-01-02

### Added / 新增

- Added the Cut-in Winger scoring calculator with 13 attributes and the agreed 15% / 45% / 24% / 6% tier weights. It reuses shared breakpoints and Show Time bonuses; height and weak-foot accuracy do not affect the score.
- 新增内切型边锋评分计算器，采用确认的 13 项属性及 15% / 45% / 24% / 6% 档位权重，沿用全局收益拐点和 Show Time 技能加分；身高与非惯用脚精度不参与评分。


### Added / 新增

- Added the Center Forward scoring config and calculator page, reusing the shared catalog, breakpoint logic, Show Time skill bonuses, weak-foot accuracy bonus, height bonus, and browser-based OCR flow.
- 新增中锋评分配置和计算页面，沿用全局属性目录、收益拐点逻辑、Show Time 技能加分、非惯用脚精度加分、身高加分及浏览器本地图片识别流程。

## [0.3.3] - 2027-01-02

### Fixed / 修复

- Corrected the Japanese Center Forward position label from “センターフォワード · SS” to “センターフォワード · CF”.
- 修正日语界面中锋位置标签，将错误的“センターフォワード · SS”改为“センターフォワード · CF”。

## [0.3.2] - 2027-01-02

### Fixed / 修复

- Corrected the Chinese position label on the Center Forward page from “中锋 · SS” to “中锋 · CF”.
- 修正中锋页面语言选择器左侧的位置标签，将错误的“中锋 · SS”改为“中锋 · CF”。

## [0.3.1] - 2027-01-01

### Improved / 改进

- Replaced the visible language label with a globe icon beside the language dropdown on all pages.
- Changed the calculator's user-facing OCR wording to “Image recognition” / “图片识别”, added a clear progress overlay, and credited PaddleOCR in the calculator footer.
- Tightened Chinese and eFHUB player-name crops, removed duplicate results from retry passes, and selected the strongest Chinese-name candidate in the Chinese report.
- Gave English and Japanese eFHUB screenshots a dedicated Weak Foot Accuracy crop so the neighboring Weak Foot Usage value is not used.
- 用地球图标替代所有页面语言下拉框旁的“语言”文字标签。
- 将计算器中用户可见的 OCR 文案改为“图片识别”，增加醒目的进度提示，并在计算器页脚标注 PaddleOCR。
- 收紧中文和 eFHUB 球员名的识别区域，避免重试结果重复；中文截图从候选行中优先选取中文字符最多的姓名。
- 为英文和日文 eFHUB 截图单独裁剪非惯用脚精度区域，避免读到旁边的非惯用脚频度。

## [0.3.0] - 2027-01-01

### Added / 新增

- Added a labeled language dropdown with English, Chinese, and Japanese choices; it defaults to the browser language.
- Added player-name OCR crops, color-preserving retry passes for names and skills, and short Chinese ST skill typo matching within the Skills region.
- Added per-attribute point weights and breakpoint details, prominent base and special score summaries, and one-click copy as text.
- Renamed screenshot type options for 大众评球 and eFHUB, and added semi-transparent position portraits with attribution.
- 新增带标签的语言下拉框，提供英文、中文和日文，并默认使用浏览器语言。
- 新增球员名字 OCR 裁剪；技能和名字识别增加保留颜色的重试，并在技能区支持短中文 ST 技能的单字误识别纠正。
- 展示每项属性的单点权重和收益拐点详情，突出基础属性得分与特殊加分，并支持一键复制文本结果。
- 更新大众评球与 eFHUB 截图类型标签，首页位置卡片新增半透明球员图并列出图片来源。

## [0.2.0] - 2027-01-01

### Added / 新增

- Added Japanese UI and Japanese player-details OCR support, with the interface defaulting to the browser language.
- 新增日语界面和日文球员详情截图 OCR 支持，并根据浏览器语言设置默认界面语言。
- Added one shared global catalog for all 26 attributes, ST skills, OCR aliases, and breakpoint values. Position configs now select global attribute IDs and define position-specific weights.
- 将 26 项属性、ST 技能、OCR 别名和收益拐点集中到全局目录；各位置配置通过属性 ID 引用，并单独定义位置权重。

### Fixed / 修复

- Made Snap Strike / 瞬发射门 part of the shared ST skill catalog so it is available across positions, and added the observed “无定型射门” spelling as an OCR alias for Phenomenal Finishing / 无定形射门.
- 将 Snap Strike / 瞬发射门放入全局 ST 技能目录，供所有位置共用；并将“无定型射门”作为 Phenomenal Finishing / 无定形射门的 OCR 别名。
- Corrected the Japanese display name for Defensive Stalwart and kept the former spelling as an OCR alias.
- 更正 Defensive Stalwart 的日文显示名，并保留旧写法作为 OCR 别名。

## [0.1.0] - 2027-01-01

First public beta of the static card rating app.

球员卡评分器首次公开测试版。

### Added / 新增

- Added a bilingual position index and dedicated GitHub Pages routes for all 11 positions.
- 新增中英文位置导航页，并为 11 个位置建立独立的 GitHub Pages 页面。
- Added the Shadow Striker calculator with configurable attribute breakpoints, weighted tiers, ST skill points, weak-foot accuracy, height, and leg reach capture.
- 新增影锋评分器，支持可配置属性拐点、分档权重、ST 技能、非惯用脚精度、身高和伸腿覆盖直径记录。
- Added PaddleOCR in-browser recognition for Chinese wide reports and English player-details screenshots, including dedicated value-box crops for all 26 attack, defense/goalkeeper, and physical attributes.
- 新增 PaddleOCR 浏览器内识别，支持中文横版报告和英文球员详情截图，并单独读取进攻、防守/门将、力量三列共 26 项属性数值框。
- Added separate Chinese and English defensive stat row mappings; red progression bonuses to the left of values are excluded from the crops.
- 分别映射中英文防守属性的行顺序；裁剪数值框时排除左侧红色加点。
- Added a local HTTP server launcher for PaddleOCR use during development.
- 新增本地 HTTP 服务启动脚本，方便开发时使用 PaddleOCR。

### Changed / 修改

- Improved weak-foot parsing across OCR line breaks and restricted ST skill matching to the Skills region.
- 改进跨 OCR 换行的非惯用脚精度识别，并将 ST 技能匹配限制在技能区域。
- Updated position links to point directly to each position page's `index.html`.
- 更新位置链接，使其直接打开对应位置的 `index.html` 页面。
