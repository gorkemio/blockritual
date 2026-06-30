import { describe, it, expect } from "vitest";
import { createEmptyBoard } from "../game/board";
import { validatePlacement, placePiece } from "../game/placement";
import { Piece } from "../game/types";

describe("Placement System", () => {
  const mockPiece: Piece = {
    id: "test-piece-1",
    shapeId: "domino-horizontal",
    cells: [
      { row: 0, col: 0 },
      { row: 0, col: 1 },
    ],
    accent: "coral",
  };

  it("should validate valid placement on empty board", () => {
    const board = createEmptyBoard();
    const isValid = validatePlacement(board, mockPiece.cells, 0, 0);
    expect(isValid).toBe(true);

    const isValidMiddle = validatePlacement(board, mockPiece.cells, 4, 4);
    expect(isValidMiddle).toBe(true);
  });

  it("should invalidate out of bounds placement", () => {
    const board = createEmptyBoard();
    
    // Anchor row out of bounds
    expect(validatePlacement(board, mockPiece.cells, -1, 0)).toBe(false);
    expect(validatePlacement(board, mockPiece.cells, 8, 0)).toBe(false);

    // Anchor col out of bounds
    expect(validatePlacement(board, mockPiece.cells, 0, -1)).toBe(false);
    expect(validatePlacement(board, mockPiece.cells, 0, 8)).toBe(false);

    // Cell out of bounds (domino horizontal width 2, so placing at col 7 puts second cell at col 8)
    expect(validatePlacement(board, mockPiece.cells, 0, 7)).toBe(false);
  });

  it("should invalidate placement on occupied cells", () => {
    const board = createEmptyBoard();
    board[2][2] = { pieceId: "other", accent: "amber" };

    // Placing domino at (2, 1) means cells go to (2, 1) and (2, 2). Collision at (2, 2).
    expect(validatePlacement(board, mockPiece.cells, 2, 1)).toBe(false);
    
    // Placing domino at (2, 2) means cells go to (2, 2) and (2, 3). Collision at (2, 2).
    expect(validatePlacement(board, mockPiece.cells, 2, 2)).toBe(false);

    // Placing domino at (2, 0) should be fine (occupies (2,0) and (2,1))
    expect(validatePlacement(board, mockPiece.cells, 2, 0)).toBe(true);
  });

  it("should place piece immutably", () => {
    const board = createEmptyBoard();
    const newBoard = placePiece(board, mockPiece, 3, 3);

    // Original board should remain empty
    expect(board[3][3]).toBeNull();
    expect(board[3][4]).toBeNull();

    // New board should have cells filled
    expect(newBoard[3][3]).toEqual({ pieceId: "test-piece-1", accent: "coral" });
    expect(newBoard[3][4]).toEqual({ pieceId: "test-piece-1", accent: "coral" });
  });

  it("should throw error on invalid placement execution", () => {
    const board = createEmptyBoard();
    expect(() => placePiece(board, mockPiece, 0, 7)).toThrow();
  });
});
