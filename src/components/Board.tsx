import React from "react";
import { Board as BoardType, Piece, ShapeCell } from "../game/types";

interface BoardProps {
  board: BoardType;
  selectedPiece: Piece | null;
  previewCells: ShapeCell[];
  isPreviewValid: boolean;
  focusedCell: { row: number; col: number } | null;
  onCellMouseEnter: (row: number, col: number) => void;
  onCellMouseLeave: () => void;
  onCellClick: (row: number, col: number) => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLDivElement>) => void;
  onFocus: () => void;
  onBlur: () => void;
}

export const Board: React.FC<BoardProps> = ({
  board,
  selectedPiece,
  previewCells,
  isPreviewValid,
  focusedCell,
  onCellMouseEnter,
  onCellMouseLeave,
  onCellClick,
  onKeyDown,
  onFocus,
  onBlur,
}) => {
  // Check if a coordinate is inside the preview cells list
  const getPreviewState = (r: number, c: number): { isPreview: boolean; isValid: boolean } => {
    if (!selectedPiece || previewCells.length === 0) {
      return { isPreview: false, isValid: false };
    }
    const isPreview = previewCells.some((cell) => cell.row === r && cell.col === c);
    return { isPreview, isValid: isPreviewValid };
  };

  return (
    <div
      className={`game-board-container ${selectedPiece ? "piece-selected" : ""}`}
      tabIndex={selectedPiece ? 0 : -1} // Make board focusable only when a piece is selected
      onKeyDown={onKeyDown}
      onFocus={onFocus}
      onBlur={onBlur}
      aria-label="Game board. When a shape is selected, navigate with arrow keys and press Enter or Space to place it."
      role="grid"
      aria-multiselectable="false"
      style={{ touchAction: "none" }} // Prevents zoom/pan jitter on mobile
    >
      <div className="game-board">
        {board.map((row, r) => (
          <div key={`row-${r}`} role="row" className="board-row">
            {row.map((cell, c) => {
              const isFocused = focusedCell && focusedCell.row === r && focusedCell.col === c;
              const { isPreview, isValid } = getPreviewState(r, c);
              const isFilled = cell !== null;

              // Compute cell classes
              const cellClasses = ["board-cell"];

              if (isFilled) {
                cellClasses.push("cell-filled");
                cellClasses.push(`cell-accent-${cell.accent}`);
              } else {
                cellClasses.push("cell-empty");
              }

              if (isPreview) {
                if (isValid) {
                  cellClasses.push("cell-preview-valid");
                } else {
                  cellClasses.push("cell-preview-invalid");
                }
              }

              if (isFocused) {
                cellClasses.push("cell-focused");
              }

              return (
                <button
                  key={`cell-${r}-${c}`}
                  className={cellClasses.join(" ")}
                  onClick={() => onCellClick(r, c)}
                  onMouseEnter={() => onCellMouseEnter(r, c)}
                  onMouseLeave={onCellMouseLeave}
                  tabIndex={-1} // Handled by roving focus container keyboard events
                  role="gridcell"
                  aria-selected={isFocused ? "true" : "false"}
                  aria-label={`Cell at row ${r + 1}, column ${c + 1}. ${
                    isFilled ? `Occupied by ${cell.accent} block` : "Empty"
                  }`}
                />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};
