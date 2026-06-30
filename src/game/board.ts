import { GRID_SIZE } from "./constants";
import { Board } from "./types";

/**
 * Creates an empty 8x8 board filled with null values.
 */
export function createEmptyBoard(): Board {
  const board: Board = [];
  for (let r = 0; r < GRID_SIZE; r++) {
    const row = [];
    for (let c = 0; c < GRID_SIZE; c++) {
      row.push(null);
    }
    board.push(row);
  }
  return board;
}

/**
 * Creates a deep copy of a board.
 */
export function cloneBoard(board: Board): Board {
  return board.map((row) => row.map((cell) => (cell ? { ...cell } : null)));
}
