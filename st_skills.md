# eFootball ST 技能索引

运行时索引的唯一来源为 [`data/catalog.js`](data/catalog.js)。技能以 ID 计数；英文标准名保留为稳定匹配键，中文和日文名及别名用于显示和 OCR。

日文名称按 KONAMI 日文资料和日文版 eFootball 技能名称核对；若 KONAMI 官网只公开英文名，则采用日文版资料中对应的游戏内称呼，不自行直译技能效果。

| ID | 英文标准名 | 中文名 | 日文版名称 |
|---|---|---|---|
| phenomenal_finishing | Phenomenal Finishing | 无定形射门 | フェノミナルフィニッシュ |
| snap_strike | Snap Strike | 瞬发射门 | スナップストライク |
| phenomenal_pass | Phenomenal Pass | 无定型传球 | フェノミナルパス |
| visionary_pass | Visionary Pass | 到位传球 | ビジョナリーパス |
| game_changing_pass | Game-Changing Pass | 翻盘传球 | ゲームチェンジパス |
| edged_crossing | Edged Crossing | 落叶式横传 | エッジクロス |
| blitz_curler | Blitz Curler | 弧线落叶射门 | ブリッツカーブ |
| low_screamer | Low Screamer | 掠地瞬击 | ロースクリーマー |
| momentum_dribbling | Momentum Dribbling | 旋风盘带 | モメンタムドリブル |
| magnetic_feet | Magnetic Feet | 磁力脚 | マグネットフィート |
| acceleration_burst | Acceleration Burst | 瞬间加速 | アクセルバースト |
| bullet_header | Bullet Header | 炮弹头球 | バレットヘッド |
| aerial_fort | Aerial Fort | 空中堡垒 | エアリアルフォート |
| fortress | Fortress | 后防领袖 | フォートレス |
| long_reach_tackle | Long-Reach Tackle | 伸脚抢截 | ロングリーチタックル |
| shadow_hunt | Shadow Hunt | 紧急回防 | シャドウハント |
| power_tackle | Power Tackle | 强力抢断 | パワータックル |
| attack_trigger | Attack Trigger | 进攻号手 | アタックトリガー |
| willpower | Willpower | 百折不挠 | ウィルパワー |
| gk_directing_defence | GK Directing Defence | 门将指挥防线 | GKディレクティングディフェンス |
| gk_spirit_roar | GK Spirit Roar | 门神战吼 | GKスピリットロア |
| surgical_assist | Surgical Assist | 翻局助攻 | サージカルアシスト |
| defensive_stalwart | Defensive Stalwart | 防守磐石 | ディフェンシブストールウォート |
| attacking_surge | Attacking Surge | 进攻提速 | アタッキングサージ |
| tap_trick | Tap Trick | 后脚磕球变向 | タップトリック |

## 计数规则

- 每张卡的 ST 技能数量 = 匹配到的不同 ID 数量。
- 卡面列出的普通技能不计入 ST 数量；卡片显示的技能总数也不作为 ST 数量。
- 识别不到某个译名时，在 `data/catalog.js` 对应技能的 `aliases` 中补充 OCR 变体，不要为同一技能创建第二个 ID。
- `phenomenal_finishing` 的 OCR 别名包含“无定型射门”，用于兼容卡面上出现的另一种中文写法“无定形射门”。

## 参考

- [KONAMI：Show Time（日本語公式）](https://www.konami.com/games/corporate/ja/news/topics/20230302/)：官方使用 Phenomenal Finishing（フェノミナルフィニッシュ）、Momentum Dribbling（モメンタムドリブル）、Game-Changing Pass（ゲームチェンジパス）。
- [KONAMI：ShowTime Player Details（日本語公式）](https://www.konami.com/efootball/ja/page/2024/showtime_player_details)
- [日文版 Show Time 射门技能名参考](https://efootball-lab.com/ja/articles/shooting-skills-engine-mechanics)
- [日文版技能列表参考](https://boooost.jp/efootball-special-skill/)（包括「ディフェンシブストールウォート」和「スナップストライク」）
