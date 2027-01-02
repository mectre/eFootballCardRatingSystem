/* Crossing Winger scoring rules. Shared attributes, skills, and breakpoints live in data/catalog.js. */
window.EFOOTBALL_CARD_RATING_CONFIG = {
  schemaVersion: 2,
  position: {
    id: "crossing-winger",
    label: { en: "Crossing Winger", zh: "传中型边锋", ja: "クロス型ウイング" }
  },
  statValueRange: { min: 0, max: 120 },
  inputRanges: {
    heightCm: { min: 0, max: 260 },
    legReachCm: { min: 0, max: 300 }
  },
  recognitionRanges: {
    heightCm: { min: 130, max: 230 },
    legReachCm: { min: 80, max: 250 }
  },
  scoring: {
    tiers: [
      { id: 1, label: { en: "Tier 1", zh: "第一档", ja: "第1段階" }, weightPercent: 32 },
      { id: 2, label: { en: "Tier 2", zh: "第二档", ja: "第2段階" }, weightPercent: 40 },
      { id: 3, label: { en: "Tier 3", zh: "第三档", ja: "第3段階" }, weightPercent: 20 },
      { id: 4, label: { en: "Tier 4", zh: "第四档", ja: "第4段階" }, weightPercent: 5 }
    ],
    attributes: [
      { id: "speed", tier: 1, weightPercent: 16, label: { en: "Speed", zh: "速度", ja: "スピード" } },
      { id: "lofted_pass", tier: 1, weightPercent: 16, label: { en: "Lofted Pass", zh: "空中传球", ja: "フライパス" } },
      { id: "low_pass", tier: 2, weightPercent: 8, label: { en: "Low Pass", zh: "地面传球", ja: "グラウンダーパス" } },
      { id: "acceleration", tier: 2, weightPercent: 8, label: { en: "Acceleration", zh: "加速", ja: "瞬発力" } },
      { id: "ball_control", tier: 2, weightPercent: 8, label: { en: "Ball Control", zh: "控球", ja: "ボールコントロール" } },
      { id: "dribbling", tier: 2, weightPercent: 8, label: { en: "Dribbling", zh: "盘球", ja: "ドリブル" } },
      { id: "attacking_awareness", tier: 2, weightPercent: 8, label: { en: "Attacking Awareness", zh: "进攻意识", ja: "オフェンスセンス" } },
      { id: "curl", tier: 3, weightPercent: 5, label: { en: "Curl", zh: "弧线球", ja: "カーブ" } },
      { id: "tight_possession", tier: 3, weightPercent: 5, label: { en: "Tight Possession", zh: "紧密控球", ja: "ボールキープ" } },
      { id: "balance", tier: 3, weightPercent: 5, label: { en: "Balance", zh: "平衡", ja: "ボディコントロール" } },
      { id: "kicking_power", tier: 3, weightPercent: 5, label: { en: "Kicking Power", zh: "脚下力量", ja: "キック力" } },
      { id: "stamina", tier: 4, weightPercent: 2.5, label: { en: "Stamina", zh: "体力", ja: "スタミナ" } },
      { id: "physical_contact", tier: 4, weightPercent: 2.5, label: { en: "Physical Contact", zh: "身体接触", ja: "フィジカルコンタクト" } }
    ],
    bonuses: {
      stSkillPointsEach: 1,
      weakFootPointsPerLevel: 0,
      height: { baseCm: 160, centimetersPerPoint: 10, minimumPoints: 0 }
    }
  }
};
