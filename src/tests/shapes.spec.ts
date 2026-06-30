import { describe, it, expect } from "vitest";
import { SHAPE_DEFINITIONS } from "../game/constants";
import { getShapeById, getShapeBoundingBox } from "../game/shapes";

describe("Shape System", () => {
  it("should have valid shape definitions", () => {
    expect(SHAPE_DEFINITIONS.length).toBeGreaterThan(0);
    for (const shape of SHAPE_DEFINITIONS) {
      expect(shape.cells.length).toBeGreaterThan(0);
      
      // Ensure no duplicate coordinates
      const coordSet = new Set(shape.cells.map((c) => `${c.row},${c.col}`));
      expect(coordSet.size).toBe(shape.cells.length);

      // Ensure at least one cell is at (0, 0)
      const hasOrigin = shape.cells.some((c) => c.row === 0 && c.col === 0);
      expect(hasOrigin).toBe(true);
    }
  });

  it("should retrieve shape by id", () => {
    const single = getShapeById("single");
    expect(single).toBeDefined();
    expect(single?.id).toBe("single");
    expect(single?.cells).toEqual([{ row: 0, col: 0 }]);

    const nonExistent = getShapeById("non-existent" as any);
    expect(nonExistent).toBeUndefined();
  });

  it("should compute shape bounding box correctly", () => {
    // Single
    const singleBox = getShapeBoundingBox([{ row: 0, col: 0 }]);
    expect(singleBox.width).toBe(1);
    expect(singleBox.height).toBe(1);

    // Domino Horizontal
    const dominoHBox = getShapeBoundingBox([
      { row: 0, col: 0 },
      { row: 0, col: 1 },
    ]);
    expect(dominoHBox.width).toBe(2);
    expect(dominoHBox.height).toBe(1);

    // Corner Small
    const cornerSmallBox = getShapeBoundingBox([
      { row: 0, col: 0 },
      { row: 1, col: 0 },
      { row: 1, col: 1 },
    ]);
    expect(cornerSmallBox.width).toBe(2);
    expect(cornerSmallBox.height).toBe(2);

    // Large corner L-3x3
    const cornerLargeBox = getShapeBoundingBox([
      { row: 0, col: 0 },
      { row: 1, col: 0 },
      { row: 2, col: 0 },
      { row: 2, col: 1 },
      { row: 2, col: 2 },
    ]);
    expect(cornerLargeBox.width).toBe(3);
    expect(cornerLargeBox.height).toBe(3);
  });
});
