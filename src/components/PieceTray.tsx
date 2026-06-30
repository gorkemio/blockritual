import React from "react";
import { Piece } from "../game/types";
import { getShapeBoundingBox } from "../game/shapes";

interface PieceTrayProps {
  pieces: Piece[];
  selectedPieceId: string | null;
  onSelectPiece: (id: string | null) => void;
}

export const PieceTray: React.FC<PieceTrayProps> = ({
  pieces,
  selectedPieceId,
  onSelectPiece,
}) => {
  return (
    <section className="piece-tray-section" aria-label="Available shapes">
      <p className="tray-instruction">
        {selectedPieceId
          ? "Tap a cell on the board to place, or press Escape to cancel."
          : "Choose a shape below to place it on the board."}
      </p>
      
      <div className="piece-tray">
        {[0, 1, 2].map((index) => {
          const piece = pieces[index];
          const isSelected = piece && selectedPieceId === piece.id;
          const isAnySelected = selectedPieceId !== null;

          // If no piece is in this slot, render an empty placeholder slot
          if (!piece) {
            return (
              <div
                key={`empty-slot-${index}`}
                className="tray-slot empty-slot"
                aria-hidden="true"
              />
            );
          }

          // Calculate bounding box to draw the preview centered
          const { minRow, minCol, width, height } = getShapeBoundingBox(piece.cells);

          // Build a grid matching the bounding box
          const gridRows = Array.from({ length: height });
          const gridCols = Array.from({ length: width });

          return (
            <button
              key={piece.id}
              className={`tray-slot piece-button ${isSelected ? "selected" : ""} ${
                isAnySelected && !isSelected ? "dimmed" : ""
              }`}
              onClick={() => onSelectPiece(isSelected ? null : piece.id)}
              aria-label={`Select shape: ${piece.shapeId.replace("-", " ")}, color ${piece.accent}.`}
              aria-pressed={isSelected ? "true" : "false"}
            >
              <div
                className="piece-preview-grid"
                style={{
                  gridTemplateRows: `repeat(${height}, 1fr)`,
                  gridTemplateColumns: `repeat(${width}, 1fr)`,
                }}
              >
                {gridRows.map((_, rIndex) =>
                  gridCols.map((_, cIndex) => {
                    // Check if there is a cell in the piece coordinate list
                    const cellRow = rIndex + minRow;
                    const cellCol = cIndex + minCol;
                    const hasCell = piece.cells.some(
                      (c) => c.row === cellRow && c.col === cellCol
                    );

                    return (
                      <div
                        key={`cell-${rIndex}-${cIndex}`}
                        className={`preview-cell ${hasCell ? "filled" : "empty"} ${
                          hasCell ? `accent-${piece.accent}` : ""
                        }`}
                      />
                    );
                  })
                )}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
