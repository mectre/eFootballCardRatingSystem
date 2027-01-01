/*
 * Shadow Striker scoring configuration.
 * This file is plain browser JavaScript so it also loads when index.html is opened locally.
 */
window.EFOOTBALL_CARD_RATING_CONFIG = {
  schemaVersion: 1,
  position: {
    id: "ss",
    label: { en: "Shadow Striker", zh: "影锋" }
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
      { id: 1, label: { en: "Tier 1", zh: "第一档" }, weightPercent: 40 },
      { id: 2, label: { en: "Tier 2", zh: "第二档" }, weightPercent: 32 },
      { id: 3, label: { en: "Tier 3", zh: "第三档" }, weightPercent: 15 },
      { id: 4, label: { en: "Tier 4", zh: "第四档" }, weightPercent: 3 }
    ],
    attributes: [
      { id: "attacking_awareness", label: { en: "Attacking Awareness", zh: "进攻意识" }, tier: 1, breakpoint: 90, aliases: ["进攻意识"] },
      { id: "finishing", label: { en: "Finishing", zh: "射门" }, tier: 1, breakpoint: 90, aliases: ["射门能力", "终结"] },
      { id: "ball_control", label: { en: "Ball Control", zh: "控球" }, tier: 1, breakpoint: 90, aliases: ["停球"] },
      { id: "dribbling", label: { en: "Dribbling", zh: "盘球" }, tier: 1, breakpoint: 90, aliases: ["盘带", "带球"] },
      { id: "kicking_power", label: { en: "Kicking Power", zh: "脚下力量" }, tier: 2, breakpoint: null, aliases: ["射门力量", "踢球力量"] },
      { id: "tight_possession", label: { en: "Tight Possession", zh: "紧密控球" }, tier: 2, breakpoint: 90, aliases: ["小范围控球"] },
      { id: "low_pass", label: { en: "Low Pass", zh: "地面传球" }, tier: 2, breakpoint: 90, aliases: ["低传", "短传"] },
      { id: "acceleration", label: { en: "Acceleration", zh: "加速" }, tier: 2, breakpoint: 90, aliases: ["加速度"] },
      { id: "speed", label: { en: "Speed", zh: "速度" }, tier: 2, breakpoint: 90, aliases: ["冲刺速度"] },
      { id: "physical_contact", label: { en: "Physical Contact", zh: "身体接触" }, tier: 2, breakpoint: null, aliases: ["身体对抗"] },
      { id: "heading", label: { en: "Heading", zh: "头球" }, tier: 3, breakpoint: 90, aliases: ["头球能力"] },
      { id: "balance", label: { en: "Balance", zh: "平衡" }, tier: 3, breakpoint: null, aliases: ["身体平衡"] },
      { id: "jumping", label: { en: "Jumping", zh: "弹跳" }, tier: 3, breakpoint: null, aliases: ["跳起", "跳跃"] },
      { id: "lofted_pass", label: { en: "Lofted Pass", zh: "空中传球" }, tier: 3, breakpoint: 90, aliases: ["高空传球", "长传"] },
      { id: "curl", label: { en: "Curl", zh: "弧度" }, tier: 4, breakpoint: null, aliases: ["弧线", "弧线球"] },
      { id: "stamina", label: { en: "Stamina", zh: "体力" }, tier: 4, breakpoint: null, aliases: ["耐力"] }
    ],
    bonuses: {
      stSkillPointsEach: 1,
      weakFootPointsPerLevel: 0.5,
      height: { baseCm: 160, centimetersPerPoint: 10, minimumPoints: 0 }
    }
  },
  skills: [
    { id: "phenomenal_finishing", label: { en: "Phenomenal Finishing", zh: "无定型射门" }, aliases: [] },
    { id: "snap_strike", label: { en: "Snap Strike", zh: "瞬发射门" }, aliases: [] },
    { id: "phenomenal_pass", label: { en: "Phenomenal Pass", zh: "无定型传球" }, aliases: ["Phenomenal Passing"] },
    { id: "visionary_pass", label: { en: "Visionary Pass", zh: "到位传球" }, aliases: [] },
    { id: "game_changing_pass", label: { en: "Game-Changing Pass", zh: "翻盘传球" }, aliases: ["Game Changing Pass"] },
    { id: "edged_crossing", label: { en: "Edged Crossing", zh: "落叶式横传" }, aliases: [] },
    { id: "blitz_curler", label: { en: "Blitz Curler", zh: "弧线落叶射门" }, aliases: [] },
    { id: "low_screamer", label: { en: "Low Screamer", zh: "掠地瞬击" }, aliases: [] },
    { id: "momentum_dribbling", label: { en: "Momentum Dribbling", zh: "旋风盘带" }, aliases: [] },
    { id: "magnetic_feet", label: { en: "Magnetic Feet", zh: "磁力脚" }, aliases: [] },
    { id: "acceleration_burst", label: { en: "Acceleration Burst", zh: "瞬间加速" }, aliases: [] },
    { id: "bullet_header", label: { en: "Bullet Header", zh: "炮弹头球" }, aliases: [] },
    { id: "aerial_fort", label: { en: "Aerial Fort", zh: "空中堡垒" }, aliases: ["Aerial Forte"] },
    { id: "fortress", label: { en: "Fortress", zh: "后防领袖" }, aliases: [] },
    { id: "long_reach_tackle", label: { en: "Long-Reach Tackle", zh: "伸脚抢截" }, aliases: ["Long Reach Tackle"] },
    { id: "shadow_hunt", label: { en: "Shadow Hunt", zh: "紧急回防" }, aliases: [] },
    { id: "power_tackle", label: { en: "Power Tackle", zh: "强力抢断" }, aliases: [] },
    { id: "attack_trigger", label: { en: "Attack Trigger", zh: "进攻号手" }, aliases: [] },
    { id: "willpower", label: { en: "Willpower", zh: "百折不挠" }, aliases: ["Will Power"] },
    { id: "gk_directing_defence", label: { en: "GK Directing Defence", zh: "门将指挥防线" }, aliases: ["GK Directing Defense", "GK Direct Defending"] },
    { id: "gk_spirit_roar", label: { en: "GK Spirit Roar", zh: "门神战吼" }, aliases: [] },
    { id: "surgical_assist", label: { en: "Surgical Assist", zh: "翻局助攻" }, aliases: [] },
    { id: "defensive_stalwart", label: { en: "Defensive Stalwart", zh: "防守磐石" }, aliases: [] },
    { id: "attacking_surge", label: { en: "Attacking Surge", zh: "进攻提速" }, aliases: [] },
    { id: "tap_trick", label: { en: "Tap Trick", zh: "后脚磕球变向" }, aliases: [] }
  ]
};
