import { ShapeDefinition, PieceAccent } from "./types";

export const GRID_SIZE = 8;
export const MAX_UNDO_STATES = 5;

export const PLACEMENT_SCORE_PER_CELL = 1;
export const CLEAR_SCORE_PER_LINE = 10;
export const STREAK_BONUS_PER_STEP = 2;

export const COMBO_MULTIPLIERS: Record<number, number> = {
  1: 1.0,
  2: 1.5,
  3: 2.0,
  4: 2.5,
  5: 2.5,
  6: 2.5,
  7: 2.5,
  8: 2.5,
};

export const ACCENTS: PieceAccent[] = ["coral", "amber", "gold", "emerald", "cyan", "violet"];

export const SHAPE_DEFINITIONS: ShapeDefinition[] = [
  {
    id: "single",
    label: "1x1 Square",
    cells: [{ row: 0, col: 0 }],
    weight: 15,
    difficulty: "easy",
  },
  {
    id: "domino-horizontal",
    label: "2x1 Horizontal Line",
    cells: [
      { row: 0, col: 0 },
      { row: 0, col: 1 },
    ],
    weight: 12,
    difficulty: "easy",
  },
  {
    id: "domino-vertical",
    label: "1x2 Vertical Line",
    cells: [
      { row: 0, col: 0 },
      { row: 1, col: 0 },
    ],
    weight: 12,
    difficulty: "easy",
  },
  {
    id: "line-3-horizontal",
    label: "3x1 Horizontal Line",
    cells: [
      { row: 0, col: 0 },
      { row: 0, col: 1 },
      { row: 0, col: 2 },
    ],
    weight: 8,
    difficulty: "medium",
  },
  {
    id: "line-3-vertical",
    label: "1x3 Vertical Line",
    cells: [
      { row: 0, col: 0 },
      { row: 1, col: 0 },
      { row: 2, col: 0 },
    ],
    weight: 8,
    difficulty: "medium",
  },
  {
    id: "square-2",
    label: "2x2 Square",
    cells: [
      { row: 0, col: 0 },
      { row: 0, col: 1 },
      { row: 1, col: 0 },
      { row: 1, col: 1 },
    ],
    weight: 7,
    difficulty: "medium",
  },
  {
    id: "corner-small",
    label: "Small L-Corner",
    cells: [
      { row: 0, col: 0 },
      { row: 1, col: 0 },
      { row: 1, col: 1 },
    ],
    weight: 8,
    difficulty: "easy",
  },
  {
    id: "corner-large",
    label: "Large L-Corner",
    cells: [
      { row: 0, col: 0 },
      { row: 1, col: 0 },
      { row: 2, col: 0 },
      { row: 2, col: 1 },
      { row: 2, col: 2 },
    ],
    weight: 4,
    difficulty: "hard",
  },
  {
    id: "tee-small",
    label: "Small T-Shape",
    cells: [
      { row: 0, col: 0 },
      { row: 0, col: 1 },
      { row: 0, col: 2 },
      { row: 1, col: 1 },
    ],
    weight: 5,
    difficulty: "medium",
  },
  {
    id: "zigzag-small",
    label: "Z-Shape",
    cells: [
      { row: 0, col: 0 },
      { row: 0, col: 1 },
      { row: 1, col: 1 },
      { row: 1, col: 2 },
    ],
    weight: 5,
    difficulty: "hard",
  },
  {
    id: "line-4-horizontal",
    label: "4x1 Horizontal Line",
    cells: [
      { row: 0, col: 0 },
      { row: 0, col: 1 },
      { row: 0, col: 2 },
      { row: 0, col: 3 },
    ],
    weight: 5,
    difficulty: "hard",
  },
  {
    id: "line-4-vertical",
    label: "1x4 Vertical Line",
    cells: [
      { row: 0, col: 0 },
      { row: 1, col: 0 },
      { row: 2, col: 0 },
      { row: 3, col: 0 },
    ],
    weight: 5,
    difficulty: "hard",
  },
  {
    id: "line-5-horizontal",
    label: "5x1 Horizontal Line",
    cells: [
      { row: 0, col: 0 },
      { row: 0, col: 1 },
      { row: 0, col: 2 },
      { row: 0, col: 3 },
      { row: 0, col: 4 },
    ],
    weight: 2,
    difficulty: "hard",
  },
  {
    id: "line-5-vertical",
    label: "1x5 Vertical Line",
    cells: [
      { row: 0, col: 0 },
      { row: 1, col: 0 },
      { row: 2, col: 0 },
      { row: 3, col: 0 },
      { row: 4, col: 0 },
    ],
    weight: 2,
    difficulty: "hard",
  },
];
