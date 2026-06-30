import { GameState } from "./types";
import { GRID_SIZE } from "./constants";

const GAME_STATE_KEY = "block-ritual:game-state:v1";
const PREFERENCES_KEY = "block-ritual:preferences:v1";
const STATS_KEY = "block-ritual:stats:v1";

/**
 * Validates whether a loaded object is a valid GameState.
 */
function isValidGameState(state: any): state is GameState {
  if (!state || typeof state !== "object") return false;

  // Board check
  if (!Array.isArray(state.board) || state.board.length !== GRID_SIZE) return false;
  for (const row of state.board) {
    if (!Array.isArray(row) || row.length !== GRID_SIZE) return false;
  }

  // Pieces check
  if (!Array.isArray(state.pieces)) return false;

  // Numbers checks
  if (typeof state.score !== "number" || state.score < 0) return false;
  if (typeof state.bestScore !== "number" || state.bestScore < 0) return false;
  if (typeof state.moves !== "number" || state.moves < 0) return false;
  if (typeof state.clears !== "number" || state.clears < 0) return false;
  if (typeof state.combo !== "number" || state.combo < 0) return false;
  if (typeof state.streak !== "number" || state.streak < 0) return false;

  // Status check
  if (state.status !== "playing" && state.status !== "game-over") return false;

  // PreviousStates check
  if (!Array.isArray(state.previousStates)) return false;

  return true;
}

/**
 * Saves the current game state to LocalStorage.
 */
export function saveGameState(state: GameState): void {
  try {
    localStorage.setItem(GAME_STATE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error("Failed to save game state to LocalStorage:", error);
  }
}

/**
 * Loads the game state from LocalStorage. Returns null if no state is saved or if it is corrupt.
 */
export function loadGameState(): GameState | null {
  try {
    const raw = localStorage.getItem(GAME_STATE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw);
    if (isValidGameState(parsed)) {
      return parsed;
    }

    console.warn("Saved game state did not pass validation. Discarding.");
    return null;
  } catch (error) {
    console.error("Failed to load game state from LocalStorage:", error);
    return null;
  }
}

/**
 * Clears the active game state from LocalStorage (keeps bestScore and preferences).
 */
export function clearGameState(): void {
  try {
    localStorage.removeItem(GAME_STATE_KEY);
  } catch (error) {
    console.error("Failed to clear game state from LocalStorage:", error);
  }
}

/**
 * Saves the theme preference to LocalStorage.
 */
export function savePreferences(theme: "dark" | "light"): void {
  try {
    localStorage.setItem(PREFERENCES_KEY, JSON.stringify({ theme }));
  } catch (error) {
    console.error("Failed to save preferences to LocalStorage:", error);
  }
}

/**
 * Loads the theme preference from LocalStorage. Falls back to system preferences if empty.
 */
export function loadPreferences(): "dark" | "light" {
  try {
    const raw = localStorage.getItem(PREFERENCES_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && (parsed.theme === "dark" || parsed.theme === "light")) {
        return parsed.theme;
      }
    }
  } catch (error) {
    console.error("Failed to load preferences from LocalStorage:", error);
  }

  // Fallback to system preferred dark mode
  if (typeof window !== "undefined" && window.matchMedia) {
    const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    return isDark ? "dark" : "light";
  }

  return "dark";
}

/**
 * Saves stats (such as bestScore) to LocalStorage.
 */
export function saveStats(bestScore: number): void {
  try {
    localStorage.setItem(STATS_KEY, JSON.stringify({ bestScore }));
  } catch (error) {
    console.error("Failed to save stats to LocalStorage:", error);
  }
}

/**
 * Loads stats (such as bestScore) from LocalStorage.
 */
export function loadStats(): { bestScore: number } {
  try {
    const raw = localStorage.getItem(STATS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.bestScore === "number") {
        return { bestScore: parsed.bestScore };
      }
    }
  } catch (error) {
    console.error("Failed to load stats from LocalStorage:", error);
  }
  return { bestScore: 0 };
}

/**
 * Saves the sound preference to LocalStorage.
 */
export function saveSoundPreference(soundOn: boolean): void {
  try {
    const raw = localStorage.getItem(PREFERENCES_KEY);
    let theme: "dark" | "light" = "dark";
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && (parsed.theme === "dark" || parsed.theme === "light")) {
        theme = parsed.theme;
      }
    }
    localStorage.setItem(PREFERENCES_KEY, JSON.stringify({ theme, soundOn }));
  } catch (error) {
    console.error("Failed to save sound preference to LocalStorage:", error);
  }
}

/**
 * Loads the sound preference from LocalStorage. Defaults to false.
 */
export function loadSoundPreference(): boolean {
  try {
    const raw = localStorage.getItem(PREFERENCES_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.soundOn === "boolean") {
        return parsed.soundOn;
      }
    }
  } catch (error) {
    console.error("Failed to load sound preference from LocalStorage:", error);
  }
  return false; // Default off
}
