# Changelog / 更新日志

This project follows Semantic Versioning. Since the app is still in beta, releases use `0.y.z` versions.

本项目使用语义化版本号。应用仍处于测试阶段，因此版本号采用 `0.y.z`。

## [Unreleased / 未发布]

Changes that have not been included in a release will be listed here.

尚未纳入正式版本的改动会记录在这里。

### Fixed / 修复

- Added Snap Strike / 瞬发射门 to the Show Time skill index and narrowed OCR typo matching to individual skill labels to reduce false detections.
- 将 Snap Strike / 瞬发射门加入 ST 技能索引，并将 OCR 容错匹配限制在单条技能文本内，减少误识别。
- Fixed Chinese screenshot height extraction to read the card height beside age and ignore the lower body-model leg-length-based-height field.
- 修复中文截图身高识别：从年龄旁读取卡面身高，忽略下方球员模型中的腿长等效身高。

### Changed / 修改

- Moved Shadow Striker scoring weights, breakpoints, extra-point formulas, attribute labels, and ST skill aliases into a separate validated config file.
- 将影锋档位权重、收益拐点、额外加分公式、属性名称和 ST 技能别名移入独立配置文件，并添加配置校验。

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
