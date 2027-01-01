# eFootball 球员卡属性标准清单

用途：评分系统的属性字典。按“球员卡”记录；同一球员的不同卡是不同评分对象。

## 标准属性（26 项）

| ID | 标准中文名 | 英文名 | 常见中文别名/备注 |
|---|---|---|---|
| attacking_awareness | 进攻意识 | Attacking Awareness | 进攻意识 |
| finishing | 射门 | Finishing | 射门、射门能力、终结 |
| heading | 头球 | Heading | 头球、头球能力 |
| kicking_power | 脚下力量 | Kicking Power | 脚下力量、射门力量、踢球力量 |
| curl | 弧度 | Curl | 弧度、弧线、旋转 |
| set_piece_taking | 定位球 | Set Piece Taking | 定位球、定位球能力 |
| ball_control | 控球 | Ball Control | 控球、停球 |
| dribbling | 盘球 | Dribbling | 盘球、盘带、带球 |
| tight_possession | 紧密控球 | Tight Possession | 紧密控球、小范围控球 |
| balance | 平衡 | Balance | 平衡、身体平衡 |
| low_pass | 地面传球 | Low Pass | 地面传球、低传、短传 |
| lofted_pass | 空中传球 | Lofted Pass | 空中传球、高空传球、长传 |
| speed | 速度 | Speed | 速度、冲刺速度 |
| acceleration | 加速 | Acceleration | 加速、加速度 |
| jumping | 弹跳 | Jumping | 弹跳、跳跃、跳起 |
| physical_contact | 身体接触 | Physical Contact | 身体接触、身体对抗、身体接触能力 |
| stamina | 体力 | Stamina | 体力、耐力 |
| defensive_awareness | 防守意识 | Defensive Awareness | 防守意识、防守反应 |
| tackling | 抢断 | Tackling | 抢断、铲球 |
| defensive_engagement | 防守参与度 | Defensive Engagement | 防守参与度、防守积极性（与 Aggression 区分） |
| aggression | 积极性 | Aggression | 积极性、侵略性、逼抢积极性 |
| gk_awareness | 门将意识 | GK Awareness | 门将意识、守门员意识 |
| gk_catching | 接球 | GK Catching | 接球、门将接球 |
| gk_parrying | 扑救 | GK Parrying | 扑救、击球、门将扑救 |
| gk_reflexes | 反应 | GK Reflexes | 反应、门将反应 |
| gk_reach | 覆盖范围 | GK Reach | 覆盖范围、臂展、门将范围 |

## 归一化规则

- 中文称呼存在翻译差异时，以 `ID` 和英文名为准；别名映射到同一属性，不重复计分。
- 例如“盘球/盘带/带球”统一为 `dribbling`；“跳起/弹跳/跳跃”统一为 `jumping`。
- 这 26 项是基础数值属性。球员技能、球员风格、卡片类型、状态与弱脚等信息另行建模，不混入属性字典。
- 门将 5 项属性仍列入完整字典；给非门将卡评分时应跳过这些无效项。

## 额外评分维度（非 26 项基础属性）

以下信息也纳入球员卡评分输入；具体位置权重之后讨论：

| ID | 暂定中文名 | 英文/数据字段参考 | 备注 |
|---|---|---|---|
| weak_foot_accuracy | 非惯用脚精度 | Weak Foot Accuracy | 与非惯用脚使用频率（Weak Foot Usage）区分；当前只确认精度纳入评分 |
| leg_reach_diameter | 伸腿覆盖直径 | Leg Reach Diameter | 与球员身高分开记录；影锋当前权重表尚未给它计分 |
| height | 身高 | Height | 通常以厘米记录 |
| st_skill_count | ST 技能数量 | ST Skill Count | 按 [st_skills.md](st_skills.md) 中匹配到的不同技能 ID 计数 |

这些维度不属于基础属性 26 项，需与属性权重分开配置。

## 额外直接加分（影锋当前规则）

影锋评分中以下维度按直接加分处理，而非百分比权重：

- 每个不同 ST 技能 +1 分，当前不封顶。
- 非惯用脚精度 1–4 级，按等级 × 0.5 分计，满级 2 分。
- 身高 ≤160cm 为 0 分；其后每厘米 +0.1 分，即 `(身高_cm - 160) / 10`，允许超过 200cm 后超过 4 分。

详细权重及公式见 [shadow_striker_weights.md](shadow_striker_weights.md)。

