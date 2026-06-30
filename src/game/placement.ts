import { cloneBoard } from "./board";
import { GRID_SIZE } from "./constants";
import { Board, ShapeCell, Piece } from "./types";

/**
 * Validates whether a list of cells (relative coordinates) can be placed at the target anchor row and col.
 */
export function validatePlacement(
  board: Board,
  cells: ShapeCell[],
  targetRow: number,
  targetCol: number
): boolean {
  if (targetRow < 0 || targetRow >= GRID_SIZE || targetCol < 0 || targetCol >= GRID_SIZE) {
    return false;
  }

  for (const cell of cells) {
    const r = targetRow + cell.row;
    const c = targetCol + cell.col;

    // Check boundary
    if (r < 0 || r >= GRID_SIZE || c < 0 || c >= GRID_SIZE) {
      return false;
    }

    // Check collision
    if (board[r][c] !== null) {
      return false;
    }
  }

  return true;
}

/**
 * Places a piece on the board at the target anchor coordinate and returns a new board state.
 * Throws an error if the placement is invalid.
 */
export function placePiece(
  board: Board,
  piece: Piece,
  targetRow: number,
  targetCol: number
): Board {
  if (!validatePlacement(board, piece.cells, targetRow, targetCol)) {
    throw new Error(`Invalid piece placement at row ${targetRow}, col ${targetCol}`);
  }

  const newBoard = cloneBoard(board);
  for (const cell of piece.cells) {
    const r = targetRow + cell.row;
    const c = targetCol + cell.col;
    newBoard[r][c] = {
      pieceId: piece.id,
      accent: piece.accent,
    };
  }

  return newBoard;
}
