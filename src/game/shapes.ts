import { SHAPE_DEFINITIONS } from "./constants";
import { ShapeCell, ShapeDefinition, ShapeId } from "./types";

/**
 * Returns a shape definition by its ID.
 */
export function getShapeById(id: ShapeId): ShapeDefinition | undefined {
  return SHAPE_DEFINITIONS.find((shape) => shape.id === id);
}

/**
 * Computes the bounding box of a shape defined by a set of cell coordinates.
 * Returns the width and height (1-based dimensions).
 */
export function getShapeBoundingBox(cells: ShapeCell[]): {
  minRow: number;
  maxRow: number;
  minCol: number;
  maxCol: number;
  width: number;
  height: number;
} {
  if (cells.length === 0) {
    return { minRow: 0, maxRow: 0, minCol: 0, maxCol: 0, width: 0, height: 0 };
  }

  let minRow = Infinity;
  let maxRow = -Infinity;
  let minCol = Infinity;
  let maxCol = -Infinity;

  for (const cell of cells) {
    if (cell.row < minRow) minRow = cell.row;
    if (cell.row > maxRow) maxRow = cell.row;
    if (cell.col < minCol) minCol = cell.col;
    if (cell.col > maxCol) maxCol = cell.col;
  }

  return {
    minRow,
    maxRow,
    minCol,
    maxCol,
    width: maxCol - minCol + 1,
    height: maxRow - minRow + 1,
  };
}
