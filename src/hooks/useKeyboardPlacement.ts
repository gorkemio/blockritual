import { useState, useCallback, KeyboardEvent } from "react";
import { Piece } from "../game/types";
import { GRID_SIZE } from "../game/constants";

interface UseKeyboardPlacementProps {
  selectedPiece: Piece | null;
  placePieceAt: (row: number, col: number) => boolean;
  selectPiece: (id: string | null) => void;
  setHoveredCell: (cell: { row: number; col: number } | null) => void;
}

export function useKeyboardPlacement({
  selectedPiece,
  placePieceAt,
  selectPiece,
  setHoveredCell,
}: UseKeyboardPlacementProps) {
  const [focusedCell, setFocusedCell] = useState<{ row: number; col: number } | null>(null);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLDivElement>) => {
      if (!selectedPiece) return;

      // Initialize focused cell if not set
      let current = focusedCell;
      if (!current) {
        current = { row: 3, col: 3 };
        setFocusedCell(current);
        setHoveredCell(current);
        return;
      }

      let nextRow = current.row;
      let nextCol = current.col;

      switch (e.key) {
        case "ArrowUp":
          e.preventDefault();
          nextRow = Math.max(0, current.row - 1);
          break;
        case "ArrowDown":
          e.preventDefault();
          nextRow = Math.min(GRID_SIZE - 1, current.row + 1);
          break;
        case "ArrowLeft":
          e.preventDefault();
          nextCol = Math.max(0, current.col - 1);
          break;
        case "ArrowRight":
          e.preventDefault();
          nextCol = Math.min(GRID_SIZE - 1, current.col + 1);
          break;
        case "Enter":
        case " ":
          e.preventDefault();
          const placed = placePieceAt(current.row, current.col);
          if (placed) {
            setFocusedCell(null);
            setHoveredCell(null);
          }
          return;
        case "Escape":
          e.preventDefault();
          selectPiece(null);
          setFocusedCell(null);
          setHoveredCell(null);
          return;
        default:
          return; // Ignore other keys
      }

      if (nextRow !== current.row || nextCol !== current.col) {
        const nextCell = { row: nextRow, col: nextCol };
        setFocusedCell(nextCell);
        setHoveredCell(nextCell);
      }
    },
    [selectedPiece, focusedCell, placePieceAt, selectPiece, setHoveredCell]
  );

  const handleFocus = useCallback(() => {
    if (selectedPiece && !focusedCell) {
      const initial = { row: 3, col: 3 };
      setFocusedCell(initial);
      setHoveredCell(initial);
    }
  }, [selectedPiece, focusedCell, setHoveredCell]);

  const handleBlur = useCallback(() => {
    setFocusedCell(null);
    setHoveredCell(null);
  }, [setHoveredCell]);

  return {
    focusedCell,
    handleKeyDown,
    handleFocus,
    handleBlur,
  };
}
