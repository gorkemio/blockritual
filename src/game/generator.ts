import { ACCENTS, SHAPE_DEFINITIONS } from "./constants";
import { Piece, ShapeDefinition } from "./types";

/**
 * Generates a tray of 3 pieces.
 * Employs weighted random selection and difficulty limits:
 * - If score < 100, no "hard" shapes are allowed.
 * - At most one "hard" shape is allowed in a single tray.
 */
export function generatePieces(score: number, injectRandom?: () => number): Piece[] {
  const rand = injectRandom || Math.random;
  const pieces: Piece[] = [];
  let hardCount = 0;

  for (let i = 0; i < 3; i++) {
    // Filter definitions based on score and current tray state
    let availableShapes = SHAPE_DEFINITIONS.filter((shape) => {
      if (score < 100 && shape.difficulty === "hard") {
        return false;
      }
      if (hardCount >= 1 && shape.difficulty === "hard") {
        return false;
      }
      return true;
    });

    // Fallback if none matches
    if (availableShapes.length === 0) {
      availableShapes = SHAPE_DEFINITIONS.filter((s) => s.difficulty !== "hard");
    }

    // Weighted random selection
    const totalWeight = availableShapes.reduce((sum, shape) => sum + shape.weight, 0);
    let r = rand() * totalWeight;
    let selectedShape: ShapeDefinition = availableShapes[0];

    for (const shape of availableShapes) {
      r -= shape.weight;
      if (r <= 0) {
        selectedShape = shape;
        break;
      }
    }

    if (selectedShape.difficulty === "hard") {
      hardCount++;
    }

    // Pick an accent color
    const accentIndex = Math.floor(rand() * ACCENTS.length);
    const accent = ACCENTS[accentIndex];

    // Generate unique ID using the random function for testing determinism
    const uniqueVal = Math.floor(rand() * 1000000);
    const id = `p-${selectedShape.id}-${i}-${uniqueVal}`;

    pieces.push({
      id,
      shapeId: selectedShape.id,
      cells: selectedShape.cells.map((c) => ({ ...c })),
      accent,
    });
  }

  return pieces;
}
