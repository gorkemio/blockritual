import { useState, useCallback, useMemo } from "react";
import { Board, Piece, ShapeCell } from "../game/types";
import { validatePlacement } from "../game/placement";

interface UseBoardSelectionProps {
  board: Board;
  selectedPiece: Piece | null;
}

export function useBoardSelection({ board, selectedPiece }: UseBoardSelectionProps) {
  const [hoveredCell, setHoveredCell] = useState<{ row: number; col: number } | null>(null);

  const handleCellEnter = useCallback((row: number, col: number) => {
    setHoveredCell({ row, col });
  }, []);

  const handleCellLeave = useCallback(() => {
    setHoveredCell(null);
  }, []);

  // Compute preview details
  const previewData = useMemo(() => {
    if (!selectedPiece || !hoveredCell) {
      return {
        previewCells: [] as ShapeCell[],
        isValid: false,
      };
    }

    const { row, col } = hoveredCell;
    const isValid = validatePlacement(board, selectedPiece.cells, row, col);

    const previewCells = selectedPiece.cells.map((cell) => ({
      row: row + cell.row,
      col: col + cell.col,
    }));

    return {
      previewCells,
      isValid,
    };
  }, [board, selectedPiece, hoveredCell]);

  return {
    hoveredCell,
    previewCells: previewData.previewCells,
    isPreviewValid: previewData.isValid,
    handleCellEnter,
    handleCellLeave,
    setHoveredCell,
  };
}
