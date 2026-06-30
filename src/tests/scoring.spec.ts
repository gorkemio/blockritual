import { describe, it, expect } from "vitest";
import { calculateScore } from "../game/scoring";

describe("Scoring System", () => {
  it("should calculate correct placement score when no lines are cleared", () => {
    // 3-cell piece, 0 lines cleared, current streak 0
    const result = calculateScore(3, 0, 0);
    expect(result.addedScore).toBe(3); // 3 * 1
    expect(result.newStreak).toBe(0);
    expect(result.comboMultiplier).toBe(1.0);
    expect(result.streakBonus).toBe(0);
    expect(result.placementScore).toBe(3);
    expect(result.clearScore).toBe(0);
  });

  it("should calculate correct score for single line clear", () => {
    // 4-cell piece, 1 line cleared, current streak 0
    // placement: 4
    // clear: 1 * 10 * 1.0 = 10
    // streak bonus: (0 + 1) * 2 = 2
    // total: 4 + 10 + 2 = 16
    const result = calculateScore(4, 1, 0);
    expect(result.addedScore).toBe(16);
    expect(result.newStreak).toBe(1);
    expect(result.comboMultiplier).toBe(1.0);
    expect(result.streakBonus).toBe(2);
    expect(result.clearScore).toBe(10);
  });

  it("should apply combo multiplier for 2 line clear", () => {
    // 3-cell piece, 2 lines cleared, current streak 0
    // placement: 3
    // clear: 2 * 10 * 1.5 = 30
    // streak bonus: (0 + 1) * 2 = 2
    // total: 3 + 30 + 2 = 35
    const result = calculateScore(3, 2, 0);
    expect(result.addedScore).toBe(35);
    expect(result.newStreak).toBe(1);
    expect(result.comboMultiplier).toBe(1.5);
    expect(result.streakBonus).toBe(2);
  });

  it("should calculate correct score when streak accumulates", () => {
    // 2-cell piece, 1 line cleared, current streak is 3 (so this is the 4th consecutive clear)
    // placement: 2
    // clear: 1 * 10 * 1.0 = 10
    // streak bonus: 4 * 2 = 8
    // total: 2 + 10 + 8 = 20
    const result = calculateScore(2, 1, 3);
    expect(result.addedScore).toBe(20);
    expect(result.newStreak).toBe(4);
    expect(result.streakBonus).toBe(8);
  });

  it("should reset streak if no lines are cleared", () => {
    // 4-cell piece, 0 lines cleared, current streak is 3
    // placement: 4
    // clear: 0
    // streak: resets to 0
    // total: 4
    const result = calculateScore(4, 0, 3);
    expect(result.addedScore).toBe(4);
    expect(result.newStreak).toBe(0);
    expect(result.streakBonus).toBe(0);
  });
});
