import { describe, it, expect } from "vitest";
import { createEmptyBoard } from "../game/board";
import { checkGameOver } from "../game/gameOver";
import { Piece } from "../game/types";

describe("Game Over Check", () => {
  const singlePiece: Piece = {
    id: "p1",
    shapeId: "single",
    cells: [{ row: 0, col: 0 }],
    accent: "coral",
  };

  const largeSquarePiece: Piece = {
    id: "p2",
    shapeId: "square-2",
    cells: [
      { row: 0, col: 0 },
      { row: 0, col: 1 },
      { row: 1, col: 0 },
      { row: 1, col: 1 },
    ],
    accent: "emerald",
  };

  it("should not be game over if the tray is empty", () => {
    const board = createEmptyBoard();
    const isOver = checkGameOver(board, []);
    expect(isOver).toBe(false);
  });

  it("should not be game over if pieces can fit on an empty board", () => {
    const board = createEmptyBoard();
    const isOver = checkGameOver(board, [singlePiece, largeSquarePiece]);
    expect(isOver).toBe(false);
  });

  it("should be game over if board is completely filled", () => {
    const board = createEmptyBoard();
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        board[r][c] = { pieceId: "full", accent: "cyan" };
      }
    }

    const isOver = checkGameOver(board, [singlePiece]);
    expect(isOver).toBe(true);
  });

  it("should be game over if remaining piece is too large for the small gaps", () => {
    const board = createEmptyBoard();
    // Fill board in a checkerboard pattern or fill it except single cells
    // Let's fill the board, leaving only 1x1 gaps but the tray only has a 2x2 square piece.
    // For simplicity, let's block the board such that no 2x2 space is free, but there are empty cells.
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        // Place filler at odd positions
        if ((r + c) % 2 === 0) {
          board[r][c] = { pieceId: "filler", accent: "cyan" };
        }
      }
    }

    // Now there are 32 empty cells, but no 2x2 square can fit.
    const isOver2x2 = checkGameOver(board, [largeSquarePiece]);
    expect(isOver2x2).toBe(true);

    // However, the 1x1 single cell piece should still fit
    const isOver1x1 = checkGameOver(board, [singlePiece]);
    expect(isOver1x1).toBe(false);
  });
});
