/* Cut-in Winger scoring rules. Shared attributes, skills, and breakpoints live in data/catalog.js. */
window.EFOOTBALL_CARD_RATING_CONFIG = {
  schemaVersion: 2,
  position: {
    id: "inside-winger",
    label: { en: "Cut-in Winger", zh: "内切型边锋", ja: "カットイン型ウイング" }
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
      { id: 1, label: { en: "Tier 1", zh: "第一档", ja: "第1段階" }, weightPercent: 30 },
      { id: 2, label: { en: "Tier 2", zh: "第二档", ja: "第2段階" }, weightPercent: 36 },
      { id: 3, label: { en: "Tier 3", zh: "第三档", ja: "第3段階" }, weightPercent: 20 },
      { id: 4, label: { en: "Tier 4", zh: "第四档", ja: "第4段階" }, weightPercent: 9 }
    ],
    attributes: [
      { id: "speed", tier: 1 },
      { id: "finishing", tier: 1 },
      { id: "acceleration", tier: 2 },
      { id: "attacking_awareness", tier: 2 },
      { id: "ball_control", tier: 2 },
      { id: "dribbling", tier: 2 },
      { id: "tight_possession", tier: 3 },
      { id: "curl", tier: 3 },
      { id: "kicking_power", tier: 3 },
      { id: "balance", tier: 3 },
      { id: "stamina", tier: 4 },
      { id: "physical_contact", tier: 4 },
      { id: "low_pass", tier: 4 }
    ],
    bonuses: {
      stSkillPointsEach: 1,
      weakFootPointsPerLevel: 0,
      height: { baseCm: 160, centimetersPerPoint: 10, minimumPoints: 0 }
    }
  }
};
