import { validatePlacement } from "./placement";
import { Board, Piece } from "./types";
import { GRID_SIZE } from "./constants";

/**
 * Checks if the game is over.
 * The game is over if there are active pieces in the tray, but NONE of them
 * can be placed anywhere on the board.
 * If the tray is empty, the game is not over because a new tray will be generated.
 */
export function checkGameOver(board: Board, pieces: Piece[]): boolean {
  if (pieces.length === 0) {
    return false;
  }

  for (const piece of pieces) {
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        if (validatePlacement(board, piece.cells, r, c)) {
          // Found at least one valid spot for at least one piece
          return false;
        }
      }
    }
  }

  // Checked all pieces at all cells and none could fit
  return true;
}
