# Changelog

## Unreleased

### Added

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
