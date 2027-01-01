# eFootball 球员卡属性标准清单

用途：评分系统的属性字典。按“球员卡”记录；同一球员的不同卡是不同评分对象。

## 标准属性（26 项）

运行时主字典为 [`data/catalog.js`](data/catalog.js)，以下名称包含英语、简体中文和 eFootball 日语名称。

| ID | 英文名 | 中文名 | eFootball 日语名 |
|---|---|---|---|
| attacking_awareness | Attacking Awareness | 进攻意识 | オフェンスセンス |
| finishing | Finishing | 射门 | 決定力 |
| heading | Heading | 头球 | ヘディング |
| kicking_power | Kicking Power | 脚下力量 | キック力 |
| curl | Curl | 弧度 | カーブ |
| set_piece_taking | Set Piece Taking | 定位球 | プレースキック |
| ball_control | Ball Control | 控球 | ボールコントロール |
| dribbling | Dribbling | 盘球 | ドリブル |
| tight_possession | Tight Possession | 紧密控球 | ボールキープ |
| balance | Balance | 平衡 | ボディコントロール |
| low_pass | Low Pass | 地面传球 | グラウンダーパス |
| lofted_pass | Lofted Pass | 空中传球 | フライパス |
| speed | Speed | 速度 | スピード |
| acceleration | Acceleration | 加速 | 瞬発力 |
| jumping | Jumping | 弹跳 | ジャンプ |
| physical_contact | Physical Contact | 身体接触 | フィジカルコンタクト |
| stamina | Stamina | 体力 | スタミナ |
| defensive_awareness | Defensive Awareness | 防守意识 | ディフェンスセンス |
| tackling | Tackling | 抢断 | ボール奪取 |
| defensive_engagement | Defensive Engagement | 防守参与度 | 守備意識 |
| aggression | Aggression | 积极性 | アグレッシブネス |
| gk_awareness | GK Awareness | 门将意识 | GKセンス |
| gk_catching | GK Catching | 接球 | キャッチング |
| gk_parrying | GK Parrying | 扑救 | クリアリング |
| gk_reflexes | GK Reflexes | 反应 | コラプシング |
| gk_reach | GK Reach | 覆盖范围 | ディフレクティング |

## 归一化规则

- 中文、日文称呼存在翻译差异时，以 `ID` 和英文标准名为准；别名映射到同一属性，不重复计分。
- 例如“盘球/盘带/带球”统一为 `dribbling`；“跳起/弹跳/跳跃”统一为 `jumping`。
- 这 26 项是基础数值属性。球员技能、球员风格、卡片类型、状态与弱脚等信息另行建模，不混入属性字典。
- 门将 5 项属性仍列入完整字典；给非门将卡评分时应跳过这些无效项。

## 额外评分维度（非 26 项基础属性）

以下信息也纳入球员卡评分输入；具体位置权重之后讨论：

| ID | 中文名 | English | 日文显示名 | 备注 |
|---|---|---|---|---|
| weak_foot_accuracy | 非惯用脚精度 | Weak Foot Accuracy | 逆足精度 | 与非惯用脚使用频率（Weak Foot Usage）区分；当前只确认精度纳入评分 |
| leg_reach_diameter | 伸腿覆盖直径 | Leg Reach Diameter | 脚部カバー直径 | 与球员身高分开记录；影锋当前权重表尚未给它计分 |
| height | 身高 | Height | 身長 | 通常以厘米记录 |
| st_skill_count | ST 技能数量 | ST Skill Count | Show Timeスキル数 | 按 [st_skills.md](st_skills.md) 中匹配到的不同技能 ID 计数 |

这些维度不属于基础属性 26 项，需与属性权重分开配置。

## 额外直接加分（影锋当前规则）

影锋评分中以下维度按直接加分处理，而非百分比权重：

- 每个不同 ST 技能 +1 分，当前不封顶。
- 非惯用脚精度 1–4 级，按等级 × 0.5 分计，满级 2 分。
- 身高 ≤160cm 为 0 分；其后每厘米 +0.1 分，即 `(身高_cm - 160) / 10`，允许超过 200cm 后超过 4 分。

详细权重及公式见 [shadow_striker_weights.md](shadow_striker_weights.md)。

