import { describe, it, expect } from "vitest";
import { generatePieces } from "../game/generator";
import { getShapeById } from "../game/shapes";

describe("Piece Generator", () => {
  it("should generate exactly 3 pieces with unique IDs", () => {
    const pieces = generatePieces(0);
    expect(pieces.length).toBe(3);
    
    const ids = new Set(pieces.map((p) => p.id));
    expect(ids.size).toBe(3);
  });

  it("should only generate easy/medium shapes when score is < 100", () => {
    // Run multiple times to verify no hard shapes are picked
    for (let run = 0; run < 20; run++) {
      const pieces = generatePieces(50);
      for (const piece of pieces) {
        const def = getShapeById(piece.shapeId);
        expect(def).toBeDefined();
        expect(def?.difficulty).not.toBe("hard");
      }
    }
  });

  it("should generate at most one hard shape per tray when score is >= 100", () => {
    // Run multiple times to verify limit
    for (let run = 0; run < 20; run++) {
      const pieces = generatePieces(150);
      let hardCount = 0;
      for (const piece of pieces) {
        const def = getShapeById(piece.shapeId);
        if (def?.difficulty === "hard") {
          hardCount++;
        }
      }
      expect(hardCount).toBeLessThanOrEqual(1);
    }
  });

  it("should support a mock random source for deterministic output", () => {
    // Mock random that returns a fixed sequence
    let calls = 0;
    const mockRandom = () => {
      calls++;
      // Return fixed values to predict selection
      // We will cycle through: 0.1, 0.2, 0.3...
      return (calls % 10) / 10;
    };

    const tray1 = generatePieces(0, mockRandom);
    
    // Reset call counter and generate again with same mock
    calls = 0;
    const tray2 = generatePieces(0, mockRandom);

    expect(tray1).toEqual(tray2);
  });
});
