import {
  PLACEMENT_SCORE_PER_CELL,
  CLEAR_SCORE_PER_LINE,
  COMBO_MULTIPLIERS,
  STREAK_BONUS_PER_STEP,
} from "./constants";

interface ScoreCalculationResult {
  addedScore: number;
  newStreak: number;
  comboMultiplier: number;
  streakBonus: number;
  placementScore: number;
  clearScore: number;
}

/**
 * Calculates scores, combo multipliers, and streaks based on the placed piece cell count
 * and the number of cleared lines.
 */
export function calculateScore(
  pieceCellsCount: number,
  clearedLinesCount: number,
  currentStreak: number
): ScoreCalculationResult {
  const placementScore = pieceCellsCount * PLACEMENT_SCORE_PER_CELL;

  if (clearedLinesCount === 0) {
    return {
      addedScore: placementScore,
      newStreak: 0,
      comboMultiplier: 1.0,
      streakBonus: 0,
      placementScore,
      clearScore: 0,
    };
  }

  const newStreak = currentStreak + 1;
  const comboMultiplier = COMBO_MULTIPLIERS[clearedLinesCount] ?? 2.5; // fallback to 2.5 for 4+ lines
  const clearScore = clearedLinesCount * CLEAR_SCORE_PER_LINE * comboMultiplier;
  const streakBonus = newStreak * STREAK_BONUS_PER_STEP;
  const addedScore = placementScore + clearScore + streakBonus;

  return {
    addedScore,
    newStreak,
    comboMultiplier,
    streakBonus,
    placementScore,
    clearScore,
  };
}
