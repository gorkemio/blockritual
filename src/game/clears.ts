import { cloneBoard } from "./board";
import { GRID_SIZE } from "./constants";
import { Board } from "./types";

interface ClearResult {
  board: Board;
  clearedLinesCount: number;
  clearedRows: number[];
  clearedCols: number[];
}

/**
 * Scans the board for completely filled rows and columns, clears them,
 * and returns the new board along with lists of cleared row and column indexes.
 */
export function checkAndClearLines(board: Board): ClearResult {
  const clearedRows: number[] = [];
  const clearedCols: number[] = [];

  // Check rows
  for (let r = 0; r < GRID_SIZE; r++) {
    let rowFilled = true;
    for (let c = 0; c < GRID_SIZE; c++) {
      if (board[r][c] === null) {
        rowFilled = false;
        break;
      }
    }
    if (rowFilled) {
      clearedRows.push(r);
    }
  }

  // Check columns
  for (let c = 0; c < GRID_SIZE; c++) {
    let colFilled = true;
    for (let r = 0; r < GRID_SIZE; r++) {
      if (board[r][c] === null) {
        colFilled = false;
        break;
      }
    }
    if (colFilled) {
      clearedCols.push(c);
    }
  }

  const clearedLinesCount = clearedRows.length + clearedCols.length;

  if (clearedLinesCount === 0) {
    return {
      board,
      clearedLinesCount: 0,
      clearedRows: [],
      clearedCols: [],
    };
  }

  const newBoard = cloneBoard(board);

  // Clear rows
  for (const r of clearedRows) {
    for (let c = 0; c < GRID_SIZE; c++) {
      newBoard[r][c] = null;
    }
  }

  // Clear columns
  for (const c of clearedCols) {
    for (let r = 0; r < GRID_SIZE; r++) {
      newBoard[r][c] = null;
    }
  }

  return {
    board: newBoard,
    clearedLinesCount,
    clearedRows,
    clearedCols,
  };
}
