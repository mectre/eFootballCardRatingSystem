/* Center Forward scoring rules.
 * Attribute names, skills, and breakpoints are shared through data/catalog.js.
 * Tier weightPercent values are tier totals; the calculator divides them evenly
 * among the attributes assigned to each tier.
 */
window.EFOOTBALL_CARD_RATING_CONFIG = {
  schemaVersion: 2,
  position: {
    id: "cf",
    label: { en: "Center Forward", zh: "中锋", ja: "センターフォワード" }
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
      { id: 1, label: { en: "Tier 1", zh: "第一档", ja: "第1段階" }, weightPercent: 39 },
      { id: 2, label: { en: "Tier 2", zh: "第二档", ja: "第2段階" }, weightPercent: 35 },
      { id: 3, label: { en: "Tier 3", zh: "第三档", ja: "第3段階" }, weightPercent: 12 },
      { id: 4, label: { en: "Tier 4", zh: "第四档", ja: "第4段階" }, weightPercent: 4 }
    ],
    attributes: [
      { id: "finishing", tier: 1 },
      { id: "attacking_awareness", tier: 1 },
      { id: "acceleration", tier: 1 },
      { id: "speed", tier: 2 },
      { id: "kicking_power", tier: 2 },
      { id: "physical_contact", tier: 2 },
      { id: "ball_control", tier: 2 },
      { id: "heading", tier: 2 },
      { id: "jumping", tier: 3 },
      { id: "dribbling", tier: 3 },
      { id: "balance", tier: 3 },
      { id: "curl", tier: 4 },
      { id: "low_pass", tier: 4 },
      { id: "tight_possession", tier: 4 },
      { id: "stamina", tier: 4 }
    ],
    bonuses: {
      stSkillPointsEach: 1,
      weakFootPointsPerLevel: 0.5,
      height: { baseCm: 160, centimetersPerPoint: 10, minimumPoints: 0 }
    }
  }
};
