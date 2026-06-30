export type ShapeId =
  | "single"
  | "domino-horizontal"
  | "domino-vertical"
  | "line-3-horizontal"
  | "line-3-vertical"
  | "square-2"
  | "corner-small"
  | "corner-large"
  | "tee-small"
  | "zigzag-small"
  | "line-4-horizontal"
  | "line-4-vertical"
  | "line-5-horizontal"
  | "line-5-vertical";

export interface ShapeCell {
  row: number;
  col: number;
}

export interface ShapeDefinition {
  id: ShapeId;
  label: string;
  cells: ShapeCell[];
  weight: number;
  difficulty: "easy" | "medium" | "hard";
}

export type PieceAccent = "coral" | "amber" | "gold" | "emerald" | "cyan" | "violet";

export interface Piece {
  id: string; // Unique ID for piece instance
  shapeId: ShapeId;
  cells: ShapeCell[];
  accent: PieceAccent;
}

export interface BoardCell {
  pieceId: string;
  accent: PieceAccent;
}

export type Board = Array<Array<BoardCell | null>>;

export interface PreviousGameState {
  board: Board;
  pieces: Piece[];
  score: number;
  moves: number;
  clears: number;
  combo: number;
  streak: number;
}

export interface GameState {
  board: Board;
  pieces: Piece[];
  selectedPieceId: string | null;
  score: number;
  bestScore: number;
  moves: number;
  clears: number;
  combo: number;
  streak: number;
  status: "playing" | "game-over";
  previousStates: PreviousGameState[];
}
