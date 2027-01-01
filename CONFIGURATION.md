# Scoring configuration / 评分配置

## Where to edit / 配置文件位置

The shared attribute names, aliases, ST skills, and breakpoints live in [`data/catalog.js`](data/catalog.js). Position-specific tiers, weights, and bonus formulas live in that position's `config.js`; the current example is [`positions/ss/config.js`](positions/ss/config.js). Both are plain JavaScript data objects that work on GitHub Pages without a build step.

全局属性名称、别名、ST 技能和收益拐点放在 [`data/catalog.js`](data/catalog.js)。各位置的档位、权重和额外加分公式放在该位置自己的 `config.js`；目前的影锋示例是 [`positions/ss/config.js`](positions/ss/config.js)。这些文件只包含 JavaScript 配置数据，GitHub Pages 无需构建即可使用。

## Tier weights / 档位权重

Each item in `scoring.tiers` has a `weightPercent`. By default, the calculator divides that tier's weight evenly across the attributes assigned to it. For the current setup, 40% across four Tier 1 attributes gives each one a 10% score multiplier per stat point.

`scoring.tiers` 中的 `weightPercent` 是整档权重。默认会在该档属性之间平均分配。例如当前第一档 40% 分给四项属性，每个属性每点对应 10% 的分数系数。

An attribute may override the default with `weightPercent`. This number is the percentage of score added per stat point. For example, `weightPercent: 8` means each point at or below the breakpoint adds 0.08 points to the score.

单项属性可以用 `weightPercent` 覆盖平均值。这个数字表示每个属性点对应的分数百分比。例如 `weightPercent: 8` 表示拐点及以下每增加 1 点属性，评分增加 0.08 分。

## Breakpoints / 收益拐点

Set each global attribute's `breakpoint` in `data/catalog.js` to a number such as `90`, or to `null` for a linear attribute with no breakpoint. At or below the breakpoint, the position's configured attribute weight applies. Above it, the next tier's average weight applies. The last tier contributes zero above its breakpoint by default.

`breakpoint` 可设为数字（例如 `90`），或设为 `null` 表示该属性没有拐点、按线性权重计分。拐点及以下按当前属性权重；超过拐点的部分按下一档的平均权重。最后一档超过拐点的部分默认计 0 分。

Set `aboveBreakpointWeightPercent` on a position's attribute setting to override its above-breakpoint weight. This lets a card stat use a different slope without changing the whole tier.

单项属性也可以设置 `aboveBreakpointWeightPercent`，单独指定超过拐点后的权重，不影响整档其他属性。

```js
{ id: "dribbling", tier: 1, weightPercent: 11, aboveBreakpointWeightPercent: 6 }
```

In this example, Dribbling earns 0.11 points per stat point through 90, then 0.06 for each point above 90.

这个例子中，盘球属性在 90 及以下每点计 0.11 分，超过 90 的部分每点计 0.06 分。

## Extra scoring / 额外计分

- `scoring.bonuses.stSkillPointsEach`: points for each selected ST skill.
- `scoring.bonuses.weakFootPointsPerLevel`: points per weak-foot accuracy level.
- `scoring.bonuses.height`: `baseCm`, `centimetersPerPoint`, and `minimumPoints` control the linear height score. The current formula is `max(0, (heightCm - 160) / 10)`.
- `statValueRange`, `inputRanges`, and `recognitionRanges` control accepted card values and OCR sanity ranges.

- `scoring.bonuses.stSkillPointsEach`：每个已勾选 ST 技能的分数。
- `scoring.bonuses.weakFootPointsPerLevel`：非惯用脚精度每级的分数。
- `scoring.bonuses.height`：`baseCm`、`centimetersPerPoint` 和 `minimumPoints` 控制身高线性加分。当前公式为 `max(0, (heightCm - 160) / 10)`。
- `statValueRange`、`inputRanges` 和 `recognitionRanges` 控制卡面值、手动输入和 OCR 合理范围。

## Names and OCR aliases / 名称与 OCR 别名

Each global attribute and ST skill has English, Chinese, and Japanese labels. Add spelling and translation variants to its `aliases` array so OCR can match them. Keep each `id` unique; position configs refer to global attributes by ID, and every position uses the same global skill index and breakpoints.

每项全局属性和 ST 技能都有英文、中文、日文名称。可把 OCR 可能识别出的拼写或译名变体加入 `aliases` 数组。每个 `id` 必须唯一；位置配置按 ID 引用全局属性，所有位置共用同一份 ST 技能索引和收益拐点。

The page checks for duplicate IDs, missing tier assignments, invalid breakpoints, and invalid weight values on startup. After editing the config, reload the page to apply changes.

页面启动时会检查重复 ID、缺失档位、无效拐点和权重。修改配置后刷新页面即可生效。

