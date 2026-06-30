import { describe, it, expect, beforeEach } from "vitest";
import { createEmptyBoard } from "../game/board";
import {
  saveGameState,
  loadGameState,
  clearGameState,
  savePreferences,
  loadPreferences,
  saveStats,
  loadStats,
} from "../game/storage";
import { GameState } from "../game/types";

describe("Storage System", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  const validState: GameState = {
    board: createEmptyBoard(),
    pieces: [
      {
        id: "p-1",
        shapeId: "single",
        cells: [{ row: 0, col: 0 }],
        accent: "coral",
      },
    ],
    selectedPieceId: null,
    score: 10,
    bestScore: 100,
    moves: 5,
    clears: 2,
    combo: 0,
    streak: 1,
    status: "playing",
    previousStates: [],
  };

  it("should save and load valid game state", () => {
    saveGameState(validState);
    const loaded = loadGameState();
    expect(loaded).not.toBeNull();
    expect(loaded?.score).toBe(10);
    expect(loaded?.bestScore).toBe(100);
    expect(loaded?.pieces[0].id).toBe("p-1");
  });

  it("should return null and warn if state is invalid", () => {
    // Write invalid structure to localStorage
    localStorage.setItem("block-ritual:game-state:v1", JSON.stringify({ score: "invalid" }));
    const loaded = loadGameState();
    expect(loaded).toBeNull();
  });

  it("should clear game state properly", () => {
    saveGameState(validState);
    expect(loadGameState()).not.toBeNull();

    clearGameState();
    expect(loadGameState()).toBeNull();
  });

  it("should save and load preferences with fallback", () => {
    expect(loadPreferences()).toBe("dark"); // Default fallback since media query is empty in vitest

    savePreferences("light");
    expect(loadPreferences()).toBe("light");
  });

  it("should save and load stats", () => {
    expect(loadStats()).toEqual({ bestScore: 0 });

    saveStats(250);
    expect(loadStats()).toEqual({ bestScore: 250 });
  });
});
