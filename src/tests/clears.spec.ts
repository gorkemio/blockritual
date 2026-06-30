import { describe, it, expect } from "vitest";
import { createEmptyBoard } from "../game/board";
import { checkAndClearLines } from "../game/clears";
import { BoardCell } from "../game/types";

describe("Line Clears", () => {
  const fillCell: BoardCell = { pieceId: "filler", accent: "violet" };

  it("should do nothing on board with no full lines", () => {
    const board = createEmptyBoard();
    board[0][0] = fillCell;
    board[5][5] = fillCell;

    const result = checkAndClearLines(board);
    expect(result.clearedLinesCount).toBe(0);
    expect(result.clearedRows).toEqual([]);
    expect(result.clearedCols).toEqual([]);
    expect(result.board).toBe(board); // Returns same reference if no clears
  });

  it("should clear a full row", () => {
    const board = createEmptyBoard();
    // Fill row 2
    for (let c = 0; c < 8; c++) {
      board[2][c] = fillCell;
    }

    const result = checkAndClearLines(board);
    expect(result.clearedLinesCount).toBe(1);
    expect(result.clearedRows).toEqual([2]);
    expect(result.clearedCols).toEqual([]);

    // Check that row 2 is now empty
    for (let c = 0; c < 8; c++) {
      expect(result.board[2][c]).toBeNull();
    }
  });

  it("should clear a full column", () => {
    const board = createEmptyBoard();
    // Fill column 5
    for (let r = 0; r < 8; r++) {
      board[r][5] = fillCell;
    }

    const result = checkAndClearLines(board);
    expect(result.clearedLinesCount).toBe(1);
    expect(result.clearedRows).toEqual([]);
    expect(result.clearedCols).toEqual([5]);

    // Check that column 5 is now empty
    for (let r = 0; r < 8; r++) {
      expect(result.board[r][5]).toBeNull();
    }
  });

  it("should clear intersecting row and column", () => {
    const board = createEmptyBoard();
    // Fill row 3 and column 4
    for (let i = 0; i < 8; i++) {
      board[3][i] = fillCell;
      board[i][4] = fillCell;
    }

    const result = checkAndClearLines(board);
    expect(result.clearedLinesCount).toBe(2);
    expect(result.clearedRows).toEqual([3]);
    expect(result.clearedCols).toEqual([4]);

    // Check that both row 3 and col 4 are empty
    for (let i = 0; i < 8; i++) {
      expect(result.board[3][i]).toBeNull();
      expect(result.board[i][4]).toBeNull();
    }
  });

  it("should clear multiple rows and columns", () => {
    const board = createEmptyBoard();
    // Fill rows 0, 1 and column 7
    for (let i = 0; i < 8; i++) {
      board[0][i] = fillCell;
      board[1][i] = fillCell;
      board[i][7] = fillCell;
    }

    const result = checkAndClearLines(board);
    expect(result.clearedLinesCount).toBe(3);
    expect(result.clearedRows).toEqual([0, 1]);
    expect(result.clearedCols).toEqual([7]);
  });
});
